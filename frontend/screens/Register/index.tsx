'use client'

import Link from 'next/link'
import { AuthShell } from '@/components/AuthShell'
import { VerificationCodeForm } from '@/components/VerificationCodeForm'
import { useLanguageContext } from '@/contexts/LanguageContext'
import { RegisterForm } from './components/RegisterForm'
import { useRegister } from './hooks/useRegister'

export const Register = () => {
  const { t } = useLanguageContext()
  const {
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
  } = useRegister()

  const isVerifyStep = step === 'verify'
  const headerCopy = t.register.steps[step]

  return (
    <AuthShell
      activeTab='register'
      title={headerCopy.title}
      subtitle={headerCopy.subtitle}
      showTabSwitcher={!isVerifyStep}
      footer={
        !isVerifyStep ? (
          <p className='text-muted'>
            {t.register.form.hasAccountPrompt}{' '}
            <Link
              href='/login'
              className='text-primary hover:text-hover font-semibold transition-colors'
            >
              {t.register.form.loginLink}
            </Link>
          </p>
        ) : undefined
      }
    >
      {isVerifyStep ? (
        <VerificationCodeForm
          email={registeredEmail}
          isSubmitting={isSubmitting}
          isResending={isResending}
          cooldownSeconds={cooldownSeconds}
          error={error}
          successMessage={successMessage}
          onSubmit={handleVerifyCode}
          onResend={handleResendVerification}
          onSkip={skipVerification}
        />
      ) : (
        <RegisterForm
          values={values}
          fieldErrors={fieldErrors}
          error={error}
          isSubmitting={isSubmitting}
          onChange={updateField}
          onSubmit={handleSubmit}
        />
      )}
    </AuthShell>
  )
}
