import { formatMessage } from '@/i18n'
import type { TranslationDictionary } from '@/i18n/types'
import { ApiError } from '@/services/client'
import { isValidEmail, MIN_PASSWORD_LENGTH } from '@/utils/validation'
import type { RegisterFieldErrors, RegisterFormValues } from './types'

export const DEFAULT_RESEND_COOLDOWN_SECONDS = 180

export const validateRegisterForm = (
  values: RegisterFormValues,
  t: TranslationDictionary,
): RegisterFieldErrors => {
  const errors: RegisterFieldErrors = {}

  if (!values.name.trim()) {
    errors.name = t.register.validation.nameRequired
  } else if (values.name.trim().length < 2) {
    errors.name = t.register.validation.nameMin
  }

  if (!values.email.trim()) {
    errors.email = t.register.validation.emailRequired
  } else if (!isValidEmail(values.email)) {
    errors.email = t.register.validation.emailInvalid
  }

  if (!values.password) {
    errors.password = t.register.validation.passwordRequired
  } else if (values.password.length < MIN_PASSWORD_LENGTH) {
    errors.password = formatMessage(t.register.validation.passwordMin, {
      min: MIN_PASSWORD_LENGTH,
    })
  }

  if (!values.confirmPassword) {
    errors.confirmPassword = t.register.validation.confirmRequired
  } else if (values.confirmPassword !== values.password) {
    errors.confirmPassword = t.register.validation.passwordsMismatch
  }

  return errors
}

export const parseCooldownSeconds = (message: string): number => {
  const match = message.match(/(\d+)/)
  if (!match) return DEFAULT_RESEND_COOLDOWN_SECONDS
  const parsed = Number.parseInt(match[1], 10)
  return Number.isFinite(parsed) && parsed > 0
    ? parsed
    : DEFAULT_RESEND_COOLDOWN_SECONDS
}

export const mapRegisterError = (
  error: unknown,
  t: TranslationDictionary,
): string => {
  if (error instanceof ApiError) {
    if (error.status === 409) return t.register.errors.emailExists
    if (error.status === 0) return t.common.networkError
    return error.message || t.register.errors.genericRegister
  }

  return t.register.errors.genericRegister
}

export const mapVerificationError = (
  error: unknown,
  t: TranslationDictionary,
): string => {
  if (error instanceof ApiError) {
    if (error.status === 400) return t.register.errors.tokenInvalid
    if (error.status === 410) return t.register.errors.tokenExpired
    if (error.status === 429) return t.register.errors.tokenRateLimit
    if (error.status === 503) return t.register.errors.tokenDelivery
    if (error.status === 0) return t.common.networkError
    return error.message
  }

  return t.register.errors.genericVerification
}
