# Vietnam BHYT 5-Year Co-Payment Cap Calculator (2026) · `vn-bhyt-cap`

Offline-first, exact-BigInt (integer VND) calculator for Vietnam's 2026 statutory Health Insurance (*Bảo hiểm y tế — BHYT*) **5-consecutive-year 100% co-payment exemption cap** (`> 6 × mức lương cơ sở / mức tham chiếu`), **mid-year base-salary transition formula** (*Nghị định 188/2025/NĐ-CP Điều 18 khoản 2 điểm c*), **single-visit `< 15%` automatic 100% threshold**, and **3-tier hospital classification out-of-network benefit rates** (*cấp ban đầu / cơ bản / chuyên sâu*).

## Statutory Basis (2026)
- **Law No. 51/2024/QH15** (*Luật BHYT sửa đổi*, Điều 22 & Điều 3.5.b)
- **Decree No. 188/2025/NĐ-CP** (Điều 17–20, 70; repealing Decree 146/2018/NĐ-CP)
- **Resolution No. 261/2025/QH15** (Điều 2.1.a: `100%` coverage for near-poor households & eligible seniors `≥ 75` receiving social pension allowance eff. `2026-01-01`)
- **Decree No. 73/2024/NĐ-CP** (`2026-H1`: `2,340,000 VND/mo`, cap `14,040,000 VND`, `<15%` threshold `351,000 VND`)
- **Decree No. 161/2026/NĐ-CP** (`2026-H2` eff. `2026-07-01`: `2,530,000 VND/mo`, cap `15,180,000 VND`, `<15%` threshold `379,500 VND`)
- **Circular No. 01/2025/TT-BYT**, **Official Letters 2275/BHXH-CSYT & 6872/BYT-BH**

See [docs/LAW-SPEC.md](docs/LAW-SPEC.md) for full statutory parameters, verified primary URLs, and 10 independent hand-calculated ground-truth spot checks.
