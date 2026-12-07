# Conversion Strategy & Buyer Flow — SUNDAWA

Companion specification: [conversion-strategy.md](../growth/conversion-strategy.md) · [SDG-04](../standards/SDG-04.md) · [LOCALIZATION_GUIDELINES.md](../content/LOCALIZATION_GUIDELINES.md)

## Recommended B2B Funnel Flow
1. **Traffic Acquisition**: Organic Search (`ID`/`EN`), LinkedIn, Referrals, Business Partners.
2. **Stage-Appropriate Entry & Proof**:
   - **Homepage** -> `Schedule Consultation` / `Jadwalkan Konsultasi` (`Hero`) + Role-Based Entry Pathways (`RoleRoutingSection`)
   - **Services (`/services`, `/services/[slug]`)** -> `Schedule Consultation` / `Jadwalkan Konsultasi`
   - **Portfolio / Case Studies (`/portfolio/[slug]`)** -> `Discuss a Similar Project` / `Diskusikan Proyek Serupa`
   - **Products (`/products/[slug]`)** -> `Request Product Demo` / `Ajukan Demo Produk`
   - **Diagnostic Tools (`/assessment`, `/calculator`)** -> Ungated immediate score/model output + consultation CTA (`Discuss Your Assessment Results` / `Discuss Modernization ROI`)
   - **Trust Center (`/trust-center`)** -> `Request Security Review` / `Ajukan Tinjauan Keamanan`
   - **Business Partners (`/partners/business`)** -> `Apply for Partnership` / `Daftar Kemitraan`
   - **Blog** -> Single contextual service + case study gateway matching article cluster
3. **Analytics Privacy Boundary (`SDG-09`)**: Fire `generate_lead` ONLY after durable server acceptance; separate `partner_application` from sales leads; never transmit PII or free-text payloads to GA4.
