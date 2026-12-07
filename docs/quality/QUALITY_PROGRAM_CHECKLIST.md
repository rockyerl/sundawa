# SUNDAWA Website Quality Program — Master Status Tracker

**Standard:** SUNDAWA Website Quality Standard v1.0 & Final Backlog v1.3 (`2026-12-07`)

| Phase | Scope Item | Status in Repo | Evidence / Location |
|---|---|---|---|
| **P0/P1/P2 (v1.3)** | Final Backlog v1.3: Hero build/integrate/modernize balance, 14 editorial polish terms, `Klien Terlayani` (`EVD-002`), official OWASP ASVS `5.0.0` (`V1–V17`) nomenclature, claim softening & `Next.js 16.5.0` verification | **DONE (Code/Local)** · Owner clearances & live deploy external | `messages/*.json`, `ContactSection.tsx`, `company-profile.pdf`, `growthGates.test.tsx`, `WEBSITE_AUDIT_REPORT.md` |
| **P0** | Verify claims & create Evidence Registry | **IMPLEMENTED (Code)** · Owner docs pending (`REQUIRES_OWNER_EVIDENCE` flagged) | `lib/evidenceRegistry.ts`, `lib/companyStats.ts`, `docs/content/CONTENT_EVIDENCE_REGISTRY.md` |
| **P0** | Validate product & project classifications | **DONE** | `messages/*.json`, `src/features/products/`, `src/features/services/` |
| **P0** | Audit legal & Trust Center compliance wording (WCAG 24px/44px, ISO/COBIT/OWASP/TLS/SLA) | **DONE** | `messages/*.json` (`trustCenter`), `src/features/trust-center/` |
| **P0** | About Us client delivery vs. architecture showcase split & MSA IP/repo alignment across web + `company-profile.pdf` | **DONE** | `AboutPage.tsx`, `messages/*.json`, `scripts/generate-company-profile.js`, `public/company-profile.pdf` |
| **P0** | Client publication permission register (`SI-GEOMEDIK`, `EVD-001..004`, `EVD-011..013`) — internal status separated from public UI | **SCOPED** | `lib/evidenceRegistry.ts`, `docs/content/CONTENT_EVIDENCE_REGISTRY.md`, `docs/growth/templates/claim-register.csv` |
| **P1** | Bilingual EN/ID glossary, condensed product summaries, simplified Role Routing & unified CTAs (`id.json`/`en.json`/`pinnedPosts.ts`) | **DONE** | `docs/content/LOCALIZATION_GUIDELINES.md`, `messages/*.json`, `src/features/blog/pinnedPosts.ts` |
| **P1** | Engineering governance migration to OWASP ASVS `5.0.0`, contractual repo access (`MSA`/`SOW`), & audit reconciliation | **DONE** | `standards/registry.json`, `skills/security-auditor/`, `skills/cicd-security-auditor/`, `governance/` |
| **P1** | Rewrite EN & ID anti-slop vocabulary & structure | **DONE** | `messages/id.json`, `messages/en.json`, `docs/content/ANTI_SLOP_RULES.md` |
| **P1** | Brand positioning hierarchy (Master -> Engineering -> Products -> Creative support) | **DONE** | `docs/brand/BRAND_GUIDELINES.md`, `ServicesSection.tsx`, `ServicesPage.tsx` |
| **P1** | Stage-appropriate CTAs & microcopy alignment | **DONE** | `docs/marketing/CONVERSION_STRATEGY.md`, `messages/*.json` |
| **P2** | Technical SEO, SSR forms & EN/ID parity | **DONE** | `app/[locale]/contact/page.tsx`, `growthGates.test.tsx` |
| **P2** | Audit Calculator (adjustable gain %, PDF formula print, currency note) & Assessment (methodology + tailored actions) | **DONE** | `src/features/calculator/`, `src/features/assessment/` |
| **P2** | Consent-gated GA4 funnel events & attribution | **DONE (Code)** · Live GA4 DebugView/CRM staging external | `lib/analytics.ts`, `lib/attribution.ts`, `app/api/inquiries/route.ts` |
| **P3** | Design consistency & visual tokens sync | **DONE (Tokens & Code)** · Live browser visual regression `NOT_RUN` | `DESIGN.md`, `app/globals.css`, `docs/brand/DESIGN_SYSTEM.md` |
| **P4** | Blog editorial E-E-A-T, trade-offs & primary references | **DONE** | `src/features/blog/pinnedPosts.ts`, `BlogPostDetail.tsx` |
| **P4** | Permanent documentation standard in `AGENTS.md` & `docs/` | **DONE** | `AGENTS.md`, `docs/{brand,content,marketing,quality}/` |
| **P4** | Formal audit report, 23-domain backlog, changelog & reproducible test report | **DONE** | `docs/quality/WEBSITE_AUDIT_REPORT.md`, `docs/quality/WEBSITE_IMPROVEMENT_BACKLOG.md`, `docs/quality/TEST_REPORT.md`, `CHANGELOG.md` |
