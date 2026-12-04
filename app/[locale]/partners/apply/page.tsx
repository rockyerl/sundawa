import type { Metadata } from 'next'
import { getTranslations, setRequestLocale } from 'next-intl/server'
import { PartnerApplyPage } from '@/src/features/partners'
import { pageMetadata } from '@/lib/Seo'
import { BreadcrumbJsonLd } from '@/src/shared/ui'

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
    const { locale } = await params
    const base = await pageMetadata(locale, 'partnersApply', '/partners/apply')
    return {
        ...base,
        robots: { index: false, follow: true },
    }
}

export default async function PartnerApplyRoute({ params }: { params: Promise<{ locale: string }> }) {
    const { locale } = await params
    setRequestLocale(locale)
    const tPartners = await getTranslations({ locale, namespace: 'partnersPage' })
    const tBusiness = await getTranslations({ locale, namespace: 'businessPartnerPage' })
    const tApply = await getTranslations({ locale, namespace: 'partnerApplyPage' })

    return (
        <>
            <BreadcrumbJsonLd
                breadcrumbs={[
                    { name: tPartners('navTitle'), url: `/${locale}/partners` },
                    { name: tBusiness('navTitle'), url: `/${locale}/partners/business` },
                    { name: tApply('navTitle'), url: `/${locale}/partners/apply` },
                ]}
            />
            <PartnerApplyPage />
        </>
    )
}
