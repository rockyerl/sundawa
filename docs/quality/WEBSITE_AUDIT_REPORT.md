# SUNDAWA Website Audit Report

- **Target Repository:** `d:\work\sundawa-web` (`sundawa.net`)
- **Audit Baseline Date:** `2026-12-07` (`v1.3.0` Final Backlog v1.3 Reconciliation)
- **Framework Stack (Observed in `package.json`):** Next.js `16.5.0` (App Router), React `19.2.4`, TypeScript `^5`, Tailwind CSS `^4`, `next-intl` `^4.14.9` (`^4.13.0`), `@supabase/supabase-js` `^2.118.0`, Vitest `^2.1.9`
- **Governing Standards:** `AGENTS.md`, `docs/standard.md`, `docs/standards/SDG-01..12.md`, `standards/registry.json` (`OWASP-ASVS` `5.0.0`), `config/quality-gates.json`
- **Status Separation Rule:** **Observed / Fixed in Code** | **Inferred** | **Blocked / External Evidence Required**

---

## 1. Executive Summary & Release Determination

**Current Release Recommendation:** **`BLOCKED` for Production Release (External Owner Evidence & Legal/Live Gates Pending)** — **`PASS` (Conditional) for Staging Preview** (`lint` `0` warnings, `tsc --noEmit`, `78/78` Vitest tests, `115/115` static routes built on `Next.js 16.5.0`, `npm audit --omit=dev` `0` CVEs, local Chrome `/id` [`LCP = 831 ms`] & `/id/outsource` Lighthouse **`100/100/100/100`** verified; ready for editorial content freeze & deploy/CDN purge).

Across the codebase, `sundawa-web` exhibits strong architectural modularity (`src/features/*`, `src/shared/ui/*`), full localized route parity (`/id/*` and `/en/*`), consent-gated analytics (`lib/analytics.ts`, `GoogleAnalytics.tsx`), SSR-rendered consultation & partner lead forms, and a single source of truth for corporate metrics and claim verification (`lib/companyStats.ts`, `lib/evidenceRegistry.ts`).

However, production release remains **blocked** until external owner/legal/runtime evidence items are completed:
1. **Evidence & External Verification Blockers (`EVD-001..004`, `EVD-008`, `EVD-011..013`, `PRT-08`, `TRS-07`, `ANA-02`, `UX-03`):** Owner sign-off on commercial track-record counts (`30+`, `15+`, `5+`, `10+`, `1,200+`, `17+`), `SI-GEOMEDIK` publication clearance, live telemetry across the `7` ecosystem products, legal counsel notice/DPA review, production CDN cache invalidation on `sundawa.net`, live GA4 DebugView / Supabase migration, Search Console verification, and manual screen-reader (`NVDA`/`VoiceOver`) testing.
2. **Dev-Only Audit Observation (Non-Production):** Full `npm audit` (including `devDependencies`) reports `5` remaining vulnerabilities (`2` moderate, `1` high, `2` critical) isolated to `vitest@2.1.9` (`vite <= 6.4.3`, `tinypool`, `@vitest/mocker`), whereas production bundle dependencies (`npm audit --omit=dev`) report **`0` vulnerabilities**.

---

## 2. Critical Security & Integrity Findings (`npm audit` + Code Inspection)

### 2.1 Production Dependency Advisories (`npm audit --omit=dev --json`) — **FIXED (`0` PROD VULNERABILITIES)**

Upgraded `next` and `eslint-config-next` from `16.2.7` to **`16.5.0`**, and ran non-breaking `npm audit fix` across transitive dev tooling (`cross-spawn`, `minimatch`).
- **Production Result (`npm audit --omit=dev --json`):** **`0` total vulnerabilities** (`info: 0, low: 0, moderate: 0, high: 0, critical: 0`) across `233` production packages (`PROD_AUDIT_EXIT=0`), closing the critical/high `next@16.2.7`, `postcss`, and `sharp` advisories listed during initial audit.
- **Dev-Only Residual (`npm audit`):** `5` advisories remain strictly inside local test runner `vitest@2.1.9` (`@vitest/mocker`, `tinypool`, `vite <= 6.4.3`), requiring breaking major bump (`vitest@5.1.2` + `vite >= 6.4` + `@types/node >= 22`) if audited without `--omit=dev`.

| Previous Advisory ID (Fixed in `16.5.0`) | Severity | Summary | Resolution |
|---|---|---|---|
| `GHSA-p293-qw3h-jr36` .. `GHSA-673q-mjm6-r5xr` (`next@16.2.7`) | Critical / High | RCE, Proxy bypass, SSRF & Image API advisories (`< 16.5.0`) | Upgraded to `next@16.5.0` & `eslint-config-next@16.5.0` (`AUDIT_EXIT=0` prod) |

### 2.2 HTTP Security Headers & Routing Headers (`next.config.ts`, `src/i18n/routing.ts`) — **FIXED IN CODE (`VERIFIED`)**

- **Before (Observed):** Global `/:path*` header rule lacked `Referrer-Policy`, `Permissions-Policy`, `Strict-Transport-Security`, and `Content-Security-Policy`; initial hardening included unrecognized `'browsing-topics=()'`, and `next-intl` middleware emitted inaccurate cross-locale `Link` HTTP alternate headers for localized service slugs (e.g., `/en/services/desain-visual`).
- **After (Implemented & Verified Live on `http://localhost:3100`):**
  - Added `Referrer-Policy: strict-origin-when-cross-origin`, clean `Permissions-Policy: camera=(), microphone=(), geolocation=()` (`0` Chrome header warnings), `Strict-Transport-Security: max-age=63072000; includeSubDomains`, and tailored `Content-Security-Policy` with `frame-ancestors 'none'` and `object-src 'none'`.
  - Set `alternateLinks: false` in `src/i18n/routing.ts`, verified HTTP `Link` header is absent while `<head>` HTML `hreflang` remains accurate per `lib/Seo.ts`.

### 2.3 CMS Mutation, Upload & Service Worker Hardening — **FIXED IN CODE (`VERIFIED`)**

- **Posts & Uploads:** Enforced `parsePostInput()` in `app/api/blog/posts/route.ts` and restricted `app/api/blog/upload/route.ts` to explicit raster MIME types (`image/png`, `image/jpeg`, `image/webp`, `image/avif`) blocking `image/svg+xml` XSS uploads (`app/api/blog/{posts,upload}/route.test.ts`).
- **Service Worker (`public/sw.js`):** Bumped `CACHE_NAME` to `'sundawa-pwa-v3'`, removed API GET cache-first behavior (`fetch(request)` strictly network-only for `/api/`), and removed cross-release HTML snapshot caching on `navigate` requests. Verified active `sundawa-pwa-v3` in live Chrome.

### 2.4 Technical Debt Observation (`package.json`) — **OPEN (`LOW`)**

- Observed `"next-mdx-remote": "^6.0.0"` in `package.json` dependencies despite the blog using HTML (`body_html`) and TipTap (`src/features/blog/`). Left intact pending dependency cleanup approval.

---

## 3. Content, Evidence & Positioning Audit Findings (v1.0 + Backlog v1.1)

| Finding Area | Before State (Observed) | Implemented Fix / Remediation | Residual Status |
|---|---|---|---|
| **Product Scope (`sundawa-people`, `PRD-02`, `P1-02`)** | Described as `"Enterprise Autonomous HR & Payroll"`, claiming `< 1 second`, `99.98%` (`2,400+` samples), `10x`, blanket `TLS 1.3 & AES-256`, and partial English fragments in `messages/id.json`. | Rewritten to `"Enterprise HRIS & Payroll Operations"` / `"Sistem SDM & Penggajian Perusahaan"`, localized fully in natural Indonesian, removed unverified timings/multipliers and `HS256`/`TLS 1.3`/`AES-256` tech tags (`products/data.ts`, `messages/*.json`). | **`Verified` (Code/Copy)** |
| **SI-GEOMEDIK Publication & Security Claims (`EVD-011`, `P0-02`)** | Contained unverified client attribution (`"Instansi Pertahanan & Kesehatan Nasional"`), `"Implementasi Berjalan"`, `"HS256 encrypted"`, and `"SUNDAWA SEC-07"`. | Removed unverified agency/defense attribution, internal token/control claims, and implementation absolutes; registered `EVD-011` (`REQUIRES_OWNER_EVIDENCE`) in `lib/evidenceRegistry.ts`. | **`Blocked` (`REQUIRES_OWNER_EVIDENCE`) / Copy Safened** |
| **All 7 Ecosystem Products Status (`EVD-012`, `PRD`, `P0-03`, `P1-03`)** | Live production readiness was implied uniformly across all 7 cards; `LAKUPANDAI` and `Nawasanga` carried verbose descriptions and company-like scenario titles / `"32,400 Tons CO2e audited"`. | Condense & align descriptions across `messages/*.json`; label simulated workflows `[Ilustrasi Skenario]` / `[Simulation]`; update all 7 `products.statuses` cleanly; track owner live-production proof via `EVD-012`. | **`Blocked` (`REQUIRES_OWNER_EVIDENCE`) / Copy Verified** |
| **Case Study Consistency (`DACAR by UNDP`, `E-Office`, `Oetomo`, `P0-01`, `P1-04`)** | Mixed claims (`"0 Duplicate Disbursements"`, `"100% Paperless"`, sole re-architecture, divergent ID/EN DACAR scope). | Synced ID & EN `DACAR by UNDP`, `E-Office`, and `Oetomo Hospital Website` uniformly across `hero`, `featuredProjects`, `clients.items`, `servicesPage.detail`, `aboutPage`, and `industriesPage`. | **`Verified` (Code/Copy); `PRT-08` Sign-Off Blocked** |
| **Source Code / IP Ownership Clauses (`P0-05`)** | Stated `"100% Hak Kepemilikan Kode Sumber"` / full IP transfer without qualification across navigation, footer, Trust Center, services, and assessment copy. | Aligned all clauses across ID & EN with bespoke Master Services Agreement (MSA) terms excluding third-party/open-source licenses and pre-existing Sundawa reusable libraries. | **`Verified` (Code/Copy); Legal Sign-Off `TRS-07` Open** |
| **Hero, Section Merging & CTA Uniformity (`P1-01`, `P1-06`, `P1-07`, `P1-08`)** | Hero `line1` wrapped excessively; homepage rendered 15 sections with redundant `ProblemSection` & `FinalCtaSection`; dramatic headlines and varied CTAs remained. | Simplified `hero.line1` (`"Bangun & modernisasi"` / `"Build & modernize"` — clean 2-line wrap verified at `1440×900`); merged `ProblemSection` -> `ValuesSection` (`#problem`) & `FinalCtaSection` -> `ContactSection` (`#final-cta`); standardized CTA `"Jadwalkan Konsultasi"` / `"Schedule Consultation"`. | **`Verified` (Code & Chrome)** |
| **Trust Center Stack-Agnostic QA (`P1-10`)** | Hardcoded `Vitest`, `ESLint`, `TypeScript` in Trust Center methodology & `BUILD-INTEGRITY` controls (`messages/*.json`). | Rewrote `TC-03`, `ISO 25010`, `BUILD-INTEGRITY`, and `dueDiligence` cleanly as stack-agnostic engineering methodology (`0` tool names on `/id/trust-center` verified live). | **`Verified` (Code & Chrome)** |
| **Competitor Disparagement & Anti-Slop (`ABT-01`, `CNT-07`, `BLG`)** | Contained `"convoluted agency bureaucracies"`, `"not just"`, `"bukan hanya"`, `"bukan sekadar"`, and `"gimmick"`. | Rewrote into factual B2B prose guarded automatically by `growthGates.test.tsx`. | **`Verified` (Code/Copy)** |
| **Homepage Risk/FAQ Section (`HOM-06`, `P1-09`)** | `ObjectionsSection` had 3 brief conversational bullets. | Upgraded `objections` into 5-item procurement FAQ synced with `FAQPage` JSON-LD across both locales; fixed `ServiceDetail` and `BlogPostDetail` EN/ID parameter leaks. | **`Verified` (Code & Chrome)** |
| **Corporate Track Record (`EVD-001..004`, `EVD-008`, `EVD-013`)** | Centralized in `lib/companyStats.ts` (`30+`, `15+`, `5+`, `10+`, `1,200+`) and `lib/evidenceRegistry.ts`. | Internal status tags removed from public copy (`v1.2`); primary signed handover/roster/ledger exports remain outside the Git repository. | **`Blocked` (`REQUIRES_OWNER_EVIDENCE`)** |
| **Backlog v1.2 & Final Backlog v1.3 Polish, Hero Balance, OWASP ASVS `5.0.0` & PDF Hygiene (`V12-01..23`, `V13-01..17`)** | Remaining corporate jargon (`Bangun Khusus`, `Operasi Terkelola`, `Proyek Klien Terdeliver`, `Legal & Kepercayaan`, `Layanan Inti Engineering`, `Dossier`, `Business Case`, `Olah warna presisi`, `Kebersihan rantai pasok`, `Showcase Kapabilitas`, `Hierarki kebenaran`, `Provisonal`, `Executive alignment briefing`, hardcoded `Phone`), Hero over-focusing on legacy modernization, blanket RLS/SLA/migration/NDA claims, and grouped OWASP ASVS `V13–V16` labels. | Rebalanced Hero (`Bangun, integrasikan, dan modernisasi`), resolved all 14 terms & typos, synced `Klien Terlayani` (`EVD-002`) & `1 hari kerja`, scoped RLS/static checks/quality gates/NDA/migration claims factually, mapped exact official **OWASP ASVS 5.0.0** chapters (`V1–V17` incl. `V13` Configuration, `V14` Data Protection, `V15` Secure Coding and Architecture, `V16` Security Logging and Error Handling, `V17` WebRTC), regenerated `company-profile.pdf` (`10,464` bytes), and guarded in `growthGates.test.tsx`. | **`Verified` (Code & Chrome); External Clearances `Blocked`** |

---

## 4. Architecture, SEO, CRO, Accessibility & Runtime Verification Boundaries

- **Verified in Repository & Local Production Runtime (`http://localhost:3100`):**
  - Single Source of Truth modules: `lib/companyStats.ts`, `lib/contact.ts`, `lib/evidenceRegistry.ts`.
  - Bilingual parity (`messages/id.json` === `messages/en.json` `100%` recursive leaf keys) and metadata uniqueness verified automatically in `vitest`.
  - SSR consultation & partner forms rendered in static HTML, backed by idempotency, IP rate limiting, UTM attribution, and PII-redacted logs (`app/api/inquiries/route.ts`).
  - Replaced external `cdn.simpleicons.org` requests in `src/features/home/techCatalog.ts` with inline local SVG paths (`0` failed network requests, `0` broken images in Chrome).
  - Fixed WCAG contrast tokens (`--color-sky: #62AEEA` in `app/globals.css`, `ServicesSection`, `ProductCard`, `TechSection`, `ClientsStats`, `BlogCard`, `Blogsection`, `Navbar`), WCAG Label-in-Name (`LangToggle`, `Navbar`, `ProductCard`), and mobile menu close overlay (`Navbar` `z-[70]`).
  - Live local Chromium & Lighthouse verification (`http://localhost:3100`): `/id` Desktop Lighthouse **Accessibility `100` · Best Practices `100` · SEO `100` · Agentic Browsing `100`** (`53` passed, `0` failed; `TTFB 29ms`, **`LCP 831ms`**, `CLS 0.00`); `/id/outsource` Lighthouse **Accessibility `100` · Best Practices `100` · SEO `100` · Agentic `100`** (`55/55` empty, `35/35` active cart — Footer `<h2>` + Outsource contrast & label attributes clean); `/admin` verified with `0` console errors and clean `/id` navigation; pre-consent GA4/GTM blocked (`0` external tracking calls); `/robots.txt`, `/sitemap.xml` (`140` URLs), and `/company-profile.pdf` (`10,464` bytes) returned HTTP `200`; `/id/products/{si-geomedik,nawasanga}`, `/id/calculator`, `/id/trust-center` (`V1–V17` official nomenclature), and mobile `390×844` drawer verified cleanly.
- **Not Executed / External Production Environment Required:**
  - Live CDN/edge cache verification on `sundawa.net` (`https://`), Google Search Console sitemap submission & rich results check, live production GA4 DebugView + Supabase `01-inquiries-growth-attribution.sql` DB write, manual `NVDA`/`VoiceOver` assistive technology navigation, Python CI pack validator (`ModuleNotFoundError: jsonschema` locally and shared `skills/` folder), and external `OWASP ZAP` / Supabase RLS audit.

---

## 5. Summary of Remaining Actions Before Production Sign-Off

1. **[P0 - Evidence]** Archive signed owner confirmation / client publication records for `EVD-001..004` (`30+`, `15+`, `5+`, `10+`), `EVD-008` (`1,200+`), `EVD-011` (`SI-GEOMEDIK`), `EVD-012` (live status across `7` ecosystem products), and `EVD-013` (`17+`).
2. **[P1 - Ops/Runtime]** Complete legal counsel notice/DPA sign-off (`TRS-07`), then after deployment to `sundawa.net`, purge CDN/Edge cache, validate `/api/inquiries` Supabase persistence & `01-inquiries-growth-attribution.sql` + RLS, verify live GA4 DebugView events, and inspect `/sitemap.xml` in Google Search Console.
3. **[P2 - Dev Tooling Maintenance]** Schedule optional breaking upgrade of `vitest` (`2.1.9` -> `>= 5.1.2`, with `vite` & `@types/node`) when ready to clear dev-only `npm audit` warnings (`0` runtime impact).
4. **[P1 - Accessibility]** Complete manual keyboard + screen-reader (`NVDA`/`VoiceOver`) walkthrough across secondary routes and sign off `docs/quality/RELEASE_CHECKLIST.md`.
