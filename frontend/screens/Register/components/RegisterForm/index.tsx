'use client'

import type { FormEvent } from 'react'
import { Button } from '@/components/Button'
import { ErrorBanner } from '@/components/ErrorBanner'
import { TextInput } from '@/components/TextInput'
import { useLanguageContext } from '@/contexts/LanguageContext'
import { formatMessage } from '@/i18n'
import { MIN_PASSWORD_LENGTH } from '@/utils/validation'
import { PasswordStrengthMeter } from '../PasswordStrengthMeter'
import type { RegisterFormProps } from './types'

export const RegisterForm = ({
  values,
  fieldErrors,
  error,
  isSubmitting,
  onChange,
  onSubmit,
}: RegisterFormProps) => {
  const { t } = useLanguageContext()

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    onSubmit()
  }

  return (
    <form onSubmit={handleSubmit} className='flex flex-col gap-4' noValidate>
      {error && <ErrorBanner message={error} />}

      <TextInput
        label={t.register.form.nameLabel}
        type='text'
        name='name'
        autoComplete='name'
        placeholder={t.register.form.namePlaceholder}
        value={values.name}
        onChange={(event) => onChange('name', event.target.value)}
        error={fieldErrors.name}
        leadingIcon={
          <svg
            viewBox='0 0 24 24'
            fill='none'
            className='h-4 w-4'
            stroke='currentColor'
            strokeWidth='1.8'
          >
            <circle cx='12' cy='8' r='4' />
            <path strokeLinecap='round' d='M5 20a7 7 0 0114 0' />
          </svg>
        }
      />

      <TextInput
        label={t.register.form.emailLabel}
        type='email'
        name='email'
        autoComplete='email'
        placeholder={t.register.form.emailPlaceholder}
        value={values.email}
        onChange={(event) => onChange('email', event.target.value)}
        error={fieldErrors.email}
        leadingIcon={
          <svg
            viewBox='0 0 24 24'
            fill='none'
            className='h-4 w-4'
            stroke='currentColor'
            strokeWidth='1.8'
          >
            <rect x='3' y='5' width='18' height='14' rx='2.5' />
            <path
              strokeLinecap='round'
              strokeLinejoin='round'
              d='M4 7l8 6 8-6'
            />
          </svg>
        }
      />

      <div className='flex flex-col gap-1'>
        <TextInput
          label={t.register.form.passwordLabel}
          type='password'
          name='password'
          autoComplete='new-password'
          placeholder={formatMessage(t.register.form.passwordPlaceholder, {
            min: MIN_PASSWORD_LENGTH,
          })}
          value={values.password}
          onChange={(event) => onChange('password', event.target.value)}
          error={fieldErrors.password}
          leadingIcon={
            <svg
              viewBox='0 0 24 24'
              fill='none'
              className='h-4 w-4'
              stroke='currentColor'
              strokeWidth='1.8'
            >
              <rect x='5' y='11' width='14' height='9' rx='2' />
              <path strokeLinecap='round' d='M8 11V8a4 4 0 018 0v3' />
            </svg>
          }
        />
        <PasswordStrengthMeter password={values.password} />
      </div>

      <TextInput
        label={t.register.form.confirmPasswordLabel}
        type='password'
        name='confirmPassword'
        autoComplete='new-password'
        placeholder={t.register.form.confirmPasswordPlaceholder}
        value={values.confirmPassword}
        onChange={(event) => onChange('confirmPassword', event.target.value)}
        error={fieldErrors.confirmPassword}
        leadingIcon={
          <svg
            viewBox='0 0 24 24'
            fill='none'
            className='h-4 w-4'
            stroke='currentColor'
            strokeWidth='1.8'
          >
            <path
              strokeLinecap='round'
              strokeLinejoin='round'
              d='M9 12l2 2 4-4m5 2a8 8 0 11-16 0 8 8 0 0116 0z'
            />
          </svg>
        }
      />

      <Button
        type='submit'
        variant='emerald'
        fullWidth
        isLoading={isSubmitting}
        loadingLabel={t.register.form.submittingButton}
        className='mt-1'
      >
        {t.register.form.submitButton}
      </Button>
    </form>
  )
}
