# Sundawa Web — Feature, Quality & Compliance Audit Report
**Standard Version**: Sundawa AI Engineering Skills Pack v1.3.0 (`2026-12-07` — Final Backlog v1.3, Official OWASP ASVS `5.0.0` Chapters & Hero Balance)  
**Baseline Date**: `2026-12-07`  
**Evaluator**: AI Engineering & Governance Review (`standards/registry.json` verified `2026-12-07`)  
**Quality Profiles**: `web` & `enterprise` (`config/quality-gates.json`)  
**Current Release Status**: **`PASS (Conditional)` for Local/Staging Preview** · **`BLOCKED` for Production Cutover (External Owner Evidence, Legal Review & Live Deploy/CDN Purge Gates Pending; `SEC-03` Prod CVEs Resolved at `next@16.5.0`)**

---

## 1. Executive Summary & Standards Adoption

`sundawa-web` applies the **Sundawa AI Engineering Skills Pack v1.2.0** and **Digital Growth & Website Quality Standard v1.0**, enforcing fail-closed evidence discipline (`Observed` vs. `Blocked` vs. `NOT_RUN`), MSA-scoped IP/repository commitments, and **OWASP ASVS 5.0.0** (`V1–V17`, cumulative Level `1/2/3`) security verification baselines.

> [!IMPORTANT]
> Earlier pre-hardening documentation (`2026-11-23`) marked all gates as unqualified `READY FOR RELEASE`. This reconciled report replaces that optimistic determination with verifiable `2026-12-07` evidence and explicitly preserves production cutover blockers.

### Integrated Framework Assets:
1. **Agent Router & Operating Rules**: Enforced in [AGENTS.md](file:///d:/work/sundawa-web/AGENTS.md) and [OPERATING-RULES.md](file:///d:/work/sundawa-web/governance/OPERATING-RULES.md).
2. **13 Core Governance Skills**: Registered in [skills/index.json](file:///d:/work/sundawa-web/skills/index.json) (`pack_version: "1.2.0"`, synced across `skills/` and `.agents/skills/`). *Local pack-runner note: `python scripts/validate_pack.py` currently fails locally (`ModuleNotFoundError: No module named 'jsonschema'`), and root `skills/` / `.agents/skills/` also hold additional non-pack `antislop*` / marketing skills alongside the 13 pack skills.*
3. **OWASP ASVS `5.0.0` & Contractual Access Baseline**: Migrated to official ASVS `5.0.0` chapter nomenclature (`V1–V17`, explicitly referencing `V13` Configuration, `V14` Data Protection, `V15` Secure Coding and Architecture, `V16` Security Logging and Error Handling, `V17` WebRTC) across [standards/registry.json](file:///d:/work/sundawa-web/standards/registry.json), [security-auditor SKILL.md](file:///d:/work/sundawa-web/skills/security-auditor/SKILL.md), [security-auditor checklist.md](file:///d:/work/sundawa-web/skills/security-auditor/references/checklist.md) (`v1.3.0`), [cicd-security-auditor checklist.md](file:///d:/work/sundawa-web/skills/cicd-security-auditor/references/checklist.md) (`v1.2.0`), and [PROJECT-INTAKE.md](file:///d:/work/sundawa-web/governance/PROJECT-INTAKE.md).
4. **Quality Gates & COBIT Alignment**: Configured in [config/quality-gates.json](file:///d:/work/sundawa-web/config/quality-gates.json), [config/governance-policy.json](file:///d:/work/sundawa-web/config/governance-policy.json), and [cobit2019-crosswalk.json](file:///d:/work/sundawa-web/governance/cobit/cobit2019-crosswalk.json) (thematic internal mapping only; no fabricated COBIT 7 equivalence or certification claim).

---

## 2. Feature & Governance Compliance Matrix (`2026-12-07`)

| Feature Domain | Scope & Key Capabilities | Primary Gates | Current Status | Notes / Residual Blocker |
|---|---|---|---|---|
| **Home (`/id`, `/en`)** | Balanced build/integrate/modernize Hero (`Bangun, integrasikan, dan modernisasi sistem bisnis Anda` / `Build, integrate, and modernize your business systems`), Role Routing (`Navigasi Berdasarkan Peran` / `Navigate by Role`), `5+1` Services, Inline Tech SVGs, 5-item Procurement FAQ + `FAQPage` JSON-LD, Values & Contact (`Telepon` / `Phone` localized) | `REQ-TRACE`, `UX-A11Y`, `ARCH-REVIEW` | **PASS (Local Verified)** | `TTFB 29 ms`, `LCP 831 ms`, `CLS 0.00` (`AnimatePresence initial={false}`); Lighthouse A11y/BP/SEO/Agentic `100` (`53/53`) |
| **About (`/about`)** | `Pengalaman Proyek Klien` / `Delivered Client Projects` (`5` sector cards, `15+ Klien Terlayani` / `15+ Clients Served`) cleanly separated from `Demonstrasi Kemampuan` (`4` cards), CEO greeting, Leadership avatars, MSA governance | `REQ-TRACE`, `EVIDENCE` | **PASS (Copy) / Owner Clearances Open** | Client/metric primary proof tracked in `lib/evidenceRegistry.ts` (`EVD-001..004`) |
| **Products (`/products`, `[slug]`)** | `7` ecosystems/showcases, filters, accessible modal, hero live showcase + `"Ajukan Demo Produk"` / `"Request Product Demo"` links | `REQ-TRACE`, `UX-A11Y`, `EVIDENCE` | **Blocked (`EVD-011`, `EVD-012`)** | Unverified claims & defense disclosures removed; live telemetry & `SI-GEOMEDIK` clearance `REQUIRES_OWNER_EVIDENCE` |
| **Trust Center (`/trust-center`)** | Stack-agnostic QA methodology, official OWASP ASVS `5.0.0` chapters (`V13 Configuration`, `V14 Data Protection`, `V15 Secure Coding and Architecture`, `V16 Security Logging and Error Handling`, `V17 WebRTC`), WCAG `24×24`/`44×44`, MSA bespoke IP & contractual Git/NDA clauses, Security Review CTA | `SEC-SCOPE`, `REQ-TRACE` | **PASS (Copy) / Legal Review Open (`TRS-07`)** | Non-certification framing explicitly displayed; legal counsel review open |
| **Services (`/services`, `[slug]`) & Industries (`/industries`, `[slug]`)** | `5` Engineering pillars (`Pengembangan Aplikasi`, `Pengelolaan Sistem`, etc.) + Service `06` Creative (`rgustara.my.id`), 6 vertical pages, `308` slug redirects, Role/Calculator links | `REQ-TRACE`, `ARCH-REVIEW` | **PASS (Local Verified)** | Verified `/en/services/visual-design` & bilingual routing |
| **Calculator & Assessment (`/calculator`, `/assessment`)** | Adjustable efficiency slider (`20%–70%`), multi-currency `IDR`/`USD`/`GBP`/`EUR`, print breakdown (`Kajian investasi`), un-gated 8-question diagnostic with tailored actions | `REQ-TRACE`, `UX-A11Y`, `TEST-RESULTS` | **PASS (Local Verified)** | Static benchmark disclaimers preserved |
| **Outsource (`/outsource`)** | Role rate estimator, WhatsApp quote export, `id`/`name`/`htmlFor` + `role="group"` accessible controls, accessible color tokens, Footer `<h2>` | `REQ-TRACE`, `UX-A11Y`, `TEST-RESULTS` | **PASS (Local Verified)** | Lighthouse A11y/BP/SEO/Agentic `100` (`55/55` empty, `35/35` active cart), `0` console/label/contrast issues |
| **Contact & Partner Flow (`/contact`, `/partners`, `/partners/business`, `/partners/apply`)** | SSR `<form>`, hidden honeypot, `idempotencyKey`, rate limiting, PII-redacted logging, `1 hari kerja` business-day SLA, MSA-aligned partner assurance, `"Kirim Permintaan Konsultasi"` / `"Submit Consultation Request"` | `SEC-VERIFY`, `DB-SAFETY`, `REQ-TRACE` | **Blocked (`CRO-08`, `ANA-06`)** | Local validation passes; live production Supabase persistence, migration & Resend `NOT_RUN` |
| **Portfolio & Blog (`/portfolio`, `/blog`, `/admin`, `/api/*`)** | Supabase queries with runtime guards, 4 cluster pinned guides (`pinnedPosts.ts`), HMAC session auth, `/admin` `200` session probe + clean `/id` link, `parsePostInput`, raster-only `/api/blog/upload` | `SEC-VERIFY`, `DB-SAFETY` | **Blocked (`SEC-08`, `PRT-08`; `SEC-03` Fixed)** | Upgraded to `next@16.5.0` & `eslint-config-next@16.5.0` (`npm audit --omit=dev`: `0` CVEs); `/admin` `0` console errors; live Supabase RLS & client permissions outside repo |
| **Downloadable Collateral (`public/company-profile.pdf`)** | Generated via `scripts/generate-company-profile.js` with MSA/NDA clauses, `OWASP ASVS 5.0.0`, anonymized `SI-GEOMEDIK`/`LAKUPANDAI`, v1.3 phrasing alignment | `EVIDENCE`, `REQ-TRACE` | **PASS (Verified)** | Automated PDF byte assertion in `growthGates.test.tsx`; HTTP `200` (`10,464` bytes) |

---

## 3. Observed Quality Gate Evidence & Open Blockers (`2026-12-07`)

### Verified Automated & Build Gates (`EXIT=0`)
- **`npm run lint` (`eslint`):** `0` errors, `0` warnings (including `@next/next/no-location-assign-relative-destination` via `eslint-config-next@16.5.0`).
- **`npm run typecheck` (`tsc --noEmit`):** `0` errors.
- **`npm run test` (`vitest run`):** `22` test files passed (`22`), `78` tests passed (`78`), `0` skipped (including `11` tests in `src/features/growth/growthGates.test.tsx`).
- **`npm run build` (`next build`):** Next.js `16.5.0` Turbopack compiled cleanly (`3.2s`), TypeScript (`3.1s`), `115/115` static/SSG routes built cleanly (`11.6s`).
- **`npm audit --omit=dev --json`:** `PROD_AUDIT_EXIT=0`, **`0` vulnerabilities** across `233` production packages (note: full `npm audit` retains `5` dev-only advisories inside `vitest@2.1.9`).
- **Live Preview Runtime (`http://localhost:3100`):** Verified pre-consent `0` GA4/GTM requests, full security headers (`CSP`, `HSTS`, `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`), `/robots.txt`, `/sitemap.xml` (`140` URLs), `/company-profile.pdf` (`200`, `10,464` bytes), mobile drawer (`390×844`), `/id` Desktop Lighthouse **`100/100/100/100`** (`TTFB = 29 ms`, `LCP = 831 ms`, `CLS = 0.00`), `/id/outsource` Lighthouse **`100/100/100/100`** (`55/55` & `35/35`), `/id/trust-center` & `/en/trust-center` official ASVS `5.0.0` chapters, `/id/about` & `/en/about`, `/id/calculator`, `/id/products/nawasanga`, and `/admin` clean login + `/id` navigation (`0` console errors, `0` failed requests).

### Mandatory Production Cutover Blockers
1. **`REQUIRES_OWNER_EVIDENCE` (`EVD-001..004`, `EVD-008`, `EVD-011..013`, `PRT-08`):** Signed handover/establishment proof for track-record counts (`30+`, `15+`, `5+`, `10+`, `1,200+`, `17+`), `SI-GEOMEDIK` publication approval, live telemetry across `7` products, and client publication permissions remain outside Git.
2. **External Runtime & Legal Gates (`ANA-02`, `ANA-06`, `CRO-08`, `SEC-08`, `TRS-07`, `UX-03`):** Live `sundawa.net` CDN purge, Google Search Console sitemap check, live GA4 DebugView + Supabase RLS/attribution migration, manual `NVDA`/`VoiceOver` accessibility check, and legal counsel review of notice/DPA wording.

---

## 4. Recommended Supabase Defense-in-Depth SQL (`inquiries`)

Verify in the Supabase Dashboard (`SEC-08`) that `inquiries` enforces row-level security (read/update/delete restricted to backend `service_role`):

```sql
-- Enable RLS on inquiries
ALTER TABLE inquiries ENABLE ROW LEVEL SECURITY;

-- Allow public anonymous lead submissions via website
CREATE POLICY "Allow public insert on inquiries" ON inquiries
    FOR INSERT TO anon, authenticated
    WITH CHECK (true);

-- Restrict read/update/delete access exclusively to backend service role
CREATE POLICY "Restrict read to service role" ON inquiries
    FOR SELECT TO service_role
    USING (true);
```

---

## 5. Conclusion
Repository code, Final Backlog v1.3 copy/Hero balance edits, Next.js `16.5.0` production security hardening (`0` prod dependency vulnerabilities), bilingual copy, official OWASP ASVS `5.0.0` `V1–V17` engineering checklists, MSA/NDA IP/repository scope disclosures, downloadable PDF collateral (`10,464` bytes), `22/22` Vitest suites (`78` tests), `115/115` static routes, and local Chromium preview checks (`100/100/100/100` Lighthouse on `/id` and `/id/outsource`, `LCP = 831 ms`, `/admin` `0` console errors) are verified for staging inspection (**`PASS (Conditional)`**). Production cutover on `sundawa.net` remains **`BLOCKED`** pending external owner evidence (`EVD-001..013`), legal review (`TRS-07`), and live deployment/CDN purge verification.
