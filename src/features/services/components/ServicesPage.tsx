'use client'

import { useEffect, useRef } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { motion, useInView } from 'framer-motion'
import { useLocale, useTranslations } from 'next-intl'
import { Link } from '@/src/i18n/navigation'
import { trackServiceView } from '@/lib/analytics'
import { SITE_URL } from '@/lib/Seo'
import SubpageNav from '@/src/shared/ui/SubpageNav'

export default function ServicesPage() {
    const t = useTranslations('servicesPage')
    const locale = useLocale()
    const ref = useRef(null)
    const inView = useInView(ref, { once: true, margin: '-80px' })

    const services = t.raw('detail') as Record<
        string,
        {
            slug: string
            problem: string
            title: string
            desc: string
            outcome: string
            details: string
            externalService?: {
                badge: string
                providerName: string
                domain: string
                liveUrl: string
                ctaLabel: string
            }
        }
    >
    const serviceList = Object.values(services)

    useEffect(() => {
        trackServiceView({ pageGroup: 'services_overview', locale })
    }, [locale])

    const jsonLd = {
        '@context': 'https://schema.org',
        '@type': 'ItemList',
        itemListElement: serviceList.map((service, index) => ({
            '@type': 'Service',
            position: index + 1,
            name: service.title,
            description: service.desc,
            provider: { '@id': `${SITE_URL}/#organization` },
            url: `${SITE_URL}/${locale}/services/${service.slug}`,
        })),
    }

    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c'),
                }}
            />
            <SubpageNav backLabel={t('navBack')} titleLabel={t('navTitle')} backHref="/" />
            <section ref={ref} className="py-16">
                <div className="container-main">
                    {/* Hero */}
                    <div className="mb-12">
                        <motion.p
                            initial={{ opacity: 0, x: -20 }}
                            animate={inView ? { opacity: 1, x: 0 } : {}}
                            className="mb-4 text-[0.72rem] font-bold tracking-[0.2em] text-gold uppercase"
                        >
                            {t('eyebrow')}
                        </motion.p>
                        <motion.h1
                            initial={{ opacity: 0, y: 30 }}
                            animate={inView ? { opacity: 1, y: 0 } : {}}
                            transition={{ delay: 0.1 }}
                            className="mb-4 text-[clamp(2rem,3.5vw,2.8rem)] leading-[1.1] font-black text-cream"
                        >
                            {t('title')}
                        </motion.h1>
                        <motion.p
                            initial={{ opacity: 0 }}
                            animate={inView ? { opacity: 1 } : {}}
                            transition={{ delay: 0.2 }}
                            className="max-w-[640px] text-[1.05rem] leading-relaxed text-cream/75"
                        >
                            {t('subtitle')}
                        </motion.p>
                    </div>

                    {/* Services Grid — semantic h2 cards under h1 */}
                    <div className="grid gap-6">
                        {serviceList.map((service, index) => (
                            <motion.div
                                key={service.slug}
                                initial={{ opacity: 0, y: 20 }}
                                animate={inView ? { opacity: 1, y: 0 } : {}}
                                transition={{ delay: 0.1 + index * 0.08 }}
                            >
                                <Link
                                    href={`/services/${service.slug}`}
                                    className="block rounded-lg border border-gold/15 bg-gold/[0.03] p-5 no-underline transition-colors duration-200 hover:border-gold/40 hover:bg-gold/[0.06] sm:p-8"
                                >
                                    <div className="mb-4 flex items-start justify-between gap-4">
                                        <div>
                                            <div className="mb-2 flex flex-wrap items-center gap-2">
                                                <p className="text-[0.65rem] font-bold tracking-[0.15em] text-sky uppercase">
                                                    {service.problem}
                                                </p>
                                                {service.externalService && (
                                                    <span className="border border-sky/35 bg-sky/10 px-2 py-0.5 text-[0.6rem] font-extrabold tracking-wider text-sky uppercase">
                                                        {service.externalService.badge}
                                                    </span>
                                                )}
                                            </div>
                                            <h2 className="text-xl leading-snug font-bold text-cream">
                                                {service.title}
                                            </h2>
                                        </div>
                                        <ArrowUpRight
                                            size={20}
                                            aria-hidden="true"
                                            className="mt-1.5 flex-shrink-0 text-gold"
                                        />
                                    </div>
                                    <p className="mb-4 text-[0.95rem] leading-relaxed text-cream/75">
                                        {service.desc}
                                    </p>
                                    <div className="flex flex-wrap items-center justify-between gap-2">
                                        <span className="text-xs font-bold tracking-[0.1em] text-gold">
                                            {t('viewDetail')}
                                        </span>
                                        <span className="text-xs text-cream/60 italic">
                                            {t('outcome')}: {service.outcome}
                                        </span>
                                    </div>
                                </Link>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>
        </>
    )
}
