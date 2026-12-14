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
): LoginFieldErrors => {
  const errors: LoginFieldErrors = {}

  if (!values.email.trim()) {
    errors.email = 'Informe seu e-mail.'
  } else if (!isValidEmail(values.email)) {
    errors.email = 'Informe um e-mail válido.'
  }

  if (!values.password) {
    errors.password = 'Informe sua senha.'
  }

  return errors
}

export const validateRecoveryConfirmForm = (
  values: RecoveryFormValues,
): RecoveryFieldErrors => {
  const errors: RecoveryFieldErrors = {}

  if (!values.email.trim() || !isValidEmail(values.email)) {
    errors.email = 'Informe um e-mail válido.'
  }

  if (values.code.replace(/\D/g, '').length !== 6) {
    errors.code = 'Informe o código de 6 dígitos enviado por e-mail.'
  }

  if (values.newPassword.length < MIN_PASSWORD_LENGTH) {
    errors.newPassword = `A nova senha deve ter pelo menos ${MIN_PASSWORD_LENGTH} caracteres.`
  }

  if (values.confirmPassword !== values.newPassword) {
    errors.confirmPassword = 'As senhas não coincidem.'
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

export const mapLoginError = (error: unknown): string => {
  if (error instanceof ApiError) {
    if (error.status === 401) {
      return 'E-mail ou senha inválidos. Verifique seus dados e tente novamente.'
    }
    if (error.status === 403) {
      return 'Sua conta está inativa. Entre em contato com o suporte para reativá-la.'
    }
    if (error.status === 0) {
      return error.message
    }
    return error.message || 'Não foi possível realizar o login.'
  }

  return 'Não foi possível realizar o login. Tente novamente.'
}

export const mapVerificationError = (error: unknown): string => {
  if (error instanceof ApiError) {
    if (error.status === 400) {
      return 'Código inválido. Verifique os dígitos e tente novamente.'
    }
    if (error.status === 404) {
      return 'Nenhum código ativo encontrado. Solicite um novo código.'
    }
    if (error.status === 410) {
      return 'Este código expirou. Solicite um novo código para continuar.'
    }
    if (error.status === 429) {
      return 'Limite de tentativas ou intervalo de reenvio atingido. Aguarde antes de tentar novamente.'
    }
    if (error.status === 503) {
      return 'Não foi possível enviar o e-mail de verificação agora. Tente novamente em instantes.'
    }
    return error.message
  }

  return 'Erro ao validar o código de verificação.'
}

export const mapRecoveryError = (error: unknown): string => {
  if (error instanceof ApiError) {
    if (error.status === 400) {
      return 'Código inválido ou expirado. Solicite um novo código e tente novamente.'
    }
    if (error.status === 0) {
      return error.message
    }
    return error.message
  }

  return 'Não foi possível concluir a recuperação de senha.'
}
