import { formatMessage } from '@/i18n'
import type { TranslationDictionary } from '@/i18n/types'
import { ApiError } from '@/services/client'
import { isValidEmail, MIN_PASSWORD_LENGTH } from '@/utils/validation'
import type {
  LoginFieldErrors,
  LoginFormValues,
  RecoveryFieldErrors,
  RecoveryFormValues,
} from './types'

export const DEFAULT_RESEND_COOLDOWN_SECONDS = 180

export const validateLoginForm = (
  values: LoginFormValues,
  t: TranslationDictionary,
): LoginFieldErrors => {
  const errors: LoginFieldErrors = {}

  if (!values.email.trim()) {
    errors.email = t.login.validation.emailRequired
  } else if (!isValidEmail(values.email)) {
    errors.email = t.login.validation.emailInvalid
  }

  if (!values.password) {
    errors.password = t.login.validation.passwordRequired
  }

  return errors
}

export const validateRecoveryConfirmForm = (
  values: RecoveryFormValues,
  t: TranslationDictionary,
): RecoveryFieldErrors => {
  const errors: RecoveryFieldErrors = {}

  if (!values.email.trim() || !isValidEmail(values.email)) {
    errors.email = t.login.validation.emailInvalid
  }

  if (values.code.replace(/\D/g, '').length !== 6) {
    errors.code = t.login.validation.codeInvalid
  }

  if (values.newPassword.length < MIN_PASSWORD_LENGTH) {
    errors.newPassword = formatMessage(t.login.validation.newPasswordMin, {
      min: MIN_PASSWORD_LENGTH,
    })
  }

  if (values.confirmPassword !== values.newPassword) {
    errors.confirmPassword = t.login.validation.passwordsMismatch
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

export const mapLoginError = (
  error: unknown,
  t: TranslationDictionary,
): string => {
  if (error instanceof ApiError) {
    if (error.status === 401) return t.login.errors.invalidCredentials
    if (error.status === 403) return t.login.errors.accountInactive
    if (error.status === 0) return t.common.networkError
    return error.message || t.login.errors.genericLogin
  }

  return t.login.errors.genericLogin
}

export const mapVerificationError = (
  error: unknown,
  t: TranslationDictionary,
): string => {
  if (error instanceof ApiError) {
    if (error.status === 400) return t.login.errors.tokenInvalid
    if (error.status === 404) return t.login.errors.tokenNotFound
    if (error.status === 410) return t.login.errors.tokenExpired
    if (error.status === 429) return t.login.errors.tokenRateLimit
    if (error.status === 503) return t.login.errors.tokenDelivery
    if (error.status === 0) return t.common.networkError
    return error.message
  }

  return t.login.errors.genericVerification
}

export const mapRecoveryError = (
  error: unknown,
  t: TranslationDictionary,
): string => {
  if (error instanceof ApiError) {
    if (error.status === 400) return t.login.errors.recoveryInvalid
    if (error.status === 0) return t.common.networkError
    return error.message
  }

  return t.login.errors.genericRecovery
}
