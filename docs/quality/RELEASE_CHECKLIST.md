# Release Checklist — SUNDAWA Website

Cross-reference: [release-checklist.md](../growth/templates/release-checklist.md) · [config/quality-gates.json](../../config/quality-gates.json)

- [ ] Scope, URL changes, and brand positioning verified against `docs/brand/BRAND_GUIDELINES.md`.
- [ ] New or updated material claims registered in `lib/evidenceRegistry.ts` and `docs/growth/templates/claim-register.csv`.
- [ ] Full EN/ID dictionary key parity verified (`growthGates.test.tsx`).
- [ ] Trust Center compliance wording reflects actual non-certification scope, OWASP ASVS `5.0.0` (`V1–V17`), contractual MSA IP/repo terms, and WCAG 2.2 AA (`24×24 CSS px` minimum; `44×44 CSS px` internal target).
- [ ] Security audit baseline (`standards/registry.json`, `skills/security-auditor/references/checklist.md`) uses OWASP ASVS `5.0.0` and resolves open framework/dependency CVEs (or logs explicit risk acceptance).
- [ ] Forms (`/contact`, `/partners/apply`, `/assessment`, `/calculator`) verified in SSR output and tested against `/api/inquiries`.
- [ ] Strict consent analytics (`analytics.ts`) verified PII-free (`SDG-09`).
- [ ] `eslint`, `tsc --noEmit`, `vitest run`, and `next build` exit cleanly with zero errors.
- [ ] Bilingual terminology/CTAs verified against `docs/content/LOCALIZATION_GUIDELINES.md`, About Us client/architecture separation intact, and `public/company-profile.pdf` aligned with MSA & non-disclosure boundaries.
- [ ] Staging verification & owner deployment approval recorded.
