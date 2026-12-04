import {
    ArrowUpRight,
    Briefcase,
    CheckCircle2,
    Handshake,
    HelpCircle,
    Mail,
    MessageSquare,
    ShieldCheck,
    Users,
} from 'lucide-react'
import { getTranslations } from 'next-intl/server'
import { Link } from '@/src/i18n/navigation'
import { buildMailtoUrl, buildWhatsAppUrl } from '@/lib/contact'
import SubpageNav from '@/src/shared/ui/SubpageNav'
import PrintBriefButton from './PrintBriefButton'

interface PartnerModelItem {
    key: 'referral' | 'business_development' | 'sales' | 'strategic'
    code: string
    title: string
    desc: string
    whatsappMsg: string
}

interface SolutionItem {
    title: string
    problem: string
    href: string
}

interface ProcessStepItem {
    step: string
    title: string
    desc: string
}

interface FaqItem {
    q: string
    a: string
}

const MODEL_ICONS = [Handshake, Briefcase, Users, ShieldCheck] as const

export default async function BusinessPartnerPage() {
    const t = await getTranslations('businessPartnerPage')
    const models = t.raw('models.items') as PartnerModelItem[]
    const solutions = t.raw('solutions.items') as SolutionItem[]
    const industries = t.raw('solutions.industries') as string[]
    const steps = t.raw('howItWorks.steps') as ProcessStepItem[]
    const commercialHighlights = t.raw('commercial.highlights') as string[]
    const supportBenefits = t.raw('governance.benefits') as string[]
    const faqs = t.raw('faq.items') as FaqItem[]

    return (
        <div className="min-h-screen bg-navy text-cream">
            <SubpageNav
                backLabel={t('navBack')}
                backHref="/partners"
                titleLabel={t('navTitle')}
            />

            {/* Hero */}
            <section className="relative overflow-hidden border-b border-gold/15 pt-16 pb-16 md:pt-24 md:pb-20">
                <div
                    className="pointer-events-none absolute inset-0"
                    style={{
                        background:
                            'radial-gradient(ellipse 68% 54% at 78% 18%, rgba(219,201,119,0.09), transparent 70%)',
                    }}
                />

                <div className="container-main relative z-10">
                    <div className="mb-6 flex items-center gap-4">
                        <span className="flex items-center gap-2 text-[0.65rem] font-extrabold tracking-[0.3em] text-gold uppercase">
                            <span className="h-0.5 w-4 bg-gold" aria-hidden="true" />
                            {t('hero.eyebrow')}
                        </span>
                        <div className="h-px flex-1 bg-gradient-to-r from-gold/40 to-transparent" />
                    </div>

                    <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
                        <div className="lg:col-span-8">
                            <h1 className="mb-5 text-[clamp(2.1rem,4.4vw,3.4rem)] leading-[1.08] font-black text-cream">
                                {t('hero.h1Line1')}
                                <br />
                                <span className="gold-gradient">{t('hero.h1Line2')}</span>
                            </h1>
                            <p className="mb-8 max-w-3xl text-sm leading-relaxed font-light text-cream/85 sm:text-base">
                                {t('hero.body')}
                            </p>

                            <div className="flex flex-wrap gap-3">
                                <Link
                                    href="/partners/apply"
                                    className="inline-flex min-h-[48px] items-center gap-2 bg-gold px-6 py-3.5 text-xs font-extrabold tracking-[0.16em] text-navy uppercase no-underline transition-colors hover:bg-[#e5d68a]"
                                >
                                    <span>{t('hero.primaryCta')}</span>
                                    <ArrowUpRight size={14} aria-hidden="true" />
                                </Link>
                                <a
                                    href={buildWhatsAppUrl(t('hero.whatsappMessage'))}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex min-h-[48px] items-center gap-2 border border-gold/35 bg-gold/[0.05] px-6 py-3.5 text-xs font-bold tracking-[0.16em] text-gold uppercase no-underline transition-colors hover:border-gold hover:bg-gold/15"
                                >
                                    <MessageSquare size={15} aria-hidden="true" />
                                    <span>{t('hero.whatsappCta')}</span>
                                </a>
                                <a
                                    href="#partnership-models"
                                    className="inline-flex min-h-[48px] items-center gap-2 border border-cream/25 px-5 py-3.5 text-xs font-bold tracking-[0.16em] text-cream/85 uppercase no-underline transition-colors hover:border-gold/50 hover:text-gold"
                                >
                                    <span>{t('hero.secondaryCta')}</span>
                                </a>
                            </div>

                            <p className="mt-5 text-xs font-semibold tracking-[0.14em] text-sky uppercase">
                                {t('hero.supportingLine')}
                            </p>
                        </div>

                        <div className="lg:col-span-4">
                            <div className="border border-gold/25 bg-[#0E1E30] p-6">
                                <div className="mb-2 text-[0.62rem] font-black tracking-[0.22em] text-gold uppercase">
                                    {t('hero.scopeBox.label')}
                                </div>
                                <p className="text-xs leading-relaxed font-light text-cream/85">
                                    {t('hero.scopeBox.desc')}
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* 4 Partnership Models */}
            <section id="partnership-models" className="py-16 md:py-24">
                <div className="container-main">
                    <div className="mb-12 max-w-2xl">
                        <div className="mb-3 flex items-center gap-2 text-[0.65rem] font-extrabold tracking-[0.26em] text-gold uppercase">
                            <span className="h-0.5 w-4 bg-gold" aria-hidden="true" />
                            {t('models.eyebrow')}
                        </div>
                        <h2 className="text-[clamp(1.7rem,3vw,2.5rem)] leading-[1.15] font-black text-cream">
                            {t('models.heading')}
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                        {models.map((model, idx) => {
                            const Icon = MODEL_ICONS[idx % MODEL_ICONS.length]
                            return (
                                <article
                                    key={model.key}
                                    className="flex flex-col justify-between border border-gold/20 bg-[#0E1E30] p-6 transition-colors hover:border-gold/50 sm:p-7"
                                >
                                    <div>
                                        <div className="mb-5 flex items-center justify-between border-b border-gold/15 pb-4">
                                            <div className="flex h-10 w-10 items-center justify-center border border-gold/30 bg-gold/10 text-gold">
                                                <Icon size={18} strokeWidth={1.6} aria-hidden="true" />
                                            </div>
                                            <span className="font-mono text-[0.65rem] font-bold tracking-[0.2em] text-sky uppercase">
                                                {model.code}
                                            </span>
                                        </div>
                                        <h3 className="mb-3 text-xl font-black text-cream">
                                            {model.title}
                                        </h3>
                                        <p className="mb-6 text-xs leading-relaxed font-light text-cream/85 sm:text-sm">
                                            {model.desc}
                                        </p>
                                    </div>

                                    <Link
                                        href={`/partners/apply?type=${model.key}`}
                                        className="inline-flex min-h-[44px] w-fit items-center gap-2 border border-gold/35 bg-gold/[0.06] px-5 py-2.5 text-xs font-bold tracking-[0.14em] text-gold uppercase no-underline transition-colors hover:border-gold hover:bg-gold/15"
                                    >
                                        <span>{t('models.cardCta')}</span>
                                        <ArrowUpRight size={13} aria-hidden="true" />
                                    </Link>
                                </article>
                            )
                        })}
                    </div>
                </div>
            </section>

            {/* Solutions & Target Industries */}
            <section className="border-y border-gold/15 bg-[#081320] py-16 md:py-24">
                <div className="container-main">
                    <div className="mb-10 max-w-3xl">
                        <div className="mb-3 flex items-center gap-2 text-[0.65rem] font-extrabold tracking-[0.26em] text-gold uppercase">
                            <span className="h-0.5 w-4 bg-gold" aria-hidden="true" />
                            {t('solutions.eyebrow')}
                        </div>
                        <h2 className="mb-3 text-[clamp(1.7rem,3vw,2.4rem)] leading-[1.15] font-black text-cream">
                            {t('solutions.heading')}
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                        {solutions.map((item) => (
                            <Link
                                key={item.href}
                                href={item.href}
                                className="group flex flex-col justify-between border border-gold/15 bg-navy p-5 no-underline transition-colors hover:border-gold/50"
                            >
                                <div>
                                    <h3 className="mb-2 text-base font-black text-cream transition-colors group-hover:text-gold">
                                        {item.title}
                                    </h3>
                                    <p className="mb-4 text-xs leading-relaxed font-light text-cream/80">
                                        {item.problem}
                                    </p>
                                </div>
                                <span className="inline-flex items-center gap-1.5 text-[0.68rem] font-bold tracking-[0.15em] text-gold uppercase">
                                    <span>{t('solutions.viewService')}</span>
                                    <ArrowUpRight size={12} aria-hidden="true" />
                                </span>
                            </Link>
                        ))}
                    </div>

                    <div className="mt-10 border border-gold/15 bg-[#0E1E30] p-6">
                        <div className="mb-3 text-[0.65rem] font-black tracking-[0.2em] text-sky uppercase">
                            {t('solutions.industriesLabel')}
                        </div>
                        <div className="flex flex-wrap gap-2">
                            {industries.map((ind) => (
                                <span
                                    key={ind}
                                    className="border border-cream/20 bg-navy px-3.5 py-1.5 text-xs font-medium text-cream/90"
                                >
                                    {ind}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Ideal Partner & Commercial Benefits */}
            <section className="py-16 md:py-24">
                <div className="container-main">
                    <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                        <article className="border border-gold/20 bg-[#0E1E30] p-7">
                            <div className="mb-3 text-[0.65rem] font-extrabold tracking-[0.22em] text-gold uppercase">
                                {t('idealPartner.eyebrow')}
                            </div>
                            <h2 className="mb-4 text-2xl font-black text-cream">
                                {t('idealPartner.heading')}
                            </h2>
                            <p className="text-sm leading-relaxed font-light text-cream/85">
                                {t('idealPartner.body')}
                            </p>
                        </article>

                        <article className="border border-gold/20 bg-[#0E1E30] p-7">
                            <div className="mb-3 text-[0.65rem] font-extrabold tracking-[0.22em] text-sky uppercase">
                                {t('commercial.eyebrow')}
                            </div>
                            <h2 className="mb-4 text-2xl font-black text-cream">
                                {t('commercial.heading')}
                            </h2>
                            <p className="mb-5 text-sm leading-relaxed font-light text-cream/85">
                                {t('commercial.body')}
                            </p>
                            <ul className="space-y-2 border-t border-gold/15 pt-4">
                                {commercialHighlights.map((highlight) => (
                                    <li
                                        key={highlight}
                                        className="flex items-start gap-2.5 text-xs leading-relaxed text-cream/90 sm:text-sm"
                                    >
                                        <CheckCircle2
                                            size={15}
                                            className="mt-0.5 flex-shrink-0 text-gold"
                                            aria-hidden="true"
                                        />
                                        <span>{highlight}</span>
                                    </li>
                                ))}
                            </ul>
                        </article>
                    </div>
                </div>
            </section>

            {/* How It Works (6 Steps) */}
            <section className="border-y border-gold/15 bg-[#081320] py-16 md:py-24">
                <div className="container-main">
                    <div className="mb-10 max-w-2xl">
                        <div className="mb-3 flex items-center gap-2 text-[0.65rem] font-extrabold tracking-[0.26em] text-gold uppercase">
                            <span className="h-0.5 w-4 bg-gold" aria-hidden="true" />
                            {t('howItWorks.eyebrow')}
                        </div>
                        <h2 className="text-[clamp(1.7rem,3vw,2.4rem)] leading-[1.15] font-black text-cream">
                            {t('howItWorks.heading')}
                        </h2>
                    </div>

                    <ol className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                        {steps.map((item) => (
                            <li
                                key={item.step}
                                className="border border-gold/15 bg-navy p-5"
                            >
                                <div className="mb-2 font-mono text-xs font-black tracking-[0.2em] text-gold uppercase">
                                    {item.step}
                                </div>
                                <h3 className="mb-1.5 text-base font-black text-cream">
                                    {item.title}
                                </h3>
                                <p className="text-xs leading-relaxed font-light text-cream/80">
                                    {item.desc}
                                </p>
                            </li>
                        ))}
                    </ol>
                </div>
            </section>

            {/* Support, Trust & Governance */}
            <section className="py-16 md:py-24">
                <div className="container-main">
                    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
                        <div className="lg:col-span-7">
                            <div className="mb-3 flex items-center gap-2 text-[0.65rem] font-extrabold tracking-[0.26em] text-gold uppercase">
                                <span className="h-0.5 w-4 bg-gold" aria-hidden="true" />
                                {t('governance.eyebrow')}
                            </div>
                            <h2 className="mb-6 text-[clamp(1.7rem,3vw,2.4rem)] leading-[1.15] font-black text-cream">
                                {t('governance.heading')}
                            </h2>

                            <ul className="space-y-3">
                                {supportBenefits.map((benefit) => (
                                    <li
                                        key={benefit}
                                        className="flex items-start gap-3 text-sm leading-relaxed text-cream/85"
                                    >
                                        <CheckCircle2
                                            size={16}
                                            className="mt-1 flex-shrink-0 text-gold"
                                            aria-hidden="true"
                                        />
                                        <span>{benefit}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div className="lg:col-span-5">
                            <div className="border border-sky/30 bg-[#081320] p-6 sm:p-7">
                                <div className="mb-2 flex items-center gap-2 text-[0.65rem] font-extrabold tracking-[0.2em] text-sky uppercase">
                                    <ShieldCheck size={15} aria-hidden="true" />
                                    <span>{t('governance.authorityLabel')}</span>
                                </div>
                                <p className="mb-6 text-xs leading-relaxed font-light text-cream/85 sm:text-sm">
                                    {t('governance.authorityBody')}
                                </p>
                                <div className="flex flex-wrap gap-2.5">
                                    <Link
                                        href="/trust-center"
                                        className="inline-flex min-h-[44px] items-center gap-2 border border-sky/35 bg-sky/10 px-4 py-2 text-xs font-bold tracking-[0.14em] text-sky uppercase no-underline transition-colors hover:border-sky hover:bg-sky/20"
                                    >
                                        <span>{t('governance.trustCta')}</span>
                                        <ArrowUpRight size={13} aria-hidden="true" />
                                    </Link>
                                    <Link
                                        href="/portfolio"
                                        className="inline-flex min-h-[44px] items-center gap-2 border border-gold/30 px-4 py-2 text-xs font-bold tracking-[0.14em] text-gold uppercase no-underline transition-colors hover:border-gold hover:bg-gold/10"
                                    >
                                        <span>{t('governance.portfolioCta')}</span>
                                        <ArrowUpRight size={13} aria-hidden="true" />
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* FAQ */}
            <section id="faq" className="border-t border-gold/15 bg-[#081320] py-16 md:py-24">
                <div className="container-main">
                    <div className="mb-10 max-w-2xl">
                        <div className="mb-3 flex items-center gap-2 text-[0.65rem] font-extrabold tracking-[0.26em] text-gold uppercase">
                            <span className="h-0.5 w-4 bg-gold" aria-hidden="true" />
                            {t('faq.eyebrow')}
                        </div>
                        <h2 className="text-[clamp(1.7rem,3vw,2.4rem)] leading-[1.15] font-black text-cream">
                            {t('faq.heading')}
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                        {faqs.map((faq) => (
                            <article
                                key={faq.q}
                                className="border border-gold/15 bg-navy p-5 sm:p-6"
                            >
                                <h3 className="mb-2 flex items-start gap-2.5 text-sm font-extrabold text-cream sm:text-base">
                                    <HelpCircle
                                        size={16}
                                        className="mt-0.5 flex-shrink-0 text-gold"
                                        aria-hidden="true"
                                    />
                                    <span>{faq.q}</span>
                                </h3>
                                <p className="pl-6 text-xs leading-relaxed font-light text-cream/80 sm:text-sm">
                                    {faq.a}
                                </p>
                            </article>
                        ))}
                    </div>

                    {/* Final CTA */}
                    <div className="mt-14 border border-gold/30 bg-[#0E1E30] p-8 sm:p-10">
                        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
                            <div className="max-w-2xl">
                                <h2 className="mb-2 text-2xl font-black text-cream">
                                    {t('finalCta.heading')}
                                </h2>
                                <p className="text-xs leading-relaxed font-light text-cream/80 sm:text-sm">
                                    {t('finalCta.supportingText')}
                                </p>
                            </div>
                            <div className="flex flex-wrap gap-3">
                                <Link
                                    href="/partners/apply"
                                    className="inline-flex min-h-[48px] items-center gap-2 bg-gold px-6 py-3 text-xs font-extrabold tracking-[0.16em] text-navy uppercase no-underline transition-colors hover:bg-[#e5d68a]"
                                >
                                    <span>{t('finalCta.applyCta')}</span>
                                    <ArrowUpRight size={14} aria-hidden="true" />
                                </Link>
                                <a
                                    href={buildWhatsAppUrl(t('hero.whatsappMessage'))}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex min-h-[48px] items-center gap-2 border border-gold/35 px-6 py-3 text-xs font-bold tracking-[0.16em] text-gold uppercase no-underline transition-colors hover:border-gold hover:bg-gold/10"
                                >
                                    <MessageSquare size={15} aria-hidden="true" />
                                    <span>{t('finalCta.primary')}</span>
                                </a>
                                <a
                                    href={buildMailtoUrl('[Business Partner Program]')}
                                    className="inline-flex min-h-[48px] items-center gap-2 border border-cream/25 px-5 py-3 text-xs font-bold tracking-[0.16em] text-cream/85 uppercase no-underline transition-colors hover:border-gold/50 hover:text-gold"
                                >
                                    <Mail size={15} aria-hidden="true" />
                                    <span>{t('finalCta.emailCta')}</span>
                                </a>
                                <PrintBriefButton label={t('finalCta.guidePdfCta')} />
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    )
}
