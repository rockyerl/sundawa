# Changelog — SUNDAWA Web (`sundawa.net`)

All notable engineering, quality, security, localization, SEO/GEO, and conversion governance updates are recorded in this changelog. Entries distinguish strictly between implemented repository changes and external runtime/owner prerequisites.

---

## [1.3.0] — 2026-12-07 (Final Backlog v1.3 — Balanced Positioning, Editorial Polish & Official OWASP ASVS 5.0.0 Nomenclature)

### Hero Positioning, Copy Balance & Claim Refinement (`P0` / `P1`)
- Rebalanced Hero (`messages/id.json`, `messages/en.json`), `finalCta`, `aboutPage.cta`, and `services.items[3]` so custom system development from scratch, SaaS/MVP builds, ERP/API integration, and workflow automation carry equal weight alongside legacy modernization (`"Bangun, integrasikan, dan modernisasi sistem bisnis Anda"` / `"Build, integrate, and modernize your business systems"`).
- Resolved all 14 remaining editorial polish terms & typos: `"Bangun Khusus"` -> `"Pengembangan Aplikasi"`, `"Operasi Terkelola"` -> `"Pengelolaan Sistem"`, `"Proyek Klien Terdeliver"` -> `"Pengalaman Proyek Klien"`, `"Legal & Kepercayaan"` -> `"Hukum dan Tata Kelola"`, `"Layanan Inti Engineering"` -> `"Layanan Utama Rekayasa Sistem"`, `"Dossier Audit Terstruktur"` -> `"Dokumen Audit Terstruktur"`, `"business case"` -> `"kajian investasi"`, `"Olah warna presisi"` -> `"Pengolahan warna"`, `"Kebersihan rantai pasok"` -> `"Keamanan rantai pasok CI/CD"`, `"Showcase Kapabilitas"` -> `"Demonstrasi Kemampuan"`, `"Hierarki kebenaran"` -> `"Urutan Prioritas Acuan Proyek"`, `"Provisonal"` -> `"Sementara"`, `"Executive alignment briefing"` -> `"initial consultation"`, and localized hardcoded `"Phone"` via `contact.phoneLabel` (`"Telepon"` / `"Phone"`) in `src/features/home/components/ContactSection.tsx`.
- Softened absolute operational/technical claims across `messages/*.json`, `lib/evidenceRegistry.ts`, `docs/content/CONTENT_EVIDENCE_REGISTRY.md`, `docs/growth/templates/claim-register.csv`, and `docs/content/LOCALIZATION_GUIDELINES.md`: `"15+ Klien Aktif"` -> `"15+ Klien Terlayani"` / `"15+ Clients Served"`, `"Respons dalam 24 jam"` -> `"1 hari kerja (Sen–Jum)"`, architecture-dependent migration downtime (`objections[0]`), stack-appropriate static/type analysis, architecture-scoped RLS, CI-scoped release gates, and contract-governed NDA wording, plus regenerated `public/company-profile.pdf` (`10,464` bytes).

### Official OWASP ASVS `5.0.0` Nomenclature & Quality Verification (`P1` / `P2`)
- Updated Trust Center (`messages/*.json`) and Security Auditor checklists (`skills/security-auditor/references/checklist.md` + `.agents/`) to official OWASP ASVS `5.0.0` chapter titles (`V1–V17` including `V13 Configuration`, `V14 Data Protection`, `V15 Secure Coding and Architecture`, `V16 Security Logging and Error Handling`, `V17 WebRTC`).
- Added v1.3 regression guards in `src/features/growth/growthGates.test.tsx` (`11` tests) and verified `npm run check` (`eslint` `0` warnings, `tsc` `0` errors, Vitest `22` files / `78` tests passed in `3.31s`), `npm run build` (`115/115` routes on `Next.js 16.5.0`), and Chrome verification on `localhost:3100` (`LCP = 831 ms`, `CLS = 0.00`, Lighthouse `100/100/100/100`, `0` console/network errors).

## [1.2.0] — 2026-12-07 (Remaining Backlog v1.2, OWASP ASVS 5.0.0 Governance, About Separation & PDF/CTA Standardization)

### Credibility, Non-Disclosure, About Us & MSA Alignment (`P0`)
- Moved internal verification status messages, bracketed simulation tags (`[Simulation]` / `[Ilustrasi Skenario]`), and unverified client/defense disclosures off public pages (`messages/id.json`, `messages/en.json`) while centralizing `EVD-001..013` in `lib/evidenceRegistry.ts`, `docs/content/CONTENT_EVIDENCE_REGISTRY.md`, and `docs/growth/templates/claim-register.csv`.
- Separated delivered client projects (`criticalSectors`, `5` sector cards) from architecture demonstrations & operational platforms (`architectureShowcases`, `4` cards) on `src/features/about/components/AboutPage.tsx` and both translation dictionaries.
- Aligned all IP, source-code handover, and Git repository visibility copy (`messages/*.json`, `src/features/blog/pinnedPosts.ts`, `scripts/generate-company-profile.js`, `public/company-profile.pdf`) to bespoke Master Services Agreement (`MSA` / `SOW`) boundaries, removing leaked `"Kemhan RI"`, `"HS256"`, `"Zero Downtime"`, and `"100% Hak Cipta"` copy from the downloadable Company Profile PDF.

### Bilingual Glossary, Content Hygiene, CTAs & Accessibility (`P1`)
- Authored a 5-table **Official Bilingual Terminology & CTA Glossary** in `docs/content/LOCALIZATION_GUIDELINES.md` and aligned `docs/marketing/CONVERSION_STRATEGY.md`.
- Condensed homepage product summaries, deduplicated modernization/integration copy, simplified Role Routing headings (`"Navigasi Berdasarkan Peran"` / `"Navigate by Role"`), fixed Indonesian EYD V microcopy (`Portofolio`, `Studi Kasus`, `Lihat Detail`, `Gulir`, `Bebas galat`, `Kirim Permintaan Konsultasi`), tightened blog/project descriptions (`pinnedPosts.ts`, `clients.items`), and unified `"Jadwalkan Konsultasi"` / `"Schedule Consultation"` + `"Ajukan Demo Produk"` / `"Request Product Demo"` CTAs.
- Added the hero Demo Request CTA (`"Ajukan Demo Produk"` / `"Request Product Demo"`, auto-selecting `Demo Produk Sundawa` on `/contact`) to `src/features/products/components/ProductDetail.tsx` (`products/types.ts`), and added semantic `<label htmlFor>` / `id` / `name` / `role="group"` associations in `src/features/outsource/components/TalentSelector.tsx`.

### Engineering Governance & Quality Verification (`P1` / `P2`)
- Migrated security baselines, registries, and checklists to **OWASP ASVS 5.0.0** (`V1–V17`, cumulative `L1`/`L2`/`L3`, canonical `v5.0.0-<ch>.<sec>.<req>` IDs) and contractual `MSA`/`SOW`/`NDA` Git repository access rules across `standards/registry.json`, `skills/security-auditor/`, `skills/cicd-security-auditor/`, `skills/index.json` (`1.2.0`), `.agents/` mirrors, `governance/PROJECT-INTAKE.md`, `governance/SKILLS-PACK-CHANGELOG.md`, and `governance/FEATURE-STANDARDS-AUDIT-REPORT.md`.
- Upgraded `next` and `eslint-config-next` to **`16.5.0`** (`npm audit --omit=dev`: `0` vulnerabilities across `233` production packages) and resolved the new `@next/next/no-location-assign-relative-destination` ESLint warning in `app/admin/layout.tsx`.
- Fixed initial SSR render-blocking transition (`<AnimatePresence mode="wait" initial={false}>` in `src/shared/ui/Pagetransition.tsx`), lowering `/id` lab `LCP` from `2740 ms` to **`918 ms`**, aligned `Footer.tsx` column titles to `<h2>` and enhanced contrast in `Outsource.tsx`/`TalentSelector.tsx`/`EstimateCart.tsx` (lifting `/id/outsource` Lighthouse Accessibility to **`100/100`** across empty & active states), and resolved `/admin` unauthenticated `401`/RSC prefetch console errors (`app/api/admin/auth/route.ts`, `app/admin/layout.tsx`, `app/admin/page.tsx`).
- Updated `src/features/growth/growthGates.test.tsx` (`10` tests) and verified `npm run check` (`eslint`: `0` errors / `0` warnings; `tsc`: `0` errors; Vitest: `22` files / `77` tests passed), `npm run build` (`115/115` static routes on Next.js `16.5.0`), Chrome DevTools inspection against `http://localhost:3100` (`/id` and `/id/outsource` Lighthouse `100/100/100/100`, `/admin` `0` errors), `/sitemap.xml` (`140` URLs), `/company-profile.pdf` (`200`), and pre-consent `0` GA4/GTM network calls. External owner clearances (`EVD-001..013`) and live production runtime checks remain flagged `Blocked` / `NOT_RUN`.

## [1.1.1] — 2026-12-05 (Remaining Backlog v1.1, Stack-Agnostic Trust Center, PWA Cache Hardening & Chrome Accessibility 100)

### Accuracy, Credibility & MSA Alignment (`P0`)
- Synchronized `DACAR by UNDP`, `E-Office`, and `Oetomo Hospital Website` narratives consistently across `messages/id.json`, `messages/en.json`, `featuredProjects`, `clients.items`, `servicesPage.detail`, `aboutPage`, and `industriesPage`.
- Removed unverified `SI-GEOMEDIK` client attribution (`"Instansi Pertahanan & Kesehatan Nasional"`), `"Implementasi Berjalan"`, `"HS256 encrypted"`, `"SUNDAWA SEC-07"`, and blanket `TLS 1.3` / `AES-256` / `high-speed` wording across `messages/*.json`, `src/features/products/data.ts`, and `resourcesPage`; added `EVD-011` (`SI-GEOMEDIK`) and `EVD-012` (`7` products live status) as `REQUIRES_OWNER_EVIDENCE` in `lib/evidenceRegistry.ts`.
- Aligned all IP / source-code ownership statements across `messages/*.json` (`nav`, `footer.assurances`, `about.quote`, `process`, `servicesPage.detail.custom`, `trustCenter`, `assessmentPage`, `industriesPage`) with bespoke Master Services Agreement (MSA) terms excluding third-party/OSS licenses and pre-existing Sundawa reusable libraries.

### Copy Simplification, Homepage Consolidation & EN/ID Parity (`P1`)
- Simplified `hero.line1` (`"Bangun & modernisasi"` / `"Build & modernize"`), tightened H1 sizing in `HeroSection.tsx`, localized `products.items.sundawa-people` into natural Indonesian, condensed `laku-pandai` and `nawasanga` descriptions with explicit scenario labels, standardized `"Jadwalkan Konsultasi"` / `"Schedule Consultation"` CTAs, and made Trust Center QA methodology (`TC-03`, `ISO 25010`, `BUILD-INTEGRITY`, `dueDiligence`) stack-agnostic.
- Merged `ProblemSection` into `ValuesSection` (`#problem`) and `FinalCtaSection` into `ContactSection` (`#final-cta`) on `app/[locale]/page.tsx` while keeping legacy feature exports intact in `src/features/home/index.ts`.
- Fixed hardcoded Indonesian section headings in `src/features/services/components/ServiceDetail.tsx` (`Challenge` / `Sundawa's Work`) and English blog query parameter URLs in `src/features/blog/components/BlogPostDetail.tsx` and `src/features/blog/pinnedPosts.ts`.

### SEO, PWA Caching, Accessibility & Chrome DevTools Verification (`P2`)
- Bumped `public/sw.js` to `sundawa-pwa-v3`, enforced strictly network-only handling for `/api/` and document navigations, added `/api` to `app/robots.ts`, removed duplicate brand suffix on `app/[locale]/portfolio/[slug]/page.tsx`, added `openGraph.locale` & `alternateLocale` to `app/[locale]/products/[slug]/page.tsx`, and disabled inaccurate cross-slug HTTP `Link` headers via `alternateLinks: false` in `src/i18n/routing.ts`.
- Replaced external `cdn.simpleicons.org` URLs in `src/features/home/techCatalog.ts` with inline local SVGs, removed deprecated `browsing-topics=()` from `Permissions-Policy` in `next.config.ts`, elevated mobile drawer close bar in `Navbar.tsx` to `z-[70]`, updated WCAG 2.5.3 accessible names (`Navbar.tsx`, `LangToggle.tsx`, `ProductCard.tsx`), and raised dark-theme contrast tokens (`--color-sky: #62AEEA` in `app/globals.css`, `ServicesSection.tsx`, `TechSection.tsx`, `ProductCard.tsx`, `ClientsStats.tsx`, `Blogsection.tsx`, `BlogCard.tsx`).
- Verified `npm run check` (`22` files / `76` tests), `npm run build` (`115/115` static routes), and local Chromium Lighthouse (`100` Accessibility / `100` Best Practices / `100` SEO / `100` Agentic on scrolled `/id#final-cta`), plus live `npm audit --omit=dev --json` documenting `25` Next.js advisories (`9.3.4-canary.0 - 16.4.4`, `fixAvailable: next@16.5.0`) in `docs/quality/WEBSITE_AUDIT_REPORT.md`.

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
