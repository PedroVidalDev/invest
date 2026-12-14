'use client'

import Link from 'next/link'
import { AuthShell } from '@/components/AuthShell'
import { VerificationCodeForm } from '@/components/VerificationCodeForm'
import { RegisterForm } from './components/RegisterForm'
import { useRegister } from './hooks/useRegister'

export const Register = () => {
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

  return (
    <AuthShell
      activeTab='register'
      title={isVerifyStep ? 'Confirme seu e-mail' : 'Crie sua conta'}
      subtitle={
        isVerifyStep
          ? 'Digite o código enviado para ativar sua conta com segurança.'
          : 'Comece a organizar sua carteira e acompanhar seu patrimônio agora.'
      }
      showTabSwitcher={!isVerifyStep}
      footer={
        !isVerifyStep ? (
          <p className='text-muted'>
            Já possui uma conta?{' '}
            <Link
              href='/login'
              className='text-primary hover:text-hover font-semibold transition-colors'
            >
              Fazer login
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
