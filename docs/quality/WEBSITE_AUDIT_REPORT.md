# SUNDAWA Website Audit Report

- **Target Repository:** `d:\work\sundawa-web` (`sundawa.net`)
- **Audit Baseline Date:** `2026-12-05`
- **Framework Stack (Observed in `package.json`):** Next.js `16.2.7` (App Router), React `19.2.4`, TypeScript `^5`, Tailwind CSS `^4`, `next-intl` `^4.13.0`, `@supabase/supabase-js` `^2.118.0`, Vitest `^2.1.9`
- **Governing Standards:** `AGENTS.md`, `docs/standard.md`, `docs/standards/SDG-01..12.md`, `config/quality-gates.json`
- **Status Separation Rule:** **Observed / Fixed in Code** | **Inferred** | **Blocked / External Evidence Required**

---

## 1. Executive Summary & Release Determination

**Current Release Recommendation:** **`BLOCKED` for Production Release (Dependency CVE & External Owner Evidence Pending)** — **`PASS` (Conditional) for Staging Preview** once static/build checks pass.

Across the codebase, `sundawa-web` exhibits strong architectural modularity (`src/features/*`, `src/shared/ui/*`), full localized route parity (`/id/*` and `/en/*`), consent-gated analytics (`lib/analytics.ts`, `GoogleAnalytics.tsx`), SSR-rendered consultation & partner lead forms, and a single source of truth for corporate metrics and claim verification (`lib/companyStats.ts`, `lib/evidenceRegistry.ts`).

However, production release remains **blocked** until two external actions are completed with owner sign-off:
1. **Security Blocker (`SEC-03`):** `npm audit --omit=dev` reports critical/high advisories on installed `next@16.2.7` requiring an upgrade to `next >= 16.2.11` (explicit approval needed before altering `package.json` / `package-lock.json`).
2. **Evidence & External Verification Blockers (`EVD-01..03`, `ANA-02`, `UX-03`):** Owner sign-off on commercial track-record counts (`30+`, `15+`, `5+`, `10+`, `1,200+`) and live runtime checks (GA4 DebugView, Search Console, Lighthouse CWV, manual screen-reader navigation).

---

## 2. Critical Security & Integrity Findings (`npm audit` + Code Inspection)

### 2.1 Production Dependency Advisories (`npm audit --omit=dev`) — **BLOCKED (`CRITICAL` / `HIGH`)**

Observed directly via `npm.cmd audit --omit=dev --json` (exit code `1`) against installed `next@16.2.7`:

| Advisory ID | Severity | CWE | Summary | Affected Range |
|---|---|---|---|---|
| `GHSA-6gpp-xcg3-4w24` | High (Rollup Critical) | `CWE-285` | Next.js: Middleware / Proxy bypass in App Router applications using Turbopack and single locale | `>=16.0.0 <16.2.11` |
| `GHSA-m99w-x7hq-7vfj` | High | `CWE-834` | Next.js: Denial of Service in App Router using Server Actions | `>=16.0.0 <16.2.11` |
| `GHSA-89xv-2m56-2m9x` | High | `CWE-918` | Next.js: Server-Side Request Forgery in Server Actions on custom servers | `>=16.0.0 <16.2.11` |
| `GHSA-p9j2-gv94-2wf4` | High | `CWE-918` | Next.js: Server-Side Request Forgery in rewrites via attacker-controlled destination hostname | `>=16.0.0 <16.2.11` |
| `GHSA-68g3-v927-f742` | Moderate | `CWE-524` | Next.js: Cache confusion of response bodies for requests with bodies | `>=16.0.0 <16.2.11` |
| `GHSA-4633-3j49-mh5q` | Moderate | `CWE-116` | Next.js: Cache confusion of response bodies for requests with invalid UTF-8 byte sequences | `>=16.0.0 <16.2.11` |
| `GHSA-4c39-4ccg-62r3` | Moderate | `CWE-770` | Next.js: Unbounded Server Action payload in Edge runtime | `>=16.0.0 <16.2.11` |

- **Action Required:** Owner-approved upgrade of `next` and `eslint-config-next` to `>= 16.2.11` (with post-upgrade `lint`, `typecheck`, `vitest`, and `next build`). No silent `package.json` modifications were performed during this audit pass.

### 2.2 HTTP Security Headers (`next.config.ts`) — **FIXED IN CODE (`VERIFIED`)**

- **Before (Observed):** Global `/:path*` header rule set only `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, and `X-XSS-Protection: 1; mode=block`. It lacked `Referrer-Policy`, `Permissions-Policy`, `Strict-Transport-Security`, and application-level `Content-Security-Policy`.
- **After (Implemented):** Added `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy: camera=(), microphone=(), geolocation=(), browsing-topics=()`, `Strict-Transport-Security: max-age=63072000; includeSubDomains`, and a tailored `Content-Security-Policy` permitting required Next.js inline/hydration scripts, `cdn.simpleicons.org`, Supabase storage, consent-gated GA4/GTM, and `widget.clutch.co` with `frame-ancestors 'none'` and `object-src 'none'`.

### 2.3 CMS Mutation & Upload Endpoints — **FIXED IN CODE (`VERIFIED`)**

- **Before (Observed):**
  - `app/api/blog/posts/route.ts` accepted arbitrary JSON payloads in `POST`/`PUT` without checking non-empty `title`, `slug`, or `body_html` or guarding against malformed JSON bodies.
  - `app/api/blog/upload/route.ts` validated only `file.type.startsWith('image/')`, permitting `image/svg+xml` uploads (stored XSS vector) and trusting client filename extensions.
- **After (Implemented):**
  - Extracted `parsePostInput()` in `app/api/blog/posts/route.ts` enforcing trimmed non-empty `title`, `slug`, and `body_html` with structured `400` responses.
  - Restricted `app/api/blog/upload/route.ts` to explicit raster MIME types (`image/png`, `image/jpeg`, `image/webp`, `image/avif`) with canonical extension mapping. Covered by unit specs in `app/api/blog/posts/route.test.ts` and `app/api/blog/upload/route.test.ts`.

### 2.4 Technical Debt Observation (`package.json`) — **OPEN (`LOW`)**

- Observed `"next-mdx-remote": "^6.0.0"` in `package.json` dependencies despite the blog using HTML (`body_html`) and TipTap (`src/features/blog/`). Left intact pending dependency cleanup approval.

---

## 3. Content, Evidence & Positioning Audit Findings

| Finding Area | Before State (Observed) | Implemented Fix / Remediation | Residual Status |
|---|---|---|---|
| **Product Scope (`sundawa-people`, `PRD-02`)** | Described as `"Enterprise Autonomous HR & Payroll"`, claiming `< 1 second`, `99.98%` (2,400+ samples), `10x` reconciliation speedup, and universal `TLS 1.3 & AES-256` guarantees across `messages/*.json`. | Rewritten to `"Enterprise HRIS & Payroll Operations"`; removed unverified timings/percentages/multipliers and scoped transport encryption phrasing factually across both locales. | **`Verified` (Code/Copy)** |
| **Product Simulation Scenarios (`nawasanga`, `EVD-04`)** | Cited `"520+ Corporate Fleets"`, `"32,400 Tons CO₂e calculation audited under IPCC Tier-2"`, `"from 4 months to 3 minutes"`, and company-like names (`PT Nusantara Logistik Prima`, `PT Borneo Prima Mining`). | Removed unverified aggregate client numbers and audited/time savings absolutes; labeled scenarios strictly as generic `[Simulation]` / `[Workflow Simulation]` models (`~420 Trucks`, `~280 Heavy Units`). | **`Verified` (Code/Copy)** |
| **Case Study Consistency (`DACAR by UNDP`, `PRT-01`/`PRT-06`)** | `clients.items[3]` gave modest factual scope (`event-based fund-distribution app` contribution across PM/UI/UX/Dev/QA/DevOps), while `featuredProjects[0]`, `servicesPage.detail.modernization`, and `industriesPage` claimed `"0 Duplicate Disbursements"`, `"100% Paperless"`, `"zero tolerance"`, and sole re-architecture. | Realigned all `DACAR by UNDP` sections in `messages/id.json` & `messages/en.json` to match Sundawa's cross-functional engineering contribution and remove unverified zero/100% metrics. | **`Verified` (Code/Copy)** |
| **Service Case Metrics (`E-Office`, `Nawasanga Integration`, `Oetomo`)** | `servicesPage.detail` contained unverified `"10x"`, `"100%"`, `"0"`, `"< 1 Sec [Load Test]"`, `"100% [Demo Test]"`, `"99.99%"`, and `"zero tolerance for downtime"`. | Replaced unverified numerical claims with verifiable architectural capabilities and contracted SLA scope descriptions (`Written SLA`, `Multi-Tier`, `IoT Webhook`, `RBAC`). | **`Verified` (Code/Copy)** |
| **Competitor Disparagement & Anti-Slop (`ABT-01`, `CNT-07`, `BLG`)** | Contained `"convoluted agency bureaucracies"`, `"handoffs to random subcontractors"`, `"instead of disappearing"`, `"not just"`, `"bukan hanya"`, `"bukan sekadar"`, and `"gimmick"`. | Rewrote `aboutPage.aboutP2`, `about.missions[3]`, `servicesPage.detail.managed.details`, `servicesPage.detail.automation.details`, and `pinnedPosts.ts:177` into direct, non-disparaging B2B copy enforced by regex tests in `growthGates.test.tsx`. | **`Verified` (Code/Copy)** |
| **Homepage Risk/FAQ Section (`HOM-06`)** | `ObjectionsSection` displayed 3 short conversational objection bullets with 1-sentence answers. | Upgraded `objections` in `id.json` & `en.json` to a 5-item B2B procurement & engineering FAQ synced with `FAQPage` JSON-LD (parallel run/no downtime, historical migration, MSA IP ownership, NDA & private cloud/on-premise, post-launch SLA). | **`Verified` (Code/Copy)** |
| **Corporate Track Record (`EVD-01..03`)** | Centralized in `lib/companyStats.ts` (`30+`, `15+`, `5+`, `10+`) and `lib/evidenceRegistry.ts`. | Primary signed evidence logs (`Handover Register`, active client list, Abo Rent Car `1,200+` ledger export) are not stored in the repository. | **`Blocked` (`REQUIRES_OWNER_EVIDENCE`)** |

---

## 4. Architecture, SEO, CRO, Analytics & UX Verification Boundaries

- **Verified in Repository:**
  - Single Source of Truth modules: `lib/companyStats.ts`, `lib/contact.ts`, `lib/evidenceRegistry.ts`.
  - Bilingual parity (`messages/id.json` === `messages/en.json` 100% recursive leaf keys) and metadata uniqueness verified automatically in `vitest`.
  - Brand hierarchy preserving Master Brand -> Core Engineering (`5` services) -> Products (`7` platforms) -> Supporting Creative (`06` Visual Design `rgustara.my.id`).
  - SSR consultation & partner forms rendered directly in static HTML (`app/[locale]/contact/page.tsx`, `app/[locale]/partners/apply/page.tsx`), with backend validation, idempotency, rate limiting, UTM persistence (`lib/attribution.ts`), and PII-redacted logging (`app/api/inquiries/route.ts`).
  - Opt-in GDPR/UU PDP cookie consent gating GA4 & GTM (`GoogleAnalytics.tsx`, `lib/analytics.ts`) and A/B test lock (`EXP-001` set to `NOT_READY` in `lib/experiments.ts`).
- **Not Executed / External Runtime Required:**
  - Live Chrome / Playwright visual & keyboard assistive-tech (`AT`) walkthroughs, Lighthouse Core Web Vitals on production origin `sundawa.net`, live GA4 DebugView / CRM webhook end-to-end delivery, and Google Search Console sitemap indexing checks.

---

## 5. Summary of Remaining Actions Before Production Sign-Off

1. **[P0 - Security]** Approve and apply Next.js patch upgrade (`next` & `eslint-config-next` to `>= 16.2.11`), then re-run `npm audit --omit=dev` and full build/test suite.
2. **[P0 - Evidence]** Archive signed internal confirmation or public permission records for `EVD-001..004` (`30+`, `15+`, `5+`, `10+`) and `EVD-008` (`1,200+`), or remove unconfirmed counts if permission is unavailable.
3. **[P1 - Ops/Runtime]** Validate deployed CSP headers (`widget.clutch.co`, Supabase images, GA4), live `/api/inquiries` Supabase persistence, GA4 DebugView events, and Search Console indexing on staging/preview.
4. **[P1 - Accessibility]** Execute manual keyboard + screen-reader walkthrough and automated Lighthouse/axe checks on preview deployment.
