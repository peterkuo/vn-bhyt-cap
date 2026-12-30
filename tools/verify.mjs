import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import vm from 'node:vm';
import { offlineHTML } from './offline.mjs';
import { validateDirectoryNames } from './directory-names.mjs';
import { loadProfile } from './test-profile.mjs';

const require = createRequire(import.meta.url);
const CK = require('../calc-kit.js');
const DESCRIPTOR = require('../calc-descriptor.js');
const { messages, detectLanguage, matchLanguage } = require('../locales.js');
const {
  LAW_META,
  getVietnamTodayIso,
  isLawReviewDue,
  VALID_EVAL_PERIODS,
  VALID_BENEFIT_RATES,
  VALID_BOOL_FLAGS,
  VALID_CARE_ROUTES,
  DEFAULT_STATE,
  fmtVnd,
  parseVndStrict,
  normalizeStateRuntime,
  isValidRuntimeState,
  encodeScenarioHash,
  parseScenarioHash,
  parseScenarioHashStatus,
  evaluateRuntimeWithDrafts,
  computeVnBhytCap
} = require('../app.js');

const read = file => readFileSync(file, 'utf8').replaceAll('\r\n', '\n');

test('R219 test scope is versioned, linked and confirmed', () => {
  const plan = loadProfile(process.cwd());
  assert.ok(!plan.reasons.includes('missing'), 'Restore tools/test-profile.json');
  assert.match(read('docs/HANDOFF.md'), /\]\(\.\.\/tools\/test-profile\.json\)/);
});

test('HTML invariants, zero inline style attrs, static traceRuleVal = —, and offline SHA-256 CSP bundle', () => {
  const page = read('index.html');
  assert.match(page, /<html\b[^>]*\blang="vi"[^>]*\bdata-region="VN"/);
  assert.match(page, /<code id="traceRuleVal"[^>]*>—<\/code>/);
  assert.doesNotMatch(page, /\sstyle="/i, 'index.html must have zero inline style="..." attributes for strict CSP');
  assert.match(page, /id="update"[^>]*hidden[^>]*>[^<]*<\/button>\s*<p data-text="browserUpdates"/);
  assert.match(read('style.css'), /#update\[hidden\]\s*\{\s*display:\s*none/);
  assert.match(page, /id="offline"[\s\S]*?<\/a>\s*<p data-text="downloadHelp"/);

  const builtOffline = offlineHTML();
  assert.equal(read('offline.html'), builtOffline, 'offline.html must match tools/offline.mjs output');
  assert.doesNotMatch(builtOffline, /data-text="(?:updates|browserUpdates|downloadHelp)"/);
  assert.match(builtOffline, /http-equiv="Content-Security-Policy"/);
  assert.match(builtOffline, /script-src 'sha256-/);
  assert.match(builtOffline, /style-src 'sha256-/);
  assert.doesNotMatch(builtOffline, /unsafe-inline/i);
  assert.doesNotMatch(builtOffline, /script-src 'self'/i);
});

test('Bilingual vi + en dictionary completeness, data-aria-label coverage, and safe fallback', () => {
  assert.deepEqual(Object.keys(messages).sort(), ['en', 'vi']);
  const viKeys = Object.keys(messages.vi).sort();
  const enKeys = Object.keys(messages.en).sort();
  assert.deepEqual(enKeys, viKeys);
  const html = read('index.html');
  for (const [lang, dict] of Object.entries(messages)) {
    assert.equal(detectLanguage([lang]), lang);
    for (const field of viKeys) assert.ok(dict[field]?.trim(), `${lang}.${field}`);
    for (const [, field] of html.matchAll(/data-text="([^"]+)"/g)) {
      assert.ok(dict[field], `Missing ${lang}.${field} referenced in index.html`);
    }
    for (const [, field] of html.matchAll(/data-aria-label="([^"]+)"/g)) {
      assert.ok(dict[field], `Missing ${lang}.${field} referenced by data-aria-label in index.html`);
    }
  }
  assert.equal(matchLanguage('vi-VN'), 'vi');
  assert.equal(matchLanguage('en-US'), 'en');
  assert.equal(detectLanguage(['ja-JP']), 'vi');
});

test('All 34 independent-hand-calculation Oracles match BOTH computeVnBhytCap AND native descriptor engine', () => {
  const oracleDoc = JSON.parse(read('tools/oracles/index.json'));
  const nativeEngine = CK.createCalculatorEngine(DESCRIPTOR);
  assert.ok(oracleDoc.cases.length >= 30, 'Must have 30+ independent Oracles');
  for (const c of oracleDoc.cases) {
    assert.equal(c.origin, 'independent-hand-calculation', c.id);
    const res = computeVnBhytCap(c.input, { evaluationDate: c.evaluationDate });
    assert.equal(res.ok, true, `${c.id} computeVnBhytCap failed: ${res.reason}`);
    assert.equal(res.ruleSetId, c.ruleVersion, `${c.id}.ruleSetId`);

    const nat = nativeEngine.evaluate(c.input, { evaluationDate: c.evaluationDate });
    assert.equal(nat.actionsAllowed, true, `${c.id} native engine failed: ${nat.reason}`);
    for (const [k, exp] of Object.entries(c.expected)) {
      const actual = res[k];
      const natVal = nat.snapshot.outputs[k];
      if (typeof exp === 'boolean') {
        assert.equal(actual, exp, `${c.id}.${k}`);
        assert.equal(natVal, exp, `${c.id}.native.${k}`);
      } else {
        assert.equal(String(actual), String(exp), `${c.id}.${k}`);
        assert.equal(String(natVal), String(exp), `${c.id}.native.${k}`);
      }
    }
  }
});

test('Dual-layer cross-field contradiction & negative-input rejection in BOTH calc.js AND native descriptor engine', () => {
  const nativeEngine = CK.createCalculatorEngine(DESCRIPTOR);
  const baseDefaults = Object.fromEntries(DESCRIPTOR.inputs.map(i => [i.id, i.default]));

  const contradictions = [
    { name: 'H2 co-pay in 2026-H1', patch: { evalPeriod: '2026-H1', priorH2QualifyingCopayVnd: '100000' }, date: '2026-05-15', errField: 'priorH2QualifyingCopayVnd' },
    { name: 'Negative visit cost', patch: { visitCoveredCostVnd: '-1' }, date: '2026-08-15', errField: 'visitCoveredCostVnd' },
    { name: 'Decimal visit cost', patch: { visitCoveredCostVnd: '1000.5' }, date: '2026-08-15', errField: 'visitCoveredCostVnd' },
    { name: 'Out-of-window date', patch: {}, date: '2027-01-01', errField: null }
  ];

  for (const c of contradictions) {
    const r = computeVnBhytCap({ ...baseDefaults, ...c.patch }, { evaluationDate: c.date });
    assert.equal(r.ok, false, `calc.js must reject: ${c.name}`);
    assert.equal(r.actionsAllowed, false);
    if (c.errField) assert.equal(r.errorField, c.errField);

    const nat = nativeEngine.evaluate({ ...baseDefaults, ...c.patch }, { evaluationDate: c.date });
    assert.equal(nat.actionsAllowed, false, `native engine must reject: ${c.name}`);
  }
});

test('V2 Persistence schema save -> JSON serialize -> reload -> restore -> recompute round-trip', () => {
  const schema = CK.createStrictStateSchema({
    evalPeriod: { type: 'enum', options: [...VALID_EVAL_PERIODS], default: DEFAULT_STATE.evalPeriod },
    benefitRatePct: { type: 'enum', options: [...VALID_BENEFIT_RATES], default: DEFAULT_STATE.benefitRatePct },
    has5YearsContinuous: { type: 'enum', options: [...VALID_BOOL_FLAGS], default: DEFAULT_STATE.has5YearsContinuous },
    careRoute: { type: 'enum', options: [...VALID_CARE_ROUTES], default: DEFAULT_STATE.careRoute },
    priorH1QualifyingCopayVnd: { type: 'int', min: 0, max: 500000000, default: DEFAULT_STATE.priorH1QualifyingCopayVnd, v2String: true },
    priorH2QualifyingCopayVnd: { type: 'int', min: 0, max: 500000000, default: DEFAULT_STATE.priorH2QualifyingCopayVnd, v2String: true },
    visitCoveredCostVnd: { type: 'int', min: 0, max: 2000000000, default: DEFAULT_STATE.visitCoveredCostVnd, v2String: true },
    visitNonBhytCostVnd: { type: 'int', min: 0, max: 2000000000, default: DEFAULT_STATE.visitNonBhytCostVnd, v2String: true }
  });

  const savedState = {
    evalPeriod: '2026-H2',
    benefitRatePct: '95',
    has5YearsContinuous: '1',
    careRoute: 'basic_outpatient_50_70',
    priorH1QualifyingCopayVnd: 7020000,
    priorH2QualifyingCopayVnd: 1500000,
    visitCoveredCostVnd: 12000000,
    visitNonBhytCostVnd: 500000
  };

  const beforeRes = computeVnBhytCap(savedState, { evaluationDate: '2026-09-01' });
  assert.equal(beforeRes.ok, true);

  const rawJson = JSON.stringify(schema.runtimeToV2(savedState));
  const reloaded = schema.v2ToRuntime(JSON.parse(rawJson));
  assert.ok(reloaded && typeof reloaded === 'object', 'v2ToRuntime must decode valid V2 object');
  const restored = normalizeStateRuntime(reloaded);
  assert.deepEqual(restored, savedState);

  const afterRes = computeVnBhytCap(restored, { evaluationDate: '2026-09-01' });
  assert.equal(afterRes.ok, true);
  assert.equal(afterRes.visitBhytPaysVnd, beforeRes.visitBhytPaysVnd);
  assert.equal(afterRes.visitPatientPaysVnd, beforeRes.visitPatientPaysVnd);
  assert.equal(afterRes.effective2026CapVnd, beforeRes.effective2026CapVnd);
});

test('Scenario hash encodes cleanly, omits hidden h2 in 2026-H1, and rejects invalid hashes', () => {
  const h1State = {
    evalPeriod: '2026-H1',
    benefitRatePct: '95',
    has5YearsContinuous: '1',
    careRoute: 'in_network',
    priorH1QualifyingCopayVnd: 8000000,
    priorH2QualifyingCopayVnd: 0,
    visitCoveredCostVnd: 60000000,
    visitNonBhytCostVnd: 0
  };
  const hash1 = encodeScenarioHash(h1State);
  assert.doesNotMatch(hash1, /[?&]h2=/, 'Hidden H2 field must be omitted from hash in 2026-H1');
  assert.deepEqual(parseScenarioHash(hash1), h1State);

  assert.equal(parseScenarioHashStatus('#s=ep=2026-H1&br=80&y5=1&cr=in_network&h1=0&h2=100&vc=1000&vn=0').status, 'invalid');
  assert.equal(parseScenarioHashStatus('#s=bad').status, 'invalid');
  assert.equal(parseScenarioHashStatus('').status, 'empty');
});

test('Directory names and metadata validity', () => {
  const labels = JSON.parse(read('tools/directory-names.json'));
  validateDirectoryNames(labels, 'vn-bhyt-cap');
  assert.equal(LAW_META.region, 'VN');
  assert.equal(LAW_META.timeZone, 'Asia/Ho_Chi_Minh');
  assert.equal(isLawReviewDue('2026-12-31'), false);
  assert.equal(isLawReviewDue('2027-01-01'), true);
  assert.match(getVietnamTodayIso(new Date('2026-07-01T00:00:00Z')), /^\d{4}-\d{2}-\d{2}$/);
  assert.equal(fmtVnd(15180000n, 'vi'), '15.180.000 ₫');
  assert.equal(fmtVnd(15180000n, 'en'), '15,180,000 VND');
  assert.equal(parseVndStrict('379500').value, 379500n);
  assert.equal(evaluateRuntimeWithDrafts(DEFAULT_STATE, { visitCoveredCostVnd: 'abc' }, { evaluationDate: '2026-08-15' }).ok, false);
});

test('P0-01 & R2 P1-01 regression: sw.js strictly scopes cache deletion, uses caches.open(CACHE), returns null if primeCache fails, and failed install rejects without skipWaiting()', async () => {
  const sw = read('sw.js');
  assert.match(sw, /k\.startsWith\('vn-bhyt-cap-'\)\s*&&\s*k\s*!==\s*CACHE/);
  assert.match(sw, /caches\.open\(CACHE\)\.then\(cache\s*=>\s*cache\.match\(event\.request\)\)/);
  assert.match(sw, /if\s*\(!\(await primeCache\(\)\)\)\s*return null;/);

  // Execute sw.js install handler with failing cache.addAll to prove install rejects without calling skipWaiting()
  const listeners = {};
  let skipWaitingCalled = false;
  const ctx = {
    RELEASE: 'v999',
    importScripts: () => {},
    Request: class FakeRequest { constructor(u) { this.url = u; } },
    URL,
    caches: {
      open: async () => ({
        addAll: async () => { throw new Error('network-failure'); }
      })
    },
    self: {
      location: { origin: 'https://peterkuo.github.io' },
      addEventListener: (type, fn) => { listeners[type] = fn; },
      skipWaiting: () => { skipWaitingCalled = true; },
      clients: { claim: async () => {} }
    }
  };
  vm.runInNewContext(sw, ctx);
  assert.equal(typeof listeners.install, 'function');
  let installPromise = null;
  listeners.install({ waitUntil: p => { installPromise = p; } });
  assert.ok(installPromise, 'install must pass a promise to waitUntil');
  await assert.rejects(installPromise, /network-failure/);
  assert.equal(skipWaitingCalled, false, 'failed install MUST NOT call skipWaiting()');
});

test('P1-01 regression: evalPeriod 2026-H1 during 2026-H2 reports active ruleSetId vn-bhyt-cap-2026-h1 while enforcing 2026 window', () => {
  const h1DuringH2 = computeVnBhytCap({
    evalPeriod: '2026-H1',
    benefitRatePct: '80',
    has5YearsContinuous: '1',
    careRoute: 'in_network',
    priorH1QualifyingCopayVnd: 0,
    priorH2QualifyingCopayVnd: 0,
    visitCoveredCostVnd: 10000000,
    visitNonBhytCostVnd: 0
  }, { evaluationDate: '2026-09-15' });
  assert.equal(h1DuringH2.ok, true);
  assert.equal(h1DuringH2.ruleSetId, 'vn-bhyt-cap-2026-h1');
  assert.equal(h1DuringH2.windowRuleSetId, 'vn-bhyt-cap-2026-h2');
  assert.equal(h1DuringH2.evaluationDate, '2026-09-15');
  assert.equal(h1DuringH2.activeBaseSalaryVnd, 2340000n);
  assert.equal(h1DuringH2.effective2026CapVnd, 14040000n);

  const outOfWindow = computeVnBhytCap({
    evalPeriod: '2026-H1',
    benefitRatePct: '80',
    has5YearsContinuous: '1',
    careRoute: 'in_network',
    priorH1QualifyingCopayVnd: 0,
    priorH2QualifyingCopayVnd: 0,
    visitCoveredCostVnd: 10000000,
    visitNonBhytCostVnd: 0
  }, { evaluationDate: '2027-01-01' });
  assert.equal(outOfWindow.ok, false);
  assert.equal(outOfWindow.reason, 'date-outside-all-rulesets');
});

test('P1-02 & P1-03 & P1-04 regressions: multi-tab V2 conflict, fresh opt-in/clear conflict, file:// share guard, and rollover timer', () => {
  const appSrc = read('app.js');
  // P1-02: createGatedAdapter checks liveV2Res before writing & storage listener checks liveV2Res
  assert.match(appSrc, /const liveV2Res = safeGetStorageItem\(STORAGE_V2_KEY\);[\s\S]*?expectedV2Raw !== null && liveV2Res\.value !== expectedV2Raw/);
  assert.match(appSrc, /res\.reason === 'stale-gen' \|\| res\.reason === 'v2-conflict'/);
  assert.match(appSrc, /addEventListener\('storage',[\s\S]*?STORAGE_V2_KEY[\s\S]*?lastKnownV2Raw !== null && liveV2Res\.value !== lastKnownV2Raw/);
  // P1-03: Fresh opt-in and Clear Saved guard against active sibling generation
  assert.match(appSrc, /liveOptRes\.value === '1' && liveGenRes\.value && liveGenRes\.value !== optInGen/);
  assert.match(appSrc, /liveOptRes\.value === '1' && liveGenRes\.value && liveGenRes\.value !== expectedGen/);
  // P1-04: Midnight rollover interval cleared on pagehide & restarted on pageshow
  assert.match(appSrc, /setInterval\([\s\S]*?todayEvaluationDate\(\)[\s\S]*?lastEvaluatedDate[\s\S]*?60000\)/);
  assert.match(appSrc, /addEventListener\('pagehide',\s*stopDateRolloverWatcher\)/);
  assert.match(appSrc, /addEventListener\('pageshow',/);
  // file:// canonical URL guard in share handler
  assert.match(appSrc, /https:\/\/peterkuo\.github\.io\/vn-bhyt-cap\//);
  assert.match(appSrc, /location\.protocol === 'file:'/);
});

test('P2-01, P2-02 & P2-03 regressions: duplicate hash param rejection, hashchange listener, V2 cross-field corrupt guard, and ARIA roles', () => {
  // P2-01: Duplicate hash parameter keys rejected
  const dupHash = '#s=ep=2026-H2&br=80&y5=1&cr=in_network&h1=0&h2=0&vc=1000000&vc=2000000&vn=0';
  assert.equal(parseScenarioHashStatus(dupHash).status, 'invalid');
  assert.equal(parseScenarioHash(dupHash), null);
  const appSrc = read('app.js');
  assert.match(appSrc, /addEventListener\('hashchange',[\s\S]*?clearAllHistory\(state\)/);

  // P2-02: V2 cross-field contradiction (2026-H1 + priorH2 > 0) rejected instead of silently zeroed
  assert.equal(isValidRuntimeState({
    evalPeriod: '2026-H1',
    benefitRatePct: '80',
    has5YearsContinuous: '1',
    careRoute: 'in_network',
    priorH1QualifyingCopayVnd: 0,
    priorH2QualifyingCopayVnd: 500000,
    visitCoveredCostVnd: 10000000,
    visitNonBhytCostVnd: 0
  }), false);
  assert.match(appSrc, /isValidRuntimeState\(dec\)/);

  // P2-03: Mobile tabs ARIA tablist/tab/aria-selected + Help dialog aria-labelledby
  const html = read('index.html');
  assert.match(html, /class="mobile-tabs"\s+role="tablist"/);
  assert.match(html, /role="tab"\s+aria-selected="true"/);
  assert.match(html, /<dialog id="helpDialog"[^>]*aria-labelledby="helpDialogTitle"/);
});

test('P2-05 regression: statutory 5-year continuity eligibility flag (has5YearsContinuous = 1 vs 0 per 90-day max gap rule) & historical excess handling', () => {
  // Eligible 5-year continuity flag (has5YearsContinuous = '1', e.g., gap <= 90 days) -> 100% exemption triggers above cap
  const eligible5Yr = computeVnBhytCap({
    evalPeriod: '2026-H2',
    benefitRatePct: '80',
    has5YearsContinuous: '1',
    careRoute: 'in_network',
    priorH1QualifyingCopayVnd: 0,
    priorH2QualifyingCopayVnd: 14000000,
    visitCoveredCostVnd: 10000000,
    visitNonBhytCostVnd: 0
  }, { evaluationDate: '2026-09-01' });
  assert.equal(eligible5Yr.ok, true);
  assert.equal(eligible5Yr.activeExemptionStatus, 'EXEMPT_100');
  assert.equal(eligible5Yr.visitCapExemptionSavedVnd, 820000n);
  assert.equal(eligible5Yr.visitPatientPaysVnd, 1180000n);

  // Ineligible 5-year continuity flag (has5YearsContinuous = '0', e.g., gap > 90 days) -> no exemption despite exceeding cap
  const ineligible5Yr = computeVnBhytCap({
    evalPeriod: '2026-H2',
    benefitRatePct: '80',
    has5YearsContinuous: '0',
    careRoute: 'in_network',
    priorH1QualifyingCopayVnd: 0,
    priorH2QualifyingCopayVnd: 14000000,
    visitCoveredCostVnd: 10000000,
    visitNonBhytCostVnd: 0
  }, { evaluationDate: '2026-09-01' });
  assert.equal(ineligible5Yr.ok, true);
  assert.equal(ineligible5Yr.activeExemptionStatus, 'OVER_CAP_NEED_5YR');
  assert.equal(ineligible5Yr.visitCapExemptionSavedVnd, 0n);
  assert.equal(ineligible5Yr.visitPatientPaysVnd, 2000000n);

  // Prior historical excess with has5YearsContinuous = '0' is reported in priorHistoricalExcessVnd without auto-exempting current visit
  const before5Yr = computeVnBhytCap({
    evalPeriod: '2026-H2',
    benefitRatePct: '80',
    has5YearsContinuous: '0',
    careRoute: 'in_network',
    priorH1QualifyingCopayVnd: 0,
    priorH2QualifyingCopayVnd: 16000000,
    visitCoveredCostVnd: 5000000,
    visitNonBhytCostVnd: 0
  }, { evaluationDate: '2026-09-01' });
  assert.equal(before5Yr.ok, true);
  assert.equal(before5Yr.priorHistoricalExcessVnd, 820000n);
  assert.equal(before5Yr.activeExemptionStatus, 'OVER_CAP_NEED_5YR');
  assert.equal(before5Yr.visitCapExemptionSavedVnd, 0n);

  // With has5YearsContinuous = '1', current visit qualifying co-pay is 100% exempted while prior historical excess remains reported separately
  const with5Yr = computeVnBhytCap({
    evalPeriod: '2026-H2',
    benefitRatePct: '80',
    has5YearsContinuous: '1',
    careRoute: 'in_network',
    priorH1QualifyingCopayVnd: 0,
    priorH2QualifyingCopayVnd: 16000000,
    visitCoveredCostVnd: 5000000,
    visitNonBhytCostVnd: 0
  }, { evaluationDate: '2026-09-01' });
  assert.equal(with5Yr.ok, true);
  assert.equal(with5Yr.priorHistoricalExcessVnd, 820000n);
  assert.equal(with5Yr.activeExemptionStatus, 'EXEMPT_100');
  assert.equal(with5Yr.visitCapExemptionSavedVnd, 1000000n);
  assert.equal(with5Yr.visitPatientPaysVnd, 0n);
});
