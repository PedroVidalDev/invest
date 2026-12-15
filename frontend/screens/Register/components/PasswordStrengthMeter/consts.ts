import type { StrengthConfig, StrengthLevel } from './types'

export const STRENGTH_LEVEL_MAP: Record<StrengthLevel, StrengthConfig> = {
  0: { barClass: 'bg-border-subtle', textClass: 'text-muted' },
  1: { labelKey: 'weak', barClass: 'bg-error', textClass: 'text-error-text' },
  2: {
    labelKey: 'fair',
    barClass: 'bg-warning',
    textClass: 'text-warning-highlight',
  },
  3: { labelKey: 'good', barClass: 'bg-primary', textClass: 'text-primary' },
  4: {
    labelKey: 'strong',
    barClass: 'bg-accent-emerald',
    textClass: 'text-accent-emerald',
  },
}

export const STRENGTH_BAR_INDEXES = [1, 2, 3, 4] as const
