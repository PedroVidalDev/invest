export interface PasswordStrengthMeterProps {
  password: string
}

export type StrengthLevel = 0 | 1 | 2 | 3 | 4

export type StrengthLabelKey = 'weak' | 'fair' | 'good' | 'strong'

export interface StrengthConfig {
  labelKey?: StrengthLabelKey
  barClass: string
  textClass: string
}
