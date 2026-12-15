'use client'

import { useCallback, useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { useAuthContext } from '@/contexts/AuthContext'
import { useLanguageContext } from '@/contexts/LanguageContext'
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
  const { t } = useLanguageContext()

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
    const errors = validateLoginForm(loginValues, t)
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
        setSuccessMessage(t.login.messages.verificationSent)
      } catch (tokenError) {
        if (tokenError instanceof ApiError && tokenError.status === 429) {
          setCooldownSeconds(parseCooldownSeconds(tokenError.message))
          setSuccessMessage(t.login.messages.verificationExisting)
        } else {
          setError(mapVerificationError(tokenError, t))
        }
      }
    } catch (loginError) {
      setError(mapLoginError(loginError, t))
    } finally {
      setIsSubmitting(false)
    }
  }, [loginValues, router, signIn, t])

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
        setError(mapVerificationError(verifyError, t))
      } finally {
        setIsSubmitting(false)
      }
    },
    [refreshUser, router, t],
  )

  const handleResendVerification = useCallback(async () => {
    setIsResending(true)
    setError(null)
    setSuccessMessage(null)

    try {
      await createVerificationToken()
      setCooldownSeconds(DEFAULT_RESEND_COOLDOWN_SECONDS)
      setSuccessMessage(t.login.messages.verificationResent)
    } catch (resendError) {
      if (resendError instanceof ApiError && resendError.status === 429) {
        setCooldownSeconds(parseCooldownSeconds(resendError.message))
      }
      setError(mapVerificationError(resendError, t))
    } finally {
      setIsResending(false)
    }
  }, [t])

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
      setRecoveryErrors({ email: t.login.validation.emailInvalid })
      return
    }

    setIsSubmitting(true)
    setError(null)
    setSuccessMessage(null)

    try {
      await requestPasswordRecovery(normalizeEmail(recoveryValues.email))
      setRecoveryCodeSent(true)
      setSuccessMessage(t.login.messages.recoverySent)
    } catch (recoveryError) {
      setError(mapRecoveryError(recoveryError, t))
    } finally {
      setIsSubmitting(false)
    }
  }, [recoveryValues.email, t])

  const handleConfirmRecovery = useCallback(async () => {
    const errors = validateRecoveryConfirmForm(recoveryValues, t)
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
      setSuccessMessage(t.login.messages.recoverySuccess)
    } catch (confirmError) {
      setError(mapRecoveryError(confirmError, t))
    } finally {
      setIsSubmitting(false)
    }
  }, [recoveryValues, t])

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
