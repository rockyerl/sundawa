import { COOKIE_CONSENT_STORAGE_KEY, parseConsentRecord } from '@/src/features/legal/consent'
import { sanitizeAnalyticsPath } from './attribution'

export function getGoogleAnalyticsId(): string | null {
    return process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || null
}

export function getGoogleTagManagerId(): string | null {
    return process.env.NEXT_PUBLIC_GTM_ID || null
}

export type LeadCategory =
    | 'consultation'
    | 'product_demo'
    | 'assessment'
    | 'calculator'
    | 'outsource'
    | 'general'

export interface LeadConversionParams {
    topic: string
    service?: string | null
    sourceUrl?: string | null
    company?: string | null
    formId?: string
    locale?: string
    leadCategory?: LeadCategory
    currency?: string
    value?: number
}

function cleanToken(value: string | null | undefined, fallback = 'unknown'): string {
    if (!value) return fallback
    const trimmed = value.trim()
    if (!trimmed) return fallback
    // SDG-09: Never emit email addresses or phone numbers into GA4 parameters
    if (trimmed.includes('@') || /\+?\d[\d\s()-]{7,}/.test(trimmed)) {
        return 'redacted'
    }
    return trimmed.slice(0, 80)
}

/**
 * SDG-09 & CookieConsentManager strict opt-in check:
 * When browser localStorage is available, analytics events are permitted ONLY
 * when the visitor has explicitly granted `analytics: true`.
 */
export function isAnalyticsPermitted(): boolean {
    if (typeof window === 'undefined') return false
    if (!('localStorage' in window) || !window.localStorage) {
        return false
    }
    try {
        const stored = parseConsentRecord(window.localStorage.getItem(COOKIE_CONSENT_STORAGE_KEY))
        return stored !== null && stored.analytics === true
    } catch {
        return false
    }
}

function dispatchAnalyticsEvent(eventName: string, params: Record<string, unknown>): void {
    if (!isAnalyticsPermitted()) return

    const payload = {
        event: eventName,
        ...params,
    }

    const win = window as unknown as {
        gtag?: (...args: unknown[]) => void
        dataLayer?: Array<Record<string, unknown>>
    }

    if (typeof win.gtag === 'function') {
        win.gtag('event', eventName, payload)
    }

    if (Array.isArray(win.dataLayer)) {
        win.dataLayer.push(payload)
    }

    if (process.env.NODE_ENV !== 'production') {
        console.log(`[Analytics] ${eventName} tracked:`, payload)
    }
}

/**
 * Fires the standard GA4 `generate_lead` key event ONLY after durable server acceptance (AC-04-02).
 * Strictly PII-free: never sends name, email, phone, company name, or free-text message (SDG-09).
 */
export function trackLeadConversion(params: LeadConversionParams): void {
    const safePath = sanitizeAnalyticsPath(
        params.sourceUrl || (typeof window !== 'undefined' ? window.location.pathname : '/'),
    )

    dispatchAnalyticsEvent('generate_lead', {
        event_category: 'lead',
        event_label: cleanToken(params.topic, 'consultation'),
        form_id: cleanToken(params.formId, 'consultation_form'),
        locale: cleanToken(params.locale, 'id'),
        lead_category: params.leadCategory || 'consultation',
        topic: cleanToken(params.topic, 'consultation'),
        service: cleanToken(params.service, 'general'),
        source_url: safePath,
        has_company: Boolean(params.company && params.company.trim()),
        currency: cleanToken(params.currency, 'IDR'),
        value: params.value ?? 1,
    })
}

/**
 * Fires `partner_application` as a separate key event from client sales leads (SDG-04, analytics-tracking-plan.csv).
 */
export function trackPartnerApplication(params: {
    formId?: string
    locale?: string
    partnerType?: string
}): void {
    dispatchAnalyticsEvent('partner_application', {
        event_category: 'partnership',
        form_id: cleanToken(params.formId, 'partner_apply_form'),
        locale: cleanToken(params.locale, 'id'),
        partner_type: cleanToken(params.partnerType, 'business_development'),
    })
}

/**
 * Fires `whatsapp_click` interaction event (not counted as a qualified lead until Sales verifies, SDG-04).
 */
export function trackWhatsAppClick(params: {
    topic: string
    service?: string | null
    sourceUrl?: string | null
    ctaId?: string
    pageGroup?: string
}): void {
    const safePath = sanitizeAnalyticsPath(
        params.sourceUrl || (typeof window !== 'undefined' ? window.location.pathname : '/'),
    )

    dispatchAnalyticsEvent('whatsapp_click', {
        event_category: 'engagement',
        event_label: cleanToken(params.topic, 'whatsapp'),
        cta_id: cleanToken(params.ctaId, 'whatsapp_cta'),
        page_group: cleanToken(params.pageGroup, safePath),
        topic: cleanToken(params.topic, 'whatsapp'),
        service: cleanToken(params.service, 'general'),
        source_url: safePath,
    })
}

export function trackServiceView(params: { pageGroup: string; locale: string }): void {
    dispatchAnalyticsEvent('service_view', {
        page_group: cleanToken(params.pageGroup, 'services'),
        locale: cleanToken(params.locale, 'id'),
    })
}

export function trackCaseStudyView(params: { caseSlug: string; locale: string }): void {
    dispatchAnalyticsEvent('case_study_view', {
        case_slug: cleanToken(params.caseSlug, 'case_study'),
        locale: cleanToken(params.locale, 'id'),
    })
}

export function trackCtaClick(params: {
    ctaId: string
    pageGroup: string
    locale: string
}): void {
    dispatchAnalyticsEvent('cta_click', {
        cta_id: cleanToken(params.ctaId, 'cta'),
        page_group: cleanToken(params.pageGroup, 'general'),
        locale: cleanToken(params.locale, 'id'),
    })
}

export function trackAssessmentStart(params: { toolId?: string; locale: string }): void {
    dispatchAnalyticsEvent('assessment_start', {
        tool_id: cleanToken(params.toolId, 'system_health_assessment'),
        locale: cleanToken(params.locale, 'id'),
    })
}

export function trackAssessmentComplete(params: { toolId?: string; locale: string }): void {
    dispatchAnalyticsEvent('assessment_complete', {
        tool_id: cleanToken(params.toolId, 'system_health_assessment'),
        locale: cleanToken(params.locale, 'id'),
    })
}

export function trackCalculatorComplete(params: { toolId?: string; locale: string }): void {
    dispatchAnalyticsEvent('calculator_complete', {
        tool_id: cleanToken(params.toolId, 'legacy_cost_calculator'),
        locale: cleanToken(params.locale, 'id'),
    })
}

export function trackConsultationStart(params: { formId?: string; locale: string }): void {
    dispatchAnalyticsEvent('consultation_start', {
        form_id: cleanToken(params.formId, 'contact_consultation_form'),
        locale: cleanToken(params.locale, 'id'),
    })
}

export function trackExperimentExposure(params: {
    experimentId: string
    variantId: string
}): void {
    dispatchAnalyticsEvent('experiment_exposure', {
        experiment_id: cleanToken(params.experimentId, 'unknown_exp'),
        variant_id: cleanToken(params.variantId, 'control'),
    })
}
