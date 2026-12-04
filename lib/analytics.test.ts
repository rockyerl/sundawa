import { beforeEach, describe, expect, it, vi } from 'vitest'
import { COOKIE_CONSENT_STORAGE_KEY } from '@/src/features/legal/consent'
import {
    getGoogleAnalyticsId,
    getGoogleTagManagerId,
    isAnalyticsPermitted,
    trackAssessmentComplete,
    trackAssessmentStart,
    trackCalculatorComplete,
    trackCaseStudyView,
    trackConsultationStart,
    trackCtaClick,
    trackExperimentExposure,
    trackLeadConversion,
    trackPartnerApplication,
    trackServiceView,
    trackWhatsAppClick,
} from './analytics'

function createConsentedStorage(analytics: boolean) {
    return {
        getItem: vi.fn((key: string) => {
            if (key !== COOKIE_CONSENT_STORAGE_KEY) return null
            return JSON.stringify({
                version: '1.0',
                updatedAt: '2026-12-04T00:00:00.000Z',
                necessary: true,
                analytics,
                marketing: false,
            })
        }),
    }
}

describe('analytics utilities (SDG-09 strict consent & PII protection)', () => {
    beforeEach(() => {
        vi.restoreAllMocks()
        delete (globalThis as unknown as { window?: unknown }).window
    })

    it('returns null when GA/GTM environment variables are not set', () => {
        expect(getGoogleAnalyticsId()).toBeNull()
        expect(getGoogleTagManagerId()).toBeNull()
    })

    it('suppresses all tracking when consent record is missing (default opt-out until consented)', () => {
        const mockGtag = vi.fn()
        const mockDataLayer: Array<Record<string, unknown>> = []

        ;(globalThis as unknown as { window: unknown }).window = {
            gtag: mockGtag,
            dataLayer: mockDataLayer,
            location: { pathname: '/en/contact' },
            localStorage: { getItem: vi.fn(() => null) },
        }

        expect(isAnalyticsPermitted()).toBe(false)
        trackLeadConversion({ topic: 'System Modernization' })
        trackWhatsAppClick({ topic: 'System Modernization' })
        trackServiceView({ pageGroup: 'services', locale: 'en' })

        expect(mockGtag).not.toHaveBeenCalled()
        expect(mockDataLayer).toHaveLength(0)
    })

    it('suppresses tracking when visitor explicitly declines analytics consent', () => {
        const mockGtag = vi.fn()
        const mockDataLayer: Array<Record<string, unknown>> = []

        ;(globalThis as unknown as { window: unknown }).window = {
            gtag: mockGtag,
            dataLayer: mockDataLayer,
            location: { pathname: '/en/assessment' },
            localStorage: createConsentedStorage(false),
        }

        trackLeadConversion({ topic: 'System Health Assessment' })
        trackPartnerApplication({ locale: 'en', partnerType: 'referral' })

        expect(mockGtag).not.toHaveBeenCalled()
        expect(mockDataLayer).toHaveLength(0)
    })

    it('dispatches generate_lead with sanitized path and never emits raw company/email PII when consented', () => {
        const mockGtag = vi.fn()
        const mockDataLayer: Array<Record<string, unknown>> = []

        ;(globalThis as unknown as { window: unknown }).window = {
            gtag: mockGtag,
            dataLayer: mockDataLayer,
            location: { pathname: '/id/services/integrasi-sistem' },
            localStorage: createConsentedStorage(true),
        }

        trackLeadConversion({
            topic: 'Otomatisasi & Integrasi Data',
            service: 'integrasi-sistem',
            sourceUrl: '/id/services/integrasi-sistem?email=ceo@secret.com&token=123',
            company: 'PT Logistik Maju',
            locale: 'id',
            leadCategory: 'consultation',
        })

        expect(mockGtag).toHaveBeenCalledWith(
            'event',
            'generate_lead',
            expect.objectContaining({
                event: 'generate_lead',
                lead_category: 'consultation',
                topic: 'Otomatisasi & Integrasi Data',
                service: 'integrasi-sistem',
                source_url: '/id/services/integrasi-sistem',
                has_company: true,
            }),
        )
        expect(JSON.stringify(mockDataLayer[0])).not.toContain('PT Logistik Maju')
        expect(JSON.stringify(mockDataLayer[0])).not.toContain('ceo@secret.com')
    })

    it('dispatches partner_application separately from generate_lead and tracks full funnel events', () => {
        const mockGtag = vi.fn()
        const mockDataLayer: Array<Record<string, unknown>> = []

        ;(globalThis as unknown as { window: unknown }).window = {
            gtag: mockGtag,
            dataLayer: mockDataLayer,
            location: { pathname: '/en/partners/apply' },
            localStorage: createConsentedStorage(true),
        }

        trackPartnerApplication({ locale: 'en', partnerType: 'business_development' })
        trackWhatsAppClick({ topic: 'Consultation', ctaId: 'hero_wa', pageGroup: 'home' })
        trackServiceView({ pageGroup: 'system-modernization', locale: 'en' })
        trackCaseStudyView({ caseSlug: 'dacar-by-undp', locale: 'en' })
        trackCtaClick({ ctaId: 'hero_discuss_system', pageGroup: 'home', locale: 'en' })
        trackAssessmentStart({ locale: 'en' })
        trackAssessmentComplete({ locale: 'en' })
        trackCalculatorComplete({ locale: 'en' })
        trackConsultationStart({ locale: 'en' })
        trackExperimentExposure({ experimentId: 'EXP-001', variantId: 'control' })

        const firedEvents = mockDataLayer.map((item) => item.event)
        expect(firedEvents).toEqual([
            'partner_application',
            'whatsapp_click',
            'service_view',
            'case_study_view',
            'cta_click',
            'assessment_start',
            'assessment_complete',
            'calculator_complete',
            'consultation_start',
            'experiment_exposure',
        ])
    })

    it('does not crash if window is undefined (SSR)', () => {
        expect(() => {
            trackLeadConversion({ topic: 'Test' })
            trackWhatsAppClick({ topic: 'Test' })
            trackPartnerApplication({ locale: 'en' })
        }).not.toThrow()
    })
})
