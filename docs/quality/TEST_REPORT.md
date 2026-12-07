# SUNDAWA Web Test & Verification Report

- **Target Repository:** `d:\work\sundawa-web`
- **Verification Date:** `2026-12-07` (`v1.3.0` Final Backlog v1.3)
- **Runtime / Environment:** Windows PowerShell 5.1 · Node.js v24.22.1 · Next.js `16.5.0` (Turbopack) · Vitest `2.1.9` · ESLint `9` (`eslint-config-next@16.5.0`) · TypeScript `5` · Headless/DevTools Chromium
- **Test Policy:** Strict non-fabrication rule — results below reflect actual executed commands and live local Chromium inspections against the final built `.next` bundle after all code & copy edits (`ContactSection.tsx`, `messages/*.json`, `generate-company-profile.js`, `growthGates.test.tsx`). Unexecuted external production/assistive checks and local pack-validator prerequisites remain explicitly recorded as `NOT_RUN` / `BLOCKED`.

---

## 1. Execution Summary

| Check Suite | Command / Method Executed | Outcome | Metrics / Exit Code |
|---|---|---|---|
| **Linting (ESLint 9)** | `npm run lint` (`eslint`) | **PASS** | `EXIT=0` (`0` errors, `0` warnings) |
| **Type Safety (`tsc`)** | `npm run typecheck` (`tsc --noEmit`) | **PASS** | `EXIT=0` (`0` type errors) |
| **Unit & Contract Tests (`Vitest`)** | `npm run test` (`vitest run`) | **PASS** | `22` files passed (`22`), `78` tests passed (`78`), `0` skipped, duration `3.31s` (`tests 416ms`), `EXIT=0` |
| **Production Build (`next build`)** | `npm run build` (`next build`) | **PASS** | Compiled in `3.2s`, TypeScript in `3.1s`, `115/115` static/SSG pages in `11.6s`, `EXIT=0` |
| **Live Local Browser & Lighthouse** | Chrome DevTools (`next start -p 3100`) | **PASS** | `/id`: A11y **`100`**, BP **`100`**, SEO **`100`**, Agentic **`100`** (`53/53`; `TTFB 29ms`, **`LCP 831ms`**, `CLS 0.00`). `/id/outsource`: A11y **`100`**, BP **`100`**, SEO **`100`**, Agentic **`100`** (`55/55` & `35/35`). `/admin`, `/trust-center`, `/about`, `/calculator`, `/products/nawasanga`, `/company-profile.pdf`: `0` console errors |
| **Production Dependency Audit** | `npm audit --omit=dev --json` | **PASS** | `PROD_AUDIT_EXIT=0` (`0` vulnerabilities across `233` prod packages after `next@16.5.0`; dev-only `npm audit` retains `5` `vitest@2.1.9` advisories) |
| **Python Skills Pack Validator** | `python scripts/validate_pack.py` | **FAIL (Local Env / Repo Layout)** | `PACK_EXIT=1` (`ModuleNotFoundError: No module named 'jsonschema'` locally; root `skills/` also houses 6 `antislop*` directories alongside the 13 Governance Pack skills) |

---

## 2. Vitest Suite Breakdown (`22` Files · `78` Tests Passed)

Observed verbatim from `npm run check` (`task-3955`) after all v1.3 code/copy/PDF edits:

| Test File | Passed Cases | Execution Time | Primary Coverage Scope |
|---|---|---|---|
| `app/api/blog/posts/route.test.ts` | `4` | `24ms` | Admin auth guard (`401`), whitespace validation (`400`), malformed JSON guard (`400`), trimmed payload save |
| `app/api/blog/upload/route.test.ts` | `2` | `29ms` | SVG (`image/svg+xml`) XSS upload block (`400`), canonical raster extension mapping (`.png`) |
| `app/api/inquiries/route.test.ts` | `8` | `35ms` | Lead validation, email normalization, duplicate `idempotencyKey` handling, PII-safe server logging |
| `lib/adminAuth.test.ts` | `2` | `6ms` | HMAC cookie signing & route protection |
| `lib/analytics.test.ts` | `6` | `23ms` | Opt-in consent guard (`isAnalyticsPermitted`), PII-free GA4 event payloads across full B2B funnel |
| `lib/attribution.test.ts` | `2` | `8ms` | First-touch & last-touch UTM parameter parsing and persistence |
| `lib/contact.test.ts` | `2` | `6ms` | Official contact SSOT & WhatsApp/mailto URL builders |
| `lib/experiments.test.ts` | `2` | `6ms` | Experiment gate locking (`EXP-001` locked `NOT_READY`) |
| `lib/Seo.test.ts` | `2` | `6ms` | Canonical URL & `hreflang` alternates helper |
| `lib/Sitemap.test.ts` | `2` | `8ms` | Dynamic sitemap URL normalization |
| `lib/types.test.ts` | `4` | `6ms` | `isPost` and `isPortfolioProject` type guards |
| `src/features/about/team.test.ts` | `2` | `12ms` | Leadership assets in `public/`, Stoic CEO quote, and governance parity |
| `src/features/assessment/domain.test.ts` | `4` | `10ms` | Readiness score boundaries & answer-tailored priority actions |
| `src/features/calculator/domain.test.ts` | `4` | `49ms` | Adjustable `efficiencyGainPct` (`20%–70%`) & ROI math verification |
| `src/features/growth/growthGates.test.tsx` | `11` | `105ms` | 100% EN/ID recursive key parity, metadata SERP bounds, anti-slop/anti-exaggeration regex, SSR contact/partner forms, Blog E-E-A-T, WCAG `24×24`, service `06` isolation, `next.config.ts` security headers, OWASP ASVS `5.0.0` official `V1–V17` chapters, About separation, CTA/Hero balance, v1.3 editorial polish, `company-profile.pdf` hygiene, MSA/Trust Center/SW gates |
| `src/features/home/clients.test.ts` | `1` | `4ms` | Client grid display constraints |
| `src/features/home/techCatalog.test.ts` | `4` | `11ms` | Technology stack catalog contract tests (`svgIcon` inline assets) |
| `src/features/industries/domain.test.ts` | `2` | `9ms` | Industry verticals slug & metadata lookup |
| `src/features/legal/consent.test.ts` | `2` | `7ms` | Cookie consent opt-in defaults and state updates |
| `src/features/outsource/domain.test.ts` | `5` | `48ms` | Outsource rate card & WhatsApp summary builder |
| `src/features/portfolio/portfolio.test.ts` | `3` | `7ms` | Portfolio repository guards |
| `src/features/products/domain.test.ts` | `4` | `28ms` | 7-product catalog URL rules, filters, adjacency & localized leaf key parity |

*(Note: API route tests mock `@/lib/supabase` and `@/lib/adminAuth` to isolate deterministic application validation from live cloud credentials.)*

---

## 3. Production Build Output (`next build`)

- Compiled `115/115` SSG/static paths across localized `/id/*` and `/en/*` trees (`home`, `about`, `assessment`, `calculator`, `contact`, `cookie-policy`, `disclaimer`, `dpa`, `industries`, `industries/[slug]`, `outsource`, `partners`, `partners/apply`, `partners/business`, `portfolio`, `privacy-policy`, `products`, `products/[slug]`, `proses-kerja`, `resources`, `responsible-disclosure`, `services`, `services/[slug]`, `terms-of-use`, `trust-center`, plus `blog/[slug]`, `/admin`, `/offline`, `/robots.txt`, `/sitemap.xml`).
- Dynamic routes (`ƒ`): `/[locale]/blog`, `/[locale]/portfolio/[slug]`, `/admin/portfolio/[id]/edit`, `/admin/posts/[id]/edit`, `/api/*`, and `Proxy (Middleware)`.

---

## 4. Live Local Production Browser Verification (`http://localhost:3100`)

Executed via Chrome DevTools (`next start -p 3100`) in fresh isolated contexts (`p2_verification`, `p2_followup`, and `p2_v13_verify`):
1. **Consent Gate, Hero Balance, Metadata & Homepage Parity (`/id`, `/en`):**
   - Clean load confirmed **0** requests to `googletagmanager.com`, `google-analytics.com`, or `/gtag/js` prior to consent (`window.gtag === undefined`).
   - Verified balanced Hero (`"Bangun, integrasikan, dan modernisasi sistem bisnis Anda"` / `"Build, integrate, and modernize your business systems"`), `canonical`, `hreflang` (`id`, `en`, `x-default`), `Organization` + `WebSite` + `FAQPage` JSON-LD, `"Telepon"` & `"Respons dalam 1 hari kerja (Sen–Jum)"`, `"Hukum dan Tata Kelola"` footer `<h2>`, `"15+ Klien Terlayani"`, and `6` services (`5` Core Engineering + `1` Visual Design & Creative Production under `rgustara.my.id`).
   - Desktop overflow: `scrollWidth = 1532 <= innerWidth = 1536` (`true`); `/id` Desktop Lighthouse: **Accessibility `100` · Best Practices `100` · SEO `100` · Agentic `100`** (`53` passed, `0` failed); `p2_v13_verify` trace: `TTFB = 29 ms`, **`LCP = 831 ms`** (`Render delay = 774 ms`), `CLS = 0.00`.
2. **About Us Separation, Trust Center (`V1–V17`) & Products (`200` HTTP):**
   - `/id/about` & `/en/about`: Verified `Pengalaman Proyek Klien` (`5` sector cards) strictly separate from `Platform Internal & Demonstrasi Kemampuan Teknis` (`4` cards), `"15+ Klien Terlayani"` / `"15+ Clients Served"`, initial consultation CTA, zero `"Executive alignment briefing"` or leaked disclosures.
   - `/id/trust-center` & `/en/trust-center`: Verified official **OWASP ASVS 5.0.0** nomenclature (`Encoding & Sanitization (V1)`, `Validation & Business Logic (V2)`, `Web Frontend, API & File Handling (V3–V5)`, `Authentication, Session, Authorization, Tokens & OAuth/OIDC (V6–V10)`, `Cryptography & Secure Communication (V11–V12)`, `Configuration & Data Protection (V13–V14)`, `Secure Coding & Architecture (V15)`, `Security Logging & Error Handling (V16)`, `WebRTC (V17)`), `"Urutan Prioritas Acuan Proyek"`, `"Referensi Tata Kelola Sementara"`, `"Keamanan rantai pasok CI/CD"`, and database-architecture-scoped RLS.
   - `/id/products/{si-geomedik,nawasanga}`: Verified `"Dokumen Audit Terstruktur KAN & KLHK SIGN-SMART"` (`0` `"Dossier"`), dual hero CTAs on `SI-GEOMEDIK`, and `/company-profile.pdf` (`200`, `application/pdf`, `10,464` bytes).
3. **Interactive Tools, Forms, Admin & Visual Design (`200` HTTP):**
   - `/id/outsource` (`p2_upgrade_pass`): Verified `combobox` (`KATEGORI`, `POSISI`, `LEVEL`), `spinbutton` (`JUMLAH`), dynamic add/reset cart calculations (`Rp 15.500.000` -> `Rp 0`), `0` console errors, Footer `<h2>` column headings, and Lighthouse **`100/100/100/100`** (`55` passed, `0` failed on empty cart; `35` passed, `0` failed on active cart).
   - `/admin` (`p2_admin_final`): Verified `GET /admin` `200`, `GET /api/admin/auth` `200` (`{"authenticated":false}`), `0` console errors, `0` verbose DOM hints, clean form attributes (`id="admin-password"`, `name="password"`, hidden `username`), and clean click navigation on `"← BACK TO HOME"` to `/id` (`200`, `0` RSC fetch errors).
   - `/id/calculator`: Verified staff update (`Rp 877.500.000` -> `Rp 1.215.000.000`) and keyboard slider (`50% -> 65%`), `0` `console.error`.
   - `/id/assessment`: Completed 8/8 questions -> `46/100` (`TERFRAGMENTASI (PRIORITAS INTEGRASI)`), `0` `console.error`.
   - `/id/contact` & `/en/contact`: SSR `<form>`, hidden honeypot, `"Kirim Permintaan Konsultasi"` / `"Submit Consultation Request"`, native validation without mutating DB.
   - `/en/services/visual-design` & `/en/blog`: Verified `rgustara.my.id` showcase under Sundawa, `Schedule Consultation` CTA, and all Supabase storage images loading HTTP `200`.
4. **Security Headers, Technical Endpoints & Mobile Responsive (`390×844`):**
   - Verified `/robots.txt` (`200`), `/sitemap.xml` (`200`, `140` URLs: `75` `/id/*`, `65` `/en/*`), `/company-profile.pdf` (`200`, `application/pdf`, `10,464` bytes), and all response security headers (`CSP`, `HSTS`, `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, `X-XSS-Protection`).
   - Mobile `390×844`: Verified drawer opens, expands accordions, and closes via `X` cleanly; visual screenshots on `/id`, `/id/about`, `/id/products` confirmed clean vertical layout without clipping *(exact JS `scrollWidth` integer check not executed on mobile after `evaluate_script` permission timeout on `/en`)*.

---

## 5. Checks Explicitly Marked `NOT_RUN` / `BLOCKED` (External Environment Required)

The following gates depend on live production origins, cloud dashboards, manual assistive technology, or owner actions outside local workspace execution:
1. **Production Origin CDN Cache & Search Console (`sundawa.net`):** Post-deploy CDN/Edge invalidation, live Search Console sitemap verification, and live PSI on external `https://sundawa.net`.
2. **Manual Assistive Technology Walkthrough:** Keyboard + `NVDA` / `VoiceOver` screening across secondary routes, forms, and modals.
3. **Live Analytics & Database Pipeline:** Production `NEXT_PUBLIC_GA_ID` DebugView event inspection, live Supabase `01-inquiries-growth-attribution.sql` schema migration & row persistence, and Resend email delivery.
4. **External Security Scan & Dev-Tooling Audit (`SEC-08`, `SEC-09`):** External `OWASP ZAP` scan and live Supabase RLS policy inspection remain external; production packages (`npm audit --omit=dev`) are clean (`0` CVEs on `Next.js 16.5.0`), while dev-only `npm audit` retains `5` advisories in `vitest@2.1.9` and local Python lacks `jsonschema` (`PACK_EXIT=1`).
5. **Owner Evidence Sign-Off (`EVD-001..004`, `EVD-008`, `EVD-011..013`):** Signed track-record archive, client permission records (`SI-GEOMEDIK`, `DACAR by UNDP`, etc.), and live telemetry sign-off across all 7 ecosystem products.
