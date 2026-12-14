export interface PasswordStrengthMeterProps {
  password: string
}

export type StrengthLevel = 0 | 1 | 2 | 3 | 4

export interface StrengthConfig {
  label: string
  barClass: string
  textClass: string
}
