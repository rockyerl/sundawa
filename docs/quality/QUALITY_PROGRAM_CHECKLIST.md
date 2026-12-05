# SUNDAWA Website Quality Program — Master Status Tracker

**Standard:** SUNDAWA Website Quality Standard v1.0 (`2026-12-05`)

| Phase | Scope Item | Status in Repo | Evidence / Location |
|---|---|---|---|
| **P0** | Verify claims & create Evidence Registry | **IMPLEMENTED (Code)** · Owner docs pending (`REQUIRES_OWNER_EVIDENCE` flagged) | `lib/evidenceRegistry.ts`, `lib/companyStats.ts`, `docs/content/CONTENT_EVIDENCE_REGISTRY.md` |
| **P0** | Validate product & project classifications | **DONE** | `messages/*.json`, `src/features/products/`, `src/features/services/` |
| **P0** | Audit legal & Trust Center compliance wording (WCAG 24px/44px, ISO/COBIT/OWASP/TLS/SLA) | **DONE** | `messages/*.json` (`trustCenter`), `src/features/trust-center/` |
| **P0** | Client publication permission register | **SCOPED** | `docs/growth/templates/claim-register.csv` |
| **P1** | Rewrite EN & ID anti-slop vocabulary & structure | **DONE** | `messages/id.json`, `messages/en.json`, `docs/content/ANTI_SLOP_RULES.md` |
| **P1** | Brand positioning hierarchy (Master -> Engineering -> Products -> Creative support) | **DONE** | `docs/brand/BRAND_GUIDELINES.md`, `ServicesSection.tsx`, `ServicesPage.tsx` |
| **P1** | Stage-appropriate CTAs & microcopy alignment | **DONE** | `docs/marketing/CONVERSION_STRATEGY.md`, `messages/*.json` |
| **P2** | Technical SEO, SSR forms & EN/ID parity | **DONE** | `app/[locale]/contact/page.tsx`, `growthGates.test.tsx` |
| **P2** | Audit Calculator (adjustable gain %, PDF formula print, currency note) & Assessment (methodology + tailored actions) | **DONE** | `src/features/calculator/`, `src/features/assessment/` |
| **P2** | Consent-gated GA4 funnel events & attribution | **DONE (Code)** · Live GA4 DebugView/CRM staging external | `lib/analytics.ts`, `lib/attribution.ts`, `app/api/inquiries/route.ts` |
| **P3** | Design consistency & visual tokens sync | **DONE (Tokens & Code)** · Live browser visual regression `NOT_RUN` | `DESIGN.md`, `app/globals.css`, `docs/brand/DESIGN_SYSTEM.md` |
| **P4** | Blog editorial E-E-A-T, trade-offs & primary references | **DONE** | `src/features/blog/pinnedPosts.ts`, `BlogPostDetail.tsx` |
| **P4** | Permanent documentation standard in `AGENTS.md` & `docs/` | **DONE** | `AGENTS.md`, `docs/{brand,content,marketing,quality}/` |
| **P4** | Formal audit report, 20-domain backlog, changelog & reproducible test report | **DONE** | `docs/quality/WEBSITE_AUDIT_REPORT.md`, `docs/quality/WEBSITE_IMPROVEMENT_BACKLOG.md`, `docs/quality/TEST_REPORT.md`, `CHANGELOG.md` |
