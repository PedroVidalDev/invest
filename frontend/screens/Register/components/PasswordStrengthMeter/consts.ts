import type { StrengthConfig, StrengthLevel } from './types'

export const STRENGTH_LEVEL_MAP: Record<StrengthLevel, StrengthConfig> = {
  0: { label: '', barClass: 'bg-border-subtle', textClass: 'text-muted' },
  1: { label: 'Fraca', barClass: 'bg-error', textClass: 'text-error-text' },
  2: {
    label: 'Razoável',
    barClass: 'bg-warning',
    textClass: 'text-warning-highlight',
  },
  3: { label: 'Boa', barClass: 'bg-primary', textClass: 'text-primary' },
  4: {
    label: 'Forte',
    barClass: 'bg-accent-emerald',
    textClass: 'text-accent-emerald',
  },
}

export const STRENGTH_BAR_INDEXES = [1, 2, 3, 4] as const
