# Website Quality Gate & Quality Program Checklist (`v1.0`)

Companion specification: [quality-gates.json](../../config/quality-gates.json) · [acceptance-matrix.csv](../growth/acceptance-matrix.csv) · [SDG-11](../standards/SDG-11.md)

## Automated Pre-Release Gates (`npm run check` + `npm run build`)
1. `eslint`: `0` errors, `0` warnings (including React 19 hook rules and accessibility hints).
2. `tsc --noEmit`: Strict TypeScript `0` errors.
3. `vitest run`:
   - `growthGates.test.tsx`: `100%` recursive ID/EN key parity, SEO title/description bounds, anti-slop ban enforcement (vocabulary + structural `"not just"`/`"bukan sekadar"`), SSR `<form>` presence check on `/contact` & `/partners/apply`, Blog E-E-A-T reviewer & references verification, OWASP ASVS `5.0.0` & MSA alignment guards, About Us client-vs-architecture separation, clean `company-profile.pdf` text guards, and Trust Center WCAG 2.2 AA `24×24 CSS px` wording compliance.
   - Domain unit tests (`calculator/domain.test.ts`, `assessment/domain.test.ts`, `analytics.test.ts`, `attribution.test.ts`, `experiments.test.ts`, `products/domain.test.ts`, `portfolio.test.ts`, `outsource/domain.test.ts`, `inquiries/route.test.ts`).
4. `next build`: Clean Turbopack build verifying all SSG & dynamic routes.
