# Content Guidelines & Editorial Standard — SUNDAWA

**Standard:** SUNDAWA Website Quality Standard v1.0 (`SDG-02`, `SDG-08`)

## 1. Non-Negotiable Accuracy Rules
1. **EN/ID Parity**: Every service category, metric, navigation group, footer link, and buyer pathway must remain structurally aligned between `messages/id.json` and `messages/en.json`.
2. **Classification Discipline**: Never blend labels across:
   - **Client Project / Portfolio** (`DACAR by UNDP`, `E-Office`, etc.)
   - **Production Product** (`Sewaka`, `Abo Rent Car`, `SUNDAWA People`, `SI-GEOMEDIK`)
   - **Capability Demo** (`LAKUPANDAI`, `Nawasanga` simulation scenarios)
   - **Product Prototype** (`Vellumia`)
3. **Single Source of Truth**: Read company stats from `lib/companyStats.ts`, contacts from `lib/contact.ts`, and verify every public numerical claim against `lib/evidenceRegistry.ts`.

## 2. Practitioner Blog Editorial Standard
Every published insight article must satisfy:
- Problem-specific title and direct operational opening (no rhetorical fluff).
- Named authoring team / practitioner role and technical reviewer (`authorName`, `authorRole`, `reviewerName`).
- Explicit `lastReviewed` date verified against current repository/practice.
- Explicit conditions & architectural trade-offs (`tradeoffs_summary`).
- Real scenario or clearly tagged illustrative example (`[Illustrative Example]` / `[Contoh Ilustratif]`).
- Primary documentation references (`Martin Fowler`, `OWASP ASVS`, `ISO`, official engine docs).
- One contextually relevant CTA mapped to the corresponding Sundawa service.
