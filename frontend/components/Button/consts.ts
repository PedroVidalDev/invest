import type { ButtonSize, ButtonVariant } from './types'

export const BUTTON_VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    'bg-primary text-white hover:bg-hover shadow-lg shadow-primary/25 focus-visible:ring-primary/50',
  emerald:
    'bg-accent-emerald text-dark hover:bg-success-highlight shadow-lg shadow-success/20 focus-visible:ring-success-highlight/50',
  secondary:
    'bg-surface-elevated text-foreground border border-border-subtle hover:border-primary/50 hover:bg-surface-elevated/80 focus-visible:ring-primary/40',
  ghost:
    'bg-transparent text-muted hover:text-foreground hover:bg-surface-elevated/60 focus-visible:ring-primary/30',
}

export const BUTTON_SIZE_CLASSES: Record<ButtonSize, string> = {
  md: 'h-11 px-4 text-sm',
  lg: 'h-12 px-5 text-sm',
}
