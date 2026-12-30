# LAW-SPEC — `vn-bhyt-cap` (`Vietnam` `2026`)

> **Truth-First Constitution (R274 r3 #3431 生效)**：
> 1. **沒有經過查核的真實知識規格，不開發。**（寫任何 `descriptor.json`、`calc.js`、`app.js` 或 Oracle 之前，必須先完成本文件並通過 R0 獨立雙核。）
> 2. **沒有確認真實依據的變動，不修改既有計算規則。**（凡例行巡檢或外界回報異動，必先走「變更核實閘門」確認是否為已生效修法；只要確認本文件不合現況，即使舊自動化測試全綠，App 也必須連動修改。）
> 3. **Oracle 必須獨立推導自一次官方法源**，禁止從 `descriptor.json` 或程式執行結果反推標準答案。

---

## 1. Metadata & Effective Window

- **App Slug**: `vn-bhyt-cap`
- **Primary Model / Region**: `M20` (L2) · `VN` (`timeZone`: `Asia/Ho_Chi_Minh`)
- **Active Law Window**: `2026-01-01` to `2026-12-31` (`reviewDue`: `2026-12-31`; statutory rates from `2026-07-01` remain in force until superseded by a subsequent Government decree)
  - *Dual-Period 2026 Statutory Transition (`2026-H1` vs `2026-H2`)*: Evaluates Vietnam's statutory Health Insurance (*Bảo hiểm y tế — BHYT*) **5-consecutive-year 100% co-payment exemption cap** (`> 6 × mức lương cơ sở / mức tham chiếu`), **single-visit `< 15%` automatic 100% coverage threshold**, and **3-tier hospital classification out-of-network benefit rates** (*cấp ban đầu* / *cấp cơ bản* / *cấp chuyên sâu*) under **Law No. 51/2024/QH15** (amending the Law on Health Insurance, eff. `2025-01-01` for technical tiers & benefit rates, `2025-07-01` in full), **Decree No. 188/2025/NĐ-CP** (Articles 14, 15, 17, 18, 19 eff. `2025-07-01`, full decree eff. `2025-08-15`, repealing Decree 146/2018/NĐ-CP), and **Resolution No. 261/2025/QH15** (eff. `2026-01-01`, raising near-poor households and eligible seniors `≥ 75` receiving social pension allowance to **`100%`** BHYT coverage).
  - Two major statutory transitions take effect on **`2026-07-01`**:
    1. **Reference Level (*Mức tham chiếu* = *Mức lương cơ sở*) Increase (*Nghị định 161/2026/NĐ-CP*, issued `2026-05-15`, eff. `2026-07-01`, & *Công văn 2275/BHXH-CSYT* dated `2026-06-30`)**: Raises *mức lương cơ sở* from **`2,340,000 VND/month`** (`2026-H1`: `2026-01-01`–`2026-06-30`, per *Nghị định 73/2024/NĐ-CP*) to **`2,530,000 VND/month`** (`2026-H2`, Default Active: `2026-07-01`–`2026-12-31`). Consequently:
       - Annual 6-month co-payment threshold (`6 × mức lương cơ sở`) increases from **`14,040,000 VND`** (`2026-H1`) to **`15,180,000 VND`** (`2026-H2`).
       - Single-visit `< 15%` automatic 100% coverage threshold (*Điều 17 khoản 1 Nghị định 188/2025/NĐ-CP*) increases from **`< 351,000 VND`** (`2026-H1`) to **`< 379,500 VND`** (`2026-H2`).
       - **Exact Statutory Mid-Year Transition Formula (*Điều 18 khoản 2 điểm c, Nghị định 188/2025/NĐ-CP*)**: For patients who paid qualifying co-payments `C_H1 < 14,040,000 VND` during `2026-01-01`–`2026-06-30`, the remaining qualifying co-payment required from `2026-07-01` to `2026-12-31` is `(6 - C_H1 / 2,340,000) × 2,530,000` (NOT `15,180,000 - C_H1`). If `C_H1 >= 14,040,000 VND` before `2026-07-01`, the patient already reached the 6-month threshold and does NOT apply the transition formula (`h2RequiredCopayVnd = 0 VND`; 5-year continuity must still hold separately for exemption).
    2. **Out-of-Network Outpatient 50% Schedule (*Điều 19 khoản 2–4, Nghị định 188/2025/NĐ-CP*, eff. `2026-07-01`)**: Self-referred outpatient visits at *cấp cơ bản* hospitals scoring `50` to `< 70` points (*Điều 19.2*), *cấp cơ bản* hospitals previously classified as provincial/central or equivalent before `2025-01-01` (*Điều 19.3* — both under *Điều 22.4.e*, qualifying toward 6× cap), and *cấp chuyên sâu* hospitals previously classified as provincial before `2025-01-01` (*Điều 22.4.h* + *Điều 19.4* — **NOT** qualifying toward 6× cap) rise from **`0%`** (`2026-H1`) to **`50%` of *mức hưởng*** (`2026-H2`).
- **R0 Status**: `R0-VERIFIED` · Checked At: `2026-12-30`
- **Rule pin**:
  - `vn-bhyt-cap-2026-h2` (`v2026.07.01`, Default Active `2026-07-01`–`2026-12-31`, *Luật BHYT sửa đổi 51/2024/QH15 Điều 22 & Điều 3.5.b* + *Nghị định 188/2025/NĐ-CP Điều 17–20, 70* + *Nghị quyết 261/2025/QH15 Điều 2.1.a* + *Nghị định 161/2026/NĐ-CP* + *Công văn 2275/BHXH-CSYT* + *Công văn 6872/BYT-BH* + *Thông tư 01/2025/TT-BYT*): *Mức lương cơ sở / mức tham chiếu* = **`2,530,000 VND/month`**; 6-month threshold = **`15,180,000 VND`** (or mid-year adjusted `(6 - C_H1 / 2,340,000) × 2,530,000` when `0 < C_H1 < 14,040,000 VND`); single-visit `< 15%` threshold = **`379,500 VND`**; `50%` out-of-network outpatient schedule active under *Điều 19.2–4*.
  - `vn-bhyt-cap-2026-h1` (`v2026.01.01`, Historical `2026-01-01`–`2026-06-30`, *Luật 51/2024/QH15* + *Nghị định 188/2025/NĐ-CP* + *Nghị quyết 261/2025/QH15* + *Nghị định 73/2024/NĐ-CP*): *Mức lương cơ sở / mức tham chiếu* = **`2,340,000 VND/month`**; 6-month threshold = **`14,040,000 VND`**; single-visit `< 15%` threshold = **`351,000 VND`**; `Điều 19.2–4` out-of-network outpatient schedule not yet active (`0%`).
  - **2026 Card Benefit Rates (*Mức hưởng*, *Điều 22.1* + *Nghị quyết 261/2025/QH15 Điều 2.1.a* eff. `2026-01-01`)**: **`100%`** (children `< 6`, poor households, **near-poor households** & **eligible seniors `≥ 75` receiving social pension allowance** per *Nghị quyết 261/2025/QH15*, meritorious persons, armed forces, ethnic minorities in difficult/especially difficult areas, island residents), **`95%`** (pensioners / social-insurance loss-of-work-capacity recipients & qualifying relatives of meritorious persons under *Điều 22.1.đ* not upgraded to 100%), **`80%`** (standard employees, household BHYT, students, other groups under *Điều 22.1.e*).
  - **Qualifying vs Non-Qualifying Routes (*Điều 22 khoản 1 điểm d*)**: Verbatim qualifying list is *Điều 26, Điều 27, Điều 22 khoản 3, khoản 5*, and **points a, b, c, đ, e of khoản 4**. Explicitly **EXCLUDED** from the 6× cap and 5-year 100% exemption are **điểm d khoản 4** (self-referred inpatient at *cấp cơ bản*, `100%`), **điểm g khoản 4** (self-referred inpatient at *cấp chuyên sâu*, `40%`), **điểm h khoản 4** (both outpatient `0%/50%` and inpatient `100%` at *cấp chuyên sâu* previously classified as provincial), non-covered outpatient at *cấp chuyên sâu* (`0%`), out-of-network penalty shares, and non-BHYT / on-demand (*theo yêu cầu*, *Điều 20 NĐ 188/2025*) charges.
  - **Strict `>` Exemption Trigger vs `>=` Mid-Year Transition Bypass**: Per *Điều 22.1.d*, 100% co-payment exemption triggers strictly when qualifying co-payment is **`> 6 × mức tham chiếu`** (with `has5YearsContinuous === true` simultaneously). At exact equality (`=== cap`, `remaining === 0`, `excess === 0`), status is `'AT_THRESHOLD'` (exemption activates on the next `1 VND` of qualifying co-pay). Per *Điều 18.2.c*, `C_H1 >= 14,040,000 VND` bypasses the H2 mid-year transition formula (`h2RequiredCopayVnd = 0 VND`). Historical excess above the cap from prior visits (`priorHistoricalExcessVnd`) is reported for BHXH verification and is NOT assumed automatically refundable if incurred prior to reaching the 5-year continuous date (*Điều 18.2.a* & *Công văn 6872/BYT-BH*).
  - **5-Year Continuity Rule (*Điều 18 khoản 1 NĐ 188/2025*)**: Requires `≥ 5` consecutive years (`≥ 60` months) of BHYT participation; gaps of **`≤ 90 days`** count as continuous. Special continuities: (i) overseas work/study/diplomatic assignment & accompanying dependents count directly as insured time (*Điều 18.1.b*); (ii) overseas contract workers retain pre-departure time if re-enrolling within **`30 days`** of return (*Điều 18.1.c*); (iii) time awaiting unemployment-benefit processing excludes the gap from contract termination to claim filing (*Điều 18.1.d*); (iv) military/police/cipher service & standing militia service count (*Điều 18.1.đ–e*).
  - **Scope Exclusions**: Armed-forces/revolutionary sub-rules under *Decree 70/2015/NĐ-CP* & *Decree 74/2025/NĐ-CP*, high-tech medical device per-use ceilings (*Điều 21.2.c* & *Điều 16 NĐ 188/2025*), inter-hospital transport fuel reimbursement (*Điều 14 NĐ 188/2025*), cross-year inpatient stays spanning `Dec 31 – Jan 1` (split by calendar year under *Điều 18.2.a*), direct-payment claims for drug/supply shortages (*Điều 55–57 NĐ 188/2025*), and commercial supplemental health insurance.
  - **Input Validation**: Refuse calculation and retract outputs on negative/non-numeric or non-integer VND amounts, `evalPeriod === '2026-H1'` with `priorH2QualifyingCopayVnd > 0`, or invalid enum values for `evalPeriod`, `benefitRatePct`, or `careRoute`.
- **Review**: Independently audited by Codex R0 (`01a2c7b3-1986-7301-aced-58e8ff7e72ea`). All P0, P1, and P2 findings resolved and verified.

---

## 2. Official Primary Sources（一次官方法源）

| # | Authority / Statute / Gazette | Effective Window | Status | Official URL |
|---|---|---|---|---|
| S1 | Quốc hội nước CHXHCN Việt Nam — *Luật số 51/2024/QH15* (*Luật sửa đổi, bổ sung một số điều của Luật Bảo hiểm y tế*, passed `2024-11-27`; khoản 17 Điều 1 amending **Điều 22** eff. `2025-01-01`, full law eff. `2025-07-01`; **Điều 3 khoản 5 điểm b** tying *mức tham chiếu* to *mức lương cơ sở*). Signed Gazette PDF: `https://datafiles.chinhphu.vn/cpp/files/vbpq/2025/01/luat51.pdf#page=14`; 2026 Consolidated Text (*212/VBHN-VPQH*): `https://datafiles.chinhphu.vn/cpp/files/vbpq/2026/12/212-vbhn-vpqh.signed.pdf#page=22` | `2025-01-01` – `2026-12-31` | `in-force` | https://vanban.chinhphu.vn/?pageid=27160&docid=212479 |
| S2 | Chính phủ — *Nghị định số 188/2025/NĐ-CP* (*Quy định chi tiết và hướng dẫn thi hành một số điều của Luật Bảo hiểm y tế*, issued `2025-07-01`; **Điều 14, 15, 17, 18, 19** eff. `2025-07-01` per **Điều 70 khoản 2**, full decree eff. `2025-08-15`, repealing Nghị định 146/2018/NĐ-CP): **Điều 17** (`< 15%` single-visit rule), **Điều 18** (5-year continuity `≤ 90 days`, 6× cap, VSS portal real-time exemption, **khoản 2 điểm c** mid-year base-salary change formula), **Điều 19** (`2026-07-01` `50%` out-of-network outpatient schedule), **Điều 20** (on-demand services). Signed PDF: `https://datafiles.chinhphu.vn/cpp/files/vbpq/2025/7/188-ndcp.signed.pdf` | `2025-07-01` – `2026-12-31` | `in-force` | https://vanban.chinhphu.vn/?pageid=27160&docid=214515 |
| S3 | Chính phủ — *Nghị định số 161/2026/NĐ-CP* (issued `2026-05-15`, eff. `2026-07-01`) — adjusts *mức lương cơ sở* (and *mức tham chiếu*) from `2,340,000 VND/month` to **`2,530,000 VND/month`** effective `2026-07-01`. Signed PDF: `https://datafiles.chinhphu.vn/cpp/files/vbpq/2026/5/161-ndcp.signed.pdf` | `2026-07-01` – `2026-12-31` | `in-force` | https://vanban.chinhphu.vn/?docid=218107&pageid=27160&typegroupid=4 |
| S4 | Chính phủ — *Nghị định số 73/2024/NĐ-CP* (issued `2024-06-30`, eff. `2024-07-01` through `2026-06-30`) — sets *mức lương cơ sở* at **`2,340,000 VND/month`** for `2026-H1` (superseded by S3 on `2026-07-01`). Signed PDF: `https://datafiles.chinhphu.vn/cpp/files/vbpq/2024/7/73-cp.signed.pdf` | `2024-07-01` – `2026-06-30` | `historical-h1` | https://vanban.chinhphu.vn/?pageid=27160&docid=210537 |
| S5 | Quốc hội — *Nghị quyết số 261/2025/QH15* (**Điều 2 khoản 1 điểm a**, eff. `2026-01-01`) — raises BHYT coverage to **`100%`** for **near-poor households (*hộ cận nghèo*)** and **eligible seniors aged `≥ 75` receiving social pension allowance (*trợ cấp hưu trí xã hội*)**. Official Gazette confirmation: `https://congbaocdn.chinhphu.vn/180507251028987904/2026/3/20/469054-1774000315_v1_1774000999_signed.pdf#page=3` | `2026-01-01` – `2026-12-31` | `in-force` | https://chinhsachonline.chinhphu.vn/thu-tuc-chuyen-huong-bhyt-theo-dien-ho-can-ngheo-84393.htm |
| S6 | Bộ Y tế — *Thông tư số 01/2025/TT-BYT* (issued & eff. `2025-01-01`, **Điều 5** & Appendices I/II) — lists rare/severe diseases (*bệnh hiếm, bệnh hiểm nghèo, phẫu thuật / kỹ thuật cao*) eligible for direct referral bypass under *Điều 22.4.a* (subject to Appendix I/II confirmed-diagnosis & first-visit conditions). Official PDF: `https://datafiles.chinhphu.vn/cpp/files/vbpq/2025/01/01-byt.pdf#page=4` | `2025-01-01` – `2026-12-31` | `in-force` | https://vanban.chinhphu.vn/?pageid=27160&docid=212331 |
| S7 | BHXH Việt Nam — *Công văn số 2275/BHXH-CSYT* (`2026-06-30`) — official implementation guidance for `2026-07-01` BHYT thresholds (`15,180,000 VND` 6-month cap, `379,500 VND` 15% threshold, and mid-year transition) | `2026-07-01` – `2026-12-31` | `in-force` | https://xaydungchinhsach.chinhphu.vn/huong-dan-muc-huong-bao-hiem-y-te-theo-luong-co-so-moi-01-7-2026-119260722152725353.htm |
| S8 | Bộ Y tế — *Công văn số 6872/BYT-BH* — official guidance on direct reimbursement and verification for 5-year continuous BHYT participants (*Điều 18 NĐ 188/2025*), & Government Portal 5-year continuity summary (`https://xaydungchinhsach.chinhphu.vn/nhung-truong-hop-nao-duoc-tinh-huong-tham-gia-bao-hiem-y-te-5-nam-lien-tuc-119261009104417875.htm`) | `2025-07-01` – `2026-12-31` | `in-force` | https://xaydungchinhsach.chinhphu.vn/huong-dan-thanh-toan-truc-tiep-cho-nguoi-tham-gia-bhyt-du-5-nam-lien-tuc-119251010150541155.htm |

---

## 3. Statutory Parameters, Tables & Calculation Semantics

### 3.1 Parameters & Thresholds (`2026`)

| Parameter | `2026-H1` (`2026-01-01` – `2026-06-30`) | `2026-H2` (Default Active: `2026-07-01` – `2026-12-31`) | Statutory Basis |
|---|---|---|---|
| **Base Salary / Reference Level (*Mức lương cơ sở / Mức tham chiếu*)** | `2,340,000 VND / month` | **`2,530,000 VND / month`** | S1 (Điều 3.5.b), S3, S4, S7 |
| **6-Month Annual Co-Payment Threshold (`6 × mức lương cơ sở`)** | `14,040,000 VND` | **`15,180,000 VND`** *(or mid-year adjusted cap if `0 < C_H1 < 14,040,000`)* | S1 (Điều 22.1.d), S2 (Điều 18.2), S3, S4, S7 |
| **Single-Visit `< 15%` Automatic 100% Threshold (Strict `<`)** | `< 351,000 VND` (`15% × 2,340,000`) | **`< 379,500 VND`** (`15% × 2,530,000`) | S1 (Điều 22.1.b), S2 (Điều 17.1–2), S7 |
| **5-Year Continuity Requirement & Allowed Gap** | `≥ 5 years` continuous; max gap **`≤ 90 days`** | **`≥ 5 years`** continuous; max gap **`≤ 90 days`** | S1 (Điều 22.1.d), S2 (Điều 18.1.a), S8 |
| **Card Benefit Rate (`Mức hưởng`, *Điều 22.1* + *NQ 261/2025*)** | **`100%`** (incl. near-poor & `≥75` social pension) / **`95%`** (pensioners) / **`80%`** (standard) | **`100%`** (incl. near-poor & `≥75` social pension) / **`95%`** (pensioners) / **`80%`** (standard) | S1 (Điều 22.1.a, đ, e), S5 |
| **Primary-Level Facility (*Cấp ban đầu / PKĐK khu vực ngoại trú*)** | **`100%`** (`0 VND` co-pay) | **`100%`** (`0 VND` co-pay) | S1 (Điều 22.1.c, 22.4.c) |

### 3.2 Care Route Coverage & 6× Cap Qualification Matrix (*Điều 22* & *Điều 19 NĐ 188/2025*)

| `careRoute` | Vietnamese Legal Category | Statutory Ref | `routePct` (`2026-H1`) | `routePct` (`2026-H2`) | Counts Toward 6× Cap (`Điều 22.1.d`)? | 5-Year 100% Exemption Applies? |
|---|---|---|---|---|---|---|
| `in_network` | Đúng tuyến / chuyển tuyến / lưu trú / cấp cứu | Điều 26, 27; 22.1, 22.3, 22.5 | `100%` | `100%` | **YES** | **YES** |
| `primary_level` | Cấp ban đầu / ngoại trú PKĐK khu vực | Điều 22.1.c, 22.4.c | `100%` *(statutory 100%)* | `100%` *(statutory 100%)* | **YES** (`0 VND` co-pay) | Already `100%` |
| `rare_severe_bypass` | Tự đi KCB cấp cơ bản/chuyên sâu — bệnh hiếm, hiểm nghèo (đủ điều kiện TT 01/2025 Phụ lục I/II) | Điều 22.4.a, S6 | `100%` | `100%` | **YES** | **YES** |
| `special_region_inpatient` | Người DTTS / hộ nghèo vùng KTXH khó khăn, đặc biệt khó khăn; cư dân xã đảo, huyện đảo — nội trú cấp chuyên sâu | Điều 22.4.b | `100%` | `100%` | **YES** *(điểm b khoản 4)* | **YES** |
| `basic_old_district` | Tự đi KCB cấp cơ bản/chuyên sâu (trước 01/01/2025 là tuyến huyện) | Điều 22.4.đ | `100%` | `100%` | **YES** *(điểm đ khoản 4)* | **YES** |
| `basic_outpatient_lt50` | Tự đi ngoại trú cấp cơ bản `< 50` điểm hoặc **tạm xếp cấp cơ bản** (không phải tỉnh/TW cũ) | Điều 22.4.e, NĐ 188 Điều 19.1 | `100%` | `100%` | **YES** *(điểm e khoản 4)* | **YES** |
| `basic_outpatient_50_70` | Tự đi ngoại trú cấp cơ bản `50–<70` điểm, hoặc cấp cơ bản trước 01/01/2025 là tuyến tỉnh/TW **hoặc tương đương** | Điều 22.4.e, NĐ 188 Điều 19.2–3 | **`0%`** | **`50%`** | **YES** in `2026-H2` *(điểm e khoản 4: statutory co-pay on the 50%-eligible share only; the 50% penalty never counts)* | **YES** in `2026-H2` *(raises `50% × mức hưởng` to `50% × 100% = 50%`)* |
| `basic_inpatient` | Tự đi nội trú cấp cơ bản (trái tuyến, không phải tuyến huyện cũ) | Điều 22.4.d | `100%` | `100%` | **NO** *(điểm d omitted from Điều 22.1.d)* | **NO** |
| `specialized_old_provincial_outpatient` | Tự đi ngoại trú cấp chuyên sâu (trước 01/01/2025 là tuyến tỉnh) | Điều 22.4.h, NĐ 188 Điều 19.4 | **`0%`** | **`50%`** | **NO** *(điểm h omitted from Điều 22.1.d)* | **NO** |
| `specialized_old_provincial_inpatient` | Tự đi nội trú cấp chuyên sâu (trước 01/01/2025 là tuyến tỉnh) | Điều 22.4.h | `100%` | `100%` | **NO** *(điểm h omitted from Điều 22.1.d)* | **NO** |
| `specialized_inpatient` | Tự đi nội trú cấp chuyên sâu (trái tuyến, không thuộc điểm a, b, đ, h) | Điều 22.4.g | `40%` | `40%` | **NO** *(điểm g omitted from Điều 22.1.d)* | **NO** |
| `specialized_outpatient` | Tự đi ngoại trú cấp chuyên sâu (trái tuyến, không thuộc bệnh hiếm/tỉnh cũ) | Điều 22.4 (excluded) | **`0%`** | **`0%`** | **NO** | **NO** |

### 3.3 Formula, Calculation Order & Exact `BigInt` Integer VND Rounding

All monetary values are represented as **exact `BigInt` integer VND** (`1 VND = 1n`; zero IEEE-754 floats).

1. **Exact Nearest-VND Half-Up Rounding Convention**:
   - `roundHalfUpVnd(num, den) = (num * 2n + den) / (den * 2n)` (for `num >= 0n, den > 0n`).
   - *Estimator convention*: Statutes do not mandate a specific sub-VND rounding mode for intermediate quotients; nearest-`1 VND` half-up is applied once per statutory division (percentage shares and the *Điều 18.2.c* mid-year transition quotient; hospital billing software may vary by `±1 VND`).
2. **Period Parameters & Mid-Year Transition Cap (*Điều 18 khoản 2 điểm c NĐ 188/2025*)**:
   - Constants: `L_H1 = 2340000n`, `CAP_H1 = 14040000n` (`6 × L_H1`), `THRESH15_H1 = 351000n`; `L_H2 = 2530000n`, `CAP_H2 = 15180000n` (`6 × L_H2`), `THRESH15_H2 = 379500n`.
   - Let `C_H1 = priorH1QualifyingCopayVnd >= 0n` (qualifying co-payments paid `2026-01-01`–`2026-06-30`) and `C_H2_prior = priorH2QualifyingCopayVnd >= 0n` (qualifying co-payments paid `2026-07-01`–`2026-12-31` prior to the current visit; rejected if `> 0n` when `evalPeriod === '2026-H1'`).
   - **If `evalPeriod === '2026-H1'`**:
     - `activeBaseSalaryVnd = L_H1`, `singleVisit15PctThresholdVnd = THRESH15_H1`.
     - `effective2026CapVnd = CAP_H1` (`14,040,000n`), `h2RequiredCopayVnd = 0n`.
     - `remainingCapBeforeVisitVnd = C_H1 >= CAP_H1 ? 0n : (CAP_H1 - C_H1)`.
     - `priorHistoricalExcessVnd = C_H1 > CAP_H1 ? (C_H1 - CAP_H1) : 0n`.
   - **If `evalPeriod === '2026-H2'`**:
     - `activeBaseSalaryVnd = L_H2`, `singleVisit15PctThresholdVnd = THRESH15_H2`.
     - **Sub-case A (`C_H1 >= CAP_H1`, already met or exceeded `14,040,000 VND` before `2026-07-01`)**:
       - Per *Điều 18.2.c* para 2, transition formula does NOT apply:
       - `h2RequiredCopayVnd = 0n`, `effective2026CapVnd = CAP_H1` (`14,040,000n`), `remainingCapBeforeVisitVnd = 0n`.
       - `priorHistoricalExcessVnd = (C_H1 - CAP_H1) + C_H2_prior`.
     - **Sub-case B (`C_H1 < CAP_H1`)**:
       - Per *Điều 18.2.c* formula:
       - `h2RequiredCopayVnd = roundHalfUpVnd((CAP_H1 - C_H1) * L_H2, L_H1)`.
       - `effective2026CapVnd = C_H1 + h2RequiredCopayVnd`.
       - `remainingCapBeforeVisitVnd = C_H2_prior >= h2RequiredCopayVnd ? 0n : (h2RequiredCopayVnd - C_H2_prior)`.
       - `priorHistoricalExcessVnd = C_H2_prior > h2RequiredCopayVnd ? (C_H2_prior - h2RequiredCopayVnd) : 0n`.
3. **Current Visit BHYT Benefit & Statutory Co-Payment (*Điều 22* & *Điều 17, 19, 20 NĐ 188/2025*)**:
   - Inputs: `visitCoveredCostVnd >= 0n`, `visitNonBhytCostVnd >= 0n`, `benefitRatePct ∈ {100, 95, 80}`, `careRoute` (one of the 12 routes in Section 3.2), `has5YearsContinuous ∈ {true, false}`.
   - Look up `routePct` (`0n`, `40n`, `50n`, or `100n`) and `routeCountsTowardCap` (`true` or `false`) from Section 3.2 for `(careRoute, evalPeriod)`.
   - **Automatic 100% single-visit or primary-level override**:
     - `isSmallVisitExempt = (visitCoveredCostVnd > 0n && visitCoveredCostVnd < singleVisit15PctThresholdVnd && routePct > 0n)` (*Điều 22.1.b* & *Điều 17.1–2*).
     - `isPrimaryExempt = (careRoute === 'primary_level')` (*Điều 22.1.c*).
     - `baseBenefitRatePct = (isSmallVisitExempt || isPrimaryExempt) ? 100n : BigInt(benefitRatePct)`.
   - **Eligible BHYT Base vs Out-of-Network Penalty**:
     - `bhytEligibleBaseVnd = roundHalfUpVnd(visitCoveredCostVnd * routePct, 100n)`.
     - `outOfNetworkPenaltyVnd = visitCoveredCostVnd - bhytEligibleBaseVnd`.
   - **Pre-Cap Statutory BHYT Payout & Statutory Co-Pay**:
     - `visitPreCapBhytPaysVnd = roundHalfUpVnd(bhytEligibleBaseVnd * baseBenefitRatePct, 100n)`.
     - `visitPreCapStatutoryCopayVnd = bhytEligibleBaseVnd - visitPreCapBhytPaysVnd`.
4. **5-Year Continuous Cap Application, Strict `>` Exemption Trigger & Actual Paid Cumulative Tracking**:
   - `visitQualifyingCopayPreCapVnd = routeCountsTowardCap ? visitPreCapStatutoryCopayVnd : 0n`.
   - `nonQualifyingCopayVnd = routeCountsTowardCap ? 0n : visitPreCapStatutoryCopayVnd`.
   - **If `has5YearsContinuous === true` AND `routeCountsTowardCap === true`**:
     - `visitCapExemptionSavedVnd = visitQualifyingCopayPreCapVnd > remainingCapBeforeVisitVnd ? (visitQualifyingCopayPreCapVnd - remainingCapBeforeVisitVnd) : 0n`.
     - `visitActualQualifyingCopayVnd = visitQualifyingCopayPreCapVnd - visitCapExemptionSavedVnd`.
   - **Otherwise**:
     - `visitCapExemptionSavedVnd = 0n`.
     - `visitActualQualifyingCopayVnd = visitQualifyingCopayPreCapVnd`.
   - **Final Visit Totals & Conservation Identity**:
     - `visitBhytPaysVnd = visitPreCapBhytPaysVnd + visitCapExemptionSavedVnd`.
     - `visitPatientPaysVnd = visitActualQualifyingCopayVnd + nonQualifyingCopayVnd + outOfNetworkPenaltyVnd + visitNonBhytCostVnd`.
     - Conservation identity: `visitBhytPaysVnd + visitPatientPaysVnd === visitCoveredCostVnd + visitNonBhytCostVnd`.
   - **Post-Visit Cumulative & Strict `>` Exemption Status**:
     - `totalPaidQualifyingCopayAfterVisitVnd = C_H1 + C_H2_prior + visitActualQualifyingCopayVnd` (actual paid qualifying co-pay — never double-counts exempted amounts!).
     - `totalPreCapQualifyingCopayAfterVisitVnd = C_H1 + C_H2_prior + visitQualifyingCopayPreCapVnd` (theoretical pre-exemption cumulative).
     - `remainingCapAfterVisitVnd = visitQualifyingCopayPreCapVnd >= remainingCapBeforeVisitVnd ? 0n : (remainingCapBeforeVisitVnd - visitQualifyingCopayPreCapVnd)`.
     - `strictlyExceededCap = (priorHistoricalExcessVnd > 0n) || (visitQualifyingCopayPreCapVnd > remainingCapBeforeVisitVnd)`.
     - `atExactThreshold = !strictlyExceededCap && (remainingCapAfterVisitVnd === 0n)`.
     - `activeExemptionStatus`:
       - `'EXEMPT_100'` if `has5YearsContinuous && strictlyExceededCap` (strictly `> 6×` with 5+ continuous years).
       - `'OVER_CAP_NEED_5YR'` if `!has5YearsContinuous && strictlyExceededCap` (exceeded `6×`, awaiting 5-year milestone).
       - `'AT_THRESHOLD'` if `atExactThreshold` (remaining is `0 VND`; next `1 VND` of qualifying co-pay triggers 100% exemption if 5-year continuous).
       - `'ACCUMULATING'` otherwise (`remainingCapAfterVisitVnd > 0n`).

### 3.4 Eligibility, Exceptions & Exclusions

- **Real-Time Portal Exemption & Historical Excess (*Điều 18.2.a–b NĐ 188/2025* & *Công văn 6872/BYT-BH*)**: VSS aggregates cumulative qualifying co-payments and the 5-year-continuous milestone date on the VSS Data Portal (*Cổng tiếp nhận dữ liệu BHXH Việt Nam*); hospitals grant 100% exemption immediately from the moment **both** conditions are simultaneously satisfied through `December 31`. Any historical excess (`priorHistoricalExcessVnd`) paid before portal sync requires BHXH verification and is NOT refundable for periods prior to achieving 5 continuous years.
- **Cross-Year Hospitalization (*Điều 18.2.a NĐ 188/2025*)**: Treatment spanning `Dec 31 – Jan 1` is split by calendar year.
- **Exclusions**: Armed-forces/revolutionary Decree 70/2015 & 74/2025 rules, high-tech medical device per-use ceilings (*Điều 16*), inter-hospital transport fuel reimbursement (*Điều 14*), cross-year inpatient stay splitting, drug-shortage direct-payment claims (*Điều 55–57*), and commercial supplemental insurance.

---

## 4. Independent Ground-Truth Spot Checks（10 筆獨立手算官方算例）

> Derived directly from Section 2–3 primary statutory text BEFORE coding:

1. **Case 1 (`2026-H2` Standard 80% Employee, 5+ Years Continuous, Crossing `15,180,000 VND` Cap Mid-Visit, Zero H1 Co-Pay)**: `evalPeriod = 2026-H2`, `benefitRatePct = 80`, `has5YearsContinuous = true`, `careRoute = in_network`, `priorH1QualifyingCopayVnd = 0`, `priorH2QualifyingCopayVnd = 10,000,000`, `visitCoveredCostVnd = 40,000,000`, `visitNonBhytCostVnd = 0` → `effective2026CapVnd = 15,180,000 VND`, `remainingCapBeforeVisitVnd = 5,180,000 VND`; pre-cap BHYT (80%) = `32,000,000 VND`, pre-cap co-pay (20%) = `8,000,000 VND`; `visitCapExemptionSavedVnd = 2,820,000 VND` → `visitBhytPaysVnd = 34,820,000 VND`, `visitPatientPaysVnd = 5,180,000 VND`, `totalPaidQualifyingCopayAfterVisitVnd = 15,180,000 VND` (actual paid, NOT `18,000,000`), `remainingCapAfterVisitVnd = 0 VND`, `activeExemptionStatus = EXEMPT_100`.
2. **Case 2 (`2026-H2` Mid-Year Transition Formula — Exact 3 Months of H1 Co-Pay under Điều 18.2.c NĐ 188/2025)**: `evalPeriod = 2026-H2`, `benefitRatePct = 80`, `has5YearsContinuous = true`, `careRoute = in_network`, `priorH1QualifyingCopayVnd = 7,020,000` (exact `3 × 2,340,000`), `priorH2QualifyingCopayVnd = 0`, `visitCoveredCostVnd = 50,000,000`, `visitNonBhytCostVnd = 0` → `h2RequiredCopayVnd = (14,040,000 - 7,020,000) × 2,530,000 / 2,340,000 = 7,590,000 VND`, `effective2026CapVnd = 14,610,000 VND`; pre-cap co-pay = `10,000,000 VND` → `visitCapExemptionSavedVnd = 2,410,000 VND`, `visitBhytPaysVnd = 42,410,000 VND`, `visitPatientPaysVnd = 7,590,000 VND`, `totalPaidQualifyingCopayAfterVisitVnd = 14,610,000 VND`, `activeExemptionStatus = EXEMPT_100`.
3. **Case 3 (`2026-H2` Mid-Year Transition Formula — Estimator Half-Up Rounding with Non-Exact H1 Co-Pay)**: `evalPeriod = 2026-H2`, `benefitRatePct = 80`, `has5YearsContinuous = true`, `careRoute = in_network`, `priorH1QualifyingCopayVnd = 6,000,000`, `priorH2QualifyingCopayVnd = 2,000,000`, `visitCoveredCostVnd = 20,000,000`, `visitNonBhytCostVnd = 0` → exact `(14,040,000 - 6,000,000) × 2,530,000 / 2,340,000 = 8,692,820.5128...`; under estimator half-up convention `h2RequiredCopayVnd = 8,692,821 VND`, `effective2026CapVnd = 14,692,821 VND`, `remainingCapBeforeVisitVnd = 6,692,821 VND`; pre-cap co-pay = `4,000,000 VND` → `visitCapExemptionSavedVnd = 0 VND`, `visitBhytPaysVnd = 16,000,000 VND`, `visitPatientPaysVnd = 4,000,000 VND`, `remainingCapAfterVisitVnd = 2,692,821 VND`, `activeExemptionStatus = ACCUMULATING`.
4. **Case 4 (`2026-H2` Already Met `14,040,000 VND` Cap in H1 Before `2026-07-01` — Transition Formula Bypassed)**: `evalPeriod = 2026-H2`, `benefitRatePct = 80`, `has5YearsContinuous = true`, `careRoute = in_network`, `priorH1QualifyingCopayVnd = 14,040,000`, `priorH2QualifyingCopayVnd = 0`, `visitCoveredCostVnd = 15,000,000`, `visitNonBhytCostVnd = 2,500,000` (VIP room surcharge) → Per Điều 18.2.c para 2, `h2RequiredCopayVnd = 0 VND`, `effective2026CapVnd = 14,040,000 VND`, `remainingCapBeforeVisitVnd = 0 VND`; pre-cap co-pay = `3,000,000 VND` (`> 0`, strictly exceeds cap!) → `visitCapExemptionSavedVnd = 3,000,000 VND`, `visitBhytPaysVnd = 15,000,000 VND`, `visitPatientPaysVnd = 2,500,000 VND` (non-BHYT surcharge only), `activeExemptionStatus = EXEMPT_100`.
5. **Case 5 (`2026-H1` Historical Period — 95% Pensioner vs 2026 100% Near-Poor under Nghị quyết 261/2025/QH15)**: (a) Pensioner (`benefitRatePct = 95`), `evalPeriod = 2026-H1`, `has5YearsContinuous = true`, `careRoute = in_network`, `priorH1QualifyingCopayVnd = 8,000,000`, `priorH2QualifyingCopayVnd = 0`, `visitCoveredCostVnd = 60,000,000`, `visitNonBhytCostVnd = 0` → `effective2026CapVnd = 14,040,000 VND`, `visitBhytPaysVnd = 57,000,000 VND`, `visitPatientPaysVnd = 3,000,000 VND`, `remainingCapAfterVisitVnd = 3,040,000 VND`, `activeExemptionStatus = ACCUMULATING`; (b) Near-poor household (`benefitRatePct = 100` eff. `2026-01-01` per Nghị quyết 261/2025/QH15), same visit → `visitBhytPaysVnd = 60,000,000 VND`, `visitPatientPaysVnd = 0 VND`.
6. **Case 6 (`2026-H2` Single-Visit `< 15%` Threshold Boundary — `379,000 VND` Exempt vs `379,500 VND` Standard Co-Pay)**: (a) `evalPeriod = 2026-H2`, `benefitRatePct = 80`, `has5YearsContinuous = false`, `careRoute = in_network`, `visitCoveredCostVnd = 379,000` (`< 379,500`) → `isSmallVisitExempt = true`, `visitBhytPaysVnd = 379,000 VND`, `visitPatientPaysVnd = 0 VND`; (b) identical inputs with `visitCoveredCostVnd = 379,500` (`=== 15%`, NOT strictly `< 15%`) → `isSmallVisitExempt = false`, `visitBhytPaysVnd = 303,600 VND`, `visitPatientPaysVnd = 75,900 VND`.
7. **Case 7 (`2026-H2` Out-of-Network 50% Schedule — Điều 22.4.e Qualifying vs `2026-H1` 0% vs Điều 22.4.h Non-Qualifying)**: (a) `evalPeriod = 2026-H2`, `benefitRatePct = 80`, `has5YearsContinuous = true`, `careRoute = basic_outpatient_50_70` (Điều 22.4.e), `priorH1QualifyingCopayVnd = 0`, `priorH2QualifyingCopayVnd = 15,000,000`, `visitCoveredCostVnd = 4,000,000`, `visitNonBhytCostVnd = 0` → `bhytEligibleBaseVnd = 2,000,000 VND`, `outOfNetworkPenaltyVnd = 2,000,000 VND`, pre-cap qualifying co-pay = `400,000 VND`, `remainingCapBeforeVisitVnd = 180,000 VND` → `visitCapExemptionSavedVnd = 220,000 VND`, `visitBhytPaysVnd = 1,820,000 VND`, `visitPatientPaysVnd = 2,180,000 VND`, `activeExemptionStatus = EXEMPT_100`; (b) same visit in `2026-H1` with `priorH1QualifyingCopayVnd = 0`, `priorH2QualifyingCopayVnd = 0` → `routePct = 0%`, `visitBhytPaysVnd = 0 VND`, `visitPatientPaysVnd = 4,000,000 VND`; (c) same `2026-H2` visit at former provincial specialized hospital (`careRoute = specialized_old_provincial_outpatient`, Điều 22.4.h — NOT in Điều 22.1.d!) → `visitCapExemptionSavedVnd = 0 VND`, `visitBhytPaysVnd = 1,600,000 VND`, `visitPatientPaysVnd = 2,400,000 VND`.
8. **Case 8 (`2026-H2` Non-Qualifying Out-of-Network Inpatient Routes — Điều 22.4.d `basic_inpatient` & Điều 22.4.g `specialized_inpatient` Excluded from 6× Cap)**: (a) `evalPeriod = 2026-H2`, `benefitRatePct = 80`, `has5YearsContinuous = true`, `careRoute = basic_inpatient`, `priorH1QualifyingCopayVnd = 0`, `priorH2QualifyingCopayVnd = 15,180,000`, `visitCoveredCostVnd = 20,000,000`, `visitNonBhytCostVnd = 1,000,000` → `routeCountsTowardCap = false`, `visitCapExemptionSavedVnd = 0 VND`, `visitBhytPaysVnd = 16,000,000 VND`, `visitPatientPaysVnd = 5,000,000 VND`; (b) same with `careRoute = specialized_inpatient` (`40%` of `80%` = `32%`) → `visitBhytPaysVnd = 6,400,000 VND`, `visitPatientPaysVnd = 14,600,000 VND`, zero cap credit.
9. **Case 9 (`2026-H2` Under 5 Consecutive Years vs `rare_severe_bypass` Điều 22.4.a with 5+ Years)**: (a) `evalPeriod = 2026-H2`, `benefitRatePct = 80`, `has5YearsContinuous = false` (e.g., gap `> 90 days`), `careRoute = in_network`, `priorH1QualifyingCopayVnd = 0`, `priorH2QualifyingCopayVnd = 14,000,000`, `visitCoveredCostVnd = 10,000,000`, `visitNonBhytCostVnd = 0` → pre-cap co-pay = `2,000,000 VND`, strictly exceeds `15,180,000 VND` but `has5YearsContinuous = false` → `visitCapExemptionSavedVnd = 0 VND`, `visitBhytPaysVnd = 8,000,000 VND`, `visitPatientPaysVnd = 2,000,000 VND`, `activeExemptionStatus = OVER_CAP_NEED_5YR`; (b) `has5YearsContinuous = true`, `careRoute = rare_severe_bypass` (Điều 22.4.a), same numbers → `visitCapExemptionSavedVnd = 820,000 VND`, `visitBhytPaysVnd = 8,820,000 VND`, `visitPatientPaysVnd = 1,180,000 VND`, `activeExemptionStatus = EXEMPT_100`.
10. **Case 10 (`2026-H2` Exact Threshold Boundary `=== 15,180,000` vs Strict `>` Trigger & Điều 22.4.b `special_region_inpatient`)**: (a) `evalPeriod = 2026-H2`, `benefitRatePct = 80`, `has5YearsContinuous = true`, `careRoute = in_network`, `priorH1QualifyingCopayVnd = 0`, `priorH2QualifyingCopayVnd = 13,180,000`, `visitCoveredCostVnd = 10,000,000` (co-pay = `2,000,000`, exact total = `15,180,000`) → `remainingCapAfterVisitVnd = 0 VND`, `visitCapExemptionSavedVnd = 0 VND`, `activeExemptionStatus = AT_THRESHOLD` (NOT `EXEMPT_100` until strictly `> 15,180,000`!); (b) `careRoute = special_region_inpatient` (Điều 22.4.b — counts toward 6× cap!), `benefitRatePct = 80`, `has5YearsContinuous = true`, `priorH1QualifyingCopayVnd = 0`, `priorH2QualifyingCopayVnd = 15,000,000`, `visitCoveredCostVnd = 5,000,000` (pre-cap co-pay `1,000,000`) → `visitCapExemptionSavedVnd = 820,000 VND`, `visitBhytPaysVnd = 4,820,000 VND`, `visitPatientPaysVnd = 180,000 VND`, `activeExemptionStatus = EXEMPT_100`.

---

## 5. Uncertainties & Open Questions

- None.

---

## 6. Change Verification Gate Log（既有 App 變更核實紀錄）

| Date | Reported Change | Classification | Primary Evidence | Action Taken |
|---|---|---|---|---|
| `2026-12-30` | Codex R0 (`01a2c7b3-1986-7301-aced-58e8ff7e72ea`) fixes: split Điều 22.4.h (former provincial *cấp chuyên sâu* outpatient & inpatient, non-qualifying) from Điều 22.4.e; added Nghị quyết 261/2025/QH15 `100%` coverage for near-poor & `≥75` social-pension seniors eff. `2026-01-01`; added Điều 22.4.b `special_region_inpatient` (qualifying); enforced strict `>` exemption trigger (`AT_THRESHOLD` vs `EXEMPT_100` / `OVER_CAP_NEED_5YR`); renamed `priorRefundableExcessVnd` to `priorHistoricalExcessVnd` (subject to BHXH verification); tracked actual paid cumulative via `visitActualQualifyingCopayVnd`; added `tạm xếp` / `tương đương` clarity, Case 7b/7c/10, and S5/S7/S8 primary citations | `verified-enacted-in-force` | S1, S2, S3, S4, S5, S6, S7, S8 | Updated `docs/LAW-SPEC.md`, marked `R0-VERIFIED`; cleared for full build |
