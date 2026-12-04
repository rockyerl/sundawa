import { ArrowUpRight, Briefcase, Calculator, ClipboardCheck, Layers } from 'lucide-react'
import { getTranslations } from 'next-intl/server'
import { Link } from '@/src/i18n/navigation'

interface RolePathway {
    role: string
    intent: string
    cta: string
    href: string
}

const ROLE_ICONS = [ClipboardCheck, Layers, Calculator, Briefcase]

export default async function RoleRoutingSection() {
    const t = await getTranslations('roleRouting')
    const pathways = t.raw('items') as RolePathway[]

    return (
        <section
            id="executive-pathways"
            aria-label={t('eyebrow')}
            className="relative border-y border-gold/15 bg-[#0A1626]/90 py-10 md:py-12"
        >
            <div className="container-main">
                <div className="mb-6 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
                    <div>
                        <span className="mb-1.5 inline-flex items-center gap-2 text-[0.65rem] font-extrabold tracking-[0.28em] text-gold uppercase">
                            <span className="h-0.5 w-4 bg-gold" aria-hidden="true" />
                            {t('eyebrow')}
                        </span>
                        <h2 className="text-lg font-black text-cream sm:text-xl">
                            {t('heading')}
                        </h2>
                    </div>
                    <p className="max-w-md text-xs leading-relaxed font-light text-cream/75">
                        {t('sub')}
                    </p>
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
                    {pathways.map((item, idx) => {
                        const Icon = ROLE_ICONS[idx] ?? Layers
                        return (
                            <Link
                                key={item.role}
                                href={item.href}
                                className="group flex min-h-[48px] flex-col justify-between border border-gold/20 bg-navy/90 p-5 no-underline transition-colors duration-200 hover:border-gold/60 hover:bg-[#132840]"
                            >
                                <div>
                                    <div className="mb-3 flex items-center justify-between gap-2">
                                        <span className="text-[0.65rem] font-extrabold tracking-[0.16em] text-sky uppercase">
                                            {item.role}
                                        </span>
                                        <Icon
                                            size={15}
                                            className="flex-shrink-0 text-gold/80 transition-colors group-hover:text-gold"
                                            aria-hidden="true"
                                        />
                                    </div>
                                    <p className="mb-4 text-xs leading-relaxed font-light text-cream/85">
                                        {item.intent}
                                    </p>
                                </div>

                                <span className="inline-flex items-center gap-1.5 text-[0.68rem] font-extrabold tracking-[0.14em] text-gold uppercase">
                                    <span>{item.cta}</span>
                                    <ArrowUpRight
                                        size={13}
                                        aria-hidden="true"
                                        className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                                    />
                                </span>
                            </Link>
                        )
                    })}
                </div>
            </div>
        </section>
    )
}
