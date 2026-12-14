'use client'

import Link from 'next/link'
import { AuthShell } from '@/components/AuthShell'
import { VerificationCodeForm } from '@/components/VerificationCodeForm'
import { LoginForm } from './components/LoginForm'
import { PasswordRecoveryForm } from './components/PasswordRecoveryForm'
import { useLogin } from './hooks/useLogin'

export const Login = () => {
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

  const headerCopy = {
    credentials: {
      title: 'Bem-vindo de volta',
      subtitle:
        'Acesse sua carteira e acompanhe seus rendimentos em tempo real.',
    },
    verify: {
      title: 'Confirme seu e-mail',
      subtitle:
        'Finalize a verificação de segurança para ativar todos os recursos.',
    },
    recovery: {
      title: 'Recuperar senha',
      subtitle:
        'Enviaremos um código temporário para redefinir o acesso à sua conta.',
    },
  }[step]

  return (
    <AuthShell
      activeTab='login'
      title={headerCopy.title}
      subtitle={headerCopy.subtitle}
      showTabSwitcher={step === 'credentials'}
      footer={
        step === 'credentials' ? (
          <p className='text-muted'>
            Ainda não tem uma conta?{' '}
            <Link
              href='/register'
              className='text-primary hover:text-hover font-semibold transition-colors'
            >
              Criar conta gratuitamente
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
