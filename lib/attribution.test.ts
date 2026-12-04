import { beforeEach, describe, expect, it } from 'vitest'
import {
    ATTRIBUTION_STORAGE_KEY,
    captureSessionAttribution,
    getLeadAttributionSnapshot,
    sanitizeAnalyticsPath,
} from './attribution'

describe('attribution utilities (SDG-09 & SDG-10)', () => {
    beforeEach(() => {
        delete (globalThis as unknown as { window?: unknown }).window
        delete (globalThis as unknown as { document?: unknown }).document
    })

    it('strips query parameters and hashes from analytics paths', () => {
        expect(sanitizeAnalyticsPath('/en/contact?email=user@corp.com#form')).toBe('/en/contact')
        expect(sanitizeAnalyticsPath('https://sundawa.net/id/services?utm_source=linkedin')).toBe(
            '/id/services',
        )
    })

    it('captures first-touch and updates last non-direct touch while redacting PII', () => {
        const store = new Map<string, string>()
        const sessionStorageMock = {
            getItem: (k: string) => store.get(k) ?? null,
            setItem: (k: string, v: string) => {
                store.set(k, v)
            },
        }

        ;(globalThis as unknown as { document: unknown }).document = {
            referrer: 'https://www.linkedin.com/feed/?secret=token',
        }
        ;(globalThis as unknown as { window: unknown }).window = {
            location: {
                hostname: 'sundawa.net',
                pathname: '/en/services/system-modernization',
                search: '?utm_source=linkedin&utm_medium=social&utm_term=john@doe.com',
            },
            sessionStorage: sessionStorageMock,
        }

        const first = captureSessionAttribution()
        expect(first.firstTouch?.utmSource).toBe('linkedin')
        expect(first.firstTouch?.utmTerm).toBe('[REDACTED_PII]')
        expect(first.firstTouch?.referrer).toBe('https://www.linkedin.com/feed/')
        expect(first.firstTouch?.landingPage).toBe('/en/services/system-modernization')

        // Direct internal navigation should preserve firstTouch and non-direct lastTouch
        ;(globalThis as unknown as { document: unknown }).document = {
            referrer: 'https://sundawa.net/en/services/system-modernization',
        }
        ;(globalThis as unknown as { window: unknown }).window = {
            location: {
                hostname: 'sundawa.net',
                pathname: '/en/contact',
                search: '',
            },
            sessionStorage: sessionStorageMock,
        }

        const second = captureSessionAttribution()
        expect(second.firstTouch?.landingPage).toBe('/en/services/system-modernization')
        expect(second.lastTouch?.utmSource).toBe('linkedin')
        expect(getLeadAttributionSnapshot().firstTouch?.utmSource).toBe('linkedin')
        expect(store.has(ATTRIBUTION_STORAGE_KEY)).toBe(true)
    })
})
