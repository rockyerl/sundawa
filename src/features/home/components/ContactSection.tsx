'use client'
import { motion, useInView } from 'framer-motion'
import { useRef, useEffect } from 'react'
import { Mail, Phone, ArrowUpRight, MapPin } from 'lucide-react'
import Image from 'next/image'
import { useTranslations } from 'next-intl'
import { Link } from '@/src/i18n/navigation'
import { buildWhatsAppUrl, COMPANY_CONTACT } from '@/lib/contact'
import { trackWhatsAppClick } from '@/lib/analytics'

const LinkedInIcon = () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
        <rect width="4" height="12" x="2" y="9" />
        <circle cx="4" cy="4" r="2" />
    </svg>
)

const WhatsAppIcon = () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
    </svg>
)

type IconComponent = React.ComponentType<{ size?: number; strokeWidth?: number }>

export default function ContactSection() {
    const t = useTranslations('contact')
    const tf = useTranslations('finalCta')
    const ref = useRef(null)
    const inView = useInView(ref, { once: true, margin: '-80px' })
    const readinessPoints = tf.raw('points') as string[]

    useEffect(() => {
        if (document.querySelector('script[src="https://widget.clutch.co/static/js/widget.js"]')) return

        const script = document.createElement('script')
        script.src = 'https://widget.clutch.co/static/js/widget.js'
        script.async = true
        document.body.appendChild(script)
    }, [])

    const contacts: { icon: IconComponent; label: string; value: string; href: string; desc: string }[] = [
        { icon: Phone, label: t('phoneLabel'), value: COMPANY_CONTACT.phoneDisplay, href: COMPANY_CONTACT.telHref, desc: t('phoneDesc') },
        { icon: Mail, label: 'Email', value: COMPANY_CONTACT.email, href: COMPANY_CONTACT.emailHref, desc: t('emailDesc') },
        { icon: LinkedInIcon, label: 'LinkedIn', value: 'Sundawa Teknologi Indonesia', href: COMPANY_CONTACT.linkedinUrl, desc: t('linkedinDesc') },
    ]

    return (
        <>
            <section id="contact" ref={ref} className="relative py-16 md:py-28 overflow-hidden">
                <div className="absolute inset-0 pointer-events-none" style={{ backgroundImage: `linear-gradient(rgba(219,201,119,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(219,201,119,0.04) 1px, transparent 1px)`, backgroundSize: '80px 80px' }} />
                <div className="absolute -top-40 -right-40 w-[600px] h-[600px] rounded-full pointer-events-none" style={{ background: 'radial-gradient(circle, rgba(0,86,170,0.12) 0%, transparent 70%)', border: '1px solid rgba(219,201,119,0.06)' }} />
                <div className="absolute -bottom-20 -left-20 w-[400px] h-[400px] rounded-full pointer-events-none" style={{ background: 'radial-gradient(circle, rgba(219,201,119,0.06) 0%, transparent 70%)' }} />

                <div className="container-main relative z-10">
                    <motion.div initial={{ opacity: 0, x: -20 }} animate={inView ? { opacity: 1, x: 0 } : {}} className="flex items-center gap-4 mb-12 md:mb-20">
                        <span className="text-xs font-bold tracking-[0.3em] uppercase text-[#DBC977]"><span className="inline-block w-4 h-0.5 bg-[#DBC977] mr-2 align-middle" />{t('label')}</span>
                        <div className="flex-1 h-px bg-gradient-to-r from-[#DBC977]/40 to-transparent" />
                    </motion.div>

                    <div className="grid grid-cols-[minmax(0,1fr)] lg:grid-cols-[1.1fr_0.9fr] gap-12 lg:gap-14 xl:gap-20 items-center">
                        <div className="min-w-0">
                            <motion.div initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.1 }}>
                                <div className="relative">
                                    <span className="text-xs font-bold tracking-[0.25em] uppercase text-[#DBC977] mb-4 block">{t('readyToStart')}</span>
                                    <div style={{ lineHeight: 1.08 }}>
                                        <span className="block font-black break-words" style={{ fontSize: 'clamp(1.35rem, 5.2vw, 2.75rem)', color: '#F8F8F8', letterSpacing: '-0.02em' }}>{t('line1')}</span>
                                        <span className="block font-black break-words" style={{ fontSize: 'clamp(1.45rem, 5.8vw, 3.1rem)', color: '#DBC977', letterSpacing: '-0.03em' }}>{t('line2')}</span>
                                        <span className="block font-black break-words" style={{ fontSize: 'clamp(1.35rem, 5.2vw, 2.75rem)', color: '#F8F8F8', letterSpacing: '-0.02em' }}>{t('line3')}</span>
                                    </div>
                                    <div className="flex items-center gap-3 mt-5">
                                        <div className="w-12 h-[2px] bg-[#DBC977]" />
                                        <div className="w-1.5 h-1.5 bg-[#DBC977] rotate-45" />
                                        <div className="flex-1 h-px bg-gradient-to-r from-[#DBC977]/20 to-transparent" />
                                    </div>
                                </div>
                            </motion.div>

                            <motion.div id="final-cta" initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.2 }} className="mt-7 space-y-2.5">
                                {readinessPoints.map((point, idx) => (
                                    <p key={idx} className="m-0 flex items-start gap-2.5 text-xs leading-relaxed font-light text-cream/80 sm:text-sm">
                                        <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rotate-45 bg-gold" aria-hidden="true" />
                                        <span>{point}</span>
                                    </p>
                                ))}
                                <p className="pt-1 text-xs leading-relaxed font-light text-cream/70">
                                    {tf('supporting')}
                                </p>
                            </motion.div>

                            <motion.div initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.25 }} className="mt-8 flex flex-wrap items-center gap-4">
                                <Link
                                    href="/contact"
                                    className="inline-flex items-center gap-4 group"
                                    style={{ padding: '16px 32px', background: '#DBC977', color: '#0E1E30', fontWeight: 900, fontSize: '13px', letterSpacing: '0.2em', textTransform: 'uppercase', transition: 'background 0.25s, color 0.25s', textDecoration: 'none', display: 'inline-flex', alignItems: 'center' }}
                                    onMouseEnter={(e: React.MouseEvent<HTMLAnchorElement>) => { e.currentTarget.style.background = '#F8F8F8' }}
                                    onMouseLeave={(e: React.MouseEvent<HTMLAnchorElement>) => { e.currentTarget.style.background = '#DBC977' }}
                                >
                                    <span>{t('ctaForm')}</span>
                                    <ArrowUpRight size={18} aria-hidden="true" className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300" />
                                </Link>
                                <a
                                    href={COMPANY_CONTACT.emailHref}
                                    className="inline-flex items-center gap-2 border border-gold/30 px-6 py-4 text-xs font-extrabold tracking-[0.18em] text-gold uppercase no-underline transition-colors duration-200 hover:border-gold hover:bg-gold/10"
                                >
                                    <span>{t('label')}</span>
                                    <ArrowUpRight size={15} aria-hidden="true" />
                                </a>
                            </motion.div>
                        </div>

                        <div className="flex flex-col gap-4">
                            {contacts.map((c, i) => (
                                <motion.a key={c.label} href={c.href} target={c.href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer"
                                          initial={{ opacity: 0, x: 30 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ delay: 0.2 + i * 0.12 }}
                                          className="group relative flex items-center gap-4 p-4 sm:gap-6 sm:p-6 transition-all duration-300 hover:-translate-y-0.5"
                                          style={{ background: '#0E1E30', border: '1px solid rgba(219,201,119,0.18)', clipPath: 'polygon(0 0, calc(100% - 16px) 0, 100% 16px, 100% 100%, 16px 100%, 0 calc(100% - 16px))', textDecoration: 'none' }}>
                                    <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" style={{ background: 'linear-gradient(135deg, rgba(219,201,119,0.06) 0%, transparent 60%)' }} />
                                    <div className="relative flex-shrink-0">
                                        <div className="w-12 h-12 sm:w-14 sm:h-14 flex-shrink-0 flex items-center justify-center text-[#DBC977] transition-all duration-300 group-hover:scale-105"
                                             style={{ background: 'rgba(219,201,119,0.08)', border: '1px solid rgba(219,201,119,0.25)', clipPath: 'polygon(0 0, calc(100% - 8px) 0, 100% 8px, 100% 100%, 8px 100%, 0 calc(100% - 8px))' }}>
                                            <c.icon size={18} strokeWidth={1.5} aria-hidden="true" />
                                        </div>
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <div className="text-[10px] font-bold tracking-[0.2em] uppercase text-[#DBC977] mb-1">{c.label}</div>
                                        <div className="text-sm font-semibold text-[#F8F8F8] group-hover:text-[#DBC977] transition-colors duration-300 break-words sm:truncate">{c.value}</div>
                                        <div className="text-xs text-[#F8F8F8]/75 mt-0.5">{c.desc}</div>
                                    </div>
                                    <ArrowUpRight size={14} aria-hidden="true" className="flex-shrink-0 text-[#DBC977]/0 group-hover:text-[#DBC977]/80 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                                    <div className="absolute bottom-0 left-6 right-6 h-px opacity-0 group-hover:opacity-100 transition-opacity duration-300" style={{ background: 'linear-gradient(90deg, transparent, rgba(219,201,119,0.4), transparent)' }} />
                                </motion.a>
                            ))}

                            <motion.div initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ delay: 0.6 }} className="flex items-center gap-2 mt-2 pl-2">
                                <MapPin size={11} aria-hidden="true" className="text-[#DBC977]/80" />
                                <span className="text-xs text-[#F8F8F8]/75 tracking-wider uppercase">{t('location')}</span>
                            </motion.div>

                            <div className="mt-4 pl-2 max-w-full overflow-x-auto">
                                <div
                                    className="clutch-widget"
                                    data-url="https://widget.clutch.co"
                                    data-widget-type="1"
                                    data-height="40"
                                    data-nofollow="false"
                                    data-expandifr="true"
                                    data-clutchcompany-id="2720297"
                                />
                            </div>
                        </div>
                    </div>

                    <motion.div initial={{ scaleX: 0 }} animate={inView ? { scaleX: 1 } : {}} transition={{ delay: 0.7, duration: 0.8 }} className="mt-16 md:mt-24 h-px origin-left" style={{ background: 'linear-gradient(90deg, rgba(219,201,119,0.3), rgba(219,201,119,0.05), transparent)' }} />
                </div>
            </section>

            <motion.a href={buildWhatsAppUrl(t('waMessage'))} target="_blank" rel="noopener noreferrer"
                      onClick={() => trackWhatsAppClick({ topic: 'Floating WhatsApp Mascot', sourceUrl: '/' })}
                      initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 1.2, duration: 0.4 }}
                      className="fixed bottom-4 right-4 md:bottom-8 md:right-8 z-50 group flex items-center gap-3" style={{ textDecoration: 'none' }}>
                <span className="hidden md:block text-[11px] font-bold tracking-[0.15em] uppercase opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                      style={{ color: '#0E1E30', background: '#DBC977', padding: '6px 14px', clipPath: 'polygon(0 0, calc(100% - 8px) 0, 100% 8px, 100% 100%, 0 100%)', whiteSpace: 'nowrap', pointerEvents: 'none' }}>
                    {t('waTooltip')}
                </span>

                <motion.div
                    animate={{ y: [0, -5, 0] }}
                    transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                    className="relative w-14 h-14 md:w-16 md:h-16 rounded-full transition-transform duration-300 group-hover:scale-110"
                    style={{ background: '#0E1E30', border: '2px solid #DBC977', boxShadow: '0 0 30px rgba(219,201,119,0.3), 0 8px 24px rgba(0,0,0,0.4)' }}
                >
                    <span className="absolute inset-0 rounded-full animate-ping opacity-20" style={{ background: '#DBC977' }} />
                    <div className="relative w-full h-full rounded-full overflow-hidden">
                        <Image src="/assets/call.png" alt="Chat dengan kami" fill className="object-cover" sizes="64px" />
                    </div>

                    {/* WhatsApp badge, so it's still clear where the chat goes */}
                    <div className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full flex items-center justify-center"
                         style={{ background: '#25D366', border: '2px solid #0E1E30', boxShadow: '0 2px 8px rgba(0,0,0,0.4)' }}>
                        <span style={{ color: 'white', transform: 'scale(0.6)' }}><WhatsAppIcon /></span>
                    </div>
                </motion.div>
            </motion.a>
        </>
    )
}