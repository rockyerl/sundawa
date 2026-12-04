'use client'

import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import {
    AlertCircle,
    ArrowUpRight,
    CheckCircle2,
    FileDown,
    Mail,
    MapPin,
    MessageSquare,
    Phone,
    RotateCcw,
    Send,
} from 'lucide-react'
import { useLocale, useTranslations } from 'next-intl'
import { Link } from '@/src/i18n/navigation'
import {
    captureSessionAttribution,
    getLeadAttributionSnapshot,
} from '@/lib/attribution'
import { buildMailtoUrl, buildWhatsAppUrl, COMPANY_CONTACT } from '@/lib/contact'
import {
    trackConsultationStart,
    trackLeadConversion,
    trackWhatsAppClick,
    type LeadCategory,
} from '@/lib/analytics'
import SubpageNav from '@/src/shared/ui/SubpageNav'

const SERVICE_TO_TOPIC_INDEX: Record<string, number> = {
    'modernisasi-sistem': 1,
    'system-modernization': 1,
    'otomatisasi-ai': 2,
    'workflow-automation-ai': 2,
    'integrasi-sistem': 2,
    'system-integration': 2,
    'platform-khusus': 0,
    'custom-platform': 0,
    'managed-engineering': 0,
    'desain-visual': 5,
    'visual-design': 5,
    outsource: 4,
}

function createIdempotencyKey(): string {
    if (typeof window !== 'undefined' && window.crypto?.randomUUID) {
        return window.crypto.randomUUID()
    }
    return `inq_${Date.now()}_${Math.random().toString(36).slice(2, 10)}`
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

export default function ContactPage() {
    const t = useTranslations('contactPage')
    const locale = useLocale()
    const topics = t.raw('topics') as string[]
    const roleOptions = t.raw('roleOptions') as string[]
    const timelineOptions = t.raw('timelineOptions') as string[]
    const budgetOptions = t.raw('budgetOptions') as string[]

    const searchString = useSyncExternalStore(
        subscribeLocationSearch,
        getLocationSearchSnapshot,
        getServerSearchSnapshot,
    )

    const [customTopic, setCustomTopic] = useState<string | null>(null)
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        company: '',
        role: '',
        timeline: '',
        budgetRange: '',
        message: '',
        hp: '',
    })
    const [marketingConsent, setMarketingConsent] = useState(false)
    const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle')
    const idempotencyKeyRef = useRef<string>('')
    const hasTrackedStartRef = useRef(false)

    useEffect(() => {
        captureSessionAttribution()
    }, [])

    const urlParams = new URLSearchParams(searchString)
    const serviceParam = urlParams.get('service')
    const rawUrlTopic = urlParams.get('topic')

    let resolvedUrlTopic: string | null = null
    if (rawUrlTopic) {
        resolvedUrlTopic =
            topics.find((item) => item.toLowerCase() === rawUrlTopic.toLowerCase()) ?? null
    }
    if (!resolvedUrlTopic && serviceParam) {
        const mappedIndex = SERVICE_TO_TOPIC_INDEX[serviceParam.toLowerCase()]
        if (mappedIndex !== undefined && topics[mappedIndex]) {
            resolvedUrlTopic = topics[mappedIndex]
        }
    }

    const selectedTopic = customTopic ?? resolvedUrlTopic ?? topics[0] ?? ''

    const markConsultationStarted = () => {
        if (!hasTrackedStartRef.current) {
            hasTrackedStartRef.current = true
            trackConsultationStart({
                formId: 'contact_consultation_form',
                locale,
            })
        }
    }

    const resolveLeadCategory = (): LeadCategory => {
        const lower = selectedTopic.toLowerCase()
        if (lower.includes('demo') || lower.includes('produk') || lower.includes('product')) {
            return 'product_demo'
        }
        if (lower.includes('outsource') || lower.includes('alih daya') || serviceParam === 'outsource') {
            return 'outsource'
        }
        return 'consultation'
    }

    const buildBriefText = () => {
        const lines = [
            `Halo ${COMPANY_CONTACT.shortName},`,
            selectedTopic ? `Topik: ${selectedTopic}` : '',
            `Nama: ${formData.name}`,
            `Email: ${formData.email}`,
            formData.company ? `Perusahaan/Instansi: ${formData.company}` : '',
            formData.role ? `Peran/Jabatan: ${formData.role}` : '',
            formData.timeline ? `Target Waktu: ${formData.timeline}` : '',
            formData.budgetRange ? `Skala/Anggaran: ${formData.budgetRange}` : '',
            '',
            formData.message,
        ].filter((line, index, arr) => line !== '' || (index > 0 && arr[index - 1] !== ''))
        return lines.join('\n')
    }

    const resolvedSourceUrl = serviceParam
        ? `/services/${serviceParam}`
        : typeof window !== 'undefined'
          ? window.location.pathname
          : '/contact'

    const handleSubmitDirect = async (e: React.FormEvent) => {
        e.preventDefault()
        setStatus('submitting')

        const leadCategory = resolveLeadCategory()
        const attribution = getLeadAttributionSnapshot()
        if (!idempotencyKeyRef.current) {
            idempotencyKeyRef.current = createIdempotencyKey()
        }

        try {
            const res = await fetch('/api/inquiries', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    name: formData.name,
                    email: formData.email,
                    company: formData.company,
                    role: formData.role || null,
                    timeline: formData.timeline || null,
                    budgetRange: formData.budgetRange || null,
                    topic: selectedTopic,
                    leadCategory,
                    message: formData.message,
                    hp: formData.hp,
                    marketingConsent,
                    idempotencyKey: idempotencyKeyRef.current,
                    attribution,
                    sourceUrl: resolvedSourceUrl,
                }),
            })

            if (res.ok) {
                setStatus('success')
                trackLeadConversion({
                    topic: selectedTopic,
                    service: serviceParam,
                    sourceUrl: resolvedSourceUrl,
                    company: formData.company,
                    formId: 'contact_consultation_form',
                    locale,
                    leadCategory,
                })
            } else {
                setStatus('error')
            }
        } catch {
            setStatus('error')
        }
    }

    const handleSubmitWhatsApp = () => {
        const waUrl = buildWhatsAppUrl(buildBriefText())
        trackWhatsAppClick({
            topic: selectedTopic,
            service: serviceParam,
            sourceUrl: resolvedSourceUrl,
            ctaId: 'contact_form_whatsapp',
            pageGroup: 'contact',
        })
        window.open(waUrl, '_blank', 'noopener,noreferrer')
    }

    const handleSendEmail = () => {
        const subject = selectedTopic
            ? `[${selectedTopic}] ${formData.company || formData.name || 'Konsultasi Sundawa'}`
            : 'Konsultasi Sundawa Teknologi'
        window.location.href = buildMailtoUrl(subject, buildBriefText())
    }

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
    ) => {
        markConsultationStarted()
        setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }))
    }

    const contactInfo = [
        {
            icon: Mail,
            label: t('emailLabel'),
            value: COMPANY_CONTACT.email,
            desc: t('emailDesc'),
            href: COMPANY_CONTACT.emailHref,
        },
        {
            icon: Phone,
            label: t('phoneLabel'),
            value: COMPANY_CONTACT.phoneDisplay,
            desc: t('phoneDesc'),
            href: COMPANY_CONTACT.telHref,
        },
        {
            icon: ArrowUpRight,
            label: t('linkedinLabel'),
            value: t('linkedinDesc'),
            desc: 'linkedin.com/company/sundawa-teknologi-indonesia',
            href: COMPANY_CONTACT.linkedinUrl,
        },
        {
            icon: MapPin,
            label: t('addressLabel'),
            value: t('addressValue'),
            desc: COMPANY_CONTACT.name,
            href: undefined,
        },
    ]

    return (
        <>
            <SubpageNav backLabel={t('navBack')} titleLabel={t('navTitle')} backHref="/" />

            <section className="py-14 md:py-20">
                <div className="container-main">
                    <div className="mb-12">
                        <div className="mb-4 flex items-center gap-2">
                            <div className="h-[2px] w-6 bg-gold" aria-hidden="true" />
                            <span className="text-xs font-extrabold tracking-[0.2em] text-gold uppercase">
                                {t('eyebrow')}
                            </span>
                        </div>
                        <h1 className="mb-4 text-[clamp(2rem,3.6vw,3rem)] leading-tight font-black text-cream">
                            {t('title')}
                        </h1>
                        <p className="max-w-2xl text-base leading-relaxed font-light text-cream/80">
                            {t('subtitle')}
                        </p>
                    </div>

                    <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
                        {/* Inquiry Brief Form */}
                        <div className="border border-gold/15 bg-gold/[0.02] p-6 sm:p-8 lg:col-span-7">
                            {status === 'success' ? (
                                <div className="border border-gold/40 bg-gold/[0.05] p-6 sm:p-8">
                                    <div className="mb-4 flex items-center gap-3 text-gold">
                                        <CheckCircle2 size={24} aria-hidden="true" className="flex-shrink-0" />
                                        <h2 className="text-base font-bold text-cream">{t('directSuccessTitle')}</h2>
                                    </div>
                                    <p className="mb-6 text-xs leading-relaxed text-cream/80 sm:text-sm">
                                        {t('directSuccessDesc')}
                                    </p>
                                    <div className="flex flex-col justify-between gap-4 border-t border-gold/20 pt-5 sm:flex-row sm:items-center">
                                        <div className="text-xs text-cream/65">
                                            <span>{t('directSuccessOrWa')}</span>{' '}
                                            <a
                                                href={buildWhatsAppUrl(buildBriefText())}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="ml-1 inline-flex items-center gap-1 font-bold text-[#25D366] underline hover:text-[#25D366]/80"
                                            >
                                                <MessageSquare size={13} aria-hidden="true" />
                                                <span>{t('directSuccessWaButton')}</span>
                                            </a>
                                        </div>
                                        <button
                                            type="button"
                                            onClick={() => {
                                                setStatus('idle')
                                                setCustomTopic(null)
                                                idempotencyKeyRef.current = ''
                                                hasTrackedStartRef.current = false
                                                setFormData({
                                                    name: '',
                                                    email: '',
                                                    company: '',
                                                    role: '',
                                                    timeline: '',
                                                    budgetRange: '',
                                                    message: '',
                                                    hp: '',
                                                })
                                            }}
                                            className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-bold tracking-wider text-gold/80 uppercase hover:text-gold"
                                        >
                                            <RotateCcw size={12} aria-hidden="true" />
                                            <span>{t('directSuccessReset')}</span>
                                        </button>
                                    </div>
                                </div>
                            ) : (
                                <form onSubmit={handleSubmitDirect} className="grid gap-6">
                                    {/* Anti-spam honeypot */}
                                    <input
                                        type="text"
                                        name="hp"
                                        value={formData.hp}
                                        onChange={handleChange}
                                        tabIndex={-1}
                                        autoComplete="off"
                                        aria-hidden="true"
                                        className="pointer-events-none sr-only absolute -left-[9999px] opacity-0"
                                    />

                                    {/* Topic Pills */}
                                    <div>
                                        <div className="mb-2.5 text-xs font-bold tracking-[0.12em] text-cream/75 uppercase">
                                            {t('topicLabel')}
                                        </div>
                                        <div className="flex flex-wrap gap-2">
                                            {topics.map((topic) => {
                                                const active = selectedTopic === topic
                                                return (
                                                    <button
                                                        key={topic}
                                                        type="button"
                                                        onClick={() => {
                                                            markConsultationStarted()
                                                            setCustomTopic(topic)
                                                        }}
                                                        aria-pressed={active}
                                                        className={`min-h-[44px] cursor-pointer border px-3.5 py-2 text-[0.7rem] font-bold transition-colors ${
                                                            active
                                                                ? 'border-gold bg-gold text-navy'
                                                                : 'border-gold/20 bg-navy text-cream/75 hover:border-gold/45 hover:text-cream'
                                                        }`}
                                                    >
                                                        {topic}
                                                    </button>
                                                )
                                            })}
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                                        <div>
                                            <label
                                                htmlFor="contact-name"
                                                className="mb-2 block text-xs font-bold tracking-[0.1em] text-cream/75 uppercase"
                                            >
                                                {t('name')}
                                            </label>
                                            <input
                                                id="contact-name"
                                                type="text"
                                                name="name"
                                                autoComplete="name"
                                                required
                                                value={formData.name}
                                                onChange={handleChange}
                                                placeholder={t('namePlaceholder')}
                                                className="w-full border border-gold/15 bg-navy p-3 text-sm text-cream outline-none transition-colors focus:border-gold"
                                            />
                                        </div>

                                        <div>
                                            <label
                                                htmlFor="contact-email"
                                                className="mb-2 block text-xs font-bold tracking-[0.1em] text-cream/75 uppercase"
                                            >
                                                {t('email')}
                                            </label>
                                            <input
                                                id="contact-email"
                                                type="email"
                                                name="email"
                                                autoComplete="email"
                                                required
                                                value={formData.email}
                                                onChange={handleChange}
                                                placeholder={t('emailPlaceholder')}
                                                className="w-full border border-gold/15 bg-navy p-3 text-sm text-cream outline-none transition-colors focus:border-gold"
                                            />
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                                        <div>
                                            <label
                                                htmlFor="contact-company"
                                                className="mb-2 block text-xs font-bold tracking-[0.1em] text-cream/75 uppercase"
                                            >
                                                {t('company')}
                                            </label>
                                            <input
                                                id="contact-company"
                                                type="text"
                                                name="company"
                                                autoComplete="organization"
                                                value={formData.company}
                                                onChange={handleChange}
                                                placeholder={t('companyPlaceholder')}
                                                className="w-full border border-gold/15 bg-navy p-3 text-sm text-cream outline-none transition-colors focus:border-gold"
                                            />
                                        </div>

                                        <div>
                                            <label
                                                htmlFor="contact-role"
                                                className="mb-2 block text-xs font-bold tracking-[0.1em] text-cream/75 uppercase"
                                            >
                                                {t('roleLabel')}
                                            </label>
                                            <select
                                                id="contact-role"
                                                name="role"
                                                value={formData.role}
                                                onChange={handleChange}
                                                className="w-full border border-gold/15 bg-navy p-3 text-sm text-cream outline-none transition-colors focus:border-gold"
                                            >
                                                <option value="">{t('rolePlaceholder')}</option>
                                                {roleOptions.map((opt) => (
                                                    <option key={opt} value={opt}>
                                                        {opt}
                                                    </option>
                                                ))}
                                            </select>
                                        </div>
                                    </div>

                                    {/* Optional Timeline & Scale Qualification (SDG-04) */}
                                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                                        <div>
                                            <label
                                                htmlFor="contact-timeline"
                                                className="mb-2 block text-xs font-bold tracking-[0.1em] text-cream/75 uppercase"
                                            >
                                                {t('timelineLabel')}
                                            </label>
                                            <select
                                                id="contact-timeline"
                                                name="timeline"
                                                value={formData.timeline}
                                                onChange={handleChange}
                                                className="w-full border border-gold/15 bg-navy p-3 text-sm text-cream outline-none transition-colors focus:border-gold"
                                            >
                                                <option value="">{t('timelinePlaceholder')}</option>
                                                {timelineOptions.map((opt) => (
                                                    <option key={opt} value={opt}>
                                                        {opt}
                                                    </option>
                                                ))}
                                            </select>
                                        </div>

                                        <div>
                                            <label
                                                htmlFor="contact-budget"
                                                className="mb-2 block text-xs font-bold tracking-[0.1em] text-cream/75 uppercase"
                                            >
                                                {t('budgetLabel')}
                                            </label>
                                            <select
                                                id="contact-budget"
                                                name="budgetRange"
                                                value={formData.budgetRange}
                                                onChange={handleChange}
                                                className="w-full border border-gold/15 bg-navy p-3 text-sm text-cream outline-none transition-colors focus:border-gold"
                                            >
                                                <option value="">{t('budgetPlaceholder')}</option>
                                                {budgetOptions.map((opt) => (
                                                    <option key={opt} value={opt}>
                                                        {opt}
                                                    </option>
                                                ))}
                                            </select>
                                        </div>
                                    </div>

                                    <div>
                                        <label
                                            htmlFor="contact-message"
                                            className="mb-2 block text-xs font-bold tracking-[0.1em] text-cream/75 uppercase"
                                        >
                                            {t('message')}
                                        </label>
                                        <textarea
                                            id="contact-message"
                                            name="message"
                                            required
                                            value={formData.message}
                                            onChange={handleChange}
                                            placeholder={t('messagePlaceholder')}
                                            rows={5}
                                            className="w-full resize-y border border-gold/15 bg-navy p-3 font-sans text-sm text-cream outline-none transition-colors focus:border-gold"
                                        />
                                    </div>

                                    <div className="flex flex-col gap-3">
                                        {/* Optional Marketing Opt-in + Privacy Notice */}
                                        <div className="space-y-2.5 border border-cream/10 bg-navy/70 p-4 text-xs text-cream/80">
                                            <label className="flex cursor-pointer items-start gap-2.5">
                                                <input
                                                    type="checkbox"
                                                    checked={marketingConsent}
                                                    onChange={(e) => setMarketingConsent(e.target.checked)}
                                                    className="mt-0.5 h-4 w-4 accent-[#DBC977]"
                                                />
                                                <span className="leading-relaxed">{t('marketingOptIn')}</span>
                                            </label>
                                            <p className="text-[0.7rem] leading-relaxed text-cream/75">
                                                {t('privacyNoticePrefix')}{' '}
                                                <Link
                                                    href="/privacy-policy"
                                                    className="font-semibold text-gold underline underline-offset-2 hover:text-cream"
                                                >
                                                    {t('privacyLinkLabel')}
                                                </Link>
                                                {t('privacyNoticeSuffix')}
                                            </p>
                                        </div>

                                        <button
                                            type="submit"
                                            disabled={status === 'submitting'}
                                            className={`inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2 bg-gold px-6 py-4 text-xs font-black tracking-[0.16em] text-navy uppercase transition-shadow hover:shadow-[0_0_24px_rgba(219,201,119,0.4)] ${
                                                status === 'submitting' ? 'cursor-not-allowed opacity-60' : ''
                                            }`}
                                        >
                                            <Send size={14} aria-hidden="true" />
                                            <span>
                                                {status === 'submitting'
                                                    ? t('submitDirectSubmitting')
                                                    : t('submitDirect')}
                                            </span>
                                        </button>

                                        <div className="flex flex-wrap items-center gap-3 pt-1">
                                            <button
                                                type="button"
                                                onClick={handleSubmitWhatsApp}
                                                className="inline-flex min-h-[44px] flex-1 cursor-pointer items-center justify-center gap-2 border border-[#25D366]/40 bg-[#25D366]/10 px-4 py-3 text-xs font-bold tracking-[0.08em] text-[#25D366] transition-colors hover:bg-[#25D366]/20"
                                            >
                                                <MessageSquare size={14} aria-hidden="true" />
                                                <span>{t('submitWhatsApp')}</span>
                                            </button>

                                            <button
                                                type="button"
                                                onClick={handleSendEmail}
                                                className="inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2 border border-gold/30 bg-transparent px-4 py-3 text-xs font-bold tracking-[0.08em] text-gold uppercase transition-colors hover:border-gold hover:bg-gold/10"
                                            >
                                                <Mail size={14} aria-hidden="true" />
                                                <span>{t('submitEmail')}</span>
                                            </button>
                                        </div>
                                    </div>

                                    {status === 'error' && (
                                        <div
                                            role="alert"
                                            aria-live="assertive"
                                            className="flex items-center gap-3 border border-red-500/35 bg-red-500/10 p-4 text-xs text-red-300"
                                        >
                                            <AlertCircle
                                                size={16}
                                                aria-hidden="true"
                                                className="flex-shrink-0 text-red-400"
                                            />
                                            <span>{t('errorDirect')}</span>
                                        </div>
                                    )}
                                </form>
                            )}
                        </div>

                        {/* Official Channels */}
                        <div className="flex flex-col gap-4 lg:col-span-5">
                            {contactInfo.map((item) => {
                                const cardContent = (
                                    <div className="flex items-start gap-4 border border-gold/15 bg-navy p-5 transition-colors duration-200 hover:border-gold/40 hover:bg-dark-slate/40">
                                        <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center border border-gold/25 bg-gold/10 text-gold">
                                            <item.icon size={18} aria-hidden="true" />
                                        </div>
                                        <div className="min-w-0">
                                            <p className="mb-1 text-[0.65rem] font-extrabold tracking-[0.18em] text-gold/75 uppercase">
                                                {item.label}
                                            </p>
                                            <p className="break-words text-sm font-bold text-cream">
                                                {item.value}
                                            </p>
                                            <p className="mt-0.5 text-xs text-cream/60">{item.desc}</p>
                                        </div>
                                    </div>
                                )

                                return item.href ? (
                                    <a
                                        key={item.label}
                                        href={item.href}
                                        target={item.href.startsWith('http') ? '_blank' : undefined}
                                        rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                                        className="no-underline"
                                    >
                                        {cardContent}
                                    </a>
                                ) : (
                                    <div key={item.label}>{cardContent}</div>
                                )
                            })}

                            {/* Company Profile Procurement Material */}
                            <div className="border border-gold/25 bg-gold/[0.04] p-5">
                                <div className="mb-2 flex items-center justify-between">
                                    <span className="text-[0.62rem] font-extrabold tracking-[0.2em] text-gold uppercase">
                                        Procurement & Due Diligence
                                    </span>
                                    <span className="border border-gold/30 bg-gold/10 px-2 py-0.5 text-[0.6rem] font-bold text-gold">
                                        PDF
                                    </span>
                                </div>
                                <h2 className="mb-1 text-sm font-bold text-cream">Company Profile Sundawa</h2>
                                <p className="mb-4 text-xs leading-relaxed text-cream/70">
                                    {t('companyProfileDesc')}
                                </p>
                                <a
                                    href="/company-profile.pdf"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    download="Company-Profile-PT-Sundawa-Teknologi-Indonesia.pdf"
                                    className="inline-flex min-h-[44px] items-center gap-2 border border-gold/40 bg-gold/15 px-4 py-2.5 text-xs font-bold tracking-[0.1em] text-gold uppercase no-underline transition-colors hover:border-gold hover:bg-gold/25"
                                >
                                    <FileDown size={14} aria-hidden="true" />
                                    <span>{t('downloadCompanyProfile')}</span>
                                </a>
                            </div>

                            <div className="border border-gold/20 bg-dark-slate/30 p-6">
                                <p className="mb-3 text-xs leading-relaxed text-cream/70">{t('whatsapp')}</p>
                                <a
                                    href={buildWhatsAppUrl()}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    onClick={() =>
                                        trackWhatsAppClick({
                                            topic: 'Direct Contact Sidebar',
                                            sourceUrl: '/contact',
                                            ctaId: 'contact_sidebar_whatsapp',
                                            pageGroup: 'contact',
                                        })
                                    }
                                    className="inline-flex min-h-[44px] items-center gap-2 border border-[#25D366]/35 bg-[#25D366]/10 px-5 py-3 text-xs font-bold tracking-[0.06em] text-[#25D366] no-underline transition-colors hover:bg-[#25D366]/20"
                                >
                                    <Send size={14} aria-hidden="true" />
                                    <span>{t('whatsappButton')}</span>
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}
