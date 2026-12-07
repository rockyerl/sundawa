export type ClaimVerificationStatus =
    | 'VERIFIED_REPO'
    | 'REQUIRES_OWNER_EVIDENCE'
    | 'SCOPED_REFERENCE_ONLY'
    | 'REWRITTEN_TO_FACTUAL'

export interface EvidenceClaimRecord {
    claimId: string
    claimText: string
    locations: readonly string[]
    ownerRole: string
    requiredEvidence: string
    lastReviewed: string
    publicationPermission: 'INTERNAL_COMPANY' | 'PUBLIC_PORTFOLIO' | 'NDA_ANONYMIZED' | 'DEMO_SHOWCASE'
    status: ClaimVerificationStatus
    notes?: string
}

export const CONTENT_EVIDENCE_REGISTRY: readonly EvidenceClaimRecord[] = [
    {
        claimId: 'EVD-001',
        claimText: '30+ completed projects / 30+ proyek selesai',
        locations: ['clients.stats', 'aboutPage.stats'],
        ownerRole: 'Delivery Lead',
        requiredEvidence: 'Signed project handover register / archived delivery log',
        lastReviewed: '2026-12-05',
        publicationPermission: 'INTERNAL_COMPANY',
        status: 'REQUIRES_OWNER_EVIDENCE',
        notes: 'Consolidated into Clients credibility block and About page via lib/companyStats.ts.',
    },
    {
        claimId: 'EVD-002',
        claimText: '15+ clients served / 15+ klien terlayani (formerly "15+ active clients")',
        locations: ['clients.stats', 'aboutPage.stats'],
        ownerRole: 'Sales & Account Management',
        requiredEvidence: 'Client engagement registry / MSA log confirming cumulative organizations served',
        lastReviewed: '2026-12-07',
        publicationPermission: 'INTERNAL_COMPANY',
        status: 'REQUIRES_OWNER_EVIDENCE',
    },
    {
        claimId: 'EVD-003',
        claimText: '5+ years experience / 5+ tahun pengalaman',
        locations: ['clients.stats', 'aboutPage.stats'],
        ownerRole: 'Management / HR',
        requiredEvidence: 'Company deed of establishment & continuous project history calculation',
        lastReviewed: '2026-12-05',
        publicationPermission: 'INTERNAL_COMPANY',
        status: 'REQUIRES_OWNER_EVIDENCE',
    },
    {
        claimId: 'EVD-004',
        claimText: '10+ engineering professionals / 10+ profesional',
        locations: ['clients.stats', 'aboutPage.stats'],
        ownerRole: 'HR & Engineering Lead',
        requiredEvidence: 'Active roster definition covering full-time & dedicated engineers',
        lastReviewed: '2026-12-05',
        publicationPermission: 'INTERNAL_COMPANY',
        status: 'REQUIRES_OWNER_EVIDENCE',
    },
    {
        claimId: 'EVD-005',
        claimText: 'Engineered by Sundawa internal team (formerly "100% Built In-House")',
        locations: ['products.stats', 'src/features/products/data.ts'],
        ownerRole: 'Engineering Lead',
        requiredEvidence: 'Git repository ownership records with standard OSS dependency attribution',
        lastReviewed: '2026-12-05',
        publicationPermission: 'INTERNAL_COMPANY',
        status: 'REWRITTEN_TO_FACTUAL',
        notes: 'Replaced absolute "100% Built In-House" framing with accurate platform count and engineering ownership scope.',
    },
    {
        claimId: 'EVD-006',
        claimText: 'Biometric IoT Webhook Attendance Sync (formerly "Sub-Second Biometric Sync")',
        locations: ['products.items.sundawa-people'],
        ownerRole: 'Product & QA Lead',
        requiredEvidence: 'Load/latency benchmark logs if sub-second SLA is claimed',
        lastReviewed: '2026-12-05',
        publicationPermission: 'INTERNAL_COMPANY',
        status: 'REWRITTEN_TO_FACTUAL',
        notes: 'Removed unverified sub-second latency superlative until reproducible telemetry report is attached.',
    },
    {
        claimId: 'EVD-007',
        claimText: 'Staged cutover with documented rollback (formerly unqualified "Zero Downtime")',
        locations: ['servicesPage.detail.modernization', 'blog.pinnedPosts'],
        ownerRole: 'Engineering & DevOps Lead',
        requiredEvidence: 'Production cutover window deployment logs per named system',
        lastReviewed: '2026-12-05',
        publicationPermission: 'PUBLIC_PORTFOLIO',
        status: 'REWRITTEN_TO_FACTUAL',
    },
    {
        claimId: 'EVD-008',
        claimText: 'Abo Rent Car operational metrics (1,200+ service bookings)',
        locations: ['products.items.abo-rentcar'],
        ownerRole: 'Product Owner — Abo Rent Car',
        requiredEvidence: 'Verified booking transaction summary export',
        lastReviewed: '2026-12-07',
        publicationPermission: 'INTERNAL_COMPANY',
        status: 'REWRITTEN_TO_FACTUAL',
        notes: 'Historical booking count moved out of public copy to internal registry until verified booking ledger export is archived by operator.',
    },
    {
        claimId: 'EVD-009',
        claimText: 'DACAR by UNDP & E-Office production delivery',
        locations: ['hero.proof', 'featuredProjects', 'portfolio', 'servicesPage.detail'],
        ownerRole: 'Delivery Lead',
        requiredEvidence: 'Public portfolio records & approved anonymized architectural write-ups',
        lastReviewed: '2026-12-05',
        publicationPermission: 'PUBLIC_PORTFOLIO',
        status: 'VERIFIED_REPO',
    },
    {
        claimId: 'EVD-010',
        claimText: 'Trust Center framework alignment (ISO 27001, ISO 25010, OWASP ASVS, COBIT 2019/7, WCAG 2.2 AA)',
        locations: ['trustCenter', 'docs/standards', 'config/quality-gates.json'],
        ownerRole: 'Engineering Governance Lead',
        requiredEvidence: 'Non-certification disclaimer, standards registry, CI checks & WCAG audit boundaries',
        lastReviewed: '2026-12-05',
        publicationPermission: 'INTERNAL_COMPANY',
        status: 'SCOPED_REFERENCE_ONLY',
    },
    {
        claimId: 'EVD-011',
        claimText: 'SI-GEOMEDIK client attribution and production deployment status',
        locations: ['products.items.si-geomedik', 'aboutPage.criticalSectors', 'industriesPage'],
        ownerRole: 'Management & Legal',
        requiredEvidence: 'Written NDA client publication clearance or anonymized architecture classification + production check',
        lastReviewed: '2026-12-07',
        publicationPermission: 'NDA_ANONYMIZED',
        status: 'REQUIRES_OWNER_EVIDENCE',
        notes: 'Internal verification status notes removed from public UI badges. Public copy keeps SI-GEOMEDIK strictly anonymized as an access-gated portal showcase until written client clearance is archived.',
    },
    {
        claimId: 'EVD-012',
        claimText: 'Live production operational status across 7 ecosystem products (Sewaka, LAKUPANDAI, Vellumia, SI-GEOMEDIK, Nawasanga, Abo Rent Car, SUNDAWA People)',
        locations: ['products.statuses', 'src/features/products/data.ts'],
        ownerRole: 'Product & Engineering Leads',
        requiredEvidence: 'Verified deployment & active operations ledger per subdomain',
        lastReviewed: '2026-12-07',
        publicationPermission: 'INTERNAL_COMPANY',
        status: 'REQUIRES_OWNER_EVIDENCE',
        notes: 'Public UI badges classified strictly by portal type (SaaS Digital Product, Enterprise Architecture Showcase, Prototype, Access-Gated Portal) while live verification stays internal here.',
    },
    {
        claimId: 'EVD-013',
        claimText: 'Visual Design & Creative Production brand roster (17+ brands referenced externally on rgustara.my.id)',
        locations: ['servicesPage.detail.visualDesign.externalService'],
        ownerRole: 'Creative Production Lead',
        requiredEvidence: 'Signed brand usage archive if exact numeric count (17+) is displayed on sundawa.net',
        lastReviewed: '2026-12-07',
        publicationPermission: 'INTERNAL_COMPANY',
        status: 'REWRITTEN_TO_FACTUAL',
        notes: 'Replaced unverified numeric "17+" multiplier label on sundawa.net with neutral heading covering named portfolio examples.',
    },
]
