# Localization Guidelines (`id` Default & `en`)

1. **Structural & Test-Enforced Parity**: Every key path in `messages/id.json` must match `messages/en.json` recursively (enforced in Vitest).
2. **Feature Visibility Parity**: Never ship services (including Creative support service `06`), interactive diagnostic/calculator assumptions, legal pages, or executive role-routing pathways in one language only.
3. **Cultural & Regulatory Nuance**:
   - Indonesia (`id`): Refer to UU PDP No. 27/2022, PT entity details, and IDR default benchmarks where localized.
   - International (`en`): Use clear B2B terminology, multi-currency model transparency (`USD`/`GBP`/`EUR`), and GDPR/UK GDPR transparency notices alongside Indonesia compliance.
4. **Consistent Partner & Navigation Hierarchy**: Mirror navigation group structures and footer column link pairs identically across `/id/*` and `/en/*`.
