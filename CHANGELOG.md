# Changelog — SUNDAWA Web (`sundawa.net`)

All notable engineering, quality, security, localization, SEO/GEO, and conversion governance updates are recorded in this changelog. Entries distinguish strictly between implemented repository changes and external runtime/owner prerequisites.

---

## [1.1.0] — 2026-12-05 (SUNDAWA Website Quality Improvement & Hardening)

### Security (`SEC-01`, `SEC-04`)
- Added `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy`, `Strict-Transport-Security`, and `Content-Security-Policy` headers on `/:path*` in `next.config.ts` (preserving Tailwind, Next.js hydration, Supabase storage, `cdn.simpleicons.org`, consent-gated GA4/GTM, and `widget.clutch.co` support).
- Added strict server-side payload validation (`title`, `slug`, non-empty `body_html`, malformed JSON guards) via `parsePostInput()` in `app/api/blog/posts/route.ts`.
- Hardened `app/api/blog/upload/route.ts` to restrict uploads to explicit raster MIME types (`image/png`, `image/jpeg`, `image/webp`, `image/avif`) mapped to canonical file extensions, blocking `image/svg+xml` XSS vectors.
- Audited production dependencies via `npm audit --omit=dev --json` and documented 7 Next.js `16.2.7` advisories (`< 16.2.11`) as a mandatory pre-production `Blocked` item in `docs/quality/WEBSITE_AUDIT_REPORT.md`.

### Content Quality, Evidence Alignment & Anti-Slop (`CNT`, `EVD`, `PRD`, `PRT`, `ABT`, `HOM-06`)
- Removed remaining unverified metrics and absolutes across `messages/id.json`, `messages/en.json`, and `src/features/blog/pinnedPosts.ts`:
  - Rewrote `sundawa-people` from `"Enterprise Autonomous HR & Payroll"` to `"Enterprise HRIS & Payroll Operations"` and removed unverified `< 1 second`, `99.98%` (`2,400+ samples`), `10x`, and blanket TLS/AES wording.
  - Realigned `DACAR by UNDP` narratives across `featuredProjects[0]`, `servicesPage.detail.modernization`, and `industriesPage.items.international-organizations` with `clients.items[3]` scope; removed `"0 Duplicate Disbursements"` and `"100% Paperless"` absolutes.
  - Replaced `servicesPage.detail` unverified numeric badges (`10x`, `100%`, `0`, `< 1 Sec [Load Test]`, `99.99%`) with factual architectural & contracted-SLA indicators.
  - Updated `nawasanga` product case study in both locales to remove `"520+ Corporate Fleets"`, `"audited"` CO2e / `"4 months to 3 minutes"` claims, and replaced company-like scenario titles with explicit generic `[Simulation]` / `[Workflow Simulation]` labels.
- Eliminated competitor/agency disparagement (`aboutPage.aboutP2`, `about.missions[3]`, `servicesPage.detail.managed.details`) and `"not just"`/`"bukan hanya"` phrasing (`servicesPage.detail.automation.details`, `pinnedPosts.ts:177`).
- Upgraded Homepage `objections` (`HOM-06`) in both `messages/id.json` & `messages/en.json` into a 5-item B2B procurement & architecture FAQ synchronized with `FAQPage` JSON-LD.

### Testing & Governance (`QA`, `GOV`)
- Added `app/api/blog/posts/route.test.ts` and `app/api/blog/upload/route.test.ts` covering admin auth checks, `400` validation rejections, and SVG upload blocking.
- Expanded `src/features/growth/growthGates.test.tsx` to verify extended EN/ID anti-slop rules, 5-item FAQ parity, and mandatory security header declarations in `next.config.ts`.
- Authored `docs/quality/WEBSITE_AUDIT_REPORT.md`, `docs/quality/WEBSITE_IMPROVEMENT_BACKLOG.md`, and `docs/quality/TEST_REPORT.md`.

---

## [1.0.0] — 2026-12-04 to 2026-12-05 (Digital Growth Standard v1.0 & Service Expansion)

### Standards, Branding & Architecture (`SDG-01..12`, `BRD`)
- Safe-merged `SUNDAWA-Digital-Growth-v1.0` documentation into `docs/standard.md`, `docs/references.md`, `docs/standards/SDG-01..12.md`, `docs/brand/`, `docs/content/`, `docs/marketing/`, `docs/quality/`, and `.agents/skills/`.
- Created SSOT infrastructure in `lib/companyStats.ts` (`COMPANY_SCOPE_METRICS`, `COMPANY_TRACK_RECORD`, `SUNDAWA_BRAND_ARCHITECTURE`) and `lib/evidenceRegistry.ts`.
- Added standalone service `06` — Visual Design & Creative Production (`desain-visual` / `visual-design`, linking `https://rgustara.my.id`) framed clearly under Sundawa as supporting creative unit separate from Software Modernization.

### SSR Conversion, Tools & Analytics (`CRO`, `TLS`, `ANA`, `BLG`, `TRS`)
- Removed `<Suspense fallback={null}>` bailouts around `ContactPage` and `PartnerApplyPage` so full lead forms render cleanly in SSR HTML.
- Added B2B qualification fields (`role`, `timeline`, `budgetRange`), idempotency keys, IP rate limiting, PII-redacted logging, and first/last-touch UTM attribution (`lib/attribution.ts`) in `app/api/inquiries/route.ts`.
- Implemented consent-gated GA4/GTM event helpers (`isAnalyticsPermitted()`, PII-free payloads) in `lib/analytics.ts` and locked `EXP-001` behind `NOT_READY` feasibility controls in `lib/experiments.ts`.
- Upgraded Legacy Cost Calculator (`efficiencyGainPct` slider `20%–70%`, printable formula breakdown, static currency disclaimer) and Readiness Assessment (`weakQuestionIds` tailored recommendations, un-gated methodology visibility).
- Added Technical Reviewer, `lastReviewed`, trade-offs, primary technical references, dynamic locale/date formatting, and 4-cluster filters to Blog archive & articles (`src/features/blog/`).
- Refined Trust Center WCAG 2.2 AA (`24×24 CSS px` minimum vs `44×44 CSS px` internal target) and ISO/COBIT non-certification wording.
