'use client'

import Link from 'next/link'
import { AuthShell } from '@/components/AuthShell'
import { VerificationCodeForm } from '@/components/VerificationCodeForm'
import { useLanguageContext } from '@/contexts/LanguageContext'
import { LoginForm } from './components/LoginForm'
import { PasswordRecoveryForm } from './components/PasswordRecoveryForm'
import { useLogin } from './hooks/useLogin'

export const Login = () => {
  const { t } = useLanguageContext()
  const {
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
  } = useLogin()

  const headerCopy = t.login.steps[step]

  return (
    <AuthShell
      activeTab='login'
      title={headerCopy.title}
      subtitle={headerCopy.subtitle}
      showTabSwitcher={step === 'credentials'}
      footer={
        step === 'credentials' ? (
          <p className='text-muted'>
            {t.login.form.noAccountPrompt}{' '}
            <Link
              href='/register'
              className='text-primary hover:text-hover font-semibold transition-colors'
            >
              {t.login.form.createAccountLink}
            </Link>
          </p>
        ) : undefined
      }
    >
      {step === 'credentials' && (
        <LoginForm
          values={loginValues}
          fieldErrors={loginErrors}
          error={error}
          successMessage={successMessage}
          isSubmitting={isSubmitting}
          onChange={updateLoginField}
          onSubmit={handleLoginSubmit}
          onForgotPassword={openRecovery}
        />
      )}

      {step === 'verify' && (
        <VerificationCodeForm
          email={pendingEmail}
          isSubmitting={isSubmitting}
          isResending={isResending}
          cooldownSeconds={cooldownSeconds}
          error={error}
          successMessage={successMessage}
          onSubmit={handleVerifyCode}
          onResend={handleResendVerification}
          onSkip={skipVerification}
        />
      )}

      {step === 'recovery' && (
        <PasswordRecoveryForm
          values={recoveryValues}
          fieldErrors={recoveryErrors}
          codeSent={recoveryCodeSent}
          isSubmitting={isSubmitting}
          error={error}
          successMessage={successMessage}
          onChange={updateRecoveryField}
          onRequestCode={handleRequestRecovery}
          onConfirmReset={handleConfirmRecovery}
          onBackToLogin={backToLogin}
        />
      )}
    </AuthShell>
  )
}
