import { afterEach, describe, expect, it } from 'vitest'
import { EXPERIMENT_REGISTRY, isExperimentActive, resolveExperimentVariant } from './experiments'

describe('experimentation registry & rollback safety (SDG-05)', () => {
    const originalEnv = process.env.NEXT_PUBLIC_ENABLE_EXPERIMENTS

    afterEach(() => {
        process.env.NEXT_PUBLIC_ENABLE_EXPERIMENTS = originalEnv
    })

    it('keeps EXP-001 NOT_READY and strictly returns control until feasibility is approved', () => {
        expect(EXPERIMENT_REGISTRY['EXP-001'].status).toBe('NOT_READY')
        expect(isExperimentActive('EXP-001')).toBe(false)
        expect(resolveExperimentVariant('EXP-001')).toBe('control')
    })

    it('enforces kill-switch rollback even when NEXT_PUBLIC_ENABLE_EXPERIMENTS is unset or false', () => {
        process.env.NEXT_PUBLIC_ENABLE_EXPERIMENTS = 'false'
        expect(isExperimentActive('EXP-001')).toBe(false)
        expect(resolveExperimentVariant('EXP-001')).toBe('control')
    })
})
