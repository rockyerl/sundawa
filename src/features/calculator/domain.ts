export type CalculatorCurrency = 'IDR' | 'USD' | 'GBP' | 'EUR'

export const CALCULATOR_CURRENCIES: readonly CalculatorCurrency[] = ['IDR', 'USD', 'GBP', 'EUR'] as const

export interface LegacyCostInputs {
    staffCount: number
    manualHoursPerWeek: number
    hourlyCost: number
    monthlyMaintenance: number
    downtimeHoursPerMonth: number
    downtimeCostPerHour: number
    /** Target modernization efficiency gain percentage (20–70, default 50 with +/-10% band). */
    efficiencyGainPct?: number
}

export interface LegacyCostBreakdown {
    annualManualWaste: number
    annualMaintenanceDrain: number
    annualDowntimeLoss: number
    totalAnnualCost: number
    threeYearCumulativeCost: number
    assumedEfficiencyGainPct: number
    savingsRateLowPct: number
    savingsRateHighPct: number
    estimatedPointSavings: number
    estimatedAnnualSavingsLow: number
    estimatedAnnualSavingsHigh: number
}

export const DEFAULT_EFFICIENCY_GAIN_PCT = 50
export const MIN_EFFICIENCY_GAIN_PCT = 20
export const MAX_EFFICIENCY_GAIN_PCT = 70
const SENSITIVITY_SPREAD_PCT = 10

export const DEFAULT_INPUTS_BY_CURRENCY: Record<CalculatorCurrency, LegacyCostInputs> = {
    IDR: {
        staffCount: 15,
        manualHoursPerWeek: 6,
        hourlyCost: 75_000,
        monthlyMaintenance: 25_000_000,
        downtimeHoursPerMonth: 8,
        downtimeCostPerHour: 2_500_000,
        efficiencyGainPct: DEFAULT_EFFICIENCY_GAIN_PCT,
    },
    USD: {
        staffCount: 15,
        manualHoursPerWeek: 6,
        hourlyCost: 35,
        monthlyMaintenance: 3_500,
        downtimeHoursPerMonth: 8,
        downtimeCostPerHour: 600,
        efficiencyGainPct: DEFAULT_EFFICIENCY_GAIN_PCT,
    },
    GBP: {
        staffCount: 15,
        manualHoursPerWeek: 6,
        hourlyCost: 28,
        monthlyMaintenance: 2_800,
        downtimeHoursPerMonth: 8,
        downtimeCostPerHour: 480,
        efficiencyGainPct: DEFAULT_EFFICIENCY_GAIN_PCT,
    },
    EUR: {
        staffCount: 15,
        manualHoursPerWeek: 6,
        hourlyCost: 32,
        monthlyMaintenance: 3_200,
        downtimeHoursPerMonth: 8,
        downtimeCostPerHour: 550,
        efficiencyGainPct: DEFAULT_EFFICIENCY_GAIN_PCT,
    },
}

export const CALCULATOR_ASSUMPTIONS = {
    weeksPerYear: 50,
    monthsPerYear: 12,
    defaultEfficiencyGainPct: DEFAULT_EFFICIENCY_GAIN_PCT,
    sensitivitySpreadPct: SENSITIVITY_SPREAD_PCT,
} as const

function clampNonNegative(value: number): number {
    return Number.isFinite(value) && value > 0 ? value : 0
}

function clampEfficiencyPct(value: number | undefined): number {
    if (typeof value !== 'number' || !Number.isFinite(value)) {
        return DEFAULT_EFFICIENCY_GAIN_PCT
    }
    return Math.min(MAX_EFFICIENCY_GAIN_PCT, Math.max(MIN_EFFICIENCY_GAIN_PCT, Math.round(value)))
}

export function calculateLegacyCost(inputs: LegacyCostInputs): LegacyCostBreakdown {
    const staff = clampNonNegative(inputs.staffCount)
    const manualHours = clampNonNegative(inputs.manualHoursPerWeek)
    const hourlyCost = clampNonNegative(inputs.hourlyCost)
    const monthlyMaintenance = clampNonNegative(inputs.monthlyMaintenance)
    const downtimeHours = clampNonNegative(inputs.downtimeHoursPerMonth)
    const downtimeCost = clampNonNegative(inputs.downtimeCostPerHour)

    const assumedEfficiencyGainPct = clampEfficiencyPct(inputs.efficiencyGainPct)
    const savingsRateLowPct = Math.max(10, assumedEfficiencyGainPct - SENSITIVITY_SPREAD_PCT)
    const savingsRateHighPct = Math.min(80, assumedEfficiencyGainPct + SENSITIVITY_SPREAD_PCT)

    const annualManualWaste = Math.round(
        staff * manualHours * CALCULATOR_ASSUMPTIONS.weeksPerYear * hourlyCost,
    )
    const annualMaintenanceDrain = Math.round(
        monthlyMaintenance * CALCULATOR_ASSUMPTIONS.monthsPerYear,
    )
    const annualDowntimeLoss = Math.round(
        downtimeHours * CALCULATOR_ASSUMPTIONS.monthsPerYear * downtimeCost,
    )

    const totalAnnualCost = annualManualWaste + annualMaintenanceDrain + annualDowntimeLoss
    const threeYearCumulativeCost = totalAnnualCost * 3

    return {
        annualManualWaste,
        annualMaintenanceDrain,
        annualDowntimeLoss,
        totalAnnualCost,
        threeYearCumulativeCost,
        assumedEfficiencyGainPct,
        savingsRateLowPct,
        savingsRateHighPct,
        estimatedPointSavings: Math.round(totalAnnualCost * (assumedEfficiencyGainPct / 100)),
        estimatedAnnualSavingsLow: Math.round(totalAnnualCost * (savingsRateLowPct / 100)),
        estimatedAnnualSavingsHigh: Math.round(totalAnnualCost * (savingsRateHighPct / 100)),
    }
}

export function formatCurrencyAmount(amount: number, currency: CalculatorCurrency): string {
    const locale =
        currency === 'IDR'
            ? 'id-ID'
            : currency === 'GBP'
              ? 'en-GB'
              : currency === 'EUR'
                ? 'de-DE'
                : 'en-US'

    return new Intl.NumberFormat(locale, {
        style: 'currency',
        currency,
        maximumFractionDigits: 0,
    }).format(amount)
}
