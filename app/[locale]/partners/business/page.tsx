import type { Metadata } from 'next'
import { getTranslations, setRequestLocale } from 'next-intl/server'
import { BusinessPartnerPage } from '@/src/features/partners'
import { pageMetadata } from '@/lib/Seo'
import { BreadcrumbJsonLd } from '@/src/shared/ui'

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
    const { locale } = await params
    return pageMetadata(locale, 'partnersBusiness', '/partners/business')
}

export default async function BusinessPartnerRoute({ params }: { params: Promise<{ locale: string }> }) {
    const { locale } = await params
    setRequestLocale(locale)
    const tPartners = await getTranslations({ locale, namespace: 'partnersPage' })
    const tBusiness = await getTranslations({ locale, namespace: 'businessPartnerPage' })

    return (
        <>
            <BreadcrumbJsonLd
                breadcrumbs={[
                    { name: tPartners('navTitle'), url: `/${locale}/partners` },
                    { name: tBusiness('navTitle'), url: `/${locale}/partners/business` },
                ]}
            />
            <BusinessPartnerPage />
        </>
    )
}
