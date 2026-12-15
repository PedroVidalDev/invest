'use client'

import type { FormEvent } from 'react'
import { Button } from '@/components/Button'
import { ErrorBanner } from '@/components/ErrorBanner'
import { SuccessBanner } from '@/components/SuccessBanner'
import { TextInput } from '@/components/TextInput'
import { useLanguageContext } from '@/contexts/LanguageContext'
import { formatMessage } from '@/i18n'
import { MIN_PASSWORD_LENGTH } from '@/utils/validation'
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
  const { t } = useLanguageContext()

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
        label={t.login.recovery.emailLabel}
        type='email'
        name='recovery-email'
        autoComplete='email'
        placeholder={t.login.recovery.emailPlaceholder}
        value={values.email}
        onChange={(event) => onChange('email', event.target.value)}
        error={fieldErrors.email}
        disabled={codeSent}
      />

      {codeSent && (
        <>
          <TextInput
            label={t.login.recovery.codeLabel}
            type='text'
            inputMode='numeric'
            maxLength={6}
            name='recovery-code'
            placeholder={t.login.recovery.codePlaceholder}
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
            label={t.login.recovery.newPasswordLabel}
            type='password'
            name='new-password'
            autoComplete='new-password'
            placeholder={formatMessage(
              t.login.recovery.newPasswordPlaceholder,
              {
                min: MIN_PASSWORD_LENGTH,
              },
            )}
            value={values.newPassword}
            onChange={(event) => onChange('newPassword', event.target.value)}
            error={fieldErrors.newPassword}
          />

          <TextInput
            label={t.login.recovery.confirmPasswordLabel}
            type='password'
            name='confirm-new-password'
            autoComplete='new-password'
            placeholder={t.login.recovery.confirmPasswordPlaceholder}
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
        loadingLabel={
          codeSent
            ? t.login.recovery.resettingButton
            : t.login.recovery.sendingCodeButton
        }
        className='mt-1'
      >
        {codeSent
          ? t.login.recovery.resetButton
          : t.login.recovery.sendCodeButton}
      </Button>

      <Button
        type='button'
        variant='ghost'
        size='md'
        fullWidth
        onClick={onBackToLogin}
      >
        {t.login.recovery.backToLogin}
      </Button>
    </form>
  )
}
