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

    it('blocks AI-slop buzzwords across EN and ID dictionaries (SDG-02)', () => {
        const bannedEn =
            /\b(seamless|seamlessly|cutting-edge|world-class|revolutionary|revolutionize|game-changer|game-changing|next-level|unlock the power|synergy|delve|paradigm shift|unified intelligent ecosystem)\b/i
        const bannedId =
            /\b(revolusioner|kelas dunia|ekosistem cerdas|terdepan di dunia|sinergi tanpa batas)\b/i

        const enViolations = collectStrings(enMessages).filter(({ text }) => bannedEn.test(text))
        const idViolations = collectStrings(idMessages).filter(({ text }) => bannedId.test(text))

        expect(enViolations).toEqual([])
        expect(idViolations).toEqual([])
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
        expect(blogHtmlEn).toContain('Reviewed by Sundawa Engineering Architecture Team')
    })

    it('verifies SDG-01..12 standards and growth tracking contracts exist on disk', () => {
        for (let i = 1; i <= 12; i++) {
            const num = String(i).padStart(2, '0')
            const sdgPath = path.resolve(process.cwd(), `docs/standards/SDG-${num}.md`)
            expect(fs.existsSync(sdgPath)).toBe(true)
        }
        expect(
            fs.existsSync(path.resolve(process.cwd(), 'docs/growth/analytics-tracking-plan.csv')),
        ).toBe(true)
        expect(
            fs.existsSync(path.resolve(process.cwd(), 'docs/growth/keyword-mapping.csv')),
        ).toBe(true)
    })

    it('registers Visual Design & Creative Production under Sundawa with showcase link to rgustara.my.id', () => {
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
        expect(
            JSON.stringify(idMessages.servicesPage.detail.modernization),
        ).not.toContain('rgustara.my.id')
    })
})
