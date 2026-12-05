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
        claimText: '15+ active clients / 15+ klien aktif',
        locations: ['clients.stats', 'aboutPage.stats'],
        ownerRole: 'Sales & Account Management',
        requiredEvidence: 'Active MSA / retainer or client engagement registry',
        lastReviewed: '2026-12-05',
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
        claimText: 'Abo Rent Car operational metrics (4.95/5 rating, 1,200+ renters)',
        locations: ['products.items.abo-rentcar'],
        ownerRole: 'Product Owner — Abo Rent Car',
        requiredEvidence: 'Verified booking transaction summary & customer review export',
        lastReviewed: '2026-12-05',
        publicationPermission: 'INTERNAL_COMPANY',
        status: 'REQUIRES_OWNER_EVIDENCE',
        notes: 'Qualified clearly as reported operational history; removed unqualified "100% on-time" claim.',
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
]
