import { MIN_PASSWORD_LENGTH } from '@/utils/validation'
import type { StrengthLevel } from './types'

export const evaluatePasswordStrength = (password: string): StrengthLevel => {
  if (!password) return 0

  let score = 0
  if (password.length >= MIN_PASSWORD_LENGTH) score += 1
  if (/[a-z]/.test(password) && /[A-Z]/.test(password)) score += 1
  if (/\d/.test(password)) score += 1
  if (/[^a-zA-Z0-9]/.test(password) || password.length >= 12) score += 1

  return Math.max(1, Math.min(4, score)) as StrengthLevel
}
