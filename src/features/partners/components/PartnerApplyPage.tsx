'use client'

import { useEffect, useState, useSyncExternalStore } from 'react'
import { AlertCircle, ArrowUpRight, CheckCircle2, MessageSquare, Send } from 'lucide-react'
import { useLocale, useTranslations } from 'next-intl'
import { Link } from '@/src/i18n/navigation'
import { captureSessionAttribution, getLeadAttributionSnapshot } from '@/lib/attribution'
import { buildWhatsAppUrl } from '@/lib/contact'
import { trackPartnerApplication, trackWhatsAppClick } from '@/lib/analytics'
import SubpageNav from '@/src/shared/ui/SubpageNav'

const PARTNER_TYPES = ['referral', 'business_development', 'sales', 'strategic'] as const
type PartnerType = (typeof PARTNER_TYPES)[number]

const EXPERIENCE_LEVELS = ['none', 'under_1', '1_3', '3_5', '5_10', 'over_10'] as const
const INDUSTRIES = ['manufacturing', 'logistics', 'finance', 'healthcare', 'retail', 'technology', 'other'] as const

const COUNTRIES = [
    { code: 'ID', label: 'Indonesia' },
    { code: 'SG', label: 'Singapore' },
    { code: 'MY', label: 'Malaysia' },
    { code: 'GB', label: 'United Kingdom' },
    { code: 'DE', label: 'Germany' },
    { code: 'NL', label: 'Netherlands' },
    { code: 'AU', label: 'Australia' },
    { code: 'US', label: 'United States' },
    { code: 'OTHER', label: 'Other / International' },
] as const

function resolveInitialType(param: string | null): PartnerType {
    if (param && (PARTNER_TYPES as readonly string[]).includes(param)) {
        return param as PartnerType
    }
    return 'business_development'
}

function subscribeLocationSearch(onStoreChange: () => void): () => void {
    if (typeof window === 'undefined') return () => {}
    window.addEventListener('popstate', onStoreChange)
    return () => window.removeEventListener('popstate', onStoreChange)
}

function getLocationSearchSnapshot(): string {
    return typeof window !== 'undefined' ? window.location.search : ''
}

function getServerSearchSnapshot(): string {
    return ''
}

export default function PartnerApplyPage() {
    const t = useTranslations('partnerApplyPage')
    const locale = useLocale()
    const searchString = useSyncExternalStore(
        subscribeLocationSearch,
        getLocationSearchSnapshot,
        getServerSearchSnapshot,
    )

    const [fullName, setFullName] = useState('')
    const [email, setEmail] = useState('')
    const [phone, setPhone] = useState('')
    const [country, setCountry] = useState('ID')
    const [targetMarket, setTargetMarket] = useState('')
    const [linkedinUrl, setLinkedinUrl] = useState('')
    const [alternativeProfile, setAlternativeProfile] = useState('')
    const [affiliation, setAffiliation] = useState('')
    const [customPartnerType, setCustomPartnerType] = useState<PartnerType | null>(null)

    useEffect(() => {
        captureSessionAttribution()
    }, [])

    const urlType = new URLSearchParams(searchString).get('type')
    const partnerType: PartnerType = customPartnerType ?? resolveInitialType(urlType)
    const [experience, setExperience] = useState<(typeof EXPERIENCE_LEVELS)[number]>('3_5')
    const [selectedIndustries, setSelectedIndustries] = useState<string[]>(['manufacturing'])
    const [summary, setSummary] = useState('')
    const [privacyAcknowledged, setPrivacyAcknowledged] = useState(false)
    const [marketingOptIn, setMarketingOptIn] = useState(false)
    const [hp, setHp] = useState('')

    const [submitting, setSubmitting] = useState(false)
    const [submitted, setSubmitted] = useState(false)
    const [errorMessage, setErrorMessage] = useState<string | null>(null)

    const toggleIndustry = (ind: string) => {
        setSelectedIndustries((prev) =>
            prev.includes(ind) ? prev.filter((item) => item !== ind) : [...prev, ind],
        )
    }

    const handleSubmit = async (event: React.FormEvent) => {
        event.preventDefault()
        setErrorMessage(null)

        if (!fullName.trim() || !email.trim() || !targetMarket.trim()) {
            setErrorMessage(t('errors.required'))
            return
        }
        if (!linkedinUrl.trim() && !alternativeProfile.trim()) {
            setErrorMessage(t('errors.profileEvidence'))
            return
        }
        if (selectedIndustries.length === 0) {
            setErrorMessage(t('errors.industries'))
            return
        }
        if (summary.trim().length < 30) {
            setErrorMessage(t('errors.summaryLength'))
            return
        }
        if (!privacyAcknowledged) {
            setErrorMessage(t('errors.privacy'))
            return
        }

        setSubmitting(true)
        try {
            const structuredMessage = [
                `Partnership Model: ${t(`partnerTypes.${partnerType}`)}`,
                `Country: ${country} | Target Market: ${targetMarket.trim()}`,
                phone.trim() ? `Phone / WhatsApp: ${phone.trim()}` : null,
                affiliation.trim() ? `Affiliation: ${affiliation.trim()}` : null,
                linkedinUrl.trim() ? `LinkedIn: ${linkedinUrl.trim()}` : null,
                alternativeProfile.trim() ? `Other Profile: ${alternativeProfile.trim()}` : null,
                `B2B Experience: ${t(`experienceLevels.${experience}`)}`,
                `Industries: ${selectedIndustries.join(', ')}`,
                '',
                summary.trim(),
            ]
                .filter((line): line is string => line !== null)
                .join('\n')

            const response = await fetch('/api/inquiries', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    name: fullName.trim(),
                    email: email.trim(),
                    company: affiliation.trim() || `Independent (${country})`,
                    topic: `Business Partner Application — ${partnerType}`,
                    message: structuredMessage,
                    sourceUrl: typeof window !== 'undefined' ? window.location.pathname : '/partners/apply',
                    leadCategory: 'partner_application',
                    attribution: getLeadAttributionSnapshot(),
                    hp,
                    marketingConsent: marketingOptIn,
                }),
            })

            const data = await response.json().catch(() => ({}))
            if (!response.ok || !data.success) {
                throw new Error(data.error || t('errors.generic'))
            }

            trackPartnerApplication({
                formId: 'partner_apply_form',
                locale,
                partnerType,
            })
            setSubmitted(true)
        } catch (err) {
            setErrorMessage(err instanceof Error ? err.message : t('errors.generic'))
        } finally {
            setSubmitting(false)
        }
    }

    return (
        <div className="min-h-screen bg-navy text-cream">
            <SubpageNav
                backLabel={t('navBack')}
                backHref="/partners/business"
                titleLabel={t('navTitle')}
            />

            <section className="border-b border-gold/15 pt-16 pb-12 md:pt-24">
                <div className="container-main">
                    <div className="mb-6 flex items-center gap-4">
                        <span className="flex items-center gap-2 text-[0.65rem] font-extrabold tracking-[0.3em] text-gold uppercase">
                            <span className="h-0.5 w-4 bg-gold" aria-hidden="true" />
                            {t('eyebrow')}
                        </span>
                        <div className="h-px flex-1 bg-gradient-to-r from-gold/40 to-transparent" />
                    </div>
                    <div className="max-w-3xl">
                        <h1 className="mb-4 text-[clamp(2rem,4vw,3.1rem)] leading-[1.1] font-black text-cream">
                            {t('heading')}
                        </h1>
                        <p className="text-sm leading-relaxed font-light text-cream/80 sm:text-base">
                            {t('intro')}
                        </p>
                    </div>
                </div>
            </section>

            <section className="py-14 md:py-20">
                <div className="container-main">
                    <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
                        <div className="lg:col-span-8">
                            {submitted ? (
                                <div
                                    role="status"
                                    aria-live="polite"
                                    className="border border-emerald-400/40 bg-emerald-500/10 p-7 sm:p-9"
                                >
                                    <div className="mb-3 flex items-center gap-2.5 text-emerald-300">
                                        <CheckCircle2 size={20} aria-hidden="true" />
                                        <h2 className="text-lg font-black uppercase">
                                            {t('success.title')}
                                        </h2>
                                    </div>
                                    <p className="mb-6 text-sm leading-relaxed text-cream/85">
                                        {t('success.body')}
                                    </p>
                                    <Link
                                        href="/partners/business"
                                        className="inline-flex min-h-[44px] items-center gap-2 border border-gold/40 px-5 py-2.5 text-xs font-bold tracking-[0.15em] text-gold uppercase no-underline transition-colors hover:border-gold hover:bg-gold/10"
                                    >
                                        <span>{t('success.backCta')}</span>
                                        <ArrowUpRight size={14} aria-hidden="true" />
                                    </Link>
                                </div>
                            ) : (
                                <form
                                    onSubmit={handleSubmit}
                                    noValidate
                                    className="space-y-6 border border-gold/20 bg-[#0E1E30] p-6 sm:p-8"
                                >
                                    {/* Anti-spam honeypot */}
                                    <input
                                        type="text"
                                        name="hp"
                                        value={hp}
                                        onChange={(e) => setHp(e.target.value)}
                                        tabIndex={-1}
                                        autoComplete="off"
                                        className="hidden"
                                        aria-hidden="true"
                                    />

                                    {errorMessage && (
                                        <div
                                            role="alert"
                                            aria-live="assertive"
                                            className="flex items-start gap-2.5 border border-red-400/40 bg-red-500/10 p-4 text-xs text-red-200"
                                        >
                                            <AlertCircle size={16} className="mt-0.5 flex-shrink-0" aria-hidden="true" />
                                            <span>{errorMessage}</span>
                                        </div>
                                    )}

                                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                                        <div>
                                            <label htmlFor="bpp-name" className="mb-1.5 block text-xs font-bold text-cream">
                                                {t('fields.fullName')} *
                                            </label>
                                            <input
                                                id="bpp-name"
                                                type="text"
                                                required
                                                autoComplete="name"
                                                maxLength={150}
                                                value={fullName}
                                                onChange={(e) => setFullName(e.target.value)}
                                                className="w-full border border-cream/20 bg-navy px-4 py-3 text-sm text-cream outline-none focus:border-gold"
                                            />
                                        </div>

                                        <div>
                                            <label htmlFor="bpp-email" className="mb-1.5 block text-xs font-bold text-cream">
                                                {t('fields.email')} *
                                            </label>
                                            <input
                                                id="bpp-email"
                                                type="email"
                                                required
                                                autoComplete="email"
                                                maxLength={254}
                                                value={email}
                                                onChange={(e) => setEmail(e.target.value)}
                                                className="w-full border border-cream/20 bg-navy px-4 py-3 text-sm text-cream outline-none focus:border-gold"
                                            />
                                        </div>

                                        <div>
                                            <label htmlFor="bpp-phone" className="mb-1.5 block text-xs font-bold text-cream">
                                                {t('fields.phone')}
                                            </label>
                                            <input
                                                id="bpp-phone"
                                                type="tel"
                                                autoComplete="tel"
                                                maxLength={32}
                                                value={phone}
                                                onChange={(e) => setPhone(e.target.value)}
                                                className="w-full border border-cream/20 bg-navy px-4 py-3 text-sm text-cream outline-none focus:border-gold"
                                            />
                                        </div>

                                        <div>
                                            <label htmlFor="bpp-country" className="mb-1.5 block text-xs font-bold text-cream">
                                                {t('fields.country')} *
                                            </label>
                                            <select
                                                id="bpp-country"
                                                value={country}
                                                onChange={(e) => setCountry(e.target.value)}
                                                className="w-full border border-cream/20 bg-navy px-4 py-3 text-sm text-cream outline-none focus:border-gold"
                                            >
                                                {COUNTRIES.map((c) => (
                                                    <option key={c.code} value={c.code}>
                                                        {c.label}
                                                    </option>
                                                ))}
                                            </select>
                                        </div>

                                        <div>
                                            <label htmlFor="bpp-market" className="mb-1.5 block text-xs font-bold text-cream">
                                                {t('fields.targetMarket')} *
                                            </label>
                                            <input
                                                id="bpp-market"
                                                type="text"
                                                required
                                                maxLength={150}
                                                placeholder={t('fields.targetMarketPlaceholder')}
                                                value={targetMarket}
                                                onChange={(e) => setTargetMarket(e.target.value)}
                                                className="w-full border border-cream/20 bg-navy px-4 py-3 text-sm text-cream outline-none focus:border-gold"
                                            />
                                        </div>

                                        <div>
                                            <label htmlFor="bpp-affiliation" className="mb-1.5 block text-xs font-bold text-cream">
                                                {t('fields.affiliation')}
                                            </label>
                                            <input
                                                id="bpp-affiliation"
                                                type="text"
                                                autoComplete="organization"
                                                maxLength={150}
                                                value={affiliation}
                                                onChange={(e) => setAffiliation(e.target.value)}
                                                className="w-full border border-cream/20 bg-navy px-4 py-3 text-sm text-cream outline-none focus:border-gold"
                                            />
                                        </div>
                                    </div>

                                    {/* Conditional Profile Evidence */}
                                    <div className="space-y-4 border border-gold/15 bg-navy/60 p-4">
                                        <p className="text-xs font-semibold text-gold">
                                            {t('fields.profileEvidenceHint')}
                                        </p>
                                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                            <div>
                                                <label htmlFor="bpp-linkedin" className="mb-1.5 block text-xs font-bold text-cream">
                                                    {t('fields.linkedinUrl')}
                                                </label>
                                                <input
                                                    id="bpp-linkedin"
                                                    type="url"
                                                    maxLength={500}
                                                    placeholder="https://www.linkedin.com/in/..."
                                                    value={linkedinUrl}
                                                    onChange={(e) => setLinkedinUrl(e.target.value)}
                                                    className="w-full border border-cream/20 bg-navy px-4 py-3 text-sm text-cream outline-none focus:border-gold"
                                                />
                                            </div>
                                            <div>
                                                <label htmlFor="bpp-alt-profile" className="mb-1.5 block text-xs font-bold text-cream">
                                                    {t('fields.alternativeProfile')}
                                                </label>
                                                <input
                                                    id="bpp-alt-profile"
                                                    type="text"
                                                    maxLength={500}
                                                    value={alternativeProfile}
                                                    onChange={(e) => setAlternativeProfile(e.target.value)}
                                                    className="w-full border border-cream/20 bg-navy px-4 py-3 text-sm text-cream outline-none focus:border-gold"
                                                />
                                            </div>
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                                        <div>
                                            <label htmlFor="bpp-type" className="mb-1.5 block text-xs font-bold text-cream">
                                                {t('fields.partnerType')} *
                                            </label>
                                            <select
                                                id="bpp-type"
                                                value={partnerType}
                                                onChange={(e) => setCustomPartnerType(e.target.value as PartnerType)}
                                                className="w-full border border-cream/20 bg-navy px-4 py-3 text-sm text-cream outline-none focus:border-gold"
                                            >
                                                {PARTNER_TYPES.map((typeKey) => (
                                                    <option key={typeKey} value={typeKey}>
                                                        {t(`partnerTypes.${typeKey}`)}
                                                    </option>
                                                ))}
                                            </select>
                                        </div>

                                        <div>
                                            <label htmlFor="bpp-exp" className="mb-1.5 block text-xs font-bold text-cream">
                                                {t('fields.experience')} *
                                            </label>
                                            <select
                                                id="bpp-exp"
                                                value={experience}
                                                onChange={(e) =>
                                                    setExperience(e.target.value as (typeof EXPERIENCE_LEVELS)[number])
                                                }
                                                className="w-full border border-cream/20 bg-navy px-4 py-3 text-sm text-cream outline-none focus:border-gold"
                                            >
                                                {EXPERIENCE_LEVELS.map((expKey) => (
                                                    <option key={expKey} value={expKey}>
                                                        {t(`experienceLevels.${expKey}`)}
                                                    </option>
                                                ))}
                                            </select>
                                        </div>
                                    </div>

                                    {/* Industries Multi-Select */}
                                    <fieldset>
                                        <legend className="mb-2.5 text-xs font-bold text-cream">
                                            {t('fields.industries')} *
                                        </legend>
                                        <div className="flex flex-wrap gap-2">
                                            {INDUSTRIES.map((ind) => {
                                                const active = selectedIndustries.includes(ind)
                                                return (
                                                    <button
                                                        key={ind}
                                                        type="button"
                                                        onClick={() => toggleIndustry(ind)}
                                                        aria-pressed={active}
                                                        className={`min-h-[40px] cursor-pointer border px-3.5 py-2 text-xs font-semibold transition-colors ${
                                                            active
                                                                ? 'border-gold bg-gold/15 text-gold'
                                                                : 'border-cream/20 bg-navy text-cream/80 hover:border-gold/50'
                                                        }`}
                                                    >
                                                        {t(`industryOptions.${ind}`)}
                                                    </button>
                                                )
                                            })}
                                        </div>
                                    </fieldset>

                                    <div>
                                        <label htmlFor="bpp-summary" className="mb-1.5 block text-xs font-bold text-cream">
                                            {t('fields.summary')} *
                                        </label>
                                        <p className="mb-2 text-[0.72rem] text-cream/75">
                                            {t('fields.summaryWarning')}
                                        </p>
                                        <textarea
                                            id="bpp-summary"
                                            required
                                            rows={4}
                                            minLength={30}
                                            maxLength={2000}
                                            value={summary}
                                            onChange={(e) => setSummary(e.target.value)}
                                            className="w-full border border-cream/20 bg-navy px-4 py-3 text-sm text-cream outline-none focus:border-gold"
                                        />
                                    </div>

                                    {/* Privacy Acknowledgement + Optional Marketing Opt-in */}
                                    <div className="space-y-3 border border-cream/15 bg-navy/70 p-4 text-xs text-cream/85">
                                        <label className="flex cursor-pointer items-start gap-2.5">
                                            <input
                                                type="checkbox"
                                                checked={privacyAcknowledged}
                                                onChange={(e) => setPrivacyAcknowledged(e.target.checked)}
                                                className="mt-0.5 h-4 w-4 accent-[#DBC977]"
                                            />
                                            <span className="leading-relaxed">
                                                {t('fields.privacyPrefix')}{' '}
                                                <Link
                                                    href="/privacy-policy"
                                                    className="font-semibold text-gold underline underline-offset-2"
                                                >
                                                    {t('fields.privacyLink')}
                                                </Link>
                                                . *
                                            </span>
                                        </label>

                                        <label className="flex cursor-pointer items-start gap-2.5">
                                            <input
                                                type="checkbox"
                                                checked={marketingOptIn}
                                                onChange={(e) => setMarketingOptIn(e.target.checked)}
                                                className="mt-0.5 h-4 w-4 accent-[#DBC977]"
                                            />
                                            <span className="leading-relaxed text-cream/80">
                                                {t('fields.marketingOptIn')}
                                            </span>
                                        </label>
                                    </div>

                                    <button
                                        type="submit"
                                        disabled={submitting}
                                        className="inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2 bg-gold px-6 py-3.5 text-xs font-extrabold tracking-[0.16em] text-navy uppercase transition-colors hover:bg-[#e5d68a] disabled:opacity-60"
                                    >
                                        <Send size={14} aria-hidden="true" />
                                        <span>{submitting ? t('actions.submitting') : t('actions.submit')}</span>
                                    </button>
                                </form>
                            )}
                        </div>

                        {/* Sidebar: WhatsApp Consultation Alternative */}
                        <aside className="lg:col-span-4">
                            <div className="sticky top-24 space-y-5">
                                <div className="border border-gold/25 bg-[#081320] p-6">
                                    <div className="mb-2 text-[0.65rem] font-extrabold tracking-[0.2em] text-gold uppercase">
                                        {t('sidebar.eyebrow')}
                                    </div>
                                    <h2 className="mb-2 text-lg font-black text-cream">
                                        {t('sidebar.title')}
                                    </h2>
                                    <p className="mb-5 text-xs leading-relaxed font-light text-cream/80">
                                        {t('sidebar.desc')}
                                    </p>
                                    <a
                                        href={buildWhatsAppUrl(t('sidebar.whatsappMessage'))}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        onClick={() =>
                                            trackWhatsAppClick({
                                                topic: 'Business Partner Program',
                                                service: partnerType,
                                                sourceUrl: '/partners/apply',
                                            })
                                        }
                                        className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 border border-gold/35 px-5 py-3 text-xs font-bold tracking-[0.15em] text-gold uppercase no-underline transition-colors hover:border-gold hover:bg-gold/10"
                                    >
                                        <MessageSquare size={14} aria-hidden="true" />
                                        <span>{t('sidebar.whatsappCta')}</span>
                                        <ArrowUpRight size={13} aria-hidden="true" />
                                    </a>
                                </div>
                            </div>
                        </aside>
                    </div>
                </div>
            </section>
        </div>
    )
}
