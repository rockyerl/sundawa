import fs from 'node:fs'
import path from 'node:path'
import React from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { NextIntlClientProvider } from 'next-intl'
import { describe, expect, it, vi } from 'vitest'
import enMessages from '@/messages/en.json'
import idMessages from '@/messages/id.json'

vi.mock('@/src/i18n/navigation', () => ({
    Link: ({
        href,
        children,
        ...rest
    }: {
        href: string
        children: React.ReactNode
        [key: string]: unknown
    }) => (
        <a href={href} {...rest}>
            {children}
        </a>
    ),
    useRouter: () => ({ push: vi.fn(), replace: vi.fn() }),
    usePathname: () => '/contact',
}))

import ContactPage from '@/src/features/contact/components/ContactPage'
import PartnerApplyPage from '@/src/features/partners/components/PartnerApplyPage'
import BlogPostDetail from '@/src/features/blog/components/BlogPostDetail'
import { COMPANY_SCOPE_METRICS, COMPANY_TRACK_RECORD, SUNDAWA_BRAND_ARCHITECTURE } from '@/lib/companyStats'
import { CONTENT_EVIDENCE_REGISTRY } from '@/lib/evidenceRegistry'
import { PINNED_POSTS, PINNED_POSTS_EN } from '@/src/features/blog/pinnedPosts'

function collectKeys(obj: unknown, prefix = ''): string[] {
    if (!obj || typeof obj !== 'object' || Array.isArray(obj)) {
        return prefix ? [prefix] : []
    }
    const entries = Object.entries(obj as Record<string, unknown>)
    if (entries.length === 0) return prefix ? [prefix] : []
    return entries.flatMap(([k, v]) => collectKeys(v, prefix ? `${prefix}.${k}` : k))
}

function collectStrings(obj: unknown, prefix = ''): Array<{ path: string; text: string }> {
    if (typeof obj === 'string') {
        return [{ path: prefix, text: obj }]
    }
    if (Array.isArray(obj)) {
        return obj.flatMap((item, idx) => collectStrings(item, `${prefix}[${idx}]`))
    }
    if (obj && typeof obj === 'object') {
        return Object.entries(obj as Record<string, unknown>).flatMap(([k, v]) =>
            collectStrings(v, prefix ? `${prefix}.${k}` : k),
        )
    }
    return []
}

describe('SUNDAWA Digital Growth Quality Gates (SDG-01, SDG-02, SDG-04, SDG-06, SDG-08)', () => {
    it('maintains 100% recursive key parity between messages/id.json and messages/en.json', () => {
        const idKeys = collectKeys(idMessages).sort()
        const enKeys = collectKeys(enMessages).sort()
        expect(enKeys).toEqual(idKeys)
    })

    it('enforces commercial SEO metadata completeness, uniqueness, and SERP bounds (SDG-01, AC-06-02)', () => {
        const commercialKeys = [
            'home',
            'services',
            'outsource',
            'contact',
            'industries',
            'trustCenter',
            'assessment',
            'calculator',
            'partners',
            'partnersBusiness',
        ] as const

        const enTitles = new Set<string>()
        const idTitles = new Set<string>()

        for (const key of commercialKeys) {
            const enMeta = enMessages.meta[key]
            const idMeta = idMessages.meta[key]

            expect(enMeta.title.length).toBeGreaterThanOrEqual(15)
            expect(enMeta.title.length).toBeLessThanOrEqual(72)
            expect(enMeta.description.length).toBeGreaterThanOrEqual(70)
            expect(enMeta.description.length).toBeLessThanOrEqual(160)

            expect(idMeta.title.length).toBeGreaterThanOrEqual(15)
            expect(idMeta.title.length).toBeLessThanOrEqual(72)
            expect(idMeta.description.length).toBeGreaterThanOrEqual(70)
            expect(idMeta.description.length).toBeLessThanOrEqual(160)

            enTitles.add(enMeta.title)
            idTitles.add(idMeta.title)
        }

        expect(enTitles.size).toBe(commercialKeys.length)
        expect(idTitles.size).toBe(commercialKeys.length)
        expect(enMessages.servicesPage.title).not.toBe('What We Offer')
    })

    it('blocks AI-slop buzzwords, disparagement, and unverified absolute metrics across EN and ID dictionaries (SDG-02)', () => {
        const bannedEn =
            /\b(seamless|seamlessly|cutting-edge|world-class|revolutionary|revolutionize|game-changer|game-changing|next-level|unlock the power|synergy|delve|paradigm shift|unified intelligent ecosystem|not just|isn't just|autonomous hr|convoluted agency|random subcontractors|zero tolerance|99\.98%|99\.99%)\b/i
        const bannedId =
            /\b(revolusioner|kelas dunia|ekosistem cerdas|terdepan di dunia|sinergi tanpa batas|bukan sekadar|bukan hanya|menghilang setelah|tanpa toleransi|gimmick|99[.,]98%|99[.,]99%)\b/i

        const enViolations = collectStrings(enMessages).filter(({ text }) => bannedEn.test(text))
        const idViolations = collectStrings(idMessages).filter(({ text }) => bannedId.test(text))

        expect(enViolations).toEqual([])
        expect(idViolations).toEqual([])
        expect(JSON.stringify(enMessages.products)).not.toContain('Sub-Second')
        expect(JSON.stringify(enMessages.products)).not.toContain('10x Faster')
        expect(JSON.stringify(enMessages.products)).not.toContain('Built In-House')
        expect(JSON.stringify(enMessages.products)).not.toContain('520+')
        expect(JSON.stringify(idMessages.products)).not.toContain('520+')
        expect(enMessages.objections.items).toHaveLength(5)
        expect(idMessages.objections.items).toHaveLength(5)
    })

    it('renders complete consultation and partner forms in SSR HTML without Suspense null bailout (SDG-04, SDG-06)', () => {
        const contactRouteSource = fs.readFileSync(
            path.resolve(process.cwd(), 'app/[locale]/contact/page.tsx'),
            'utf8',
        )
        const partnerRouteSource = fs.readFileSync(
            path.resolve(process.cwd(), 'app/[locale]/partners/apply/page.tsx'),
            'utf8',
        )

        expect(contactRouteSource).not.toContain('fallback={null}')
        expect(partnerRouteSource).not.toContain('fallback={null}')

        const contactHtml = renderToStaticMarkup(
            <NextIntlClientProvider locale="en" timeZone="Asia/Jakarta" messages={enMessages}>
                <ContactPage />
            </NextIntlClientProvider>,
        )

        expect(contactHtml).toContain('<form')
        expect(contactHtml).toContain('name="name"')
        expect(contactHtml).toContain('name="email"')
        expect(contactHtml).toContain('name="company"')
        expect(contactHtml).toContain('name="role"')
        expect(contactHtml).toContain('name="timeline"')
        expect(contactHtml).toContain('name="budgetRange"')
        expect(contactHtml).toContain('name="message"')

        const partnerHtml = renderToStaticMarkup(
            <NextIntlClientProvider locale="en" timeZone="Asia/Jakarta" messages={enMessages}>
                <PartnerApplyPage />
            </NextIntlClientProvider>,
        )

        expect(partnerHtml).toContain('<form')
        expect(partnerHtml).toContain('Submit Partner Application')
    })

    it('renders locale-accurate language badge, date format, and E-E-A-T review attribution in BlogPostDetail (SDG-08)', () => {
        const blogHtmlEn = renderToStaticMarkup(
            <BlogPostDetail
                locale="en"
                canonicalUrl="https://sundawa.net/en/blog/kapan-erp-perlu-diintegrasikan-dimodernisasi-atau-diganti"
                backToBlogLabel="Back to Blog"
                post={{
                    id: '1',
                    slug: 'kapan-erp-perlu-diintegrasikan-dimodernisasi-atau-diganti',
                    title: 'When Should an ERP Be Integrated, Modernized, or Replaced?',
                    excerpt: 'Practical decision framework for enterprise leaders.',
                    body_html: '<p>Substantive engineering evaluation.</p>',
                    published_at: '2026-11-15T09:00:00.000Z',
                }}
            />,
        )

        expect(blogHtmlEn).toContain('English')
        expect(blogHtmlEn).not.toContain('Bahasa Indonesia')
        expect(blogHtmlEn).toContain('Enterprise Integration')
        expect(blogHtmlEn).toContain('Technical Reviewer:')
        expect(blogHtmlEn).toContain('Last reviewed:')
        expect(blogHtmlEn).toContain('Primary Technical References')

        for (const p of [...PINNED_POSTS, ...PINNED_POSTS_EN]) {
            expect(p.body_html).not.toContain('65%')
        }
    })

    it('enforces SSOT brand metrics, WCAG 24px/44px Trust Center accuracy, Evidence Registry, and permanent docs', () => {
        expect(SUNDAWA_BRAND_ARCHITECTURE.coreBusinessCategory).toBe('Engineering')
        expect(SUNDAWA_BRAND_ARCHITECTURE.supportingBusinessCategory).toBe('Creative')
        expect(COMPANY_SCOPE_METRICS.coreEngineeringServices).toBe(5)
        expect(COMPANY_SCOPE_METRICS.creativeSupportingServices).toBe(1)
        expect(COMPANY_TRACK_RECORD.projectsCompleted).toBe('30+')
        expect(CONTENT_EVIDENCE_REGISTRY.length).toBeGreaterThanOrEqual(8)

        expect(idMessages.services.stats[0].num).toBe('5')
        expect(enMessages.services.stats[0].num).toBe('5')
        expect(idMessages.services.items).toHaveLength(6)
        expect(enMessages.services.items).toHaveLength(6)
        expect(enMessages.products.items['sundawa-people'].tagline).toBe(
            'HR, Attendance & Payroll in One System',
        )

        const uxGateEn = enMessages.trustCenter.qualityGates.items.find((g) => g.code === 'UX-A11Y')
        const uxGateId = idMessages.trustCenter.qualityGates.items.find((g) => g.code === 'UX-A11Y')
        expect(uxGateEn?.desc).toContain('24×24')
        expect(uxGateId?.desc).toContain('24×24')

        for (let i = 1; i <= 12; i++) {
            const num = String(i).padStart(2, '0')
            expect(fs.existsSync(path.resolve(process.cwd(), `docs/standards/SDG-${num}.md`))).toBe(true)
        }
        for (const docPath of [
            'docs/brand/BRAND_GUIDELINES.md',
            'docs/brand/TONE_OF_VOICE.md',
            'docs/brand/DESIGN_SYSTEM.md',
            'docs/content/CONTENT_GUIDELINES.md',
            'docs/content/ANTI_SLOP_RULES.md',
            'docs/content/CONTENT_EVIDENCE_REGISTRY.md',
            'docs/content/LOCALIZATION_GUIDELINES.md',
            'docs/content/SEO_AEO_GEO_STANDARD.md',
            'docs/marketing/CONVERSION_STRATEGY.md',
            'docs/marketing/AB_TESTING_PLAN.md',
            'docs/quality/WEBSITE_QUALITY_GATE.md',
            'docs/quality/RELEASE_CHECKLIST.md',
            'docs/quality/QUALITY_PROGRAM_CHECKLIST.md',
            'docs/growth/analytics-tracking-plan.csv',
            'docs/growth/keyword-mapping.csv',
        ]) {
            expect(fs.existsSync(path.resolve(process.cwd(), docPath))).toBe(true)
        }
    })

    it('keeps Rady Gustara Visual Design service under Sundawa and separate from software modernization', () => {
        expect(idMessages.servicesPage.detail.visualDesign.slug).toBe('desain-visual')
        expect(enMessages.servicesPage.detail.visualDesign.slug).toBe('visual-design')
        expect(idMessages.servicesPage.detail.visualDesign.externalService.liveUrl).toBe(
            'https://rgustara.my.id',
        )
        expect(enMessages.servicesPage.detail.visualDesign.externalService.liveUrl).toBe(
            'https://rgustara.my.id',
        )
        expect(
            idMessages.servicesPage.detail.visualDesign.externalService.separationNote,
        ).toContain('Sundawa')
        expect(JSON.stringify(idMessages.servicesPage.detail.modernization)).not.toContain(
            'rgustara.my.id',
        )
    })

    it('enforces MSA ownership framing, non-disclosure of SI-GEOMEDIK client, stack-agnostic Trust Center QA, and fresh PWA SW', () => {
        expect(JSON.stringify(enMessages.trustCenter)).not.toContain('Vitest')
        expect(JSON.stringify(idMessages.trustCenter)).not.toContain('Vitest')
        expect(JSON.stringify(enMessages.trustCenter)).not.toContain('ESLint')
        expect(JSON.stringify(idMessages.trustCenter)).not.toContain('ESLint')
        expect(JSON.stringify(enMessages)).not.toContain('National Defense & Health Agency')
        expect(JSON.stringify(idMessages)).not.toContain('Instansi Pertahanan & Kesehatan Nasional')
        expect(JSON.stringify(idMessages)).not.toContain('HS256')
        expect(JSON.stringify(enMessages)).not.toContain('HS256')
        expect(idMessages.footer.assurances).toContain('MSA')
        expect(enMessages.footer.assurances).toContain('MSA')

        const swSource = fs.readFileSync(path.resolve(process.cwd(), 'public/sw.js'), 'utf8')
        expect(swSource).toContain('sundawa-pwa-v3')
        expect(swSource).not.toContain('sundawa-pwa-v2')
    })

    it('declares mandatory HTTP security headers in next.config.ts (SEC-01)', () => {
        const nextConfigSource = fs.readFileSync(
            path.resolve(process.cwd(), 'next.config.ts'),
            'utf8',
        )
        for (const headerName of [
            'X-Content-Type-Options',
            'X-Frame-Options',
            'X-XSS-Protection',
            'Referrer-Policy',
            'Permissions-Policy',
            'Strict-Transport-Security',
            'Content-Security-Policy',
        ]) {
            expect(nextConfigSource).toContain(headerName)
        }
    })

    it('enforces v1.2 OWASP ASVS 5.0.0 baseline, clean public disclosures, About separation, CTA standards, and PDF hygiene', () => {
        const enJson = JSON.stringify(enMessages)
        const idJson = JSON.stringify(idMessages)

        // OWASP ASVS 5.0.0 migrated across Trust Center, standards registry, and security checklist
        expect(enJson).toContain('OWASP ASVS 5.0.0')
        expect(idJson).toContain('OWASP ASVS 5.0.0')
        expect(enJson).not.toContain('ASVS v4.0')
        expect(idJson).not.toContain('ASVS v4.0')

        const registry = JSON.parse(
            fs.readFileSync(path.resolve(process.cwd(), 'standards/registry.json'), 'utf8'),
        )
        const agentsRegistry = JSON.parse(
            fs.readFileSync(path.resolve(process.cwd(), '.agents/standards/registry.json'), 'utf8'),
        )
        expect(registry.standards['OWASP-ASVS'].version).toBe('5.0.0')
        expect(agentsRegistry.standards['OWASP-ASVS'].version).toBe('5.0.0')

        const securityChecklist = fs.readFileSync(
            path.resolve(process.cwd(), 'skills/security-auditor/references/checklist.md'),
            'utf8',
        )
        expect(securityChecklist).toContain('ASVS 5.0.0')
        expect(securityChecklist).toContain('v5.0.0-')
        expect(securityChecklist).toContain('MSA')

        // Public pages must not leak internal verification notes or raw bracket tags
        for (const leakedMarker of [
            'Verifikasi Pemilik Tertunda',
            'Owner Verification Pending',
            'sedang diverifikasi',
            '[Ilustrasi Skenario]',
            '[Illustrative Scenario]',
            '[Workflow Simulation]',
            '[Simulasi Alur Kerja]',
            '[Simulation]',
            '[Simulasi]',
        ]) {
            expect(idJson).not.toContain(leakedMarker)
            expect(enJson).not.toContain(leakedMarker)
        }

        // About Us strictly separates delivered client projects from architecture/platform showcases
        expect(idMessages.aboutPage.criticalSectors.items).toHaveLength(5)
        expect(enMessages.aboutPage.criticalSectors.items).toHaveLength(5)
        expect(idMessages.aboutPage.architectureShowcases.items).toHaveLength(4)
        expect(enMessages.aboutPage.architectureShowcases.items).toHaveLength(4)
        const clientSectorsText = JSON.stringify(idMessages.aboutPage.criticalSectors.items)
        expect(clientSectorsText).not.toContain('SI-GEOMEDIK')
        expect(clientSectorsText).not.toContain('LAKUPANDAI')
        expect(clientSectorsText).not.toContain('Nawasanga')

        // Standardized CTAs & Indonesian EYD V spelling
        expect(idMessages.hero.ctaServices).toBe('Jadwalkan Konsultasi')
        expect(enMessages.hero.ctaServices).toBe('Schedule Consultation')
        expect(idMessages.outsource.contactButton).toBe('Jadwalkan Konsultasi')
        expect(enMessages.outsource.contactButton).toBe('Schedule Consultation')
        expect(idMessages.products.caseStudySection.ctaButton).toBe('Ajukan Demo Produk')
        expect(enMessages.products.caseStudySection.ctaButton).toBe('Request Product Demo')
        expect(idMessages.contactPage.submitDirect).toBe('Kirim Permintaan Konsultasi')
        expect(enMessages.contactPage.submitDirect).toBe('Submit Consultation Request')
        expect(idMessages.nav.items.portfolioTitle).toContain('Portofolio')
        expect(idMessages.featuredProjects.ctaPortfolio).toContain('Portofolio')

        // Company Profile PDF hygiene & MSA / OWASP ASVS 5.0.0 consistency
        const pdfBytes = fs.readFileSync(
            path.resolve(process.cwd(), 'public/company-profile.pdf'),
            'latin1',
        )
        expect(pdfBytes.length).toBeGreaterThan(5000)
        expect(pdfBytes).toContain('MSA')
        expect(pdfBytes).toContain('OWASP ASVS 5.0.0')
        for (const forbiddenPdfTerm of [
            'Kemhan RI',
            'Kementerian Pertahanan RI',
            'HS256',
            'Zero Downtime',
            '100% Hak Cipta',
            'Source Code Penuh',
            'Client-Centric Comfort',
            'LAYANAN INTI',
        ]) {
            expect(pdfBytes).not.toContain(forbiddenPdfTerm)
        }
        expect(pdfBytes).toContain('LAYANAN UTAMA REKAYASA')
    })

    it('enforces v1.3 editorial polish, balanced Hero build/integrate/modernize messaging, official ASVS 5.0.0 chapters, and softened claims', () => {
        const enJson = JSON.stringify(enMessages)
        const idJson = JSON.stringify(idMessages)

        for (const staleIdPhrase of [
            'Bangun Khusus',
            'Operasi Terkelola',
            'Proyek Klien Terdeliver',
            'Legal & Kepercayaan',
            'Layanan Inti Engineering',
            'Dossier Audit Terstruktur',
            'business case',
            'Business Case',
            'olah warna presisi',
            'Olah warna presisi',
            'Kebersihan rantai pasok',
            'Showcase Kapabilitas',
            'Hierarki kebenaran',
            'Provisonal',
            'Klien Aktif',
        ]) {
            expect(idJson).not.toContain(staleIdPhrase)
        }

        expect(enJson).not.toContain('Executive alignment briefing')
        expect(enJson).not.toContain('executive alignment briefing')
        expect(enJson).not.toContain('Active Clients')
        expect(enJson).not.toContain('precision color grading')

        // Balanced Hero copy + localized Phone & business-day SLA labels
        expect(idMessages.hero.line1).toContain('Bangun, integrasikan')
        expect(enMessages.hero.line1).toContain('Build, integrate, and modernize')
        expect(idMessages.contact.phoneLabel).toBe('Telepon')
        expect(enMessages.contact.phoneLabel).toBe('Phone')
        expect(idMessages.contact.emailDesc).toContain('1 hari kerja')
        expect(enMessages.contact.emailDesc).toContain('1 business day')
        expect(idMessages.clients.stats[0].label).toBe('Klien Terlayani')
        expect(enMessages.clients.stats[0].label).toBe('Clients Served')
        expect(idMessages.aboutPage.stats.clients).toBe('Klien Terlayani')
        expect(enMessages.aboutPage.stats.clients).toBe('Clients Served')

        // Official OWASP ASVS 5.0.0 chapter nomenclature in Trust Center
        for (const asvsChapter of [
            'Encoding & Sanitization',
            'Validation & Business Logic',
            'Configuration & Data Protection',
            'Secure Coding & Architecture',
            'Security Logging & Error Handling',
            'WebRTC',
        ]) {
            expect(idJson).toContain(asvsChapter)
            expect(enJson).toContain(asvsChapter)
        }
        expect(idMessages.trustCenter.standardsTable.rows[3].statusLabel).toBe(
            'Referensi Tata Kelola Sementara',
        )
    })
})
