import { PRODUCT_SPECS } from '@/src/features/products/data'

/**
 * Single Source of Truth (SSOT) for Sundawa Teknologi public portfolio & service scope numbers.
 * Prevents numeric drift across pages, dictionaries (id.json/en.json), and stats cards.
 * Verification evidence for track-record claims lives in `lib/evidenceRegistry.ts`.
 */
export const SUNDAWA_BRAND_ARCHITECTURE = {
    masterBrand: 'SUNDAWA — Enterprise IT Services & Software Engineering',
    legalName: 'PT Sundawa Teknologi Indonesia',
    coreBusinessCategory: 'Engineering',
    productPortfolioCategory: 'Products',
    supportingBusinessCategory: 'Creative',
} as const

export const COMPANY_SCOPE_METRICS = {
    coreEngineeringServices: 5,
    creativeSupportingServices: 1,
    totalCatalogServices: 6,
    industrySectors: 6,
    coreEnterprisePlatforms: 4,
    productsAndShowcases: PRODUCT_SPECS.length,
} as const

export const COMPANY_TRACK_RECORD = {
    projectsCompleted: '30+',
    activeClients: '15+',
    yearsExperience: '5+',
    engineeringProfessionals: '10+',
} as const
