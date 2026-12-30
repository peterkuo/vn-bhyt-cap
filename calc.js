'use strict';

(() => {
const LAW_META = Object.freeze({
  region: 'VN',
  jurisdiction: 'Vietnam',
  taxYear: 2026,
  effectiveFrom: '2026-01-01',
  effectiveTo: '2026-12-31',
  reviewDue: '2026-12-31',
  authority: 'Quốc hội / Chính phủ / Bộ Y tế / BHXH Việt Nam — Luật BHYT sửa đổi 51/2024/QH15 (Điều 22, Điều 3.5.b), Nghị định 188/2025/NĐ-CP (Điều 17–20, 70), Nghị quyết 261/2025/QH15 (Điều 2.1.a), Nghị định 161/2026/NĐ-CP, Nghị định 73/2024/NĐ-CP, Thông tư 01/2025/TT-BYT, Công văn 2275/BHXH-CSYT & 6872/BYT-BH',
  officialUrl: 'https://vanban.chinhphu.vn/?pageid=27160&docid=212479',
  checkedAt: '2026-12-30',
  timeZone: 'Asia/Ho_Chi_Minh'
});

const RULE_SETS = Object.freeze([
  { id: 'vn-bhyt-cap-2026-h1', from: '2026-01-01', toExclusive: '2026-07-01', period: '2026-H1' },
  { id: 'vn-bhyt-cap-2026-h2', from: '2026-07-01', toExclusive: '2027-01-01', period: '2026-H2' }
]);

const CONSTANTS = Object.freeze({
  BASE_H1: 2340000n,
  CAP_H1: 14040000n,
  THRESH15_H1: 351000n,
  BASE_H2: 2530000n,
  CAP_H2: 15180000n,
  THRESH15_H2: 379500n,
  MAX_PRIOR_COPAY: 500000000n,
  MAX_VISIT_COST: 2000000000n
});

const VALID_EVAL_PERIODS = Object.freeze(['2026-H2', '2026-H1']);
const VALID_BENEFIT_RATES = Object.freeze(['80', '95', '100']);
const VALID_BOOL_FLAGS = Object.freeze(['0', '1']);
const VALID_CARE_ROUTES = Object.freeze([
  'in_network',
  'primary_level',
  'rare_severe_bypass',
  'special_region_inpatient',
  'basic_old_district',
  'basic_outpatient_lt50',
  'basic_outpatient_50_70',
  'basic_inpatient',
  'specialized_old_provincial_outpatient',
  'specialized_old_provincial_inpatient',
  'specialized_inpatient',
  'specialized_outpatient'
]);

const ROUTE_RULES = Object.freeze({
  in_network: { pctH1: 100n, pctH2: 100n, countsH1: true, countsH2: true, primaryExempt: false },
  primary_level: { pctH1: 100n, pctH2: 100n, countsH1: true, countsH2: true, primaryExempt: true },
  rare_severe_bypass: { pctH1: 100n, pctH2: 100n, countsH1: true, countsH2: true, primaryExempt: false },
  special_region_inpatient: { pctH1: 100n, pctH2: 100n, countsH1: true, countsH2: true, primaryExempt: false },
  basic_old_district: { pctH1: 100n, pctH2: 100n, countsH1: true, countsH2: true, primaryExempt: false },
  basic_outpatient_lt50: { pctH1: 100n, pctH2: 100n, countsH1: true, countsH2: true, primaryExempt: false },
  basic_outpatient_50_70: { pctH1: 0n, pctH2: 50n, countsH1: false, countsH2: true, primaryExempt: false },
  basic_inpatient: { pctH1: 100n, pctH2: 100n, countsH1: false, countsH2: false, primaryExempt: false },
  specialized_old_provincial_outpatient: { pctH1: 0n, pctH2: 50n, countsH1: false, countsH2: false, primaryExempt: false },
  specialized_old_provincial_inpatient: { pctH1: 100n, pctH2: 100n, countsH1: false, countsH2: false, primaryExempt: false },
  specialized_inpatient: { pctH1: 40n, pctH2: 40n, countsH1: false, countsH2: false, primaryExempt: false },
  specialized_outpatient: { pctH1: 0n, pctH2: 0n, countsH1: false, countsH2: false, primaryExempt: false }
});

const DEFAULT_STATE = Object.freeze({
  evalPeriod: '2026-H2',
  benefitRatePct: '80',
  has5YearsContinuous: '1',
  careRoute: 'in_network',
  priorH1QualifyingCopayVnd: 0,
  priorH2QualifyingCopayVnd: 10000000,
  visitCoveredCostVnd: 40000000,
  visitNonBhytCostVnd: 0
});

const SCENARIO_PRESETS = Object.freeze({
  crossCapH2: Object.freeze({ ...DEFAULT_STATE }),
  midYearTransition: Object.freeze({
    evalPeriod: '2026-H2',
    benefitRatePct: '80',
    has5YearsContinuous: '1',
    careRoute: 'in_network',
    priorH1QualifyingCopayVnd: 7020000,
    priorH2QualifyingCopayVnd: 0,
    visitCoveredCostVnd: 50000000,
    visitNonBhytCostVnd: 0
  }),
  outpatient50H2: Object.freeze({
    evalPeriod: '2026-H2',
    benefitRatePct: '80',
    has5YearsContinuous: '1',
    careRoute: 'basic_outpatient_50_70',
    priorH1QualifyingCopayVnd: 0,
    priorH2QualifyingCopayVnd: 15000000,
    visitCoveredCostVnd: 4000000,
    visitNonBhytCostVnd: 0
  }),
  specializedInpatient: Object.freeze({
    evalPeriod: '2026-H2',
    benefitRatePct: '80',
    has5YearsContinuous: '1',
    careRoute: 'specialized_inpatient',
    priorH1QualifyingCopayVnd: 0,
    priorH2QualifyingCopayVnd: 15180000,
    visitCoveredCostVnd: 20000000,
    visitNonBhytCostVnd: 1000000
  })
});

function getVietnamTodayIso(now = new Date()) {
  try {
    const parts = new Intl.DateTimeFormat('en-CA', {
      timeZone: 'Asia/Ho_Chi_Minh',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit'
    }).formatToParts(now);
    const y = parts.find(p => p.type === 'year')?.value;
    const m = parts.find(p => p.type === 'month')?.value;
    const d = parts.find(p => p.type === 'day')?.value;
    if (y && m && d) return `${y}-${m}-${d}`;
  } catch { /* fallback below */ }
  const utc = now.getTime() + 7 * 3600 * 1000;
  return new Date(utc).toISOString().slice(0, 10);
}

function isLawReviewDue(todayIso = getVietnamTodayIso()) {
  return String(todayIso) > LAW_META.reviewDue;
}

function isValidIsoDate(str) {
  if (typeof str !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(str)) return false;
  const [y, m, d] = str.split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d));
  return dt.getUTCFullYear() === y && dt.getUTCMonth() === m - 1 && dt.getUTCDate() === d;
}

function resolveRuleSet(evaluationDate) {
  const dateStr = evaluationDate || getVietnamTodayIso();
  if (!isValidIsoDate(dateStr)) return { ok: false, reason: 'invalid-date' };
  for (const rs of RULE_SETS) {
    if (dateStr >= rs.from && dateStr < rs.toExclusive) {
      return { ok: true, ruleSet: rs, evaluationDate: dateStr };
    }
  }
  return { ok: false, reason: 'date-outside-all-rulesets' };
}

function roundHalfUpVnd(num, den) {
  if (den <= 0n) throw new RangeError('Denominator must be > 0');
  if (num < 0n) throw new RangeError('Numerator must be >= 0');
  return (num * 2n + den) / (den * 2n);
}

function parseVndStrict(raw, { min = 0n, max = CONSTANTS.MAX_VISIT_COST } = {}) {
  if (typeof raw === 'bigint') {
    if (raw < min || raw > max) return { ok: false, reason: 'out-of-range' };
    return { ok: true, value: raw };
  }
  if (typeof raw === 'number') {
    if (!Number.isFinite(raw) || !Number.isInteger(raw)) return { ok: false, reason: 'invalid-integer' };
    const b = BigInt(raw);
    if (b < min || b > max) return { ok: false, reason: 'out-of-range' };
    return { ok: true, value: b };
  }
  const s = String(raw ?? '').trim();
  if (!s) return { ok: false, reason: 'empty' };
  if (/^-/.test(s)) return { ok: false, reason: 'negative' };
  if (!/^\d+$/.test(s)) return { ok: false, reason: 'invalid-integer' };
  const b = BigInt(s);
  if (b < min || b > max) return { ok: false, reason: 'out-of-range' };
  return { ok: true, value: b };
}

function fmtVnd(amount, lang = 'vi') {
  const b = typeof amount === 'bigint' ? amount : BigInt(Math.round(Number(amount || 0)));
  const neg = b < 0n;
  const abs = neg ? -b : b;
  const sep = lang === 'en' ? ',' : '.';
  const digits = abs.toString().replace(/\B(?=(\d{3})+(?!\d))/g, sep);
  const suffix = lang === 'en' ? ' VND' : ' ₫';
  return (neg ? '-' : '') + digits + suffix;
}

function fmtVndPlain(amount) {
  const b = typeof amount === 'bigint' ? amount : BigInt(Math.round(Number(amount || 0)));
  return b.toString();
}

function normalizeStateRuntime(input) {
  const src = input && typeof input === 'object' ? input : {};
  const evalPeriod = VALID_EVAL_PERIODS.includes(src.evalPeriod) ? src.evalPeriod : DEFAULT_STATE.evalPeriod;
  const benefitRatePct = VALID_BENEFIT_RATES.includes(String(src.benefitRatePct)) ? String(src.benefitRatePct) : DEFAULT_STATE.benefitRatePct;
  const has5YearsContinuous = VALID_BOOL_FLAGS.includes(String(src.has5YearsContinuous)) ? String(src.has5YearsContinuous) : DEFAULT_STATE.has5YearsContinuous;
  const careRoute = VALID_CARE_ROUTES.includes(src.careRoute) ? src.careRoute : DEFAULT_STATE.careRoute;
  const p1 = parseVndStrict(src.priorH1QualifyingCopayVnd, { min: 0n, max: CONSTANTS.MAX_PRIOR_COPAY });
  const p2 = parseVndStrict(src.priorH2QualifyingCopayVnd, { min: 0n, max: CONSTANTS.MAX_PRIOR_COPAY });
  const vc = parseVndStrict(src.visitCoveredCostVnd, { min: 0n, max: CONSTANTS.MAX_VISIT_COST });
  const vn = parseVndStrict(src.visitNonBhytCostVnd, { min: 0n, max: CONSTANTS.MAX_VISIT_COST });
  return {
    evalPeriod,
    benefitRatePct,
    has5YearsContinuous,
    careRoute,
    priorH1QualifyingCopayVnd: p1.ok ? Number(p1.value) : DEFAULT_STATE.priorH1QualifyingCopayVnd,
    priorH2QualifyingCopayVnd: evalPeriod === '2026-H1' ? 0 : (p2.ok ? Number(p2.value) : DEFAULT_STATE.priorH2QualifyingCopayVnd),
    visitCoveredCostVnd: vc.ok ? Number(vc.value) : DEFAULT_STATE.visitCoveredCostVnd,
    visitNonBhytCostVnd: vn.ok ? Number(vn.value) : DEFAULT_STATE.visitNonBhytCostVnd
  };
}

function encodeScenarioHash(st) {
  const s = normalizeStateRuntime(st);
  const p = new URLSearchParams();
  p.set('ep', s.evalPeriod);
  p.set('br', s.benefitRatePct);
  p.set('y5', s.has5YearsContinuous);
  p.set('cr', s.careRoute);
  p.set('h1', String(s.priorH1QualifyingCopayVnd));
  if (s.evalPeriod === '2026-H2') {
    p.set('h2', String(s.priorH2QualifyingCopayVnd));
  }
  p.set('vc', String(s.visitCoveredCostVnd));
  p.set('vn', String(s.visitNonBhytCostVnd));
  return '#s=' + p.toString();
}

function parseScenarioHashStatus(hashStr) {
  const raw = String(hashStr || '').trim();
  if (!raw || raw === '#') return { status: 'empty', state: null };
  if (!raw.startsWith('#s=')) return { status: 'invalid', state: null };
  const qs = raw.slice(3);
  if (!qs) return { status: 'invalid', state: null };
  const p = new URLSearchParams(qs);
  const allowed = new Set(['ep', 'br', 'y5', 'cr', 'h1', 'h2', 'vc', 'vn']);
  const seen = new Set();
  for (const k of p.keys()) {
    if (!allowed.has(k) || seen.has(k)) return { status: 'invalid', state: null };
    seen.add(k);
  }
  const ep = p.get('ep');
  const br = p.get('br');
  const y5 = p.get('y5');
  const cr = p.get('cr');
  if (!VALID_EVAL_PERIODS.includes(ep) || !VALID_BENEFIT_RATES.includes(br) || !VALID_BOOL_FLAGS.includes(y5) || !VALID_CARE_ROUTES.includes(cr)) {
    return { status: 'invalid', state: null };
  }
  const h1 = parseVndStrict(p.get('h1'), { min: 0n, max: CONSTANTS.MAX_PRIOR_COPAY });
  const h2Raw = ep === '2026-H1' ? (p.has('h2') ? p.get('h2') : '0') : p.get('h2');
  const h2 = parseVndStrict(h2Raw, { min: 0n, max: CONSTANTS.MAX_PRIOR_COPAY });
  const vc = parseVndStrict(p.get('vc'), { min: 0n, max: CONSTANTS.MAX_VISIT_COST });
  const vn = parseVndStrict(p.get('vn'), { min: 0n, max: CONSTANTS.MAX_VISIT_COST });
  if (!h1.ok || !h2.ok || !vc.ok || !vn.ok) return { status: 'invalid', state: null };
  if (ep === '2026-H1' && h2.value > 0n) return { status: 'invalid', state: null };
  return {
    status: 'ok',
    state: {
      evalPeriod: ep,
      benefitRatePct: br,
      has5YearsContinuous: y5,
      careRoute: cr,
      priorH1QualifyingCopayVnd: Number(h1.value),
      priorH2QualifyingCopayVnd: ep === '2026-H1' ? 0 : Number(h2.value),
      visitCoveredCostVnd: Number(vc.value),
      visitNonBhytCostVnd: Number(vn.value)
    }
  };
}

function parseScenarioHash(hashStr) {
  const res = parseScenarioHashStatus(hashStr);
  return res.status === 'ok' ? res.state : null;
}

function isValidRuntimeState(obj) {
  if (!obj || typeof obj !== 'object') return false;
  if (!VALID_EVAL_PERIODS.includes(obj.evalPeriod)) return false;
  if (!VALID_BENEFIT_RATES.includes(String(obj.benefitRatePct))) return false;
  if (!VALID_BOOL_FLAGS.includes(String(obj.has5YearsContinuous))) return false;
  if (!VALID_CARE_ROUTES.includes(obj.careRoute)) return false;
  const p1 = parseVndStrict(obj.priorH1QualifyingCopayVnd, { min: 0n, max: CONSTANTS.MAX_PRIOR_COPAY });
  const p2 = parseVndStrict(obj.priorH2QualifyingCopayVnd, { min: 0n, max: CONSTANTS.MAX_PRIOR_COPAY });
  const vc = parseVndStrict(obj.visitCoveredCostVnd, { min: 0n, max: CONSTANTS.MAX_VISIT_COST });
  const vn = parseVndStrict(obj.visitNonBhytCostVnd, { min: 0n, max: CONSTANTS.MAX_VISIT_COST });
  if (!p1.ok || !p2.ok || !vc.ok || !vn.ok) return false;
  if (obj.evalPeriod === '2026-H1' && p2.value > 0n) return false;
  return true;
}

function computeVnBhytCap(rawInput, opts = {}) {
  const dateRes = resolveRuleSet(opts.evaluationDate || getVietnamTodayIso());
  if (!dateRes.ok) {
    return { ok: false, actionsAllowed: false, reason: dateRes.reason, errorField: null };
  }

  const input = { ...DEFAULT_STATE, ...(rawInput || {}) };
  const evalPeriod = String(input.evalPeriod ?? '');
  if (!VALID_EVAL_PERIODS.includes(evalPeriod)) {
    return { ok: false, actionsAllowed: false, reason: 'invalid-eval-period', errorField: 'evalPeriod' };
  }
  const benefitRateStr = String(input.benefitRatePct ?? '');
  if (!VALID_BENEFIT_RATES.includes(benefitRateStr)) {
    return { ok: false, actionsAllowed: false, reason: 'invalid-benefit-rate', errorField: 'benefitRatePct' };
  }
  const has5Str = String(input.has5YearsContinuous ?? '');
  if (!VALID_BOOL_FLAGS.includes(has5Str)) {
    return { ok: false, actionsAllowed: false, reason: 'invalid-5yr-flag', errorField: 'has5YearsContinuous' };
  }
  const careRoute = String(input.careRoute ?? '');
  if (!VALID_CARE_ROUTES.includes(careRoute)) {
    return { ok: false, actionsAllowed: false, reason: 'invalid-care-route', errorField: 'careRoute' };
  }

  const h1Res = parseVndStrict(input.priorH1QualifyingCopayVnd, { min: 0n, max: CONSTANTS.MAX_PRIOR_COPAY });
  if (!h1Res.ok) {
    return { ok: false, actionsAllowed: false, reason: `invalid-h1-copay:${h1Res.reason}`, errorField: 'priorH1QualifyingCopayVnd' };
  }
  const h2Res = parseVndStrict(input.priorH2QualifyingCopayVnd, { min: 0n, max: CONSTANTS.MAX_PRIOR_COPAY });
  if (!h2Res.ok) {
    return { ok: false, actionsAllowed: false, reason: `invalid-h2-copay:${h2Res.reason}`, errorField: 'priorH2QualifyingCopayVnd' };
  }
  const vcRes = parseVndStrict(input.visitCoveredCostVnd, { min: 0n, max: CONSTANTS.MAX_VISIT_COST });
  if (!vcRes.ok) {
    return { ok: false, actionsAllowed: false, reason: `invalid-visit-covered:${vcRes.reason}`, errorField: 'visitCoveredCostVnd' };
  }
  const vnRes = parseVndStrict(input.visitNonBhytCostVnd, { min: 0n, max: CONSTANTS.MAX_VISIT_COST });
  if (!vnRes.ok) {
    return { ok: false, actionsAllowed: false, reason: `invalid-visit-nonbhyt:${vnRes.reason}`, errorField: 'visitNonBhytCostVnd' };
  }

  const C_H1 = h1Res.value;
  const C_H2_prior = h2Res.value;
  const visitCoveredCostVnd = vcRes.value;
  const visitNonBhytCostVnd = vnRes.value;

  // Cross-field contradiction guard: H2 prior co-pay forbidden in H1
  if (evalPeriod === '2026-H1' && C_H2_prior > 0n) {
    return { ok: false, actionsAllowed: false, reason: 'h2-copay-in-h1', errorField: 'priorH2QualifyingCopayVnd' };
  }

  const isH2 = evalPeriod === '2026-H2';
  const has5YearsContinuous = has5Str === '1';
  const benefitRatePct = BigInt(benefitRateStr);
  const routeRule = ROUTE_RULES[careRoute];
  const routePct = isH2 ? routeRule.pctH2 : routeRule.pctH1;
  const routeCountsTowardCap = isH2 ? routeRule.countsH2 : routeRule.countsH1;

  // Step 2: Period Parameters & Điều 18.2.c Mid-Year Transition
  let activeBaseSalaryVnd;
  let singleVisit15PctThresholdVnd;
  let h2RequiredCopayVnd;
  let effective2026CapVnd;
  let remainingCapBeforeVisitVnd;
  let priorHistoricalExcessVnd;
  let midYearTransitionApplied = false;

  if (!isH2) {
    activeBaseSalaryVnd = CONSTANTS.BASE_H1;
    singleVisit15PctThresholdVnd = CONSTANTS.THRESH15_H1;
    h2RequiredCopayVnd = 0n;
    effective2026CapVnd = CONSTANTS.CAP_H1;
    remainingCapBeforeVisitVnd = C_H1 >= CONSTANTS.CAP_H1 ? 0n : (CONSTANTS.CAP_H1 - C_H1);
    priorHistoricalExcessVnd = C_H1 > CONSTANTS.CAP_H1 ? (C_H1 - CONSTANTS.CAP_H1) : 0n;
  } else {
    activeBaseSalaryVnd = CONSTANTS.BASE_H2;
    singleVisit15PctThresholdVnd = CONSTANTS.THRESH15_H2;
    if (C_H1 >= CONSTANTS.CAP_H1) {
      // Điều 18.2.c para 2: already met/exceeded 6x old base salary in H1
      h2RequiredCopayVnd = 0n;
      effective2026CapVnd = CONSTANTS.CAP_H1;
      remainingCapBeforeVisitVnd = 0n;
      priorHistoricalExcessVnd = (C_H1 - CONSTANTS.CAP_H1) + C_H2_prior;
    } else {
      midYearTransitionApplied = C_H1 > 0n;
      h2RequiredCopayVnd = roundHalfUpVnd((CONSTANTS.CAP_H1 - C_H1) * CONSTANTS.BASE_H2, CONSTANTS.BASE_H1);
      effective2026CapVnd = C_H1 + h2RequiredCopayVnd;
      remainingCapBeforeVisitVnd = C_H2_prior >= h2RequiredCopayVnd ? 0n : (h2RequiredCopayVnd - C_H2_prior);
      priorHistoricalExcessVnd = C_H2_prior > h2RequiredCopayVnd ? (C_H2_prior - h2RequiredCopayVnd) : 0n;
    }
  }

  // Step 3: Current Visit BHYT Benefit & Statutory Co-Payment
  const isSmallVisitExempt = visitCoveredCostVnd > 0n && visitCoveredCostVnd < singleVisit15PctThresholdVnd && routePct > 0n;
  const isPrimaryExempt = routeRule.primaryExempt;
  const baseBenefitRatePct = (isSmallVisitExempt || isPrimaryExempt) ? 100n : benefitRatePct;

  const bhytEligibleBaseVnd = roundHalfUpVnd(visitCoveredCostVnd * routePct, 100n);
  const outOfNetworkPenaltyVnd = visitCoveredCostVnd - bhytEligibleBaseVnd;

  const visitPreCapBhytPaysVnd = roundHalfUpVnd(bhytEligibleBaseVnd * baseBenefitRatePct, 100n);
  const visitPreCapStatutoryCopayVnd = bhytEligibleBaseVnd - visitPreCapBhytPaysVnd;

  // Step 4: 5-Year Continuous Cap Application, Strict '>' Trigger & Actual Paid Cumulative
  const visitQualifyingCopayPreCapVnd = routeCountsTowardCap ? visitPreCapStatutoryCopayVnd : 0n;
  const nonQualifyingCopayVnd = routeCountsTowardCap ? 0n : visitPreCapStatutoryCopayVnd;

  let visitCapExemptionSavedVnd = 0n;
  let visitActualQualifyingCopayVnd = visitQualifyingCopayPreCapVnd;
  if (has5YearsContinuous && routeCountsTowardCap) {
    visitCapExemptionSavedVnd = visitQualifyingCopayPreCapVnd > remainingCapBeforeVisitVnd
      ? (visitQualifyingCopayPreCapVnd - remainingCapBeforeVisitVnd)
      : 0n;
    visitActualQualifyingCopayVnd = visitQualifyingCopayPreCapVnd - visitCapExemptionSavedVnd;
  }

  const visitBhytPaysVnd = visitPreCapBhytPaysVnd + visitCapExemptionSavedVnd;
  const visitPatientPaysVnd = visitActualQualifyingCopayVnd + nonQualifyingCopayVnd + outOfNetworkPenaltyVnd + visitNonBhytCostVnd;

  const totalPaidQualifyingCopayAfterVisitVnd = C_H1 + C_H2_prior + visitActualQualifyingCopayVnd;
  const totalPreCapQualifyingCopayAfterVisitVnd = C_H1 + C_H2_prior + visitQualifyingCopayPreCapVnd;
  const remainingCapAfterVisitVnd = visitQualifyingCopayPreCapVnd >= remainingCapBeforeVisitVnd
    ? 0n
    : (remainingCapBeforeVisitVnd - visitQualifyingCopayPreCapVnd);

  const strictlyExceededCap = priorHistoricalExcessVnd > 0n || visitQualifyingCopayPreCapVnd > remainingCapBeforeVisitVnd;
  const atExactThreshold = !strictlyExceededCap && remainingCapAfterVisitVnd === 0n;

  let activeExemptionStatus = 'ACCUMULATING';
  if (strictlyExceededCap) {
    activeExemptionStatus = has5YearsContinuous ? 'EXEMPT_100' : 'OVER_CAP_NEED_5YR';
  } else if (atExactThreshold) {
    activeExemptionStatus = 'AT_THRESHOLD';
  }

  const periodRuleSet = RULE_SETS.find(rs => rs.period === evalPeriod);
  const activeRuleSetId = periodRuleSet ? periodRuleSet.id : dateRes.ruleSet.id;

  return {
    ok: true,
    actionsAllowed: true,
    reason: null,
    errorField: null,
    ruleSetId: activeRuleSetId,
    windowRuleSetId: dateRes.ruleSet.id,
    evaluationDate: dateRes.evaluationDate,
    evalPeriod,
    benefitRatePct: benefitRateStr,
    has5YearsContinuous,
    careRoute,
    activeBaseSalaryVnd,
    singleVisit15PctThresholdVnd,
    h2RequiredCopayVnd,
    effective2026CapVnd,
    midYearTransitionApplied,
    remainingCapBeforeVisitVnd,
    priorHistoricalExcessVnd,
    routePct,
    routeCountsTowardCap,
    isSmallVisitExempt,
    isPrimaryExempt,
    baseBenefitRatePct,
    bhytEligibleBaseVnd,
    outOfNetworkPenaltyVnd,
    visitPreCapBhytPaysVnd,
    visitPreCapStatutoryCopayVnd,
    visitQualifyingCopayPreCapVnd,
    nonQualifyingCopayVnd,
    visitCapExemptionSavedVnd,
    visitActualQualifyingCopayVnd,
    visitBhytPaysVnd,
    visitPatientPaysVnd,
    totalVisitBillVnd: visitCoveredCostVnd + visitNonBhytCostVnd,
    totalPaidQualifyingCopayAfterVisitVnd,
    totalPreCapQualifyingCopayAfterVisitVnd,
    remainingCapAfterVisitVnd,
    strictlyExceededCap,
    atExactThreshold,
    activeExemptionStatus
  };
}

function evaluateRuntimeWithDrafts(state, drafts, opts = {}) {
  const merged = { ...state };
  if (drafts && typeof drafts === 'object') {
    for (const [k, v] of Object.entries(drafts)) {
      merged[k] = v;
    }
  }
  return computeVnBhytCap(merged, opts);
}

const api = {
  LAW_META,
  RULE_SETS,
  CONSTANTS,
  VALID_EVAL_PERIODS,
  VALID_BENEFIT_RATES,
  VALID_BOOL_FLAGS,
  VALID_CARE_ROUTES,
  ROUTE_RULES,
  DEFAULT_STATE,
  SCENARIO_PRESETS,
  getVietnamTodayIso,
  isLawReviewDue,
  resolveRuleSet,
  roundHalfUpVnd,
  parseVndStrict,
  fmtVnd,
  fmtVndPlain,
  normalizeStateRuntime,
  isValidRuntimeState,
  encodeScenarioHash,
  parseScenarioHash,
  parseScenarioHashStatus,
  computeVnBhytCap,
  evaluateRuntimeWithDrafts
};

if (typeof module !== 'undefined' && module.exports) {
  module.exports = api;
} else if (typeof window !== 'undefined') {
  window.VnBhytCapCalc = api;
}
})();
