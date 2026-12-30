'use strict';
// Auto-generated calculator-kit descriptor payload for classic script & CommonJS adapters.
(function (root) {
  const descriptor = Object.freeze({
  "schemaVersion": "1.0.0",
  "id": "vn-bhyt-cap",
  "revision": "1.1.0",
  "mode": "production",
  "templates": [
    "A",
    "C",
    "D",
    "F"
  ],
  "crossPeriodPolicy": "eventDate",
  "LAW_META": {
    "region": "VN",
    "jurisdiction": "Vietnam",
    "taxYear": 2026,
    "effectiveFrom": "2026-01-01",
    "effectiveTo": "2026-12-31",
    "reviewDue": "2026-12-31",
    "authority": "Quốc hội / Chính phủ / Bộ Y tế / BHXH Việt Nam — Luật BHYT sửa đổi 51/2024/QH15 (Điều 22, Điều 3.5.b), Nghị định 188/2025/NĐ-CP (Điều 17–20, 70), Nghị quyết 261/2025/QH15 (Điều 2.1.a), Nghị định 161/2026/NĐ-CP, Nghị định 73/2024/NĐ-CP, Thông tư 01/2025/TT-BYT, Công văn 2275/BHXH-CSYT & 6872/BYT-BH",
    "officialUrl": "https://vanban.chinhphu.vn/?pageid=27160&docid=212479",
    "checkedAt": "2026-12-30",
    "timeZone": "Asia/Ho_Chi_Minh",
    "sources": [
      "vanban.chinhphu.vn/?pageid=27160&docid=212479 — Luật số 51/2024/QH15 (Điều 22 mức hưởng, 5 năm liên tục > 6 lần mức tham chiếu, khoản 4 phân cấp ban đầu/cơ bản/chuyên sâu; Điều 3.5.b mức tham chiếu = mức lương cơ sở).",
      "vanban.chinhphu.vn/?pageid=27160&docid=214515 — Nghị định 188/2025/NĐ-CP (Điều 17 ngưỡng <15%, Điều 18 5 năm liên tục & công thức chuyển tiếp mức lương cơ sở khoản 2 điểm c, Điều 19 lộ trình ngoại trú 50% từ 01/07/2026, Điều 20 KCB theo yêu cầu).",
      "vanban.chinhphu.vn/?docid=218107&pageid=27160&typegroupid=4 — Nghị định 161/2026/NĐ-CP (mức lương cơ sở 2.530.000 ₫/tháng từ 01/07/2026) & Nghị định 73/2024/NĐ-CP (2.340.000 ₫/tháng 2026-H1).",
      "chinhsachonline.chinhphu.vn — Nghị quyết 261/2025/QH15 (hộ cận nghèo & người từ đủ 75 tuổi hưởng trợ cấp hưu trí xã hội hưởng 100% từ 01/01/2026); Thông tư 01/2025/TT-BYT; Công văn 2275/BHXH-CSYT & 6872/BYT-BH."
    ],
    "exclusions": [
      "Excludes special armed-forces/revolutionary sub-rules under Decree 70/2015/NĐ-CP & Decree 74/2025/NĐ-CP, high-tech medical device per-use ceilings (Điều 16 NĐ 188/2025), and inter-hospital transport fuel reimbursement (Điều 14).",
      "Excludes cross-year inpatient stays spanning Dec 31 – Jan 1 (split by calendar year under Điều 18.2.a), drug-shortage direct-payment claims (Điều 55–57), and commercial supplemental health insurance.",
      "Historical excess above the 6-month cap (priorHistoricalExcessVnd) requires BHXH verification under Công văn 6872/BYT-BH and is not automatically refundable for periods before achieving 5 consecutive years."
    ],
    "assumptions": [
      "All monetary arithmetic uses exact BigInt integer VND (zero IEEE-754 floats) with nearest-1-VND half-up rounding as an estimator convention applied once per division (hospital billing software may vary by ±1 VND).",
      "Strict \">\" comparison governs the Điều 22.1.d 100% exemption trigger (AT_THRESHOLD at exact equality === cap), while Điều 18.2.c uses \">=\" (C_H1 >= 14,040,000 VND) to bypass the mid-year transition formula."
    ]
  },
  "privacy": {
    "storage": "optIn",
    "share": "none",
    "shareFields": [],
    "allowSensitiveShare": false
  },
  "ruleSets": [
    {
      "id": "vn-bhyt-cap-2026-h1",
      "from": "2026-01-01",
      "toExclusive": "2026-07-01",
      "paramsRef": "vn2026"
    },
    {
      "id": "vn-bhyt-cap-2026-h2",
      "from": "2026-07-01",
      "toExclusive": "2027-01-01",
      "paramsRef": "vn2026"
    }
  ],
  "format": {
    "currency": "VND",
    "moneyDigits": 0,
    "decimal": ".",
    "group": ",",
    "date": "YYYY-MM-DD",
    "rounding": "HALF_UP"
  },
  "inputs": [
    {
      "id": "evalPeriod",
      "type": "enum",
      "options": [
        "2026-H2",
        "2026-H1"
      ],
      "default": "2026-H2",
      "privacy": "public",
      "required": true
    },
    {
      "id": "benefitRatePct",
      "type": "enum",
      "options": [
        "80",
        "95",
        "100"
      ],
      "default": "80",
      "privacy": "private",
      "required": true
    },
    {
      "id": "has5YearsContinuous",
      "type": "enum",
      "options": [
        "1",
        "0"
      ],
      "default": "1",
      "privacy": "private",
      "required": true
    },
    {
      "id": "careRoute",
      "type": "enum",
      "options": [
        "in_network",
        "primary_level",
        "rare_severe_bypass",
        "special_region_inpatient",
        "basic_old_district",
        "basic_outpatient_lt50",
        "basic_outpatient_50_70",
        "basic_inpatient",
        "specialized_old_provincial_outpatient",
        "specialized_old_provincial_inpatient",
        "specialized_inpatient",
        "specialized_outpatient"
      ],
      "default": "in_network",
      "privacy": "private",
      "required": true
    },
    {
      "id": "priorH1QualifyingCopayVnd",
      "type": "money",
      "min": "0",
      "max": "500000000",
      "default": "0",
      "allowGrouping": false,
      "privacy": "private",
      "required": true
    },
    {
      "id": "priorH2QualifyingCopayVnd",
      "type": "money",
      "min": "0",
      "max": "500000000",
      "default": "10000000",
      "allowGrouping": false,
      "privacy": "private",
      "required": true
    },
    {
      "id": "visitCoveredCostVnd",
      "type": "money",
      "min": "0",
      "max": "2000000000",
      "default": "40000000",
      "allowGrouping": false,
      "privacy": "private",
      "required": true
    },
    {
      "id": "visitNonBhytCostVnd",
      "type": "money",
      "min": "0",
      "max": "2000000000",
      "default": "0",
      "allowGrouping": false,
      "privacy": "private",
      "required": true
    }
  ],
  "presets": [
    {
      "id": "crossCapH2",
      "kind": "official",
      "values": {
        "evalPeriod": "2026-H2",
        "benefitRatePct": "80",
        "has5YearsContinuous": "1",
        "careRoute": "in_network",
        "priorH1QualifyingCopayVnd": "0",
        "priorH2QualifyingCopayVnd": "10000000",
        "visitCoveredCostVnd": "40000000",
        "visitNonBhytCostVnd": "0"
      }
    },
    {
      "id": "midYearTransition",
      "kind": "official",
      "values": {
        "evalPeriod": "2026-H2",
        "benefitRatePct": "80",
        "has5YearsContinuous": "1",
        "careRoute": "in_network",
        "priorH1QualifyingCopayVnd": "7020000",
        "priorH2QualifyingCopayVnd": "0",
        "visitCoveredCostVnd": "50000000",
        "visitNonBhytCostVnd": "0"
      }
    },
    {
      "id": "outpatient50H2",
      "kind": "official",
      "values": {
        "evalPeriod": "2026-H2",
        "benefitRatePct": "80",
        "has5YearsContinuous": "1",
        "careRoute": "basic_outpatient_50_70",
        "priorH1QualifyingCopayVnd": "0",
        "priorH2QualifyingCopayVnd": "15000000",
        "visitCoveredCostVnd": "4000000",
        "visitNonBhytCostVnd": "0"
      }
    },
    {
      "id": "specializedInpatient",
      "kind": "official",
      "values": {
        "evalPeriod": "2026-H2",
        "benefitRatePct": "80",
        "has5YearsContinuous": "1",
        "careRoute": "specialized_inpatient",
        "priorH1QualifyingCopayVnd": "0",
        "priorH2QualifyingCopayVnd": "15180000",
        "visitCoveredCostVnd": "20000000",
        "visitNonBhytCostVnd": "1000000"
      }
    }
  ],
  "params": {
    "vn2026": {
      "baseH1Vnd": "2340000",
      "capH1Vnd": "14040000",
      "thresh15H1Vnd": "351000",
      "baseH2Vnd": "2530000",
      "capH2Vnd": "15180000",
      "thresh15H2Vnd": "379500",
      "maxPriorCopayVnd": "500000000",
      "routeH1": {
        "in_network": {
          "pct": "100",
          "counts": true,
          "primary": false
        },
        "primary_level": {
          "pct": "100",
          "counts": true,
          "primary": true
        },
        "rare_severe_bypass": {
          "pct": "100",
          "counts": true,
          "primary": false
        },
        "special_region_inpatient": {
          "pct": "100",
          "counts": true,
          "primary": false
        },
        "basic_old_district": {
          "pct": "100",
          "counts": true,
          "primary": false
        },
        "basic_outpatient_lt50": {
          "pct": "100",
          "counts": true,
          "primary": false
        },
        "basic_outpatient_50_70": {
          "pct": "0",
          "counts": false,
          "primary": false
        },
        "basic_inpatient": {
          "pct": "100",
          "counts": false,
          "primary": false
        },
        "specialized_old_provincial_outpatient": {
          "pct": "0",
          "counts": false,
          "primary": false
        },
        "specialized_old_provincial_inpatient": {
          "pct": "100",
          "counts": false,
          "primary": false
        },
        "specialized_inpatient": {
          "pct": "40",
          "counts": false,
          "primary": false
        },
        "specialized_outpatient": {
          "pct": "0",
          "counts": false,
          "primary": false
        }
      },
      "routeH2": {
        "in_network": {
          "pct": "100",
          "counts": true,
          "primary": false
        },
        "primary_level": {
          "pct": "100",
          "counts": true,
          "primary": true
        },
        "rare_severe_bypass": {
          "pct": "100",
          "counts": true,
          "primary": false
        },
        "special_region_inpatient": {
          "pct": "100",
          "counts": true,
          "primary": false
        },
        "basic_old_district": {
          "pct": "100",
          "counts": true,
          "primary": false
        },
        "basic_outpatient_lt50": {
          "pct": "100",
          "counts": true,
          "primary": false
        },
        "basic_outpatient_50_70": {
          "pct": "50",
          "counts": true,
          "primary": false
        },
        "basic_inpatient": {
          "pct": "100",
          "counts": false,
          "primary": false
        },
        "specialized_old_provincial_outpatient": {
          "pct": "50",
          "counts": false,
          "primary": false
        },
        "specialized_old_provincial_inpatient": {
          "pct": "100",
          "counts": false,
          "primary": false
        },
        "specialized_inpatient": {
          "pct": "40",
          "counts": false,
          "primary": false
        },
        "specialized_outpatient": {
          "pct": "0",
          "counts": false,
          "primary": false
        }
      },
      "benefitMap": {
        "80": {
          "pct": "80"
        },
        "95": {
          "pct": "95"
        },
        "100": {
          "pct": "100"
        }
      }
    }
  },
  "nodes": [
    {
      "id": "zero",
      "op": "const",
      "value": {
        "int": "0"
      }
    },
    {
      "id": "hundred",
      "op": "const",
      "value": {
        "int": "100"
      }
    },
    {
      "id": "isH2",
      "op": "logic.eq",
      "args": [
        "$in.evalPeriod",
        "2026-H2"
      ]
    },
    {
      "id": "has5Yr",
      "op": "logic.eq",
      "args": [
        "$in.has5YearsContinuous",
        "1"
      ]
    },
    {
      "id": "maxAllowedH2",
      "op": "logic.if",
      "args": [
        "$n.isH2",
        "$p.maxPriorCopayVnd",
        "$n.zero"
      ]
    },
    {
      "id": "validPriorH2",
      "op": "round.clamp",
      "args": [
        "$in.priorH2QualifyingCopayVnd"
      ],
      "hardMin": {
        "int": "0"
      },
      "hardMax": "$n.maxAllowedH2",
      "errorField": "priorH2QualifyingCopayVnd"
    },
    {
      "id": "routePctH1Raw",
      "op": "lookup.exact",
      "args": [
        "$p.routeH1",
        "$in.careRoute"
      ],
      "field": "pct"
    },
    {
      "id": "routePctH2Raw",
      "op": "lookup.exact",
      "args": [
        "$p.routeH2",
        "$in.careRoute"
      ],
      "field": "pct"
    },
    {
      "id": "routePctRaw",
      "op": "logic.if",
      "args": [
        "$n.isH2",
        "$n.routePctH2Raw",
        "$n.routePctH1Raw"
      ]
    },
    {
      "id": "routePct",
      "op": "math.add",
      "args": [
        "$n.routePctRaw",
        "$n.zero"
      ]
    },
    {
      "id": "routeCountsH1",
      "op": "lookup.exact",
      "args": [
        "$p.routeH1",
        "$in.careRoute"
      ],
      "field": "counts"
    },
    {
      "id": "routeCountsH2",
      "op": "lookup.exact",
      "args": [
        "$p.routeH2",
        "$in.careRoute"
      ],
      "field": "counts"
    },
    {
      "id": "routeCountsTowardCap",
      "op": "logic.if",
      "args": [
        "$n.isH2",
        "$n.routeCountsH2",
        "$n.routeCountsH1"
      ]
    },
    {
      "id": "isPrimaryExempt",
      "op": "lookup.exact",
      "args": [
        "$p.routeH2",
        "$in.careRoute"
      ],
      "field": "primary"
    },
    {
      "id": "cardBenefitPctRaw",
      "op": "lookup.exact",
      "args": [
        "$p.benefitMap",
        "$in.benefitRatePct"
      ],
      "field": "pct"
    },
    {
      "id": "cardBenefitPct",
      "op": "math.add",
      "args": [
        "$n.cardBenefitPctRaw",
        "$n.zero"
      ]
    },
    {
      "id": "activeBaseSalaryRaw",
      "op": "logic.if",
      "args": [
        "$n.isH2",
        "$p.baseH2Vnd",
        "$p.baseH1Vnd"
      ]
    },
    {
      "id": "activeBaseSalaryVnd",
      "op": "math.add",
      "args": [
        "$n.activeBaseSalaryRaw",
        "$n.zero"
      ]
    },
    {
      "id": "singleVisit15PctRaw",
      "op": "logic.if",
      "args": [
        "$n.isH2",
        "$p.thresh15H2Vnd",
        "$p.thresh15H1Vnd"
      ]
    },
    {
      "id": "singleVisit15PctThresholdVnd",
      "op": "math.add",
      "args": [
        "$n.singleVisit15PctRaw",
        "$n.zero"
      ]
    },
    {
      "id": "h1MetCap",
      "op": "logic.gte",
      "args": [
        "$in.priorH1QualifyingCopayVnd",
        "$p.capH1Vnd"
      ]
    },
    {
      "id": "h1ShortfallRaw",
      "op": "math.sub",
      "args": [
        "$p.capH1Vnd",
        "$in.priorH1QualifyingCopayVnd"
      ]
    },
    {
      "id": "h1Shortfall",
      "op": "math.max",
      "args": [
        "$n.h1ShortfallRaw",
        "$n.zero"
      ]
    },
    {
      "id": "h2ReqFormula",
      "op": "math.mulDivRound",
      "args": [
        "$n.h1Shortfall",
        "$p.baseH2Vnd",
        "$p.baseH1Vnd"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "h2ReqInH2",
      "op": "logic.if",
      "args": [
        "$n.h1MetCap",
        "$n.zero",
        "$n.h2ReqFormula"
      ]
    },
    {
      "id": "h2RequiredCopayVnd",
      "op": "logic.if",
      "args": [
        "$n.isH2",
        "$n.h2ReqInH2",
        "$n.zero"
      ]
    },
    {
      "id": "effCapH2SubB",
      "op": "math.add",
      "args": [
        "$in.priorH1QualifyingCopayVnd",
        "$n.h2ReqFormula"
      ]
    },
    {
      "id": "effCapInH2",
      "op": "logic.if",
      "args": [
        "$n.h1MetCap",
        "$p.capH1Vnd",
        "$n.effCapH2SubB"
      ]
    },
    {
      "id": "effective2026CapRaw",
      "op": "logic.if",
      "args": [
        "$n.isH2",
        "$n.effCapInH2",
        "$p.capH1Vnd"
      ]
    },
    {
      "id": "effective2026CapVnd",
      "op": "math.add",
      "args": [
        "$n.effective2026CapRaw",
        "$n.zero"
      ]
    },
    {
      "id": "remH1Raw",
      "op": "math.sub",
      "args": [
        "$p.capH1Vnd",
        "$in.priorH1QualifyingCopayVnd"
      ]
    },
    {
      "id": "remH1",
      "op": "math.max",
      "args": [
        "$n.remH1Raw",
        "$n.zero"
      ]
    },
    {
      "id": "remH2SubBRaw",
      "op": "math.sub",
      "args": [
        "$n.h2ReqFormula",
        "$n.validPriorH2"
      ]
    },
    {
      "id": "remH2SubB",
      "op": "math.max",
      "args": [
        "$n.remH2SubBRaw",
        "$n.zero"
      ]
    },
    {
      "id": "remInH2",
      "op": "logic.if",
      "args": [
        "$n.h1MetCap",
        "$n.zero",
        "$n.remH2SubB"
      ]
    },
    {
      "id": "remainingCapBeforeVisitVnd",
      "op": "logic.if",
      "args": [
        "$n.isH2",
        "$n.remInH2",
        "$n.remH1"
      ]
    },
    {
      "id": "excH1Raw",
      "op": "math.sub",
      "args": [
        "$in.priorH1QualifyingCopayVnd",
        "$p.capH1Vnd"
      ]
    },
    {
      "id": "excH1",
      "op": "math.max",
      "args": [
        "$n.excH1Raw",
        "$n.zero"
      ]
    },
    {
      "id": "excH2SubA",
      "op": "math.add",
      "args": [
        "$n.excH1",
        "$n.validPriorH2"
      ]
    },
    {
      "id": "excH2SubBRaw",
      "op": "math.sub",
      "args": [
        "$n.validPriorH2",
        "$n.h2ReqFormula"
      ]
    },
    {
      "id": "excH2SubB",
      "op": "math.max",
      "args": [
        "$n.excH2SubBRaw",
        "$n.zero"
      ]
    },
    {
      "id": "excInH2",
      "op": "logic.if",
      "args": [
        "$n.h1MetCap",
        "$n.excH2SubA",
        "$n.excH2SubB"
      ]
    },
    {
      "id": "priorHistoricalExcessVnd",
      "op": "logic.if",
      "args": [
        "$n.isH2",
        "$n.excInH2",
        "$n.excH1"
      ]
    },
    {
      "id": "visitGt0",
      "op": "logic.gt",
      "args": [
        "$in.visitCoveredCostVnd",
        "$n.zero"
      ]
    },
    {
      "id": "visitLt15",
      "op": "logic.lt",
      "args": [
        "$in.visitCoveredCostVnd",
        "$n.singleVisit15PctThresholdVnd"
      ]
    },
    {
      "id": "routeGt0",
      "op": "logic.gt",
      "args": [
        "$n.routePct",
        "$n.zero"
      ]
    },
    {
      "id": "isSmallVisitExempt",
      "op": "logic.and",
      "args": [
        "$n.visitGt0",
        "$n.visitLt15",
        "$n.routeGt0"
      ]
    },
    {
      "id": "autoFullRate",
      "op": "logic.or",
      "args": [
        "$n.isSmallVisitExempt",
        "$n.isPrimaryExempt"
      ]
    },
    {
      "id": "baseBenefitRatePct",
      "op": "logic.if",
      "args": [
        "$n.autoFullRate",
        "$n.hundred",
        "$n.cardBenefitPct"
      ]
    },
    {
      "id": "bhytEligibleBaseVnd",
      "op": "math.mulDivRound",
      "args": [
        "$in.visitCoveredCostVnd",
        "$n.routePct",
        "$n.hundred"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "outOfNetworkPenaltyVnd",
      "op": "math.sub",
      "args": [
        "$in.visitCoveredCostVnd",
        "$n.bhytEligibleBaseVnd"
      ]
    },
    {
      "id": "visitPreCapBhytPaysVnd",
      "op": "math.mulDivRound",
      "args": [
        "$n.bhytEligibleBaseVnd",
        "$n.baseBenefitRatePct",
        "$n.hundred"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "visitPreCapStatutoryCopayVnd",
      "op": "math.sub",
      "args": [
        "$n.bhytEligibleBaseVnd",
        "$n.visitPreCapBhytPaysVnd"
      ]
    },
    {
      "id": "visitQualifyingCopayPreCapVnd",
      "op": "logic.if",
      "args": [
        "$n.routeCountsTowardCap",
        "$n.visitPreCapStatutoryCopayVnd",
        "$n.zero"
      ]
    },
    {
      "id": "nonQualifyingCopayVnd",
      "op": "logic.if",
      "args": [
        "$n.routeCountsTowardCap",
        "$n.zero",
        "$n.visitPreCapStatutoryCopayVnd"
      ]
    },
    {
      "id": "eligibleForCapExemption",
      "op": "logic.and",
      "args": [
        "$n.has5Yr",
        "$n.routeCountsTowardCap"
      ]
    },
    {
      "id": "capOverRaw",
      "op": "math.sub",
      "args": [
        "$n.visitQualifyingCopayPreCapVnd",
        "$n.remainingCapBeforeVisitVnd"
      ]
    },
    {
      "id": "capOverPos",
      "op": "math.max",
      "args": [
        "$n.capOverRaw",
        "$n.zero"
      ]
    },
    {
      "id": "visitCapExemptionSavedVnd",
      "op": "logic.if",
      "args": [
        "$n.eligibleForCapExemption",
        "$n.capOverPos",
        "$n.zero"
      ]
    },
    {
      "id": "visitActualQualifyingCopayVnd",
      "op": "math.sub",
      "args": [
        "$n.visitQualifyingCopayPreCapVnd",
        "$n.visitCapExemptionSavedVnd"
      ]
    },
    {
      "id": "visitBhytPaysVnd",
      "op": "math.add",
      "args": [
        "$n.visitPreCapBhytPaysVnd",
        "$n.visitCapExemptionSavedVnd"
      ]
    },
    {
      "id": "patSub1",
      "op": "math.add",
      "args": [
        "$n.visitActualQualifyingCopayVnd",
        "$n.nonQualifyingCopayVnd"
      ]
    },
    {
      "id": "patSub2",
      "op": "math.add",
      "args": [
        "$n.patSub1",
        "$n.outOfNetworkPenaltyVnd"
      ]
    },
    {
      "id": "visitPatientPaysVnd",
      "op": "math.add",
      "args": [
        "$n.patSub2",
        "$in.visitNonBhytCostVnd"
      ]
    },
    {
      "id": "totalVisitBillVnd",
      "op": "math.add",
      "args": [
        "$in.visitCoveredCostVnd",
        "$in.visitNonBhytCostVnd"
      ]
    },
    {
      "id": "priorTotalQualifying",
      "op": "math.add",
      "args": [
        "$in.priorH1QualifyingCopayVnd",
        "$n.validPriorH2"
      ]
    },
    {
      "id": "totalPaidQualifyingCopayAfterVisitVnd",
      "op": "math.add",
      "args": [
        "$n.priorTotalQualifying",
        "$n.visitActualQualifyingCopayVnd"
      ]
    },
    {
      "id": "totalPreCapQualifyingCopayAfterVisitVnd",
      "op": "math.add",
      "args": [
        "$n.priorTotalQualifying",
        "$n.visitQualifyingCopayPreCapVnd"
      ]
    },
    {
      "id": "remAfterRaw",
      "op": "math.sub",
      "args": [
        "$n.remainingCapBeforeVisitVnd",
        "$n.visitQualifyingCopayPreCapVnd"
      ]
    },
    {
      "id": "remainingCapAfterVisitVnd",
      "op": "math.max",
      "args": [
        "$n.remAfterRaw",
        "$n.zero"
      ]
    },
    {
      "id": "hasPriorExcess",
      "op": "logic.gt",
      "args": [
        "$n.priorHistoricalExcessVnd",
        "$n.zero"
      ]
    },
    {
      "id": "visitStrictlyOver",
      "op": "logic.gt",
      "args": [
        "$n.visitQualifyingCopayPreCapVnd",
        "$n.remainingCapBeforeVisitVnd"
      ]
    },
    {
      "id": "strictlyExceededCap",
      "op": "logic.or",
      "args": [
        "$n.hasPriorExcess",
        "$n.visitStrictlyOver"
      ]
    },
    {
      "id": "remAfterIsZero",
      "op": "logic.eq",
      "args": [
        "$n.remainingCapAfterVisitVnd",
        "$n.zero"
      ]
    },
    {
      "id": "notStrictlyOver",
      "op": "logic.not",
      "args": [
        "$n.strictlyExceededCap"
      ]
    },
    {
      "id": "atExactThreshold",
      "op": "logic.and",
      "args": [
        "$n.notStrictlyOver",
        "$n.remAfterIsZero"
      ]
    },
    {
      "id": "statusOver",
      "op": "logic.if",
      "args": [
        "$n.has5Yr",
        "EXEMPT_100",
        "OVER_CAP_NEED_5YR"
      ]
    },
    {
      "id": "statusNotOver",
      "op": "logic.if",
      "args": [
        "$n.atExactThreshold",
        "AT_THRESHOLD",
        "ACCUMULATING"
      ]
    },
    {
      "id": "activeExemptionStatus",
      "op": "logic.if",
      "args": [
        "$n.strictlyExceededCap",
        "$n.statusOver",
        "$n.statusNotOver"
      ]
    }
  ],
  "outputs": [
    {
      "id": "activeBaseSalaryVnd",
      "ref": "$n.activeBaseSalaryVnd",
      "type": "money"
    },
    {
      "id": "singleVisit15PctThresholdVnd",
      "ref": "$n.singleVisit15PctThresholdVnd",
      "type": "money"
    },
    {
      "id": "h2RequiredCopayVnd",
      "ref": "$n.h2RequiredCopayVnd",
      "type": "money"
    },
    {
      "id": "effective2026CapVnd",
      "ref": "$n.effective2026CapVnd",
      "type": "money"
    },
    {
      "id": "remainingCapBeforeVisitVnd",
      "ref": "$n.remainingCapBeforeVisitVnd",
      "type": "money"
    },
    {
      "id": "priorHistoricalExcessVnd",
      "ref": "$n.priorHistoricalExcessVnd",
      "type": "money"
    },
    {
      "id": "routePct",
      "ref": "$n.routePct",
      "type": "integer"
    },
    {
      "id": "routeCountsTowardCap",
      "ref": "$n.routeCountsTowardCap",
      "type": "boolean"
    },
    {
      "id": "isSmallVisitExempt",
      "ref": "$n.isSmallVisitExempt",
      "type": "boolean"
    },
    {
      "id": "isPrimaryExempt",
      "ref": "$n.isPrimaryExempt",
      "type": "boolean"
    },
    {
      "id": "baseBenefitRatePct",
      "ref": "$n.baseBenefitRatePct",
      "type": "integer"
    },
    {
      "id": "bhytEligibleBaseVnd",
      "ref": "$n.bhytEligibleBaseVnd",
      "type": "money"
    },
    {
      "id": "outOfNetworkPenaltyVnd",
      "ref": "$n.outOfNetworkPenaltyVnd",
      "type": "money"
    },
    {
      "id": "visitPreCapBhytPaysVnd",
      "ref": "$n.visitPreCapBhytPaysVnd",
      "type": "money"
    },
    {
      "id": "visitPreCapStatutoryCopayVnd",
      "ref": "$n.visitPreCapStatutoryCopayVnd",
      "type": "money"
    },
    {
      "id": "visitQualifyingCopayPreCapVnd",
      "ref": "$n.visitQualifyingCopayPreCapVnd",
      "type": "money"
    },
    {
      "id": "nonQualifyingCopayVnd",
      "ref": "$n.nonQualifyingCopayVnd",
      "type": "money"
    },
    {
      "id": "visitCapExemptionSavedVnd",
      "ref": "$n.visitCapExemptionSavedVnd",
      "type": "money"
    },
    {
      "id": "visitActualQualifyingCopayVnd",
      "ref": "$n.visitActualQualifyingCopayVnd",
      "type": "money"
    },
    {
      "id": "visitBhytPaysVnd",
      "ref": "$n.visitBhytPaysVnd",
      "type": "money",
      "role": "primary"
    },
    {
      "id": "visitPatientPaysVnd",
      "ref": "$n.visitPatientPaysVnd",
      "type": "money"
    },
    {
      "id": "totalVisitBillVnd",
      "ref": "$n.totalVisitBillVnd",
      "type": "money"
    },
    {
      "id": "totalPaidQualifyingCopayAfterVisitVnd",
      "ref": "$n.totalPaidQualifyingCopayAfterVisitVnd",
      "type": "money"
    },
    {
      "id": "totalPreCapQualifyingCopayAfterVisitVnd",
      "ref": "$n.totalPreCapQualifyingCopayAfterVisitVnd",
      "type": "money"
    },
    {
      "id": "remainingCapAfterVisitVnd",
      "ref": "$n.remainingCapAfterVisitVnd",
      "type": "money"
    },
    {
      "id": "strictlyExceededCap",
      "ref": "$n.strictlyExceededCap",
      "type": "boolean"
    },
    {
      "id": "atExactThreshold",
      "ref": "$n.atExactThreshold",
      "type": "boolean"
    },
    {
      "id": "activeExemptionStatus",
      "ref": "$n.activeExemptionStatus",
      "type": "string"
    }
  ],
  "layout": {
    "blocks": [
      {
        "type": "header"
      },
      {
        "type": "quickInputs"
      },
      {
        "type": "kpi",
        "refs": [
          "visitBhytPaysVnd",
          "visitPatientPaysVnd",
          "visitCapExemptionSavedVnd",
          "remainingCapAfterVisitVnd"
        ]
      },
      {
        "type": "compare"
      },
      {
        "type": "breakdown"
      },
      {
        "type": "actions"
      },
      {
        "type": "sources"
      }
    ],
    "mobileTabs": [
      "result",
      "input",
      "detail"
    ]
  },
  "oracles": {
    "manifest": "tools/oracles/index.json",
    "required": [
      "vn-01-h2-std-80-cross-cap",
      "vn-02-h2-midyear-exact-3m-h1",
      "vn-03-h2-midyear-halfup-6m-h1",
      "vn-04-h2-h1-already-met-14040k",
      "vn-05-h1-pensioner-95-accumulating",
      "vn-06-h1-nearpoor-100-nq261",
      "vn-07-h2-small-visit-below-15pct",
      "vn-08-h2-small-visit-at-15pct-exact",
      "vn-09-h2-basic-outpatient-50-70-qualifying",
      "vn-10-h1-basic-outpatient-50-70-zero",
      "vn-11-h2-specialized-old-prov-outpatient-4h",
      "vn-12-h2-basic-inpatient-4d-nonqualifying",
      "vn-13-h2-specialized-inpatient-4g-40pct",
      "vn-14-h2-under-5yr-over-cap",
      "vn-15-h2-rare-severe-bypass-4a",
      "vn-16-h2-exact-threshold-at-15180k",
      "vn-17-h2-special-region-inpatient-4b",
      "vn-18-h2-strict-gt-1vnd-over-cap",
      "vn-19-h2-primary-level-100pct",
      "vn-20-h2-basic-old-district-4dd",
      "vn-21-h2-basic-outpatient-lt50-19-1",
      "vn-22-h2-specialized-old-prov-inpatient-4h",
      "vn-23-h1-specialized-old-prov-outpatient-0pct",
      "vn-24-h2-specialized-outpatient-0pct",
      "vn-25-h1-small-visit-below-351k",
      "vn-26-h1-small-visit-at-351k-exact",
      "vn-27-h1-cross-14040k-cap",
      "vn-28-h2-prior-historical-excess-h1",
      "vn-29-h2-prior-historical-excess-h2",
      "vn-30-h2-small-visit-on-50pct-route",
      "vn-31-h2-pensioner-95-cross-cap",
      "vn-32-h2-midyear-1m-h1-exact",
      "vn-33-h1-last-day-2026-06-30",
      "vn-34-h2-zero-cost-visit-only-nonbhyt"
    ]
  },
  "acceptance": {
    "capabilities": [
      "amount",
      "boundary",
      "field"
    ],
    "print": true,
    "offline": true
  }
});
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = descriptor;
  } else {
    root.CalculatorDescriptor = descriptor;
  }
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this));
