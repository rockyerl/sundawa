export type ExperimentId = 'EXP-001'
export type ExperimentVariant = 'control' | 'variant_b'

export interface ExperimentDefinition {
    id: ExperimentId
    name: string
    status: 'NOT_READY' | 'ACTIVE' | 'STOPPED'
    defaultVariant: ExperimentVariant
}

export const EXPERIMENT_REGISTRY: Record<ExperimentId, ExperimentDefinition> = {
    'EXP-001': {
        id: 'EXP-001',
        name: 'Homepage problem vs service headline',
        // SDG-05: Remains NOT_READY (control-only) until baseline & sample-size feasibility are approved
        status: 'NOT_READY',
        defaultVariant: 'control',
    },
}

const ASSIGNMENT_STORAGE_PREFIX = 'sundawa_exp_'

/**
 * Global kill-switch / rollback check (AC-05-03).
 * Experiments never run unless NEXT_PUBLIC_ENABLE_EXPERIMENTS === 'true' AND registry status === 'ACTIVE'.
 */
export function isExperimentActive(experimentId: ExperimentId): boolean {
    if (process.env.NEXT_PUBLIC_ENABLE_EXPERIMENTS !== 'true') {
        return false
    }
    return EXPERIMENT_REGISTRY[experimentId]?.status === 'ACTIVE'
}

/**
 * Deterministic sticky 50:50 assignment when an experiment is explicitly activated.
 * Always returns `control` while `NOT_READY` or rolled back (`SDG-05`).
 */
export function resolveExperimentVariant(experimentId: ExperimentId): ExperimentVariant {
    const definition = EXPERIMENT_REGISTRY[experimentId]
    if (!definition || !isExperimentActive(experimentId)) {
        return definition?.defaultVariant ?? 'control'
    }

    if (typeof window === 'undefined' || !('localStorage' in window) || !window.localStorage) {
        return definition.defaultVariant
    }

    try {
        const storageKey = `${ASSIGNMENT_STORAGE_PREFIX}${experimentId}`
        const existing = window.localStorage.getItem(storageKey)
        if (existing === 'control' || existing === 'variant_b') {
            return existing
        }

        const array = new Uint32Array(1)
        window.crypto.getRandomValues(array)
        const assigned: ExperimentVariant = array[0] % 2 === 0 ? 'control' : 'variant_b'
        window.localStorage.setItem(storageKey, assigned)
        return assigned
    } catch {
        return definition.defaultVariant
    }
}
