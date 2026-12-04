export interface TouchAttribution {
    utmSource: string | null
    utmMedium: string | null
    utmCampaign: string | null
    utmContent: string | null
    utmTerm: string | null
    referrer: string | null
    landingPage: string | null
    capturedAt: string
}

export interface AttributionSnapshot {
    firstTouch: TouchAttribution | null
    lastTouch: TouchAttribution | null
}

export const ATTRIBUTION_STORAGE_KEY = 'sundawa_lead_attribution_v1'

const MAX_PARAM_LENGTH = 120

function cleanParam(value: string | null | undefined): string | null {
    if (!value) return null
    const trimmed = value.trim()
    if (!trimmed) return null
    // Redact anything resembling an email address or phone PII in URL params (SDG-09)
    if (trimmed.includes('@') || /\+?\d[\d\s()-]{7,}/.test(trimmed)) {
        return '[REDACTED_PII]'
    }
    return trimmed.slice(0, MAX_PARAM_LENGTH)
}

/**
 * Strips query strings, hashes, and potential PII from paths sent to analytics or logs.
 */
export function sanitizeAnalyticsPath(rawPathOrUrl: string | null | undefined): string {
    if (!rawPathOrUrl) return '/'
    try {
        if (rawPathOrUrl.startsWith('http://') || rawPathOrUrl.startsWith('https://')) {
            const parsed = new URL(rawPathOrUrl)
            return parsed.pathname || '/'
        }
        const withoutHash = rawPathOrUrl.split('#')[0] ?? '/'
        const pathname = withoutHash.split('?')[0] ?? '/'
        return pathname.startsWith('/') ? pathname : `/${pathname}`
    } catch {
        return '/'
    }
}

function sanitizeReferrer(rawReferrer: string | null | undefined): string | null {
    if (!rawReferrer) return null
    try {
        const parsed = new URL(rawReferrer)
        // Never record query parameters from referrers (prevents token/email leakage)
        if (typeof window !== 'undefined' && parsed.hostname === window.location.hostname) {
            return null
        }
        return `${parsed.origin}${parsed.pathname}`.slice(0, 200)
    } catch {
        return null
    }
}

function parseStoredSnapshot(raw: string | null): AttributionSnapshot {
    if (!raw) return { firstTouch: null, lastTouch: null }
    try {
        const parsed = JSON.parse(raw) as Partial<AttributionSnapshot>
        return {
            firstTouch: parsed.firstTouch ?? null,
            lastTouch: parsed.lastTouch ?? null,
        }
    } catch {
        return { firstTouch: null, lastTouch: null }
    }
}

/**
 * Captures first-known and last-eligible non-direct touch in ephemeral sessionStorage (SDG-10).
 * Does not set persistent tracking cookies and strips PII from URLs/referrers.
 */
export function captureSessionAttribution(): AttributionSnapshot {
    if (typeof window === 'undefined') {
        return { firstTouch: null, lastTouch: null }
    }

    try {
        const params = new URLSearchParams(window.location.search)
        const utmSource = cleanParam(params.get('utm_source'))
        const utmMedium = cleanParam(params.get('utm_medium'))
        const utmCampaign = cleanParam(params.get('utm_campaign'))
        const utmContent = cleanParam(params.get('utm_content'))
        const utmTerm = cleanParam(params.get('utm_term'))
        const referrer = sanitizeReferrer(typeof document !== 'undefined' ? document.referrer : null)
        const landingPage = sanitizeAnalyticsPath(window.location.pathname)

        const existing =
            'sessionStorage' in window && window.sessionStorage
                ? parseStoredSnapshot(window.sessionStorage.getItem(ATTRIBUTION_STORAGE_KEY))
                : { firstTouch: null, lastTouch: null }

        const hasNonDirectSignal = Boolean(
            utmSource || utmMedium || utmCampaign || utmContent || utmTerm || referrer,
        )

        const currentTouch: TouchAttribution = {
            utmSource,
            utmMedium,
            utmCampaign,
            utmContent,
            utmTerm,
            referrer,
            landingPage,
            capturedAt: new Date().toISOString(),
        }

        const nextSnapshot: AttributionSnapshot = {
            firstTouch: existing.firstTouch ?? currentTouch,
            lastTouch: hasNonDirectSignal
                ? currentTouch
                : (existing.lastTouch ?? currentTouch),
        }

        if ('sessionStorage' in window && window.sessionStorage) {
            window.sessionStorage.setItem(ATTRIBUTION_STORAGE_KEY, JSON.stringify(nextSnapshot))
        }

        return nextSnapshot
    } catch {
        return { firstTouch: null, lastTouch: null }
    }
}

export function getLeadAttributionSnapshot(): AttributionSnapshot {
    if (typeof window === 'undefined') {
        return { firstTouch: null, lastTouch: null }
    }
    try {
        if ('sessionStorage' in window && window.sessionStorage) {
            const raw = window.sessionStorage.getItem(ATTRIBUTION_STORAGE_KEY)
            if (raw) return parseStoredSnapshot(raw)
        }
        return captureSessionAttribution()
    } catch {
        return { firstTouch: null, lastTouch: null }
    }
}
