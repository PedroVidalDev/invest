import { ApiError } from '@/services/client'
import { isValidEmail, MIN_PASSWORD_LENGTH } from '@/utils/validation'
import type { RegisterFieldErrors, RegisterFormValues } from './types'

export const DEFAULT_RESEND_COOLDOWN_SECONDS = 180

export const validateRegisterForm = (
  values: RegisterFormValues,
): RegisterFieldErrors => {
  const errors: RegisterFieldErrors = {}

  if (!values.name.trim()) {
    errors.name = 'Informe seu nome completo.'
  } else if (values.name.trim().length < 2) {
    errors.name = 'O nome deve ter pelo menos 2 caracteres.'
  }

  if (!values.email.trim()) {
    errors.email = 'Informe seu e-mail.'
  } else if (!isValidEmail(values.email)) {
    errors.email = 'Informe um e-mail válido.'
  }

  if (!values.password) {
    errors.password = 'Crie uma senha de acesso.'
  } else if (values.password.length < MIN_PASSWORD_LENGTH) {
    errors.password = `A senha deve ter pelo menos ${MIN_PASSWORD_LENGTH} caracteres.`
  }

  if (!values.confirmPassword) {
    errors.confirmPassword = 'Confirme sua senha.'
  } else if (values.confirmPassword !== values.password) {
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

export const mapRegisterError = (error: unknown): string => {
  if (error instanceof ApiError) {
    if (error.status === 409) {
      return 'Já existe uma conta cadastrada com este e-mail. Tente entrar ou recuperar sua senha.'
    }
    if (error.status === 0) {
      return error.message
    }
    return error.message || 'Não foi possível criar sua conta.'
  }

  return 'Não foi possível criar sua conta. Tente novamente.'
}

export const mapVerificationError = (error: unknown): string => {
  if (error instanceof ApiError) {
    if (error.status === 400) {
      return 'Código inválido. Verifique os dígitos e tente novamente.'
    }
    if (error.status === 410) {
      return 'Este código expirou. Solicite um novo código.'
    }
    if (error.status === 429) {
      return 'Aguarde o intervalo antes de solicitar um novo código.'
    }
    if (error.status === 503) {
      return 'Sua conta foi criada, mas não conseguimos enviar o e-mail agora. Você pode reenviar ou continuar para o painel.'
    }
    return error.message
  }

  return 'Erro ao validar o código de verificação.'
}
