"use client";
import { motion, AnimatePresence, useInView } from 'framer-motion'
import { useRef, useState } from 'react'
import { MessageSquare, Palette, TestTube, Code2, Globe, Users, ArrowUpRight, X } from 'lucide-react'
import { useLocale, useTranslations } from 'next-intl'
import { Link } from '@/src/i18n/navigation'
import { COMPANY_SCOPE_METRICS } from '@/lib/companyStats'

const icons = [MessageSquare, TestTube, Globe, Code2, Users, Palette]

const SERVICE_SLUGS_ID = [
    'modernisasi-sistem',
    'otomatisasi-ai',
    'integrasi-sistem',
    'platform-khusus',
    'managed-engineering',
    'desain-visual',
]

const SERVICE_SLUGS_EN = [
    'system-modernization',
    'workflow-automation-ai',
    'system-integration',
    'custom-platform',
    'managed-engineering',
    'visual-design',
]

export default function ServicesSection() {
    const t = useTranslations('services')
    const locale = useLocale()
    const serviceSlugs = locale === 'en' ? SERVICE_SLUGS_EN : SERVICE_SLUGS_ID
    const ref = useRef(null)
    const inView = useInView(ref, { once: true, margin: '-80px' })
    const [active, setActive] = useState<number | null>(null)
    const [selected, setSelected] = useState<number | null>(null)

    const items = t.raw('items') as {
        num: string
        problem: string
        tag: string
        title: string
        desc: string
        outcome: string
        externalPartner?: {
            badge: string
            domain: string
            liveUrl: string
            ctaLabel: string
        }
    }[]
    const stats = t.raw('stats') as { num: string; label: string }[]

    const selectedItem = selected !== null ? items[selected] : null
    const SelectedIcon = selected !== null ? icons[selected] : null

    return (
        <section id="services" ref={ref} style={{ position: 'relative' }}>
            <div className="container-main">
                <motion.div initial={{ opacity: 0, x: -20 }} animate={inView ? { opacity: 1, x: 0 } : {}} style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '3rem' }}>
                    <span style={{ fontSize: '0.65rem', fontWeight: 800, letterSpacing: '0.3em', textTransform: 'uppercase', color: '#DBC977' }}><span style={{ display: 'inline-block', width: '1rem', height: '2px', background: '#DBC977', marginRight: '0.5rem', verticalAlign: 'middle' }} />{t('label')}</span>
                    <div style={{ flex: 1, height: 1, background: 'linear-gradient(to right, rgba(219,201,119,0.4), transparent)' }} />
                </motion.div>

                <div className="services-layout">
                    <div className="services-left">
                        <motion.h2 initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.15 }}
                                   style={{ fontWeight: 900, fontSize: 'clamp(1.9rem, 6.5vw, 3.2rem)', color: '#F8F8F8', lineHeight: 1.1, marginBottom: '1.25rem' }}>
                            {t('heading1')}<br /><span className="gold-gradient">{t('heading2')}</span>
                        </motion.h2>

                        <motion.p initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ delay: 0.25 }}
                                  style={{ color: 'rgba(248,248,248,0.75)', fontWeight: 300, lineHeight: 1.8, fontSize: '0.85rem', marginBottom: '2rem' }}>
                            {t('sub')}
                        </motion.p>

                        <motion.div initial={{ opacity: 0, y: 10 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.35 }}
                                    style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1px', background: 'rgba(219,201,119,0.12)', border: '1px solid rgba(219,201,119,0.12)', marginBottom: '2rem' }}>
                            {stats.map((s, idx) => {
                                const ssotNumbers = [
                                    String(COMPANY_SCOPE_METRICS.coreEngineeringServices),
                                    String(COMPANY_SCOPE_METRICS.creativeSupportingServices),
                                    String(COMPANY_SCOPE_METRICS.industrySectors),
                                    String(COMPANY_SCOPE_METRICS.coreEnterprisePlatforms),
                                ]
                                return (
                                    <div key={s.label} style={{ background: '#0E1E30', padding: '1.1rem 1rem' }}>
                                        <div style={{ fontSize: '1.6rem', fontWeight: 900, color: '#DBC977', lineHeight: 1, marginBottom: '0.25rem' }}>{ssotNumbers[idx] ?? s.num}</div>
                                        <div style={{ fontSize: '0.6rem', fontWeight: 700, letterSpacing: '0.15em', textTransform: 'uppercase', color: 'rgba(248,248,248,0.75)' }}>{s.label}</div>
                                    </div>
                                )
                            })}
                        </motion.div>

                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
                            <Link href="#contact"
                                  style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.15em', textTransform: 'uppercase', color: '#DBC977', padding: '0.75rem 1.25rem', border: '1px solid rgba(219,201,119,0.3)', transition: 'all 0.25s', textDecoration: 'none' }}
                                  onMouseEnter={e => { e.currentTarget.style.background = 'rgba(219,201,119,0.08)'; e.currentTarget.style.borderColor = 'rgba(219,201,119,0.6)' }}
                                  onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.borderColor = 'rgba(219,201,119,0.3)' }}>
                                {t('ctaContact')} <ArrowUpRight size={13} />
                            </Link>

                            <Link href="/proses-kerja"
                                  style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.15em', textTransform: 'uppercase', color: 'rgba(248,248,248,0.55)', padding: '0.75rem 1.25rem', border: '1px solid rgba(248,248,248,0.15)', transition: 'all 0.25s', textDecoration: 'none' }}
                                  onMouseEnter={e => { e.currentTarget.style.color = '#F8F8F8'; e.currentTarget.style.borderColor = 'rgba(248,248,248,0.35)' }}
                                  onMouseLeave={e => { e.currentTarget.style.color = 'rgba(248,248,248,0.55)'; e.currentTarget.style.borderColor = 'rgba(248,248,248,0.15)' }}>
                                {t('ctaProcess')} <ArrowUpRight size={13} />
                            </Link>
                        </div>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1px', background: 'rgba(219,201,119,0.1)', border: '1px solid rgba(219,201,119,0.1)', alignSelf: 'start' }} className="services-right">
                        {items.map((s, i) => {
                            const Icon = icons[i] ?? Code2
                            const isManagedOps = serviceSlugs[i] === 'managed-engineering'
                            const isExternalVisual = Boolean(s.externalPartner)
                            const isFullSpan = items.length % 2 !== 0 && i === items.length - 1
                            return (
                                <motion.div key={s.num} initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.1 + i * 0.07 }}
                                            onMouseEnter={() => setActive(i)} onMouseLeave={() => setActive(null)}
                                            className={isFullSpan ? 'service-card-last' : ''}
                                            style={{ position: 'relative', background: isExternalVisual ? active === i ? 'rgba(20,40,66,0.92)' : 'rgba(11,24,42,0.98)' : active === i ? 'rgba(29,52,81,0.6)' : '#0E1E30', padding: '1.75rem 1.5rem', cursor: 'default', transition: 'background 0.3s', overflow: 'hidden' }}>
                                    <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 2, background: isExternalVisual ? 'linear-gradient(to right, #2d7dd2, rgba(45,125,210,0))' : 'linear-gradient(to right, #DBC977, rgba(219,201,119,0))', opacity: active === i || isExternalVisual ? 1 : 0, transition: 'opacity 0.3s' }} />

                                    <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '1.1rem' }}>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                                            <div style={{ width: 42, height: 42, display: 'flex', alignItems: 'center', justifyContent: 'center', border: `1px solid ${isExternalVisual ? 'rgba(45,125,210,0.45)' : active === i ? 'rgba(219,201,119,0.45)' : 'rgba(219,201,119,0.2)'}`, background: isExternalVisual ? 'rgba(45,125,210,0.12)' : active === i ? 'rgba(219,201,119,0.12)' : 'rgba(219,201,119,0.05)', color: isExternalVisual ? '#38BDF8' : '#DBC977', transition: 'all 0.3s', flexShrink: 0 }}>
                                                <Icon size={17} />
                                            </div>
                                            <span style={{ fontSize: '0.6rem', fontWeight: 800, letterSpacing: '0.15em', color: 'rgba(248,248,248,0.28)' }}>{s.num}</span>
                                        </div>
                                        <span style={{ fontSize: '0.58rem', fontWeight: 800, letterSpacing: '0.2em', textTransform: 'uppercase', padding: '0.2rem 0.65rem', border: `1px solid ${isExternalVisual ? 'rgba(56,189,248,0.45)' : active === i ? 'rgba(219,201,119,0.4)' : 'rgba(219,201,119,0.15)'}`, color: isExternalVisual ? '#38BDF8' : active === i ? 'rgba(219,201,119,0.85)' : 'rgba(219,201,119,0.55)', background: isExternalVisual ? 'rgba(56,189,248,0.08)' : 'transparent', transition: 'all 0.3s' }}>
                                            {s.tag}
                                        </span>
                                    </div>

                                    {s.externalPartner && (
                                        <div className="mb-2 inline-flex items-center gap-1.5 border border-sky/30 bg-sky/10 px-2 py-0.5 text-[0.6rem] font-bold tracking-wider text-sky uppercase">
                                            <span>{s.externalPartner.badge}</span>
                                        </div>
                                    )}

                                    <p style={{ fontSize: '0.68rem', fontWeight: 500, fontStyle: 'italic', color: 'rgba(248,248,248,0.45)', marginBottom: '0.5rem', lineHeight: 1.5 }}>{s.problem}</p>
                                    <h3 style={{ fontWeight: 700, fontSize: '0.92rem', color: active === i ? '#DBC977' : '#F8F8F8', letterSpacing: '0.02em', marginBottom: '0.6rem', transition: 'color 0.3s' }}>{s.title}</h3>
                                    <p style={{ fontSize: '0.78rem', lineHeight: 1.75, fontWeight: 300, color: 'rgba(248,248,248,0.6)', marginBottom: '0.85rem' }}>{s.desc}</p>

                                    <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'baseline', gap: '0.4rem', marginBottom: '1.1rem' }}>
                                        <span style={{ fontSize: '0.58rem', fontWeight: 800, letterSpacing: '0.15em', textTransform: 'uppercase', color: 'rgba(219,201,119,0.6)', flexShrink: 0 }}>{t('outcomeLabel')}</span>
                                        <span style={{ fontSize: '0.74rem', fontWeight: 500, color: 'rgba(219,201,119,0.85)', lineHeight: 1.5 }}>{s.outcome}</span>
                                    </div>

                                    {isManagedOps ? (
                                        <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                                            <Link href="/outsource" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.65rem', fontWeight: 800, letterSpacing: '0.15em', textTransform: 'uppercase', color: '#DBC977', padding: '0.5rem 0.9rem', border: '1px solid rgba(219,201,119,0.35)', background: 'rgba(219,201,119,0.07)', textDecoration: 'none', transition: 'all 0.25s' }}>
                                                {t('ctaOutsource')} <ArrowUpRight size={11} />
                                            </Link>
                                            <Link
                                                href={`/services/${serviceSlugs[i]}`}
                                                aria-label={`${s.title} - ${t('viewDetail')}`}
                                                className="inline-flex items-center gap-1 text-[0.68rem] font-extrabold tracking-[0.12em] text-gold/80 uppercase no-underline transition-colors hover:text-cream"
                                            >
                                                <span>{t('viewDetail')}</span>
                                                <ArrowUpRight size={13} aria-hidden="true" />
                                            </Link>
                                        </div>
                                    ) : s.externalPartner ? (
                                        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-sky/20 pt-3">
                                            <a
                                                href={s.externalPartner.liveUrl}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="inline-flex items-center gap-1.5 border border-sky/45 bg-sky/15 px-3 py-1.5 text-[0.65rem] font-extrabold tracking-[0.14em] text-sky uppercase no-underline transition-colors hover:border-sky hover:bg-sky/25"
                                            >
                                                <span>{s.externalPartner.ctaLabel}</span>
                                                <ArrowUpRight size={12} aria-hidden="true" />
                                            </a>
                                            <Link
                                                href={`/services/${serviceSlugs[i]}`}
                                                aria-label={`${s.title} - ${t('viewDetail')}`}
                                                className="inline-flex items-center gap-1 text-[0.68rem] font-extrabold tracking-[0.12em] text-gold/85 uppercase no-underline transition-colors hover:text-cream"
                                            >
                                                <span>{t('viewDetail')}</span>
                                                <ArrowUpRight size={13} aria-hidden="true" />
                                            </Link>
                                        </div>
                                    ) : (
                                        <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '0.5rem' }}>
                                            <Link
                                                href={`/services/${serviceSlugs[i]}`}
                                                aria-label={`${s.title} - ${t('viewDetail')}`}
                                                style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.68rem', fontWeight: 800, letterSpacing: '0.12em', textTransform: 'uppercase', color: active === i ? '#DBC977' : 'rgba(219,201,119,0.75)', textDecoration: 'none', transition: 'all 0.25s' }}
                                                onMouseEnter={e => (e.currentTarget.style.color = '#F8F8F8')}
                                                onMouseLeave={e => (e.currentTarget.style.color = active === i ? '#DBC977' : 'rgba(219,201,119,0.75)')}
                                            >
                                                <span>{t('viewDetail')}</span>
                                                <ArrowUpRight size={13} />
                                            </Link>
                                        </div>
                                    )}
                                </motion.div>
                            )
                        })}
                    </div>
                </div>

                <motion.p initial={{ opacity: 0, y: 16 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.8 }}
                          style={{ marginTop: '3rem', fontSize: '0.85rem', fontWeight: 300, fontStyle: 'italic', color: 'rgba(248,248,248,0.35)', maxWidth: '40rem', lineHeight: 1.8 }}>
                    {t('transition')}
                </motion.p>
            </div>

            {/* Detail Popup */}
            <AnimatePresence>
                {selectedItem && SelectedIcon && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setSelected(null)}
                        style={{ position: 'fixed', inset: 0, background: 'rgba(6,13,22,0.75)', backdropFilter: 'blur(4px)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 100, padding: '1.5rem' }}
                    >
                        <motion.div
                            initial={{ opacity: 0, y: 24, scale: 0.97 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: 16, scale: 0.97 }}
                            transition={{ duration: 0.25, ease: 'easeOut' }}
                            onClick={(e) => e.stopPropagation()}
                            style={{ position: 'relative', width: '100%', maxWidth: 460, maxHeight: '88dvh', overflowY: 'auto', background: '#0E1E30', border: '1px solid rgba(219,201,119,0.2)', boxShadow: '0 20px 60px rgba(0,0,0,0.5)', padding: 'clamp(1.25rem, 5vw, 2rem)' }}
                        >
                            <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 2, background: 'linear-gradient(to right, #DBC977, rgba(219,201,119,0))' }} />

                            <button
                                onClick={() => setSelected(null)}
                                aria-label={t('close')}
                                style={{ position: 'absolute', top: '1.25rem', right: '1.25rem', width: 36, height: 36, border: '1px solid rgba(248,248,248,0.1)', background: 'transparent', color: 'rgba(248,248,248,0.4)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}
                            >
                                <X size={14} />
                            </button>

                            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem', paddingRight: '2.25rem' }}>
                                <div style={{ width: 52, height: 52, flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid rgba(219,201,119,0.45)', background: 'rgba(219,201,119,0.12)', color: '#DBC977' }}>
                                    <SelectedIcon size={22} />
                                </div>
                                <div>
                                    <span style={{ display: 'inline-flex', fontSize: '0.58rem', fontWeight: 800, letterSpacing: '0.2em', textTransform: 'uppercase', padding: '0.2rem 0.65rem', border: '1px solid rgba(219,201,119,0.4)', color: 'rgba(219,201,119,0.85)', marginBottom: '0.4rem' }}>
                                        {selectedItem.tag}
                                    </span>
                                    <h3 style={{ fontWeight: 700, fontSize: '1.1rem', color: '#F8F8F8' }}>{selectedItem.title}</h3>
                                </div>
                            </div>

                            <p style={{ fontSize: '0.7rem', fontWeight: 500, fontStyle: 'italic', color: 'rgba(248,248,248,0.35)', marginBottom: '0.75rem' }}>
                                {selectedItem.problem}
                            </p>

                            <p style={{ fontSize: '0.85rem', lineHeight: 1.8, fontWeight: 300, color: 'rgba(248,248,248,0.55)', marginBottom: '1rem' }}>
                                {selectedItem.desc}
                            </p>

                            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'baseline', gap: '0.4rem', marginBottom: '1.5rem' }}>
                                <span style={{ fontSize: '0.58rem', fontWeight: 800, letterSpacing: '0.15em', textTransform: 'uppercase', color: 'rgba(219,201,119,0.5)' }}>{t('outcomeLabel')}</span>
                                <span style={{ fontSize: '0.78rem', fontWeight: 500, color: 'rgba(219,201,119,0.85)' }}>{selectedItem.outcome}</span>
                            </div>

                            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.75rem', paddingTop: '1rem', borderTop: '1px solid rgba(248,248,248,0.05)', flexWrap: 'wrap' }}>
                                <Link
                                    href={selected !== null ? `/services/${serviceSlugs[selected]}` : '/services'}
                                    onClick={() => setSelected(null)}
                                    style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.65rem', fontWeight: 800, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#DBC977', textDecoration: 'none' }}
                                >
                                    <span>{t('viewDetail')}</span>
                                    <ArrowUpRight size={12} />
                                </Link>
                                {selectedItem.externalPartner ? (
                                    <a
                                        href={selectedItem.externalPartner.liveUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-1.5 border border-sky/45 bg-sky/15 px-4 py-2 text-[0.65rem] font-extrabold tracking-[0.15em] text-sky uppercase no-underline transition-colors hover:border-sky hover:bg-sky/25"
                                    >
                                        <span>{selectedItem.externalPartner.ctaLabel}</span>
                                        <ArrowUpRight size={11} aria-hidden="true" />
                                    </a>
                                ) : (
                                    <Link href="#contact" onClick={() => setSelected(null)}
                                          style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.65rem', fontWeight: 800, letterSpacing: '0.15em', textTransform: 'uppercase', color: '#DBC977', padding: '0.5rem 1rem', border: '1px solid rgba(219,201,119,0.35)', background: 'rgba(219,201,119,0.07)', textDecoration: 'none', transition: 'all 0.25s' }}
                                          onMouseEnter={e => { e.currentTarget.style.background = 'rgba(219,201,119,0.15)'; e.currentTarget.style.borderColor = 'rgba(219,201,119,0.6)' }}
                                          onMouseLeave={e => { e.currentTarget.style.background = 'rgba(219,201,119,0.07)'; e.currentTarget.style.borderColor = 'rgba(219,201,119,0.35)' }}>
                                        {t('ctaContact')} <ArrowUpRight size={11} />
                                    </Link>
                                )}
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

            <style>{`
                .services-layout { display: flex; flex-direction: column; gap: 3rem; align-items: flex-start; }
                .services-left { width: 100%; }
                .services-right { width: 100%; min-width: 0; }
                .service-card-last { grid-column: 1; }
                @media (min-width: 601px) {
                    .service-card-last { grid-column: span 2; }
                }
                @media (min-width: 1024px) {
                    .services-layout { flex-direction: row !important; gap: 5rem !important; }
                    .services-left { width: 280px; flex-shrink: 0; position: sticky; top: 8rem; }
                    .services-right { flex: 1; grid-template-columns: repeat(2, 1fr) !important; }
                }
                @media (max-width: 600px) { .services-right { grid-template-columns: 1fr !important; } }
            `}</style>
        </section>
    )
}