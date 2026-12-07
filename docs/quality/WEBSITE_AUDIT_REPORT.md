# SUNDAWA Website Audit Report

- **Target Repository:** `d:\work\sundawa-web` (`sundawa.net`)
- **Audit Baseline Date:** `2026-12-05`
- **Framework Stack (Observed in `package.json`):** Next.js `16.2.7` (App Router), React `19.2.4`, TypeScript `^5`, Tailwind CSS `^4`, `next-intl` `^4.13.0`, `@supabase/supabase-js` `^2.118.0`, Vitest `^2.1.9`
- **Governing Standards:** `AGENTS.md`, `docs/standard.md`, `docs/standards/SDG-01..12.md`, `config/quality-gates.json`
- **Status Separation Rule:** **Observed / Fixed in Code** | **Inferred** | **Blocked / External Evidence Required**

---

## 1. Executive Summary & Release Determination

**Current Release Recommendation:** **`BLOCKED` for Production Release (Dependency CVEs & External Owner Evidence Pending)** — **`PASS` (Conditional) for Staging Preview** (`lint`, `tsc --noEmit`, `76/76` Vitest tests, `115/115` static routes built, and local Chrome Lighthouse `100/100/100/100` verified).

Across the codebase, `sundawa-web` exhibits strong architectural modularity (`src/features/*`, `src/shared/ui/*`), full localized route parity (`/id/*` and `/en/*`), consent-gated analytics (`lib/analytics.ts`, `GoogleAnalytics.tsx`), SSR-rendered consultation & partner lead forms, and a single source of truth for corporate metrics and claim verification (`lib/companyStats.ts`, `lib/evidenceRegistry.ts`).

However, production release remains **blocked** until external dependency security patching and owner/runtime evidence items are completed:
1. **Security Blocker (`SEC-03`):** `npm audit --omit=dev --json` reports `3` vulnerable production packages (`1` critical, `2` high) centered on `next@16.2.7` (`25` direct advisories affecting `9.3.4-canary.0 - 16.4.4`, with `fixAvailable: next@16.5.0`; owner approval required before altering `package.json` / `package-lock.json`).
2. **Evidence & External Verification Blockers (`EVD-001..004`, `EVD-008`, `EVD-011`, `EVD-012`, `ANA-02`, `UX-03`):** Owner sign-off on commercial track-record counts (`30+`, `15+`, `5+`, `10+`, `1,200+`), `SI-GEOMEDIK` publication clearance, live telemetry across the `7` ecosystem products, production CDN cache invalidation on `sundawa.net`, live GA4 DebugView / Supabase migration, Search Console verification, and manual screen-reader (`NVDA`/`VoiceOver`) testing.

---

## 2. Critical Security & Integrity Findings (`npm audit` + Code Inspection)

### 2.1 Production Dependency Advisories (`npm audit --omit=dev --json`) — **BLOCKED (`CRITICAL` / `HIGH`)**

Observed directly via `npm audit --omit=dev --json` (`AUDIT_EXIT=1`) against installed `next@16.2.7`:
- **Summary (`metadata.vulnerabilities`):** `3` total vulnerable packages (`1` critical, `2` high: `next`, `postcss`, `sharp`), remediable via `next@16.5.0` (`isSemVerMajor: false`).
- **Next.js Advisory Breakdown (`25` direct advisories across `9.3.4-canary.0 - 16.4.4`):** `5` Critical, `6` High, `13` Moderate, `1` Low. Representative advisories include:

| Advisory ID | Severity | CWE | Summary | Affected Range |
|---|---|---|---|---|
| `GHSA-p293-qw3h-jr36` | Critical | `CWE-22` | Next.js: Unauthenticated Remote Code Execution on windows-hosted servers | `>=16.0.0 <16.3.3` |
| `GHSA-2xp9-vwfh-vxw4` | Critical | `CWE-1395` | Next.js: Unauthenticated Remote Code Execution in Image Optimization API (AVIF) | `>=16.0.0 <16.3.3` |
| `GHSA-vcvr-r3jv-pc5j` | Critical | `CWE-1395` | Next.js: Remote Code Execution in `next/og` `ImageResponse` | `>=16.2.0 <16.3.6` |
| `GHSA-2464-fhr4-w9xw` | Critical | `CWE-1395` | Next.js: Unauthenticated Remote Code Execution in Image Optimization API (SVG) | `>=16.0.0 <=16.4.0` |
| `GHSA-673q-mjm6-r5xr` | Critical | `CWE-502` | Next.js: Unauthenticated Remote Code Execution in `use cache` typed arrays | `>=16.0.0 <=16.4.0` |
| `GHSA-6gpp-xcg3-4w24` | High | `CWE-285` | Next.js: Middleware / Proxy bypass in App Router with Turbopack and single locale | `>=16.0.0 <16.2.11` |
| `GHSA-m99w-x7hq-7vfj` | High | `CWE-834` | Next.js: Denial of Service in App Router using Server Actions | `>=16.0.0 <16.2.11` |
| `GHSA-89xv-2m56-2m9x` | High | `CWE-918` | Next.js: Server-Side Request Forgery in Server Actions on custom servers | `>=16.0.0 <16.2.11` |
| `GHSA-p9j2-gv94-2wf4` | High | `CWE-918` | Next.js: Server-Side Request Forgery in rewrites via destination hostname | `>=16.0.0 <16.2.11` |
| `GHSA-cjq9-62q9-8jv4` | High | `CWE-918` | Next.js: Server-Side Request Forgery in Image Optimization | `>=16.0.0 <16.3.8` |
| `GHSA-p3m5-59mp-jv5r` | High | `CWE-770` | Next.js: Denial of Service in App Router using Server Actions | `>=16.0.0 <=16.4.0` |

- **Action Required:** Owner-approved upgrade of `next` and `eslint-config-next` to patched release (`next >= 16.5.0` per live advisory graph), followed by `npm audit --omit=dev`, `npm run check`, and `npm run build`. No silent `package.json` modifications were performed.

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
| **Corporate Track Record (`EVD-001..004`, `EVD-008`)** | Centralized in `lib/companyStats.ts` (`30+`, `15+`, `5+`, `10+`, `1,200+`) and `lib/evidenceRegistry.ts`. | Primary signed handover/roster/ledger exports remain outside the Git repository. | **`Blocked` (`REQUIRES_OWNER_EVIDENCE`)** |

---

## 4. Architecture, SEO, CRO, Accessibility & Runtime Verification Boundaries

- **Verified in Repository & Local Production Runtime (`http://localhost:3100`):**
  - Single Source of Truth modules: `lib/companyStats.ts`, `lib/contact.ts`, `lib/evidenceRegistry.ts`.
  - Bilingual parity (`messages/id.json` === `messages/en.json` `100%` recursive leaf keys) and metadata uniqueness verified automatically in `vitest`.
  - SSR consultation & partner forms rendered in static HTML, backed by idempotency, IP rate limiting, UTM attribution, and PII-redacted logs (`app/api/inquiries/route.ts`).
  - Replaced external `cdn.simpleicons.org` requests in `src/features/home/techCatalog.ts` with inline local SVG paths (`0` failed network requests, `0` broken images in Chrome).
  - Fixed WCAG contrast tokens (`--color-sky: #62AEEA` in `app/globals.css`, `ServicesSection`, `ProductCard`, `TechSection`, `ClientsStats`, `BlogCard`, `Blogsection`, `Navbar`), WCAG Label-in-Name (`LangToggle`, `Navbar`, `ProductCard`), and mobile menu close overlay (`Navbar` `z-[70]`).
  - Live local Chromium & Lighthouse verification (`http://localhost:3100/id#final-cta`): **Accessibility `100` · Best Practices `100` · SEO `100` · Agentic Browsing `100`** (`53` passed, `0` failed); Performance Trace: Desktop `TTFB 18ms, LCP 776ms, CLS 0.00`, Mobile `TTFB 12ms, LCP 706ms, CLS 0.00`; pre-consent GA4/GTM blocked (`0` external tracking calls).
- **Not Executed / External Production Environment Required:**
  - Live CDN/edge cache verification on `sundawa.net` (`https://`), Google Search Console sitemap submission & rich results check, live production GA4 DebugView + Supabase `01-inquiries-growth-attribution.sql` DB write, manual `NVDA`/`VoiceOver` assistive technology navigation, and external `OWASP ZAP` / Supabase RLS audit.

---

## 5. Summary of Remaining Actions Before Production Sign-Off

1. **[P0 - Security]** Approve and apply Next.js patch upgrade (`next` & `eslint-config-next` to `>= 16.5.0` or latest patched `16.x`), then re-run `npm audit --omit=dev`, `npm run check`, and `npm run build`.
2. **[P0 - Evidence]** Archive signed owner confirmation / client publication records for `EVD-001..004` (`30+`, `15+`, `5+`, `10+`), `EVD-008` (`1,200+`), `EVD-011` (`SI-GEOMEDIK`), and `EVD-012` (live status across `7` ecosystem products).
3. **[P1 - Ops/Runtime]** After deployment to `sundawa.net`, purge CDN/Edge cache, validate `/api/inquiries` Supabase persistence & `01-inquiries-growth-attribution.sql`, verify live GA4 DebugView events, and inspect `/sitemap.xml` in Google Search Console.
4. **[P1 - Accessibility]** Complete manual keyboard + screen-reader (`NVDA`/`VoiceOver`) walkthrough across secondary routes and sign off `docs/quality/RELEASE_CHECKLIST.md`.
