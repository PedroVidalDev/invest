'use client'

import type { FormEvent } from 'react'
import { Button } from '@/components/Button'
import { ErrorBanner } from '@/components/ErrorBanner'
import { SuccessBanner } from '@/components/SuccessBanner'
import { TextInput } from '@/components/TextInput'
import type { PasswordRecoveryFormProps } from './types'

export const PasswordRecoveryForm = ({
  values,
  fieldErrors,
  codeSent,
  isSubmitting,
  error,
  successMessage,
  onChange,
  onRequestCode,
  onConfirmReset,
  onBackToLogin,
}: PasswordRecoveryFormProps) => {
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!codeSent) {
      onRequestCode()
      return
    }
    onConfirmReset()
  }

  return (
    <form onSubmit={handleSubmit} className='flex flex-col gap-4' noValidate>
      {error && <ErrorBanner message={error} />}
      {successMessage && <SuccessBanner message={successMessage} />}

      <TextInput
        label='E-mail cadastrado'
        type='email'
        name='recovery-email'
        autoComplete='email'
        placeholder='voce@exemplo.com'
        value={values.email}
        onChange={(event) => onChange('email', event.target.value)}
        error={fieldErrors.email}
        disabled={codeSent}
      />

      {codeSent && (
        <>
          <TextInput
            label='Código de recuperação (6 dígitos)'
            type='text'
            inputMode='numeric'
            maxLength={6}
            name='recovery-code'
            placeholder='000000'
            value={values.code}
            onChange={(event) =>
              onChange(
                'code',
                event.target.value.replace(/\D/g, '').slice(0, 6),
              )
            }
            error={fieldErrors.code}
          />

          <TextInput
            label='Nova senha'
            type='password'
            name='new-password'
            autoComplete='new-password'
            placeholder='Mínimo de 8 caracteres'
            value={values.newPassword}
            onChange={(event) => onChange('newPassword', event.target.value)}
            error={fieldErrors.newPassword}
          />

          <TextInput
            label='Confirmar nova senha'
            type='password'
            name='confirm-new-password'
            autoComplete='new-password'
            placeholder='Repita a nova senha'
            value={values.confirmPassword}
            onChange={(event) =>
              onChange('confirmPassword', event.target.value)
            }
            error={fieldErrors.confirmPassword}
          />
        </>
      )}

      <Button
        type='submit'
        variant={codeSent ? 'emerald' : 'primary'}
        fullWidth
        isLoading={isSubmitting}
        loadingLabel={codeSent ? 'Redefinindo senha...' : 'Enviando código...'}
        className='mt-1'
      >
        {codeSent ? 'Redefinir senha' : 'Enviar código de recuperação'}
      </Button>

      <Button
        type='button'
        variant='ghost'
        size='md'
        fullWidth
        onClick={onBackToLogin}
      >
        Voltar para o login
      </Button>
    </form>
  )
}
