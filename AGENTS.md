# `vn-bhyt-cap` — Project Guidelines

- **Region / Model**: `VN` (`Asia/Ho_Chi_Minh`) · `M20` (L2) · `calculator-kit` Runtime `v1.1.0`
- **Truth-First Rule**: Always read [docs/LAW-SPEC.md](docs/LAW-SPEC.md) before changing any statutory parameter, route rule, or Oracle. Never reverse-engineer Oracles from code.
- **Languages**: Bilingual `vi` (default) + `en` in `locales.js`. Keep all `data-text` and `data-aria-label` keys synchronized.
- **Verification Gates**:
  - `node tools/verify.mjs`
  - `node tools/smoke.mjs`
  - `node C:\projects\webApp\webapp-kit\tools\check-law-spec.mjs vn-bhyt-cap --require-r0-verified`
  - `node C:\projects\webApp\webapp-kit\tools\verify-calc-app.mjs vn-bhyt-cap --smoke --require-law-spec`
  - `node C:\projects\webApp\webapp-kit\tools\stability-lint.mjs . --strict`
  - `node C:\projects\webApp\webapp-kit\tools\test-profile.mjs . --require-confirmed`
