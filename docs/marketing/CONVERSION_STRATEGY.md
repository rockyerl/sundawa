# Conversion Strategy & Buyer Flow — SUNDAWA

Companion specification: [conversion-strategy.md](../growth/conversion-strategy.md) · [SDG-04](../standards/SDG-04.md)

## Recommended B2B Funnel Flow
1. **Traffic Acquisition**: Organic Search (`ID`/`EN`), LinkedIn, Referrals, Business Partners.
2. **Stage-Appropriate Entry & Proof**:
   - **Homepage** -> `Discuss Your Project` (`Hero`) + Role-Based Entry Pathways (`RoleRoutingSection`)
   - **Services (`/services`, `/services/[slug]`)** -> `Discuss Your Requirements`
   - **Portfolio / Case Studies (`/portfolio/[slug]`)** -> `Discuss a Similar Project`
   - **Products (`/products/[slug]`)** -> `Request a Demo`
   - **Diagnostic Tools (`/assessment`, `/calculator`)** -> Ungated immediate score/model output + `Discuss Your Assessment Results`
   - **Trust Center (`/trust-center`)** -> `Request Security Review`
   - **Business Partners (`/partners/business`)** -> `Apply for Partnership`
   - **Blog** -> Single contextual service + case study gateway matching article cluster
3. **Analytics Privacy Boundary (`SDG-09`)**: Fire `generate_lead` ONLY after durable server acceptance; separate `partner_application` from sales leads; never transmit PII or free-text payloads to GA4.
