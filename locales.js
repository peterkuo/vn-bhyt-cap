'use strict';

(() => {
const messages = {
  vi: {
    appTitle: 'BHYT 5 Năm Liên Tục & Trần Đồng Chi Trả',
    regionBadge: 'VN · 2026 Luật 51/2024',
    langToggleLabel: 'EN',
    ariaLangToggle: 'Chuyển sang tiếng Anh',
    ariaUndo: 'Hoàn tác',
    ariaRedo: 'Làm lại',
    ariaShare: 'Chia sẻ liên kết ứng dụng',
    ariaHelp: 'Trợ giúp và cài đặt',
    ariaCloseHelp: 'Đóng trợ giúp',
    ariaTabs: 'Mục hiển thị',
    ariaPresets: 'Tình huống mẫu',
    tabResult: 'Kết quả',
    tabInput: 'Nhập liệu',
    tabDetail: 'Chi tiết',
    lawReviewText: 'Lưu ý: Khung hiệu lực năm 2026 (01/01–31/12/2026) sắp hoặc đã kết thúc. Vui lòng kiểm tra mức lương cơ sở / mức tham chiếu mới nhất từ BHXH Việt Nam.',
    storageRecoveryMsg: 'Dữ liệu lưu cục bộ bị lỗi hoặc thuộc phiên bản mới hơn. Đang dùng giá trị mặc định.',
    storageRecoverBtn: 'Xóa dữ liệu lưu',
    storageConflictMsg: 'Tab khác đã thay đổi tùy chọn lưu cục bộ. Đã tạm dừng tự động lưu trên tab này.',
    storageDismissBtn: 'Đã hiểu',
    errorRecovery: 'Đã xảy ra lỗi ngoài dự kiến. Hãy đặt lại dữ liệu hoặc tải lại trang.',
    reset: 'Đặt lại',
    heroLabel: 'Quỹ BHYT thanh toán đợt này',
    statusExempt: 'Đạt miễn 100% cùng chi trả',
    statusAtThreshold: 'Đúng mốc 6 tháng (vượt 1₫ sẽ miễn)',
    statusOverNeed5Yr: 'Vượt mốc 6 tháng (chưa đủ 5 năm)',
    statusAccumulating: 'Đang tích lũy mốc 6 tháng',
    statusInvalid: 'Dữ liệu chưa hợp lệ',
    barBhytLabel: 'Quỹ BHYT trả',
    barPatientLabel: 'Người bệnh trả',
    barSavedLabel: 'Miễn 5 năm',
    barRemainLabel: 'Còn đến mốc',
    kpiCapLabel: 'Mốc 6 tháng 2026',
    kpiPaidCumLabel: 'Lũy kế đã đồng chi trả',
    kpiSavedLabel: 'Miễn cùng chi trả đợt này',
    kpiRemainLabel: 'Còn lại đến mốc 6 tháng',
    compareTitle: 'Chi tiết pháp lý (Luật 51/2024 & NĐ 188/2025)',
    traceLabel: 'Quy tắc áp dụng',
    rowBaseLabel: 'Mức lương cơ sở / Ngưỡng <15%',
    rowRouteLabel: 'Tỷ lệ hưởng theo tuyến & thẻ',
    rowPreCapLabel: 'BHYT trả trước miễn / Đồng chi trả',
    rowPenaltyLabel: 'Chênh lệch trái tuyến (không tính mốc)',
    rowNonBhytLabel: 'Ngoài danh mục / Theo yêu cầu (Điều 20)',
    rowHistExcessLabel: 'Phần vượt lịch sử (cần BHXH xác minh)',
    copySummary: 'Sao chép tóm tắt',
    exportCsv: 'Xuất CSV',
    printBtn: 'In A4',
    shareBtn: 'Chia sẻ',
    shareIncludeLabel: 'Kèm kịch bản',
    inputsTitle: 'Thông tin thẻ BHYT, Tuyến KCB & Chi phí',
    presetCrossCap: 'Vượt mốc H2 · 80%',
    presetMidYear: 'Chuyển tiếp H1→H2',
    presetOut50: 'Ngoại trú 50% H2',
    presetSpec40: 'Chuyên sâu 40%',
    evalPeriodLabel: 'Thời điểm khám chữa bệnh (2026)',
    periodH2: '2026-H2 (từ 01/07/2026 · 2.530.000₫)',
    periodH1: '2026-H1 (01/01–30/06/2026 · 2.340.000₫)',
    benefitRateLabel: 'Mức hưởng trên thẻ BHYT (Điều 22.1 & NQ 261)',
    rate80: '80% (NLĐ, hộ gia đình, HSSV)',
    rate95: '95% (Hưu trí, mất sức lao động)',
    rate100: '100% (Trẻ <6t, hộ nghèo, cận nghèo, ≥75t hưu trí XH)',
    has5YrLabel: 'Đủ 5 năm liên tục (gián đoạn ≤ 90 ngày)?',
    yes5Yr: 'Có (đủ 5 năm liên tục)',
    no5Yr: 'Chưa đủ 5 năm (hoặc gián đoạn > 90 ngày)',
    careRouteLabel: 'Tuyến & cấp khám chữa bệnh (Điều 22.4 & NĐ 188 Điều 19)',
    route_in_network: 'Đúng tuyến / Chuyển tuyến / Lưu trú / Cấp cứu (100% · Tính mốc)',
    route_primary_level: 'Cấp ban đầu / Ngoại trú PKĐK khu vực (Miễn 100% · Tính mốc)',
    route_rare_severe_bypass: 'Bệnh hiếm / hiểm nghèo TT 01/2025 — Điều 22.4.a (100% · Tính mốc)',
    route_special_region_inpatient: 'DTTS / Hộ nghèo sinh sống vùng KK-ĐBKK hoặc xã/huyện đảo (nội trú chuyên sâu) — 22.4.b (100% · Tính mốc)',
    route_basic_old_district: 'Cấp cơ bản / chuyên sâu từng là tuyến huyện — 22.4.đ (100% · Tính mốc)',
    route_basic_outpatient_lt50: 'Ngoại trú cấp cơ bản <50đ hoặc tạm xếp (trừ tỉnh/TW cũ) — 22.4.e / Đ19.1 (100% · Tính mốc)',
    route_basic_outpatient_50_70: 'Ngoại trú cấp cơ bản 50–<70đ hoặc từng là tuyến tỉnh/TW — 22.4.e / Đ19.2–3 (H2: 50% · Tính mốc)',
    route_basic_inpatient: 'Tự đi nội trú cấp cơ bản — Điều 22.4.d (100% · KHÔNG tính mốc)',
    route_specialized_old_provincial_outpatient: 'Ngoại trú chuyên sâu từng là tuyến tỉnh — 22.4.h / Đ19.4 (H2: 50% · KHÔNG tính mốc)',
    route_specialized_old_provincial_inpatient: 'Nội trú chuyên sâu từng là tuyến tỉnh — Điều 22.4.h (100% · KHÔNG tính mốc)',
    route_specialized_inpatient: 'Tự đi nội trú cấp chuyên sâu — Điều 22.4.g (40% · KHÔNG tính mốc)',
    route_specialized_outpatient: 'Tự đi ngoại trú cấp chuyên sâu (không thuộc ngoại lệ) (0% · KHÔNG tính mốc)',
    priorH1Label: 'Đồng chi trả hợp lệ đã đóng 2026-H1 (₫)',
    priorH2Label: 'Đồng chi trả hợp lệ đã đóng 2026-H2 trước đợt này (₫)',
    visitCoveredLabel: 'Chi phí đợt này trong phạm vi BHYT (₫)',
    visitNonBhytLabel: 'Chi phí ngoài BHYT / Phòng VIP / Theo yêu cầu (₫)',
    legalNote: 'Ước tính tham khảo năm 2026 theo Luật 51/2024/QH15, NĐ 188/2025/NĐ-CP, NQ 261/2025/QH15 & NĐ 161/2026/NĐ-CP. Điều 22.1.d chỉ miễn 100% phần cùng chi trả vượt chặt > 6 tháng lương cơ sở khi đồng thời đủ 5 năm liên tục; Điều 22.4.d/g/h, phần chênh lệch trái tuyến và dịch vụ theo yêu cầu (Điều 20) không tính vào mốc 6 tháng. Làm tròn 1₫ (half-up) là quy ước ước tính.',
    helpTitle: 'Trợ giúp, Nguồn pháp lý (VN 2026) & Quyền riêng tư',
    sourcesHeading: 'Căn cứ pháp lý chính thức 2026',
    sourcesBody: 'Luật BHYT sửa đổi 51/2024/QH15 (Điều 22 & Điều 3.5.b); Nghị định 188/2025/NĐ-CP (Điều 17 ngưỡng <15%, Điều 18 5 năm liên tục & công thức chuyển tiếp khoản 2 điểm c, Điều 19 lộ trình ngoại trú 50% từ 01/07/2026, Điều 20 KCB theo yêu cầu); Nghị quyết 261/2025/QH15 (hộ cận nghèo & người ≥75 tuổi hưởng trợ cấp hưu trí xã hội hưởng 100% từ 01/01/2026); Nghị định 161/2026/NĐ-CP (2.530.000₫ từ 01/07/2026); Nghị định 73/2024/NĐ-CP (2.340.000₫ 2026-H1); Thông tư 01/2025/TT-BYT; Công văn 2275/BHXH-CSYT & 6872/BYT-BH.',
    assumptionsHeading: 'Quy ước tính toán & Phạm vi loại trừ',
    assumptionsBody: 'Số học nguyên BigInt (đồng Việt Nam, không dấu phẩy động) với làm tròn nửa lên (half-up) từng phép chia làm quy ước ước tính (phần mềm bệnh viện có thể chênh ±1₫). Loại trừ: quy định riêng lực lượng vũ trang (NĐ 70/2015 & 74/2025), trần vật tư kỹ thuật cao (Điều 16), chi phí vận chuyển (Điều 14), điều trị vắt qua 31/12–01/01 và thanh toán trực tiếp do thiếu thuốc (Điều 55–57).',
    saveLocalLabel: 'Lưu dữ liệu trên thiết bị này (mặc định: tắt)',
    saveLocalBtn: 'Lưu cục bộ',
    clearSavedBtn: 'Xóa dữ liệu đã lưu',
    updates: 'Cập nhật & Ngoại tuyến',
    updateBtn: 'Cập nhật ứng dụng',
    browserUpdates: 'Ứng dụng tự kiểm tra bản mới khi có mạng.',
    downloadOffline: 'Tải tệp HTML ngoại tuyến',
    downloadHelp: 'Lưu một tệp HTML duy nhất dùng hoàn toàn không cần mạng.',
    fixedVersion: 'Bản ngoại tuyến cố định (không cần internet).',
    undoBtn: 'Hoàn tác',
    toastCopied: 'Đã sao chép tóm tắt',
    toastCsvExported: 'Đã xuất tệp CSV',
    toastShared: 'Đã sao chép liên kết',
    toastReset: 'Đã đặt lại giá trị mặc định',
    toastSavedOn: 'Đã bật lưu cục bộ trên thiết bị này',
    toastSavedOff: 'Đã tắt lưu cục bộ và xóa dữ liệu đã lưu',
    toastCleared: 'Đã xóa dữ liệu lưu cục bộ',
    toastSaveFailed: 'Không thể lưu cục bộ (bộ nhớ đầy hoặc bị chặn).',
    toastClearFailed: 'Không thể xóa hết dữ liệu lưu cục bộ. Vui lòng thử lại.',
    toastHashInvalid: 'Liên kết kịch bản không hợp lệ — đã tải giá trị mặc định.',
    errOutOfWindow: 'Ngày hệ thống nằm ngoài khung pháp lý 2026 (01/01/2026–31/12/2026).',
    errH2InH1: 'Không thể nhập đồng chi trả 2026-H2 (> 0) khi đang chọn kỳ 2026-H1.',
    errInvalidNumber: 'Vui lòng nhập số nguyên không âm (VND, không dấu phẩy/chấm) trong phạm vi cho phép.',
    noticeMidYear: 'Áp dụng công thức chuyển tiếp Điều 18.2.c NĐ 188/2025: (6 − H1 / 2.340.000) × 2.530.000.',
    noticeH1Bypass: 'Đã đạt đủ ≥ 14.040.000₫ trong 2026-H1: không áp dụng công thức tăng mốc H2 (Điều 18.2.c).',
    noticeSmallVisit: 'Chi phí đợt khám < 15% lương cơ sở: áp dụng mức hưởng 100% (Điều 22.1.b & NĐ 188 Điều 17).',
    noticeNonQualifyingRoute: 'Tuyến KCB đã chọn không thuộc diện tích lũy mốc 6 tháng hay miễn 5 năm theo Điều 22.1.d.',
    noticeHistExcess: 'Có phần đồng chi trả lịch sử vượt mốc — cần BHXH xác minh theo Công văn 6872/BYT-BH (không hoàn cho thời gian trước khi đủ 5 năm liên tục).',
    subPreCap: 'Trước miễn',
    subCounts: 'Tính vào mốc 6 tháng',
    subNoCounts: 'Không tính mốc 6 tháng',
    subCapNoteH2: 'Lương cơ sở H2: 2.530.000₫',
    subCapNoteH1: 'Lương cơ sở H1: 2.340.000₫',
    subCapNoteTrans: 'Mốc chuyển tiếp Điều 18.2.c',
    subPaidPreCap: 'Lý thuyết trước miễn',
    subSavedExempt: 'Miễn trực tiếp tại cơ sở KCB',
    subSavedNone: 'Chưa phát sinh miễn đợt này',
    subRemainDone: 'Đã chạm / vượt mốc năm 2026',
    subRemainLeft: 'Cần thêm đồng chi trả hợp lệ',
    author: "TaiOne nghe gần giống Taiwan, tên tiếng Anh của Đài Loan. Nếu bạn thích những công cụ nhỏ này, hy vọng bạn cũng sẽ yêu Đài Loan thêm một chút."
  },
  en: {
    appTitle: 'Vietnam BHYT 5-Year Co-Payment Cap',
    regionBadge: 'VN · 2026 Law 51/2024',
    langToggleLabel: 'VI',
    ariaLangToggle: 'Switch to Vietnamese',
    ariaUndo: 'Undo',
    ariaRedo: 'Redo',
    ariaShare: 'Share app link',
    ariaHelp: 'Help and settings',
    ariaCloseHelp: 'Close help',
    ariaTabs: 'Sections',
    ariaPresets: 'Scenario presets',
    tabResult: 'Result',
    tabInput: 'Inputs',
    tabDetail: 'Details',
    lawReviewText: 'Note: The 2026 statutory window (2026-01-01 to 2026-12-31) is ending or elapsed. Please verify updated base salary / reference levels from Vietnam Social Security (BHXH).',
    storageRecoveryMsg: 'Saved local data was unreadable or from a newer version. Defaults restored.',
    storageRecoverBtn: 'Clear Saved',
    storageConflictMsg: 'Another tab changed local storage settings. Auto-save paused in this tab.',
    storageDismissBtn: 'Dismiss',
    errorRecovery: 'Unexpected error occurred. Reset inputs or reload the page.',
    reset: 'Reset',
    heroLabel: 'BHYT Fund Pays This Visit',
    statusExempt: '100% Co-Pay Exempt',
    statusAtThreshold: 'At 6× Threshold (+1 VND Triggers)',
    statusOverNeed5Yr: 'Over 6× Cap (Need 5-Yr Continuity)',
    statusAccumulating: 'Accumulating Toward 6× Cap',
    statusInvalid: 'Invalid Input',
    barBhytLabel: 'BHYT Pays',
    barPatientLabel: 'Patient Pays',
    barSavedLabel: '5-Yr Saved',
    barRemainLabel: 'Left to Cap',
    kpiCapLabel: '2026 6-Month Cap',
    kpiPaidCumLabel: 'Cumulative Paid Co-Pay',
    kpiSavedLabel: '5-Yr Cap Saved This Visit',
    kpiRemainLabel: 'Remaining to 6× Cap',
    compareTitle: 'Statutory Breakdown (Law 51/2024 & Decree 188/2025)',
    traceLabel: 'Active Rule',
    rowBaseLabel: 'Base Salary / <15% Single-Visit Threshold',
    rowRouteLabel: 'Route Multiplier & Card Benefit Rate',
    rowPreCapLabel: 'Pre-Cap BHYT Payout / Statutory Co-Pay',
    rowPenaltyLabel: 'Out-of-Network Penalty (Non-Qualifying)',
    rowNonBhytLabel: 'Non-BHYT / On-Demand Surcharge (Art. 20)',
    rowHistExcessLabel: 'Prior Historical Excess (BHXH Verification)',
    copySummary: 'Copy Summary',
    exportCsv: 'Export CSV',
    printBtn: 'Print A4',
    shareBtn: 'Share',
    shareIncludeLabel: 'Attach Scenario',
    inputsTitle: 'BHYT Card, Care Route & Visit Costs',
    presetCrossCap: 'Cross H2 Cap · 80%',
    presetMidYear: 'H1→H2 Transition',
    presetOut50: 'H2 50% Outpatient',
    presetSpec40: 'Specialized 40%',
    evalPeriodLabel: 'Treatment Period (2026)',
    periodH2: '2026-H2 (from 2026-07-01 · 2,530,000 VND)',
    periodH1: '2026-H1 (2026-01-01–06-30 · 2,340,000 VND)',
    benefitRateLabel: 'BHYT Card Benefit Rate (Art. 22.1 & Res. 261)',
    rate80: '80% (Standard / household)',
    rate95: '95% (Pensioners / disability)',
    rate100: '100% (<6, poor/near-poor, ≥75 soc. pen.)',
    has5YrLabel: '5+ Consecutive Years (Max Gap ≤ 90 Days)?',
    yes5Yr: 'Yes (≥ 5 consecutive years)',
    no5Yr: 'No (< 5 years or gap > 90 days)',
    careRouteLabel: 'Hospital Tier & Care Route (Art. 22.4 & Decree 188 Art. 19)',
    route_in_network: 'In-Network / Referral / Residence / Emergency (100% · Counts)',
    route_primary_level: 'Primary Facility / Regional Polyclinic Outpatient (100% Exempt · Counts)',
    route_rare_severe_bypass: 'Rare / Severe Disease Bypass TT 01/2025 — Art. 22.4.a (100% · Counts)',
    route_special_region_inpatient: 'Ethnic Minority / Poor Living in Disadvantaged Areas or Island Residents (Specialized Inpatient) — 22.4.b (100% · Counts)',
    route_basic_old_district: 'Basic / Specialized Formerly District Hospital — 22.4.đ (100% · Counts)',
    route_basic_outpatient_lt50: 'Basic Outpatient <50 pts or Provisional Tier (Excl. Former Prov/Central) — 22.4.e / Art. 19.1 (100% · Counts)',
    route_basic_outpatient_50_70: 'Basic Outpatient 50–<70 pts or Former Provincial/Central — 22.4.e / Art. 19.2–3 (H2: 50% · Counts)',
    route_basic_inpatient: 'Self-Referred Basic Inpatient — Art. 22.4.d (100% · EXCLUDED)',
    route_specialized_old_provincial_outpatient: 'Specialized Outpatient Formerly Provincial — 22.4.h / Art. 19.4 (H2: 50% · EXCLUDED)',
    route_specialized_old_provincial_inpatient: 'Specialized Inpatient Formerly Provincial — Art. 22.4.h (100% · EXCLUDED)',
    route_specialized_inpatient: 'Self-Referred Specialized Inpatient — Art. 22.4.g (40% · EXCLUDED)',
    route_specialized_outpatient: 'Self-Referred Specialized Outpatient (Non-Exempt) (0% · EXCLUDED)',
    priorH1Label: 'Prior 2026-H1 Qualifying Co-Payments Paid (VND)',
    priorH2Label: 'Prior 2026-H2 Qualifying Co-Payments Before This Visit (VND)',
    visitCoveredLabel: 'Current Visit BHYT-Covered Cost (VND)',
    visitNonBhytLabel: 'Non-BHYT / VIP Room / On-Demand Surcharge (VND)',
    legalNote: '2026 statutory estimator under Law 51/2024/QH15, Decree 188/2025/ND-CP, Resolution 261/2025/QH15 & Decree 161/2026/ND-CP. Art. 22.1.d exempts 100% of qualifying co-pay strictly exceeding > 6× base salary once 5-year continuity is simultaneously met; Art. 22.4.d/g/h, out-of-network penalties & on-demand surcharges (Art. 20) never count. Nearest-1-VND half-up rounding is an estimator convention.',
    helpTitle: 'Help, Official Sources (VN 2026) & Privacy',
    sourcesHeading: 'Official 2026 Primary Sources',
    sourcesBody: 'Law 51/2024/QH15 (Art. 22 & Art. 3.5.b); Decree 188/2025/ND-CP (Art. 17 <15% single-visit rule, Art. 18 5-year continuity & clause 2c mid-year transition formula, Art. 19 2026-07-01 50% outpatient schedule, Art. 20 on-demand care); Resolution 261/2025/QH15 (near-poor & ≥75 social-pension seniors at 100% eff. 2026-01-01); Decree 161/2026/ND-CP (2,530,000 VND eff. 2026-07-01); Decree 73/2024/ND-CP (2,340,000 VND 2026-H1); Circular 01/2025/TT-BYT; Official Letters 2275/BHXH-CSYT & 6872/BYT-BH.',
    assumptionsHeading: 'Calculation Rules & Scope Exclusions',
    assumptionsBody: 'Exact BigInt integer VND arithmetic (zero IEEE-754 floats) with nearest-1-VND half-up rounding as an estimator convention (hospital billing may differ by ±1 VND). Excludes: armed-forces Decree 70/2015 & 74/2025 rules, high-tech device ceilings (Art. 16), patient transport reimbursement (Art. 14), cross-year Dec 31–Jan 1 stay splits, and drug-shortage direct claims (Art. 55–57).',
    saveLocalLabel: 'Save inputs locally on this device (default: off)',
    saveLocalBtn: 'Save Locally',
    clearSavedBtn: 'Clear Saved Data',
    updates: 'Updates & Offline',
    updateBtn: 'Update App',
    browserUpdates: 'The app checks for updates when online.',
    downloadOffline: 'Download Offline HTML',
    downloadHelp: 'Save a single self-contained HTML file that runs 100% offline.',
    fixedVersion: 'Standalone offline snapshot (no internet required).',
    undoBtn: 'Undo',
    toastCopied: 'Summary copied',
    toastCsvExported: 'CSV exported',
    toastShared: 'Link copied',
    toastReset: 'Reset to defaults',
    toastSavedOn: 'Local saving enabled on this device',
    toastSavedOff: 'Local saving disabled and cleared',
    toastCleared: 'Saved local data cleared',
    toastSaveFailed: 'Could not save locally (storage full or blocked).',
    toastClearFailed: 'Could not clear all local storage keys. Please retry.',
    toastHashInvalid: 'Invalid scenario link — defaults loaded.',
    errOutOfWindow: 'System date is outside the 2026 statutory window (2026-01-01 to 2026-12-31).',
    errH2InH1: 'Prior 2026-H2 co-payments (> 0) are not allowed when evaluating 2026-H1.',
    errInvalidNumber: 'Enter a non-negative integer VND amount (no commas or decimals) within valid bounds.',
    noticeMidYear: 'Applying Decree 188/2025 Art. 18.2.c mid-year formula: (6 − H1 / 2,340,000) × 2,530,000.',
    noticeH1Bypass: 'H1 qualifying co-pay already reached ≥ 14,040,000 VND: H2 transition formula bypassed (Art. 18.2.c).',
    noticeSmallVisit: 'Single-visit BHYT cost < 15% base salary: automatic 100% base rate applies (Art. 22.1.b & Decree 188 Art. 17).',
    noticeNonQualifyingRoute: 'Selected care route is excluded from 6-month cap accumulation & 5-year exemption under Art. 22.1.d.',
    noticeHistExcess: 'Prior historical excess detected — subject to BHXH verification under Letter 6872/BYT-BH (not refundable before reaching 5 consecutive years).',
    subPreCap: 'Pre-cap',
    subCounts: 'Counts toward 6× cap',
    subNoCounts: 'Excluded from 6× cap',
    subCapNoteH2: 'H2 base: 2,530,000 VND',
    subCapNoteH1: 'H1 base: 2,340,000 VND',
    subCapNoteTrans: 'Art. 18.2.c adjusted cap',
    subPaidPreCap: 'Theoretical pre-exemption',
    subSavedExempt: 'Exempt directly at hospital',
    subSavedNone: 'No cap exemption this visit',
    subRemainDone: '2026 cap reached / exceeded',
    subRemainLeft: 'Qualifying co-pay needed',
    author: "TaiOne sounds like Taiwan. If these little tools make your day a bit easier, I hope they’ll bring Taiwan a little closer to your heart."
  }
};

function matchLanguage(code) {
  const c = String(code || '').toLowerCase();
  if (c.startsWith('en')) return 'en';
  if (c.startsWith('vi')) return 'vi';
  return null;
}

function detectLanguage(list) {
  const arr = Array.isArray(list) ? list : [list];
  for (const item of arr) {
    const m = matchLanguage(item);
    if (m) return m;
  }
  return 'vi';
}

const api = { messages, matchLanguage, detectLanguage };

/* taione-brand-footer */
;(function(){
  var _b = {"en":{"author":"TaiOne sounds like Taiwan. If these little tools make your day a bit easier, I hope they’ll bring Taiwan a little closer to your heart.","moreApps":"More apps by TaiOne ↗","feedback":"Report issue / suggestion / wish"},"zh-TW":{"author":"TaiOne，諧音「臺灣」。希望你喜歡這些小工具，也因此多喜歡臺灣一點。","moreApps":"查看 TaiOne 的其他應用程式 ↗","feedback":"回報問題／建議／敲碗"},"zh-CN":{"author":"TaiOne，谐音“台湾”。希望你喜欢这些小工具，也因此多喜欢台湾一点。","moreApps":"查看 TaiOne 的其他应用 ↗","feedback":"反馈问题／建议／许愿"},"ja":{"author":"TaiOne は「台湾」と響きが似ています。この小さなツールを気に入って、台湾のことも少し好きになってくれたらうれしいです。","moreApps":"TaiOne の他のアプリを見る ↗","feedback":"不具合報告・ご提案・リクエスト"},"ko":{"author":"TaiOne은 대만의 영어 이름인 Taiwan과 발음이 비슷해요. 이 작은 도구들이 마음에 드셨다면 대만도 조금 더 좋아해 주시면 좋겠어요.","moreApps":"TaiOne의 다른 앱 보기 ↗","feedback":"문제 신고 / 제안 / 새 앱 요청"},"es":{"author":"TaiOne suena a Taiwán. Si te gustan estas pequeñas herramientas, espero que también le tomes un poco más de cariño a Taiwán.","moreApps":"Más apps de TaiOne ↗","feedback":"Reportar problema / sugerencia / idea"},"pt":{"author":"TaiOne soa como Taiwan. Se você gostar destas pequenas ferramentas, espero que goste um pouquinho mais de Taiwan também.","moreApps":"Mais apps de TaiOne ↗","feedback":"Relatar problema / sugestão / ideia"},"fr":{"author":"TaiOne se prononce presque comme Taïwan. Si ces petits outils vous plaisent, j’espère qu’ils vous feront aimer Taïwan un peu plus.","moreApps":"Plus d’apps de TaiOne ↗","feedback":"Signaler un bug / suggestion / idée"},"de":{"author":"TaiOne klingt wie Taiwan. Wenn dir diese kleinen Helfer gefallen, hoffe ich, dass dir auch Taiwan ein wenig mehr ans Herz wächst.","moreApps":"Weitere Apps von TaiOne ↗","feedback":"Problem melden / Vorschlag / Wunsch"},"it":{"author":"TaiOne suona come Taiwan. Se questi piccoli strumenti ti piacciono, spero che ti facciano amare un po’ di più anche Taiwan.","moreApps":"Altre app di TaiOne ↗","feedback":"Segnala problema / suggerimento / idea"},"ru":{"author":"TaiOne созвучно слову «Тайвань». Надеюсь, если вам понравятся эти маленькие инструменты, Тайвань тоже станет вам чуточку ближе.","moreApps":"Другие приложения TaiOne ↗","feedback":"Сообщить о проблеме / идея / пожелание"},"tr":{"author":"TaiOne, Tayvan gibi okunuyor. Umarım bu küçük araçları beğenir ve Tayvan’ı da biraz daha seversiniz.","moreApps":"TaiOne’un diğer uygulamaları ↗","feedback":"Sorun bildir / öneri / yeni uygulama isteği"},"ar":{"author":"يُشبه نطق TaiOne اسم تايوان. إذا أعجبتك هذه الأدوات الصغيرة، فأتمنى أن تحبّ تايوان أكثر قليلًا أيضًا.","moreApps":"المزيد من تطبيقات TaiOne ↗","feedback":"الإبلاغ عن مشكلة / اقتراح / أمنية"},"hi":{"author":"TaiOne सुनने में ताइवान जैसा लगता है। उम्मीद है कि अगर आपको ये छोटे-छोटे टूल पसंद आएँ, तो ताइवान भी थोड़ा और प्यारा लगेगा।","moreApps":"TaiOne के अन्य ऐप ↗","feedback":"समस्या रिपोर्ट / सुझाव / नए ऐप का अनुरोध"},"bn":{"author":"TaiOne নামটি শুনতে তাইওয়ানের মতো। আশা করি এই ছোট ছোট টুলগুলো আপনার ভালো লাগলে তাইওয়ানকেও আরেকটু বেশি ভালো লাগবে।","moreApps":"TaiOne-এর অন্যান্য অ্যাপ ↗","feedback":"সমস্যা জানান / পরামর্শ / নতুন অ্যাপের অনুরোধ"},"id":{"author":"TaiOne terdengar seperti Taiwan. Jika Anda menyukai alat-alat kecil ini, semoga Anda juga makin menyukai Taiwan.","moreApps":"Aplikasi TaiOne lainnya ↗","feedback":"Laporkan masalah / saran / ide aplikasi"},"vi":{"author":"TaiOne nghe gần giống Taiwan, tên tiếng Anh của Đài Loan. Nếu bạn thích những công cụ nhỏ này, hy vọng bạn cũng sẽ yêu Đài Loan thêm một chút.","moreApps":"Ứng dụng khác của TaiOne ↗","feedback":"Báo lỗi / góp ý / đề xuất ứng dụng"},"th":{"author":"TaiOne ออกเสียงคล้ายกับคำว่าไต้หวัน ถ้าคุณชอบเครื่องมือเล็ก ๆ เหล่านี้ ก็หวังว่าคุณจะชอบไต้หวันมากขึ้นอีกนิดด้วย","moreApps":"แอปอื่น ๆ ของ TaiOne ↗","feedback":"แจ้งปัญหา / ข้อเสนอแนะ / ขอแอปใหม่"}};
  if (typeof messages === 'object' && messages) {
    for (var _k in messages) {
      if (!Object.prototype.hasOwnProperty.call(messages, _k)) continue;
      var _src = _b[_k] || _b[_k.split('-')[0]] || _b.en;
      var _o = messages[_k];
      if (!_o || typeof _o !== 'object') continue;
      var _add = {};
      if (!_o.author) _add.author = _src.author;
      if (!_o.moreApps) _add.moreApps = _src.moreApps;
      if (!_o.feedback) _add.feedback = _src.feedback;
      if (Object.keys(_add).length) {
        if (Object.isExtensible(_o)) Object.assign(_o, _add);
        else if (Object.isExtensible(messages)) messages[_k] = Object.freeze(Object.assign({}, _o, _add));
      }
    }
  }
})();


/* taione-share-result-i18n */
;(function(){
  var _sr = {"en":{"shareResult":"Share Result","shareCopied":"Result & link copied"},"zh-TW":{"shareResult":"分享結果","shareCopied":"已複製試算結果與連結"},"zh-HK":{"shareResult":"分享結果","shareCopied":"已複製試算結果與連結"},"zh-CN":{"shareResult":"分享结果","shareCopied":"已复制试算结果与链接"},"ja":{"shareResult":"結果を共有","shareCopied":"試算結果とリンクをコピーしました"},"ko":{"shareResult":"결과 공유","shareCopied":"계산 결과와 링크를 복사했습니다"},"de":{"shareResult":"Ergebnis teilen","shareCopied":"Ergebnis & Link kopiert"},"fr":{"shareResult":"Partager le résultat","shareCopied":"Résultat et lien copiés"},"es":{"shareResult":"Compartir resultado","shareCopied":"Resultado y enlace copiados"},"pt":{"shareResult":"Compartilhar resultado","shareCopied":"Resultado e link copiados"},"it":{"shareResult":"Condividi risultato","shareCopied":"Risultato e link copiati"},"nl":{"shareResult":"Resultaat delen","shareCopied":"Resultaat en link gekopieerd"},"sv":{"shareResult":"Dela resultat","shareCopied":"Resultat och länk kopierade"},"da":{"shareResult":"Del resultat","shareCopied":"Resultat og link kopieret"},"nb":{"shareResult":"Del resultat","shareCopied":"Resultat og lenke kopiert"},"no":{"shareResult":"Del resultat","shareCopied":"Resultat og lenke kopiert"},"pl":{"shareResult":"Udostępnij wynik","shareCopied":"Skopiowano wynik i link"},"ar":{"shareResult":"مشاركة النتيجة","shareCopied":"تم نسخ النتيجة والرابط"},"hi":{"shareResult":"परिणाम साझा करें","shareCopied":"परिणाम और लिंक कॉपी किए गए"},"id":{"shareResult":"Bagikan Hasil","shareCopied":"Hasil & tautan disalin"},"ms":{"shareResult":"Kongsi Hasil","shareCopied":"Hasil & pautan disalin"},"th":{"shareResult":"แชร์ผลลัพธ์","shareCopied":"คัดลอกผลลัพธ์และลิงก์แล้ว"},"vi":{"shareResult":"Chia sẻ kết quả","shareCopied":"Đã sao chép kết quả và liên kết"},"fil":{"shareResult":"Ibahagi ang Resulta","shareCopied":"Nakopya ang resulta at link"},"ru":{"shareResult":"Поделиться","shareCopied":"Результат и ссылка скопированы"},"tr":{"shareResult":"Sonucu Paylaş","shareCopied":"Sonuç ve bağlantı kopyalandı"},"bn":{"shareResult":"ফলাফল শেয়ার করুন","shareCopied":"ফলাফল ও লিঙ্ক কপি হয়েছে"}};
  if (typeof messages === 'object' && messages) {
    for (var _k in messages) {
      if (!Object.prototype.hasOwnProperty.call(messages, _k)) continue;
      var _src = _sr[_k] || _sr[_k.split('-')[0]] || _sr.en;
      var _o = messages[_k];
      if (!_o || typeof _o !== 'object') continue;
      var _add = {};
      if (!_o.shareResult) _add.shareResult = _src.shareResult;
      if (!_o.shareCopied) _add.shareCopied = _src.shareCopied;
      if (Object.keys(_add).length) {
        if (Object.isExtensible(_o)) Object.assign(_o, _add);
        else if (Object.isExtensible(messages)) messages[_k] = Object.freeze(Object.assign({}, _o, _add));
      }
    }
  }
})();
if (typeof module !== 'undefined' && module.exports) {
  module.exports = api;
} else if (typeof window !== 'undefined') {
  window.messages = messages;
  window.matchLanguage = matchLanguage;
  window.detectLanguage = detectLanguage;
}
})();
