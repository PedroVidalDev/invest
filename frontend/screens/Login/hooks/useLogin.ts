'use client'

import { useCallback, useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { useAuthContext } from '@/contexts/AuthContext'
import { ApiError } from '@/services/client'
import {
  confirmPasswordRecovery,
  createVerificationToken,
  requestPasswordRecovery,
  verifyAccountToken,
} from '@/services/token'
import { isValidEmail, normalizeEmail } from '@/utils/validation'
import {
  DEFAULT_RESEND_COOLDOWN_SECONDS,
  mapLoginError,
  mapRecoveryError,
  mapVerificationError,
  parseCooldownSeconds,
  validateLoginForm,
  validateRecoveryConfirmForm,
} from '../helpers'
import type {
  LoginFieldErrors,
  LoginFormValues,
  LoginStep,
  RecoveryFieldErrors,
  RecoveryFormValues,
} from '../types'

const INITIAL_LOGIN_VALUES: LoginFormValues = {
  email: '',
  password: '',
}

const INITIAL_RECOVERY_VALUES: RecoveryFormValues = {
  email: '',
  code: '',
  newPassword: '',
  confirmPassword: '',
}

export const useLogin = () => {
  const router = useRouter()
  const { signIn, refreshUser } = useAuthContext()

  const [step, setStep] = useState<LoginStep>('credentials')
  const [loginValues, setLoginValues] =
    useState<LoginFormValues>(INITIAL_LOGIN_VALUES)
  const [loginErrors, setLoginErrors] = useState<LoginFieldErrors>({})

  const [recoveryValues, setRecoveryValues] = useState<RecoveryFormValues>(
    INITIAL_RECOVERY_VALUES,
  )
  const [recoveryErrors, setRecoveryErrors] = useState<RecoveryFieldErrors>({})
  const [recoveryCodeSent, setRecoveryCodeSent] = useState(false)

  const [pendingEmail, setPendingEmail] = useState('')
  const [cooldownSeconds, setCooldownSeconds] = useState(0)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isResending, setIsResending] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [successMessage, setSuccessMessage] = useState<string | null>(null)

  useEffect(() => {
    if (cooldownSeconds <= 0) return

    const timer = window.setInterval(() => {
      setCooldownSeconds((prev) => (prev <= 1 ? 0 : prev - 1))
    }, 1000)

    return () => window.clearInterval(timer)
  }, [cooldownSeconds])

  const updateLoginField = useCallback(
    (field: keyof LoginFormValues, value: string) => {
      setLoginValues((prev) => ({ ...prev, [field]: value }))
      setLoginErrors((prev) => ({ ...prev, [field]: undefined }))
      setError(null)
    },
    [],
  )

  const updateRecoveryField = useCallback(
    (field: keyof RecoveryFormValues, value: string) => {
      setRecoveryValues((prev) => ({ ...prev, [field]: value }))
      setRecoveryErrors((prev) => ({ ...prev, [field]: undefined }))
      setError(null)
    },
    [],
  )

  const handleLoginSubmit = useCallback(async () => {
    const errors = validateLoginForm(loginValues)
    if (Object.keys(errors).length > 0) {
      setLoginErrors(errors)
      return
    }

    setIsSubmitting(true)
    setError(null)
    setSuccessMessage(null)

    try {
      const normalizedEmail = normalizeEmail(loginValues.email)
      const profile = await signIn({
        email: normalizedEmail,
        password: loginValues.password,
      })

      if (profile.verifiedAt) {
        router.push('/dashboard')
        return
      }

      setPendingEmail(profile.email)
      setStep('verify')

      try {
        await createVerificationToken()
        setCooldownSeconds(DEFAULT_RESEND_COOLDOWN_SECONDS)
        setSuccessMessage(
          'Enviamos um código de verificação para o seu e-mail.',
        )
      } catch (tokenError) {
        if (tokenError instanceof ApiError && tokenError.status === 429) {
          setCooldownSeconds(parseCooldownSeconds(tokenError.message))
          setSuccessMessage(
            'Já existe um código recente enviado para o seu e-mail. Verifique sua caixa de entrada.',
          )
        } else {
          setError(mapVerificationError(tokenError))
        }
      }
    } catch (loginError) {
      setError(mapLoginError(loginError))
    } finally {
      setIsSubmitting(false)
    }
  }, [loginValues, router, signIn])

  const handleVerifyCode = useCallback(
    async (code: string) => {
      setIsSubmitting(true)
      setError(null)
      setSuccessMessage(null)

      try {
        await verifyAccountToken(code)
        await refreshUser()
        router.push('/dashboard')
      } catch (verifyError) {
        setError(mapVerificationError(verifyError))
      } finally {
        setIsSubmitting(false)
      }
    },
    [refreshUser, router],
  )

  const handleResendVerification = useCallback(async () => {
    setIsResending(true)
    setError(null)
    setSuccessMessage(null)

    try {
      await createVerificationToken()
      setCooldownSeconds(DEFAULT_RESEND_COOLDOWN_SECONDS)
      setSuccessMessage('Novo código enviado com sucesso. Confira seu e-mail.')
    } catch (resendError) {
      if (resendError instanceof ApiError && resendError.status === 429) {
        setCooldownSeconds(parseCooldownSeconds(resendError.message))
      }
      setError(mapVerificationError(resendError))
    } finally {
      setIsResending(false)
    }
  }, [])

  const openRecovery = useCallback(() => {
    setStep('recovery')
    setError(null)
    setSuccessMessage(null)
    setRecoveryCodeSent(false)
    setRecoveryErrors({})
    setRecoveryValues({
      ...INITIAL_RECOVERY_VALUES,
      email: loginValues.email,
    })
  }, [loginValues.email])

  const backToLogin = useCallback(() => {
    setStep('credentials')
    setError(null)
    setRecoveryCodeSent(false)
    setRecoveryErrors({})
  }, [])

  const handleRequestRecovery = useCallback(async () => {
    if (!recoveryValues.email.trim() || !isValidEmail(recoveryValues.email)) {
      setRecoveryErrors({ email: 'Informe um e-mail válido.' })
      return
    }

    setIsSubmitting(true)
    setError(null)
    setSuccessMessage(null)

    try {
      await requestPasswordRecovery(normalizeEmail(recoveryValues.email))
      setRecoveryCodeSent(true)
      setSuccessMessage(
        'Se o e-mail estiver cadastrado, enviamos um código de 6 dígitos para redefinir sua senha.',
      )
    } catch (recoveryError) {
      setError(mapRecoveryError(recoveryError))
    } finally {
      setIsSubmitting(false)
    }
  }, [recoveryValues.email])

  const handleConfirmRecovery = useCallback(async () => {
    const errors = validateRecoveryConfirmForm(recoveryValues)
    if (Object.keys(errors).length > 0) {
      setRecoveryErrors(errors)
      return
    }

    setIsSubmitting(true)
    setError(null)
    setSuccessMessage(null)

    try {
      const normalizedEmail = normalizeEmail(recoveryValues.email)
      await confirmPasswordRecovery({
        email: normalizedEmail,
        code: recoveryValues.code,
        newPassword: recoveryValues.newPassword,
      })

      setLoginValues({ email: normalizedEmail, password: '' })
      setStep('credentials')
      setRecoveryCodeSent(false)
      setSuccessMessage(
        'Senha redefinida com sucesso! Entre agora com sua nova senha.',
      )
    } catch (confirmError) {
      setError(mapRecoveryError(confirmError))
    } finally {
      setIsSubmitting(false)
    }
  }, [recoveryValues])

  const skipVerification = useCallback(() => {
    router.push('/dashboard')
  }, [router])

  return {
    step,
    loginValues,
    loginErrors,
    recoveryValues,
    recoveryErrors,
    recoveryCodeSent,
    pendingEmail,
    cooldownSeconds,
    isSubmitting,
    isResending,
    error,
    successMessage,
    updateLoginField,
    updateRecoveryField,
    handleLoginSubmit,
    handleVerifyCode,
    handleResendVerification,
    openRecovery,
    backToLogin,
    handleRequestRecovery,
    handleConfirmRecovery,
    skipVerification,
  }
}
