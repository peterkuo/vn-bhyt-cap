'use strict';

(() => {
const isNodeCjs = typeof module !== 'undefined' && typeof require === 'function';
const calcMod = isNodeCjs
  ? require('./calc.js')
  : (typeof VnBhytCapCalc !== 'undefined' ? VnBhytCapCalc : null);
const CK = isNodeCjs
  ? require('./calc-kit.js')
  : (typeof CalculatorKit !== 'undefined' ? CalculatorKit : null);

if (!calcMod || !CK) {
  throw new Error('VnBhytCapCalc (calc.js) and CalculatorKit (calc-kit.js) must be loaded before app.js');
}

const {
  LAW_META,
  getVietnamTodayIso,
  isLawReviewDue,
  VALID_EVAL_PERIODS,
  VALID_BENEFIT_RATES,
  VALID_BOOL_FLAGS,
  VALID_CARE_ROUTES,
  DEFAULT_STATE,
  SCENARIO_PRESETS,
  fmtVnd,
  fmtVndPlain,
  parseVndStrict,
  normalizeStateRuntime,
  isValidRuntimeState,
  encodeScenarioHash,
  parseScenarioHash,
  parseScenarioHashStatus,
  computeVnBhytCap,
  evaluateRuntimeWithDrafts
} = calcMod;

if (typeof document !== 'undefined') {
  const el = id => document.getElementById(id);

  const OPTIN_KEY = 'vn-bhyt-cap.storageOptIn';
  const OPTIN_GEN_KEY = 'vn-bhyt-cap.storageOptInGen';
  const STORAGE_V2_KEY = 'vn-bhyt-cap.state.v2';
  const STORAGE_V1_KEY = 'vn-bhyt-cap.state.v1';
  const STORAGE_MIRROR_KEY = 'vn-bhyt-cap.state.v2.mirror';
  const LANG_KEY = 'vn-bhyt-cap.language';

  const DERIVED_OUTPUT_IDS = Object.freeze([
    'heroTotalOut', 'heroSubOut',
    'barBhytVal', 'barPatientVal', 'barSavedVal', 'barRemainVal',
    'capOut', 'capSub',
    'paidCumOut', 'paidCumSub',
    'savedOut', 'savedSub',
    'remainOut', 'remainSub',
    'rowBaseOut', 'rowRouteOut', 'rowPreCapOut', 'rowPenaltyOut', 'rowNonBhytOut', 'rowHistExcessOut',
    'traceRuleVal'
  ]);

  const stateSchema = CK.createStrictStateSchema({
    evalPeriod: { type: 'enum', options: [...VALID_EVAL_PERIODS], default: DEFAULT_STATE.evalPeriod },
    benefitRatePct: { type: 'enum', options: [...VALID_BENEFIT_RATES], default: DEFAULT_STATE.benefitRatePct },
    has5YearsContinuous: { type: 'enum', options: [...VALID_BOOL_FLAGS], default: DEFAULT_STATE.has5YearsContinuous },
    careRoute: { type: 'enum', options: [...VALID_CARE_ROUTES], default: DEFAULT_STATE.careRoute },
    priorH1QualifyingCopayVnd: { type: 'int', min: 0, max: 500000000, default: DEFAULT_STATE.priorH1QualifyingCopayVnd, v2String: true },
    priorH2QualifyingCopayVnd: { type: 'int', min: 0, max: 500000000, default: DEFAULT_STATE.priorH2QualifyingCopayVnd, v2String: true },
    visitCoveredCostVnd: { type: 'int', min: 0, max: 2000000000, default: DEFAULT_STATE.visitCoveredCostVnd, v2String: true },
    visitNonBhytCostVnd: { type: 'int', min: 0, max: 2000000000, default: DEFAULT_STATE.visitNonBhytCostVnd, v2String: true }
  });

  let currentLang = typeof detectLanguage === 'function'
    ? detectLanguage(typeof navigator !== 'undefined' ? (navigator.languages || [navigator.language]) : ['vi'])
    : 'vi';
  let storageOptIn = false;
  let optInGen = null;
  let lastKnownV2Raw = null;
  let storageCorruptError = false;
  let corruptSeenGen = null;
  let storageBannerMode = 'none'; // 'none' | 'corrupt' | 'conflict'
  let shareIncludeScenario = false;
  let state = { ...DEFAULT_STATE };
  let drafts = {};
  let editingDomId = null;
  let activeHashError = null;
  let lastValidResult = null;
  let lastEvaluatedDate = null;
  let dateRolloverTimer = null;
  let toastUndoSnapshot = null;
  let toastTimer = null;

  function todayEvaluationDate() {
    return getVietnamTodayIso();
  }

  function t(key) {
    const dict = (typeof messages !== 'undefined' && (messages[currentLang] || messages.vi)) || {};
    return dict[key] ?? key;
  }

  function applyLocaleTexts() {
    document.documentElement.lang = currentLang;
    for (const node of document.querySelectorAll('[data-text]')) {
      const k = node.getAttribute('data-text');
      if (k) node.textContent = t(k);
    }
    for (const node of document.querySelectorAll('[data-aria-label]')) {
      const k = node.getAttribute('data-aria-label');
      if (k) node.setAttribute('aria-label', t(k));
    }
    if (storageBannerMode !== 'none') updateStorageBanner(storageBannerMode);
  }

  // Guardrail #4: safeGetStorageItem(key) returning { ok, value }
  function safeGetStorageItem(key) {
    try {
      return { ok: true, value: localStorage.getItem(key) };
    } catch {
      return { ok: false, value: null };
    }
  }

  function newGenToken() {
    if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
      return crypto.randomUUID();
    }
    if (typeof crypto !== 'undefined' && typeof crypto.getRandomValues === 'function') {
      const b = new Uint8Array(16);
      crypto.getRandomValues(b);
      b[6] = (b[6] & 0x0f) | 0x40;
      b[8] = (b[8] & 0x3f) | 0x80;
      const hex = [...b].map(x => x.toString(16).padStart(2, '0')).join('');
      return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(16, 20)}-${hex.slice(20)}`;
    }
    return '00000000-0000-4000-8000-000000000000';
  }

  function updateStorageBanner(mode) {
    storageBannerMode = mode;
    const banner = el('storageBanner');
    const txt = el('storageBannerText');
    const btn = el('recoverStorageBtn');
    if (!banner) return;
    if (mode === 'none') {
      banner.hidden = true;
      return;
    }
    if (mode === 'corrupt') {
      if (txt) txt.textContent = t('storageRecoveryMsg');
      if (btn) btn.textContent = t('storageRecoverBtn');
      banner.hidden = false;
    } else if (mode === 'conflict') {
      if (txt) txt.textContent = t('storageConflictMsg');
      if (btn) btn.textContent = t('storageDismissBtn');
      banner.hidden = false;
    }
  }

  // Guardrail #5: Fail-Fast clearAllAppStorage() — delete data keys FIRST; if ANY fails, abort BEFORE deleting OPTIN keys!
  function clearAllAppStorage() {
    for (const k of [STORAGE_V2_KEY, STORAGE_V1_KEY, STORAGE_MIRROR_KEY, LANG_KEY]) {
      try {
        localStorage.removeItem(k);
      } catch {
        return false;
      }
    }
    for (const k of [OPTIN_KEY, OPTIN_GEN_KEY]) {
      try {
        localStorage.removeItem(k);
      } catch {
        return false;
      }
    }
    return true;
  }

  function createGatedAdapter(ctrlGen, expectedV2Raw = null) {
    return {
      writeV2(v2Obj) {
        if (!ctrlGen) return { ok: false, reason: 'no-gen', raw: null };
        const liveOptRes = safeGetStorageItem(OPTIN_KEY);
        const liveGenRes = safeGetStorageItem(OPTIN_GEN_KEY);
        if (!liveOptRes.ok || !liveGenRes.ok) {
          return { ok: false, reason: 'storage-read-error', raw: null };
        }
        if (liveOptRes.value !== '1' || liveGenRes.value !== ctrlGen) {
          return { ok: false, reason: 'stale-gen', raw: null };
        }
        const liveV2Res = safeGetStorageItem(STORAGE_V2_KEY);
        if (!liveV2Res.ok) {
          return { ok: false, reason: 'storage-read-error', raw: null };
        }
        if (expectedV2Raw !== null && liveV2Res.value !== expectedV2Raw) {
          return { ok: false, reason: 'v2-conflict', raw: null };
        }
        try {
          const raw = JSON.stringify(v2Obj);
          localStorage.setItem(STORAGE_V2_KEY, raw);
          return { ok: true, reason: null, raw };
        } catch (err) {
          return { ok: false, reason: 'quota-error', err, raw: null };
        }
      }
    };
  }

  let historyStack = null;

  function syncUndoButtons() {
    if (!historyStack) return;
    if (el('undoStepBtn')) el('undoStepBtn').disabled = !historyStack.canUndo();
    if (el('redoStepBtn')) el('redoStepBtn').disabled = !historyStack.canRedo();
  }

  function clearAllHistory(cleanState = state) {
    toastUndoSnapshot = null;
    if (el('undoBtn')) el('undoBtn').hidden = true;
    if (historyStack) historyStack.clear({ state: { ...cleanState }, drafts: {} });
    syncUndoButtons();
  }

  function handleCrossTabRevoke() {
    storageOptIn = false;
    optInGen = null;
    lastKnownV2Raw = null;
    if (el('saveLocalBtn')) el('saveLocalBtn').setAttribute('aria-pressed', 'false');
    clearAllHistory(state);
    updateStorageBanner('conflict');
  }

  function saveStateIfOptIn() {
    if (!storageOptIn || !optInGen || !lastValidResult || !lastValidResult.ok || activeHashError || storageCorruptError || Object.keys(drafts).length > 0) return true;
    const adapter = createGatedAdapter(optInGen, lastKnownV2Raw);
    const res = adapter.writeV2(stateSchema.runtimeToV2(state));
    if (!res.ok && (res.reason === 'stale-gen' || res.reason === 'v2-conflict')) {
      handleCrossTabRevoke();
      return false;
    }
    if (!res.ok) {
      storageOptIn = false;
      // Keep optInGen & lastKnownV2Raw intact so Clear Saved or owned retry works cleanly
      if (el('saveLocalBtn')) el('saveLocalBtn').setAttribute('aria-pressed', 'false');
      showToast(t('toastSaveFailed'));
      return false;
    }
    lastKnownV2Raw = res.raw;
    return true;
  }

  function loadInitialStorageAndHash() {
    const optRes = safeGetStorageItem(OPTIN_KEY);
    if (!optRes.ok) {
      storageCorruptError = true;
      corruptSeenGen = null;
      updateStorageBanner('corrupt');
    } else if (optRes.value === '1') {
      const genRes = safeGetStorageItem(OPTIN_GEN_KEY);
      const bootGen = genRes.ok ? genRes.value : null;
      storageOptIn = true;
      optInGen = bootGen || newGenToken();

      const langRes = safeGetStorageItem(LANG_KEY);
      if (langRes.ok && (langRes.value === 'vi' || langRes.value === 'en')) {
        currentLang = langRes.value;
      }

      const rawRes = safeGetStorageItem(STORAGE_V2_KEY);
      if (!rawRes.ok) {
        storageCorruptError = true;
        corruptSeenGen = bootGen;
        updateStorageBanner('corrupt');
      } else if (rawRes.value) {
        try {
          const parsed = JSON.parse(rawRes.value);
          const dec = stateSchema.v2ToRuntime(parsed);
          if (dec && typeof dec === 'object' && isValidRuntimeState(dec)) {
            state = normalizeStateRuntime(dec);
            lastKnownV2Raw = rawRes.value;
          } else {
            storageCorruptError = true;
            corruptSeenGen = bootGen;
            updateStorageBanner('corrupt');
          }
        } catch {
          storageCorruptError = true;
          corruptSeenGen = bootGen;
          updateStorageBanner('corrupt');
        }
      }
      if (!bootGen && !storageCorruptError) {
        try {
          localStorage.setItem(OPTIN_GEN_KEY, optInGen);
        } catch {
          storageOptIn = false;
        }
      }
    }

    if (typeof location !== 'undefined' && location.hash) {
      const hRes = parseScenarioHashStatus(location.hash);
      if (hRes.status === 'ok') {
        state = normalizeStateRuntime(hRes.state);
      } else if (hRes.status === 'invalid') {
        state = { ...DEFAULT_STATE };
        activeHashError = 'invalid-hash';
      }
    }
  }

  function showToast(msg, { allowUndo = false } = {}) {
    const toast = el('toast');
    const txt = el('toastText');
    const undoBtn = el('undoBtn');
    if (!toast || !txt) return;
    txt.textContent = msg;
    if (undoBtn) undoBtn.hidden = !allowUndo;
    toast.classList.add('show');
    if (typeof toast.showPopover === 'function') {
      try { toast.showPopover(); } catch { /* ignore */ }
    }
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove('show');
      if (typeof toast.hidePopover === 'function') {
        try { toast.hidePopover(); } catch { /* ignore */ }
      }
    }, allowUndo ? 5000 : 2800);
  }

  function syncInputsFromState() {
    const setVal = (id, v) => {
      const node = el(id);
      if (!node || editingDomId === id) return;
      node.value = String(v);
    };
    setVal('evalPeriodIn', state.evalPeriod);
    setVal('benefitRatePctIn', state.benefitRatePct);
    setVal('has5YearsContinuousIn', state.has5YearsContinuous);
    setVal('careRouteIn', state.careRoute);
    setVal('priorH1QualifyingCopayIn', drafts.priorH1QualifyingCopayVnd ?? fmtVndPlain(state.priorH1QualifyingCopayVnd));
    setVal('priorH2QualifyingCopayIn', drafts.priorH2QualifyingCopayVnd ?? fmtVndPlain(state.priorH2QualifyingCopayVnd));
    setVal('visitCoveredCostIn', drafts.visitCoveredCostVnd ?? fmtVndPlain(state.visitCoveredCostVnd));
    setVal('visitNonBhytCostIn', drafts.visitNonBhytCostVnd ?? fmtVndPlain(state.visitNonBhytCostVnd));

    const syncPrintSelect = (selId, outId) => {
      const sel = el(selId);
      const out = el(outId);
      if (!sel || !out) return;
      const opt = sel.options && sel.selectedIndex >= 0 ? sel.options[sel.selectedIndex] : null;
      out.textContent = opt ? opt.textContent : sel.value;
    };
    syncPrintSelect('evalPeriodIn', 'evalPeriodPrintVal');
    syncPrintSelect('benefitRatePctIn', 'benefitRatePctPrintVal');
    syncPrintSelect('has5YearsContinuousIn', 'has5YearsContinuousPrintVal');
    syncPrintSelect('careRouteIn', 'careRoutePrintVal');

    const h2Field = el('priorH2Field');
    if (h2Field) h2Field.hidden = (state.evalPeriod === '2026-H1');

    if (el('saveLocalBtn')) el('saveLocalBtn').setAttribute('aria-pressed', storageOptIn ? 'true' : 'false');
    if (el('shareIncludeScenarioBtn')) el('shareIncludeScenarioBtn').setAttribute('aria-pressed', shareIncludeScenario ? 'true' : 'false');
  }

  function setActionButtonsEnabled(enabled) {
    for (const id of ['copySummaryBtn', 'exportCsvBtn', 'printBtn', 'shareBtn']) {
      const btn = el(id);
      if (btn) btn.disabled = !enabled;
    }
  }

  function retractDerivedOutputs(errText) {
    for (const id of DERIVED_OUTPUT_IDS) {
      const node = el(id);
      if (node) node.textContent = '—';
    }
    for (const id of ['barBhytFill', 'barPatientFill', 'barSavedFill', 'barRemainFill']) {
      const f = el(id);
      if (f) f.style.width = '0%';
    }
    const pill = el('statusPill');
    if (pill) {
      pill.textContent = t('statusInvalid');
      pill.dataset.status = 'danger';
    }
    const vMsg = el('validationMsg');
    if (vMsg) {
      vMsg.textContent = errText;
      vMsg.hidden = false;
    }
    const pNot = el('policyNotice');
    if (pNot) pNot.hidden = true;
    const histTr = el('rowHistExcessTr');
    if (histTr) histTr.hidden = true;
    setActionButtonsEnabled(false);
    lastValidResult = null;
  }

  function mapErrorReason(res) {
    if (!res) return t('errInvalidNumber');
    if (res.reason === 'date-outside-all-rulesets' || res.reason === 'invalid-date') return t('errOutOfWindow');
    if (res.reason === 'h2-copay-in-h1') return t('errH2InH1');
    return t('errInvalidNumber');
  }

  function render() {
    const todayIso = todayEvaluationDate();
    lastEvaluatedDate = todayIso;
    const lawBanner = el('lawReview');
    if (lawBanner) lawBanner.hidden = !isLawReviewDue(todayIso);

    syncInputsFromState();

    const res = evaluateRuntimeWithDrafts(state, drafts, { evaluationDate: todayIso });
    if (!res.ok) {
      retractDerivedOutputs(mapErrorReason(res));
      return res;
    }

    lastValidResult = res;
    setActionButtonsEnabled(true);
    const vMsg = el('validationMsg');
    if (vMsg) vMsg.hidden = true;

    const f = v => fmtVnd(v, currentLang).replace(/ (₫|VND)$/, '\u00A0$1');
    if (el('heroTotalOut')) el('heroTotalOut').textContent = f(res.visitBhytPaysVnd);
    if (el('heroSubOut')) {
      el('heroSubOut').textContent = `${t('barPatientLabel')}: ${f(res.visitPatientPaysVnd)} · ${t('barSavedLabel')}: ${f(res.visitCapExemptionSavedVnd)}`;
    }

    const pill = el('statusPill');
    if (pill) {
      if (res.activeExemptionStatus === 'EXEMPT_100') {
        pill.textContent = t('statusExempt');
        pill.dataset.status = 'ok';
      } else if (res.activeExemptionStatus === 'AT_THRESHOLD') {
        pill.textContent = t('statusAtThreshold');
        pill.dataset.status = 'info';
      } else if (res.activeExemptionStatus === 'OVER_CAP_NEED_5YR') {
        pill.textContent = t('statusOverNeed5Yr');
        pill.dataset.status = 'warn';
      } else {
        pill.textContent = t('statusAccumulating');
        pill.dataset.status = 'info';
      }
    }

    // Compare bars (proportional to max bar value)
    const maxBar = [
      res.visitBhytPaysVnd,
      res.visitPatientPaysVnd,
      res.visitCapExemptionSavedVnd,
      res.remainingCapAfterVisitVnd,
      1n
    ].reduce((a, b) => (b > a ? b : a), 1n);
    const pct = v => `${Math.min(100, Number((v * 100n) / maxBar))}%`;
    if (el('barBhytVal')) el('barBhytVal').textContent = f(res.visitBhytPaysVnd);
    if (el('barBhytFill')) el('barBhytFill').style.width = pct(res.visitBhytPaysVnd);
    if (el('barPatientVal')) el('barPatientVal').textContent = f(res.visitPatientPaysVnd);
    if (el('barPatientFill')) el('barPatientFill').style.width = pct(res.visitPatientPaysVnd);
    if (el('barSavedVal')) el('barSavedVal').textContent = f(res.visitCapExemptionSavedVnd);
    if (el('barSavedFill')) el('barSavedFill').style.width = pct(res.visitCapExemptionSavedVnd);
    if (el('barRemainVal')) el('barRemainVal').textContent = f(res.remainingCapAfterVisitVnd);
    if (el('barRemainFill')) el('barRemainFill').style.width = pct(res.remainingCapAfterVisitVnd);

    // 4 KPI foot cells
    if (el('capOut')) el('capOut').textContent = f(res.effective2026CapVnd);
    if (el('capSub')) {
      el('capSub').textContent = res.midYearTransitionApplied
        ? t('subCapNoteTrans')
        : (res.evalPeriod === '2026-H2' ? t('subCapNoteH2') : t('subCapNoteH1'));
    }
    if (el('paidCumOut')) el('paidCumOut').textContent = f(res.totalPaidQualifyingCopayAfterVisitVnd);
    if (el('paidCumSub')) el('paidCumSub').textContent = `${t('subPaidPreCap')}: ${f(res.totalPreCapQualifyingCopayAfterVisitVnd)}`;
    if (el('savedOut')) el('savedOut').textContent = f(res.visitCapExemptionSavedVnd);
    if (el('savedSub')) el('savedSub').textContent = res.visitCapExemptionSavedVnd > 0n ? t('subSavedExempt') : t('subSavedNone');
    if (el('remainOut')) el('remainOut').textContent = f(res.remainingCapAfterVisitVnd);
    if (el('remainSub')) el('remainSub').textContent = res.remainingCapAfterVisitVnd === 0n ? t('subRemainDone') : t('subRemainLeft');

    // Detail table
    if (el('traceRuleVal')) el('traceRuleVal').textContent = `${res.ruleSetId} (${res.evaluationDate})`;
    if (el('rowBaseOut')) el('rowBaseOut').textContent = `${f(res.activeBaseSalaryVnd)} / ${f(res.singleVisit15PctThresholdVnd)}`;
    if (el('rowRouteOut')) {
      const qualTxt = res.routeCountsTowardCap ? t('subCounts') : t('subNoCounts');
      el('rowRouteOut').textContent = `${res.routePct}% × ${res.baseBenefitRatePct}% · ${qualTxt}`;
    }
    if (el('rowPreCapOut')) el('rowPreCapOut').textContent = `${f(res.visitPreCapBhytPaysVnd)} / ${f(res.visitPreCapStatutoryCopayVnd)}`;
    if (el('rowPenaltyOut')) el('rowPenaltyOut').textContent = f(res.outOfNetworkPenaltyVnd);
    if (el('rowNonBhytOut')) el('rowNonBhytOut').textContent = f(BigInt(state.visitNonBhytCostVnd));

    const histTr = el('rowHistExcessTr');
    if (histTr) {
      histTr.hidden = res.priorHistoricalExcessVnd === 0n;
      if (el('rowHistExcessOut')) el('rowHistExcessOut').textContent = f(res.priorHistoricalExcessVnd);
    }

    // Contextual statutory notice
    const notices = [];
    if (res.midYearTransitionApplied) notices.push(t('noticeMidYear'));
    if (res.evalPeriod === '2026-H2' && BigInt(state.priorH1QualifyingCopayVnd) >= 14040000n) notices.push(t('noticeH1Bypass'));
    if (res.isSmallVisitExempt) notices.push(t('noticeSmallVisit'));
    if (!res.routeCountsTowardCap) notices.push(t('noticeNonQualifyingRoute'));
    if (res.priorHistoricalExcessVnd > 0n) notices.push(t('noticeHistExcess'));
    const pNot = el('policyNotice');
    if (pNot) {
      if (notices.length) {
        pNot.textContent = notices.join(' ');
        pNot.hidden = false;
      } else {
        pNot.hidden = true;
      }
    }

    return res;
  }

  function pushHistory() {
    if (!historyStack) return;
    historyStack.push({ state: { ...state }, drafts: { ...drafts } });
    syncUndoButtons();
  }

  function updateField(key, rawValue, isMoney = false) {
    activeHashError = null;
    if (isMoney) {
      const maxVal = (key === 'priorH1QualifyingCopayVnd' || key === 'priorH2QualifyingCopayVnd') ? 500000000n : 2000000000n;
      const parsed = parseVndStrict(rawValue, { min: 0n, max: maxVal });
      if (parsed.ok) {
        delete drafts[key];
        state[key] = Number(parsed.value);
      } else {
        drafts[key] = String(rawValue);
      }
    } else {
      delete drafts[key];
      state[key] = String(rawValue);
      // Guardrail #7: Prune inapplicable hidden-field drafts when switching evalPeriod to 2026-H1
      if (key === 'evalPeriod' && state.evalPeriod === '2026-H1') {
        delete drafts.priorH2QualifyingCopayVnd;
        state.priorH2QualifyingCopayVnd = 0;
      }
    }
    render();
    saveStateIfOptIn();
  }

  function applyPreset(presetKey, btnEl) {
    const preset = SCENARIO_PRESETS[presetKey];
    if (!preset) return;
    activeHashError = null;
    drafts = {};
    state = { ...preset };
    for (const b of document.querySelectorAll('.preset-row .chip-btn')) {
      b.classList.toggle('is-active', b === btnEl);
    }
    pushHistory();
    render();
    saveStateIfOptIn();
  }

  function buildSummaryText(res) {
    const f = v => fmtVnd(v, currentLang).replace(/ (₫|VND)$/, '\u00A0$1');
    return [
      `${t('appTitle')} (${res.ruleSetId}, ${res.evaluationDate})`,
      `${t('evalPeriodLabel')}: ${res.evalPeriod}`,
      `${t('heroLabel')}: ${f(res.visitBhytPaysVnd)}`,
      `${t('barPatientLabel')}: ${f(res.visitPatientPaysVnd)}`,
      `${t('kpiSavedLabel')}: ${f(res.visitCapExemptionSavedVnd)}`,
      `${t('kpiCapLabel')}: ${f(res.effective2026CapVnd)}`,
      `${t('kpiPaidCumLabel')}: ${f(res.totalPaidQualifyingCopayAfterVisitVnd)}`,
      `${t('kpiRemainLabel')}: ${f(res.remainingCapAfterVisitVnd)}`
    ].join('\n');
  }

  function copyTextFallback(text) {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      try {
        return navigator.clipboard.writeText(text).catch(() => Promise.reject(new Error('Clipboard write failed')));
      } catch (err) {
        return Promise.reject(err);
      }
    }
    return Promise.reject(new Error('Clipboard unavailable'));
  }

  function handleSaveLocalToggle() {
    // Re-evaluate live Vietnam date before enabling storage
    const fresh = render();
    if (!storageOptIn) {
      if (!fresh || !fresh.ok || storageCorruptError || activeHashError || Object.keys(drafts).length > 0) {
        showToast(t('toastSaveFailed'));
        return;
      }
      // Guardrail #6: Owned Retry & Multi-Tab Snapshot Preservation
      const liveOptRes = safeGetStorageItem(OPTIN_KEY);
      const liveGenRes = safeGetStorageItem(OPTIN_GEN_KEY);
      if (!liveOptRes.ok || !liveGenRes.ok) {
        showToast(t('toastSaveFailed'));
        return;
      }
      const isOwnedRetry = Boolean(optInGen && liveOptRes.value === '1' && liveGenRes.value === optInGen);
      if (isOwnedRetry) {
        const liveV2Res = safeGetStorageItem(STORAGE_V2_KEY);
        if (!liveV2Res.ok) {
          showToast(t('toastSaveFailed'));
          return;
        }
        if (lastKnownV2Raw !== null && liveV2Res.value !== lastKnownV2Raw) {
          handleCrossTabRevoke();
          return;
        }
        const prevStateRaw = liveV2Res.value;
        const newRaw = JSON.stringify(stateSchema.runtimeToV2(state));
        try {
          localStorage.setItem(STORAGE_V2_KEY, newRaw);
          try {
            localStorage.setItem(LANG_KEY, currentLang);
          } catch (langErr) {
            // Rollback V2 to prevStateRaw; NEVER call clearAllAppStorage() on owned retry failure!
            try {
              if (prevStateRaw === null) localStorage.removeItem(STORAGE_V2_KEY);
              else localStorage.setItem(STORAGE_V2_KEY, prevStateRaw);
            } catch { /* ignore */ }
            throw langErr;
          }
          storageOptIn = true;
          lastKnownV2Raw = newRaw;
          syncInputsFromState();
          showToast(t('toastSavedOn'));
        } catch {
          storageOptIn = false;
          syncInputsFromState();
          showToast(t('toastSaveFailed'));
        }
        return;
      }

      // P1-03: Check if another tab already holds a valid active generation before fresh opt-in
      if (liveOptRes.value === '1' && liveGenRes.value && liveGenRes.value !== optInGen) {
        handleCrossTabRevoke();
        return;
      }

      // Fresh opt-in
      const gen = newGenToken();
      const newRaw = JSON.stringify(stateSchema.runtimeToV2(state));
      try {
        localStorage.setItem(OPTIN_KEY, '1');
        localStorage.setItem(OPTIN_GEN_KEY, gen);
        localStorage.setItem(STORAGE_V2_KEY, newRaw);
        localStorage.setItem(LANG_KEY, currentLang);
        storageOptIn = true;
        optInGen = gen;
        lastKnownV2Raw = newRaw;
        storageCorruptError = false;
        updateStorageBanner('none');
        syncInputsFromState();
        showToast(t('toastSavedOn'));
      } catch {
        // Rollback cleanly; if clear fails, keep optInGen intact for retry
        const cleared = clearAllAppStorage();
        storageOptIn = false;
        if (cleared) {
          optInGen = null;
          lastKnownV2Raw = null;
        } else {
          optInGen = gen;
        }
        syncInputsFromState();
        showToast(t('toastSaveFailed'));
      }
    } else {
      // Turning OFF: check ownership before clearing
      const liveGenRes = safeGetStorageItem(OPTIN_GEN_KEY);
      if (!liveGenRes.ok) {
        showToast(t('toastClearFailed'));
        return;
      }
      if (optInGen && liveGenRes.value && liveGenRes.value !== optInGen) {
        handleCrossTabRevoke();
        return;
      }
      const cleared = clearAllAppStorage();
      storageOptIn = false;
      if (cleared) {
        optInGen = null;
        lastKnownV2Raw = null;
        syncInputsFromState();
        showToast(t('toastSavedOff'));
      } else {
        // Keep optInGen intact so Clear Saved retry cleans leftover keys
        syncInputsFromState();
        showToast(t('toastClearFailed'));
      }
    }
  }

  function handleClearSaved({ fromCorruptBanner = false } = {}) {
    const liveOptRes = safeGetStorageItem(OPTIN_KEY);
    const liveGenRes = safeGetStorageItem(OPTIN_GEN_KEY);
    // Guardrail #4: On !liveOptRes.ok or !liveGenRes.ok, NEVER drop optInGen/corruptSeenGen or dismiss corrupt banner
    if (!liveOptRes.ok || !liveGenRes.ok) {
      showToast(t('toastClearFailed'));
      return;
    }
    const expectedGen = fromCorruptBanner ? corruptSeenGen : optInGen;
    if (liveOptRes.value === '1' && liveGenRes.value && liveGenRes.value !== expectedGen) {
      handleCrossTabRevoke();
      return;
    }
    const cleared = clearAllAppStorage();
    if (!cleared) {
      showToast(t('toastClearFailed'));
      return;
    }
    storageOptIn = false;
    optInGen = null;
    lastKnownV2Raw = null;
    storageCorruptError = false;
    corruptSeenGen = null;
    updateStorageBanner('none');
    if (fromCorruptBanner) {
      drafts = {};
      state = { ...DEFAULT_STATE };
      clearAllHistory(state);
      render();
    } else {
      syncInputsFromState();
    }
    showToast(t('toastCleared'));
  }

  function wireEvents() {
    const textInputs = [
      ['priorH1QualifyingCopayIn', 'priorH1QualifyingCopayVnd'],
      ['priorH2QualifyingCopayIn', 'priorH2QualifyingCopayVnd'],
      ['visitCoveredCostIn', 'visitCoveredCostVnd'],
      ['visitNonBhytCostIn', 'visitNonBhytCostVnd']
    ];
    for (const [domId, key] of textInputs) {
      const node = el(domId);
      if (!node) continue;
      node.addEventListener('focus', () => { editingDomId = domId; });
      node.addEventListener('blur', () => {
        editingDomId = null;
        pushHistory();
        syncInputsFromState();
      });
      node.addEventListener('input', e => updateField(key, e.target.value, true));
    }

    const selectInputs = [
      ['evalPeriodIn', 'evalPeriod'],
      ['benefitRatePctIn', 'benefitRatePct'],
      ['has5YearsContinuousIn', 'has5YearsContinuous'],
      ['careRouteIn', 'careRoute']
    ];
    for (const [domId, key] of selectInputs) {
      const node = el(domId);
      if (!node) continue;
      node.addEventListener('change', e => {
        updateField(key, e.target.value, false);
        pushHistory();
      });
    }

    const presetMap = [
      ['presetCrossCapBtn', 'crossCapH2'],
      ['presetMidYearBtn', 'midYearTransition'],
      ['presetOut50Btn', 'outpatient50H2'],
      ['presetSpec40Btn', 'specializedInpatient']
    ];
    for (const [btnId, pKey] of presetMap) {
      const b = el(btnId);
      if (b) b.addEventListener('click', () => applyPreset(pKey, b));
    }

    if (el('langToggleBtn')) {
      el('langToggleBtn').addEventListener('click', () => {
        currentLang = currentLang === 'vi' ? 'en' : 'vi';
        applyLocaleTexts();
        render();
        if (storageOptIn && optInGen && !storageCorruptError) {
          const liveGenRes = safeGetStorageItem(OPTIN_GEN_KEY);
          if (liveGenRes.ok && liveGenRes.value === optInGen) {
            try { localStorage.setItem(LANG_KEY, currentLang); } catch { /* ignore */ }
          }
        }
      });
    }

    if (el('undoStepBtn')) {
      el('undoStepBtn').addEventListener('click', () => {
        if (!historyStack || !historyStack.canUndo()) return;
        const snap = historyStack.undo();
        if (snap) {
          state = { ...snap.state };
          drafts = { ...snap.drafts };
          render();
          saveStateIfOptIn();
          syncUndoButtons();
        }
      });
    }

    if (el('redoStepBtn')) {
      el('redoStepBtn').addEventListener('click', () => {
        if (!historyStack || !historyStack.canRedo()) return;
        const snap = historyStack.redo();
        if (snap) {
          state = { ...snap.state };
          drafts = { ...snap.drafts };
          render();
          saveStateIfOptIn();
          syncUndoButtons();
        }
      });
    }

    if (el('resetBtn')) {
      el('resetBtn').addEventListener('click', () => {
        toastUndoSnapshot = { state: { ...state }, drafts: { ...drafts } };
        drafts = {};
        state = { ...DEFAULT_STATE };
        activeHashError = null;
        pushHistory();
        render();
        saveStateIfOptIn();
        showToast(t('toastReset'), { allowUndo: true });
      });
    }

    if (el('undoBtn')) {
      el('undoBtn').addEventListener('click', () => {
        if (!toastUndoSnapshot) return;
        state = { ...toastUndoSnapshot.state };
        drafts = { ...toastUndoSnapshot.drafts };
        toastUndoSnapshot = null;
        if (el('undoBtn')) el('undoBtn').hidden = true;
        pushHistory();
        render();
        saveStateIfOptIn();
      });
    }

    if (el('errorReset')) {
      el('errorReset').addEventListener('click', () => {
        drafts = {};
        state = { ...DEFAULT_STATE };
        activeHashError = null;
        if (el('errorBanner')) el('errorBanner').hidden = true;
        clearAllHistory(state);
        render();
      });
    }

    if (el('copySummaryBtn')) {
      el('copySummaryBtn').addEventListener('click', () => {
        const res = render();
        if (!res || !res.ok) return;
        copyTextFallback(buildSummaryText(res)).then(() => showToast(t('toastCopied'))).catch(() => {});
      });
    }

    if (el('exportCsvBtn')) {
      el('exportCsvBtn').addEventListener('click', () => {
        const res = render();
        if (!res || !res.ok) return;
        const rows = [
          ['Field', 'Value'],
          ['RuleSet', res.ruleSetId],
          ['EvaluationDate', res.evaluationDate],
          ['Period', res.evalPeriod],
          ['BenefitRatePct', res.benefitRatePct],
          ['Has5YearsContinuous', res.has5YearsContinuous ? '1' : '0'],
          ['CareRoute', res.careRoute],
          ['ActiveBaseSalaryVnd', res.activeBaseSalaryVnd.toString()],
          ['Effective2026CapVnd', res.effective2026CapVnd.toString()],
          ['VisitBhytPaysVnd', res.visitBhytPaysVnd.toString()],
          ['VisitPatientPaysVnd', res.visitPatientPaysVnd.toString()],
          ['VisitCapExemptionSavedVnd', res.visitCapExemptionSavedVnd.toString()],
          ['TotalPaidQualifyingCopayAfterVisitVnd', res.totalPaidQualifyingCopayAfterVisitVnd.toString()],
          ['RemainingCapAfterVisitVnd', res.remainingCapAfterVisitVnd.toString()],
          ['ExemptionStatus', res.activeExemptionStatus]
        ];
        const csv = CK.serializeCsvWithBom(rows);
        const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `vn-bhyt-cap-${res.evaluationDate}.csv`;
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(() => URL.revokeObjectURL(url), 1000);
        showToast(t('toastCsvExported'));
      });
    }

    if (el('printBtn')) {
      el('printBtn').addEventListener('click', () => {
        const res = render();
        if (!res || !res.ok) return;
        window.print();
      });
    }

    if (el('shareIncludeScenarioBtn')) {
      el('shareIncludeScenarioBtn').addEventListener('click', () => {
        shareIncludeScenario = !shareIncludeScenario;
        el('shareIncludeScenarioBtn').setAttribute('aria-pressed', shareIncludeScenario ? 'true' : 'false');
      });
    }

    const CANONICAL_SHARE_URL = 'https://peterkuo.github.io/vn-bhyt-cap/';
    const doShare = () => {
      const res = render();
      if (!res || !res.ok) return;
      const baseUrl = (location.protocol === 'file:' || !location.origin || location.origin === 'null')
        ? CANONICAL_SHARE_URL
        : (location.origin + location.pathname);
      const url = shareIncludeScenario ? (baseUrl + encodeScenarioHash(state)) : baseUrl;
      if (typeof navigator.share === 'function') {
        navigator.share({ title: t('appTitle'), url }).catch(err => {
          // Guardrail #7: AbortError returns silently with 0 clipboard writes
          if (err && err.name === 'AbortError') return;
          copyTextFallback(url).then(() => showToast(t('toastShared'))).catch(() => {});
        });
      } else {
        copyTextFallback(url).then(() => showToast(t('toastShared'))).catch(() => {});
      }
    };
    if (el('shareBtn')) el('shareBtn').addEventListener('click', doShare);
    if (el('share')) el('share').addEventListener('click', doShare);

    const dlg = el('helpDialog');
    if (el('help') && dlg) {
      el('help').addEventListener('click', () => {
        if (typeof dlg.showModal === 'function') dlg.showModal();
        else dlg.setAttribute('open', '');
      });
    }
    if (el('closeHelpBtn') && dlg) {
      el('closeHelpBtn').addEventListener('click', () => {
        if (typeof dlg.close === 'function') dlg.close();
        else dlg.removeAttribute('open');
      });
    }

    if (el('saveLocalBtn')) el('saveLocalBtn').addEventListener('click', handleSaveLocalToggle);
    if (el('clearSavedBtn')) el('clearSavedBtn').addEventListener('click', () => handleClearSaved({ fromCorruptBanner: false }));
    if (el('recoverStorageBtn')) {
      el('recoverStorageBtn').addEventListener('click', () => {
        if (storageBannerMode === 'corrupt') handleClearSaved({ fromCorruptBanner: true });
        else updateStorageBanner('none');
      });
    }

    // Mobile tabs
    const grid = document.querySelector('.workbench-grid');
    for (const btn of document.querySelectorAll('.mobile-tabs .tab-btn')) {
      btn.addEventListener('click', () => {
        const tab = btn.dataset.tab;
        if (!tab || !grid) return;
        grid.dataset.activeTab = tab;
        for (const b of document.querySelectorAll('.mobile-tabs .tab-btn')) {
          const active = b === btn;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-selected', active ? 'true' : 'false');
        }
      });
    }

    // P2-01: Live hashchange listener (clears drafts/history on invalid hash so no private draft leaks)
    window.addEventListener('hashchange', () => {
      const hRes = parseScenarioHashStatus(location.hash);
      if (hRes.status === 'ok') {
        drafts = {};
        state = normalizeStateRuntime(hRes.state);
        activeHashError = null;
        clearAllHistory(state);
        render();
      } else if (hRes.status === 'invalid') {
        drafts = {};
        state = { ...DEFAULT_STATE };
        activeHashError = 'invalid-hash';
        clearAllHistory(state);
        render();
        showToast(t('toastHashInvalid'));
        activeHashError = null;
      }
    });

    // P1-04: Asia/Ho_Chi_Minh midnight rollover watcher (60s interval, paused on pagehide, restarted on pageshow)
    const startDateRolloverWatcher = () => {
      if (dateRolloverTimer !== null) return;
      dateRolloverTimer = setInterval(() => {
        const nowDate = todayEvaluationDate();
        if (lastEvaluatedDate !== null && nowDate !== lastEvaluatedDate) {
          render();
        }
      }, 60000);
    };
    const stopDateRolloverWatcher = () => {
      if (dateRolloverTimer !== null) {
        clearInterval(dateRolloverTimer);
        dateRolloverTimer = null;
      }
    };
    startDateRolloverWatcher();
    window.addEventListener('pagehide', stopDateRolloverWatcher);
    window.addEventListener('pageshow', () => {
      render();
      startDateRolloverWatcher();
    });

    // Guardrail #9: Live evaluationDate refresh on beforeprint, visibilitychange, focus
    window.addEventListener('beforeprint', () => { render(); });
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'visible') render();
    });
    window.addEventListener('focus', () => { render(); });
    window.addEventListener('storage', e => {
      if (!e || (e.key !== null && ![OPTIN_KEY, OPTIN_GEN_KEY, STORAGE_V2_KEY].includes(e.key))) return;
      if (storageOptIn && optInGen) {
        const liveOptRes = safeGetStorageItem(OPTIN_KEY);
        const liveGenRes = safeGetStorageItem(OPTIN_GEN_KEY);
        const liveV2Res = safeGetStorageItem(STORAGE_V2_KEY);
        if (
          !liveOptRes.ok || !liveGenRes.ok || !liveV2Res.ok ||
          liveOptRes.value !== '1' || liveGenRes.value !== optInGen ||
          (lastKnownV2Raw !== null && liveV2Res.value !== lastKnownV2Raw)
        ) {
          handleCrossTabRevoke();
        }
      }
    });
  }

  function boot() {
    try {
      loadInitialStorageAndHash();
      applyLocaleTexts();
      historyStack = CK.createHistoryStack({ max: 40 });
      historyStack.clear({ state: { ...state }, drafts: {} });
      syncUndoButtons();
      wireEvents();
      render();
      if (activeHashError) {
        showToast(t('toastHashInvalid'));
        activeHashError = null;
      }
    } catch {
      if (el('errorBanner')) el('errorBanner').hidden = false;
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
}

if (isNodeCjs) {
  module.exports = calcMod;
}
})();

/* taione-share-result-v1 */
;(function () {
  if (typeof document === 'undefined' || typeof window === 'undefined') return;
  function getFields() {
    var form = document.querySelector('main form') || document.querySelector('form') || document.querySelector('main') || document.body;
    if (!form) return [];
    var out = [];
    var nodes = form.querySelectorAll('input, select');
    for (var i = 0; i < nodes.length; i++) {
      var el = nodes[i];
      if (!el.id || el.id === 'langSelect' || el.id === 'manualCopyArea' || el.id === 'manualCopyInput') continue;
      if (el.type === 'hidden' || el.type === 'file' || el.type === 'button' || el.type === 'submit' || el.type === 'reset') continue;
      out.push(el);
    }
    return out;
  }
  function encodeState() {
    var fields = getFields();
    var obj = {};
    for (var i = 0; i < fields.length; i++) {
      var el = fields[i];
      if (el.type === 'checkbox') obj[el.id] = el.checked ? 1 : 0;
      else if (el.type === 'radio') { if (el.checked) obj[el.id] = 1; }
      else if (el.value !== '') obj[el.id] = el.value;
    }
    try { return encodeURIComponent(JSON.stringify(obj)); } catch (_) { return ''; }
  }
  function applyHashState() {
    var h = location.hash || '';
    if (h.indexOf('#s=') !== 0) return;
    var raw = h.slice(3);
    if (!raw || raw.length > 4096) return;
    var data;
    try { data = JSON.parse(decodeURIComponent(raw)); } catch (_) { return; }
    if (!data || typeof data !== 'object' || Array.isArray(data)) return;
    var fields = getFields();
    var changed = false;
    for (var i = 0; i < fields.length; i++) {
      var el = fields[i];
      if (!Object.prototype.hasOwnProperty.call(data, el.id)) continue;
      var val = data[el.id];
      if (el.type === 'checkbox') {
        el.checked = Boolean(val);
        el.dispatchEvent(new Event('change', { bubbles: true }));
        changed = true;
      } else if (el.type === 'radio') {
        if (val) { el.checked = true; el.dispatchEvent(new Event('change', { bubbles: true })); changed = true; }
      } else if (typeof val === 'string' || typeof val === 'number') {
        el.value = String(val);
        el.dispatchEvent(new Event(el.tagName === 'SELECT' ? 'change' : 'input', { bubbles: true }));
        changed = true;
      }
    }
    if (changed && typeof window.recalc === 'function') { try { window.recalc(); } catch (_) {} }
  }
  function buildSummary() {
    var lines = [document.title || 'TaiOne'];
    for (var i = 0; i < 4; i++) {
      var v = document.getElementById('kpi' + i + 'Val');
      if (!v) continue;
      var txt = (v.textContent || '').trim();
      if (!txt || txt === '—' || txt === '-') continue;
      var card = v.closest('.kpi, .kpi-card, .metric, div');
      var lblEl = card ? card.querySelector('.kpi-label, .label, dt, small, span') : null;
      var lbl = lblEl && lblEl !== v ? (lblEl.textContent || '').trim() : '';
      lines.push(lbl ? (lbl + ': ' + txt) : txt);
    }
    if (lines.length === 1) {
      var dts = document.querySelectorAll('main dt');
      for (var j = 0; j < Math.min(4, dts.length); j++) {
        var dd = dts[j].nextElementSibling;
        if (dd && dd.tagName === 'DD' && (dd.textContent || '').trim() && (dd.textContent || '').trim() !== '—') {
          lines.push((dts[j].textContent || '').trim() + ': ' + (dd.textContent || '').trim());
        }
      }
    }
    var isHttp = /^https?:$/.test(location.protocol);
    var url = '';
    if (isHttp) {
      var enc = encodeState();
      url = location.origin + location.pathname + (location.search || '') + (enc ? '#s=' + enc : '');
      lines.push(url);
    }
    return { title: document.title || 'TaiOne', text: lines.join('\n'), url: url };
  }
  function getMsg(key, fallback) {
    var lang = document.documentElement.lang || 'en';
    var M = (typeof messages === 'object' && messages) ? messages : (window.messages || null);
    if (M) {
      var d = M[lang] || M[lang.split('-')[0]] || M.en;
      if (d && d[key]) return d[key];
    }
    return fallback;
  }
  function initShareResult() {
    applyHashState();
    var btn = document.getElementById('shareResultBtn');
    if (!btn) return;
    var copyBtn = document.getElementById('copyBtn');
    if (copyBtn && typeof MutationObserver !== 'undefined') {
      btn.disabled = !!copyBtn.disabled;
      new MutationObserver(function () { btn.disabled = !!copyBtn.disabled; })
        .observe(copyBtn, { attributes: true, attributeFilter: ['disabled'] });
    }
    btn.addEventListener('click', function () {
      var payload = buildSummary();
      if (navigator.share) {
        var shareData = payload.url ? { title: payload.title, text: payload.text, url: payload.url } : { title: payload.title, text: payload.text };
        navigator.share(shareData).catch(function (err) {
          if (err && err.name === 'AbortError') return;
          fallbackCopy(payload.text, btn);
        });
        return;
      }
      fallbackCopy(payload.text, btn);
    });
  }
  function fallbackCopy(text, btn) {
    var orig = btn.textContent;
    var okMsg = getMsg('shareCopied', 'Copied');
    var showOk = function () {
      btn.textContent = okMsg;
      setTimeout(function () { btn.textContent = getMsg('shareResult', orig); }, 1800);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(showOk).catch(function () { showManual(text); });
    } else {
      showManual(text);
    }
  }
  function showManual(text) {
    var box = document.getElementById('manualCopyBox');
    var area = document.getElementById('manualCopyArea') || document.getElementById('manualCopyInput');
    if (box && area) {
      area.value = text;
      box.hidden = false;
      area.focus();
      area.select();
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { setTimeout(initShareResult, 0); });
  else setTimeout(initShareResult, 0);
})();
