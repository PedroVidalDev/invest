'use client'

import { useCallback, useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { useAuthContext } from '@/contexts/AuthContext'
import { ApiError } from '@/services/client'
import { createVerificationToken, verifyAccountToken } from '@/services/token'
import { createUser } from '@/services/user'
import { normalizeEmail } from '@/utils/validation'
import {
  DEFAULT_RESEND_COOLDOWN_SECONDS,
  mapRegisterError,
  mapVerificationError,
  parseCooldownSeconds,
  validateRegisterForm,
} from '../helpers'
import type {
  RegisterFieldErrors,
  RegisterFormValues,
  RegisterStep,
} from '../types'

const INITIAL_REGISTER_VALUES: RegisterFormValues = {
  name: '',
  email: '',
  password: '',
  confirmPassword: '',
}

export const useRegister = () => {
  const router = useRouter()
  const { signIn, refreshUser } = useAuthContext()

  const [step, setStep] = useState<RegisterStep>('form')
  const [values, setValues] = useState<RegisterFormValues>(
    INITIAL_REGISTER_VALUES,
  )
  const [fieldErrors, setFieldErrors] = useState<RegisterFieldErrors>({})
  const [registeredEmail, setRegisteredEmail] = useState('')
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

  const updateField = useCallback(
    (field: keyof RegisterFormValues, value: string) => {
      setValues((prev) => ({ ...prev, [field]: value }))
      setFieldErrors((prev) => ({ ...prev, [field]: undefined }))
      setError(null)
    },
    [],
  )

  const handleSubmit = useCallback(async () => {
    const errors = validateRegisterForm(values)
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors)
      return
    }

    setIsSubmitting(true)
    setError(null)
    setSuccessMessage(null)

    const normalizedEmail = normalizeEmail(values.email)

    try {
      await createUser({
        name: values.name.trim(),
        email: normalizedEmail,
        password: values.password,
      })

      await signIn({
        email: normalizedEmail,
        password: values.password,
      })

      setRegisteredEmail(normalizedEmail)
      setStep('verify')

      try {
        await createVerificationToken()
        setCooldownSeconds(DEFAULT_RESEND_COOLDOWN_SECONDS)
        setSuccessMessage(
          'Conta criada! Enviamos um código de 6 dígitos para confirmar seu e-mail.',
        )
      } catch (tokenError) {
        if (tokenError instanceof ApiError && tokenError.status === 429) {
          setCooldownSeconds(parseCooldownSeconds(tokenError.message))
        }
        setError(mapVerificationError(tokenError))
      }
    } catch (registerError) {
      setError(mapRegisterError(registerError))
    } finally {
      setIsSubmitting(false)
    }
  }, [signIn, values])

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

  const skipVerification = useCallback(() => {
    router.push('/dashboard')
  }, [router])

  return {
    step,
    values,
    fieldErrors,
    registeredEmail,
    cooldownSeconds,
    isSubmitting,
    isResending,
    error,
    successMessage,
    updateField,
    handleSubmit,
    handleVerifyCode,
    handleResendVerification,
    skipVerification,
  }
}
