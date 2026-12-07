# Content Evidence Registry — SUNDAWA

**Authoritative Source in Code:** `lib/evidenceRegistry.ts`  
**Structured CSV Register:** `docs/growth/templates/claim-register.csv`  
**Last Reviewed:** `2026-12-07`

All internal verification states, owner evidence checks, and pending client publication approvals MUST reside exclusively in this registry (`lib/evidenceRegistry.ts`, `CONTENT_EVIDENCE_REGISTRY.md`, and `claim-register.csv`) rather than leaking onto public web pages as internal workflow status labels.

No numerical benchmark, rating, client claim, SLA guarantee, or standard alignment statement may be published on `sundawa.net` or downloadable collateral (`public/company-profile.pdf`) without registering:
1. **Claim ID & Exact Copy Location**
2. **Data Owner Role**
3. **Primary Evidence Requirement**
4. **Last Verification Date**
5. **Status (`VERIFIED_REPO`, `SCOPED_REFERENCE_ONLY`, `REWRITTEN_TO_FACTUAL`, `REQUIRES_OWNER_EVIDENCE`)**

## Active Governance Boundaries (`v1.2`)
- **Track Record Stats (`EVD-001..004`):** `30+`, `15+ Clients Served / Klien Terlayani`, `5+`, `10+` remain centralized in `lib/companyStats.ts` and require signed internal handover/roster confirmation before formal assurance sign-off.
- **Unverified Operational Numbers (`EVD-008`, `EVD-013`):** Unverified booking totals (`1,200+`) and visual client counts (`17+`) were removed from public copy until verifiable primary exports are archived.
- **Confidential & Access-Gated Systems (`EVD-011` `SI-GEOMEDIK`):** Kept anonymized (no unauthorized defense institution attribution) and presented publicly as an access-gated geospatial architecture showcase while live status & client publication clearance stay tracked internally under `REQUIRES_OWNER_EVIDENCE`.
- **Product Ecosystem (`EVD-012`):** Public UI classifies offerings transparently (`SaaS Digital Product`, `Enterprise Architecture Showcase`, `Product Prototype`, `Access-Gated Portal`, `Dedicated Mobility Platform`), while live deployment telemetry verification stays internal here.
- **IP & Repository Governance:** Public and PDF statements follow bespoke Master Services Agreement (`MSA`) terms and contractual repository access scopes (excluding third-party/OSS licenses and pre-existing Sundawa reusable libraries).
