'use client'

import type { FormEvent } from 'react'
import { Button } from '@/components/Button'
import { ErrorBanner } from '@/components/ErrorBanner'
import { SuccessBanner } from '@/components/SuccessBanner'
import { TextInput } from '@/components/TextInput'
import { useLanguageContext } from '@/contexts/LanguageContext'
import type { LoginFormProps } from './types'

export const LoginForm = ({
  values,
  fieldErrors,
  error,
  successMessage,
  isSubmitting,
  onChange,
  onSubmit,
  onForgotPassword,
}: LoginFormProps) => {
  const { t } = useLanguageContext()

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    onSubmit()
  }

  return (
    <form onSubmit={handleSubmit} className='flex flex-col gap-4' noValidate>
      {error && <ErrorBanner message={error} />}
      {successMessage && <SuccessBanner message={successMessage} />}

      <TextInput
        label={t.login.form.emailLabel}
        type='email'
        name='email'
        autoComplete='email'
        placeholder={t.login.form.emailPlaceholder}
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

      <div className='flex flex-col gap-1.5'>
        <TextInput
          label={t.login.form.passwordLabel}
          type='password'
          name='password'
          autoComplete='current-password'
          placeholder={t.login.form.passwordPlaceholder}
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

        <div className='flex justify-end'>
          <button
            type='button'
            onClick={onForgotPassword}
            className='text-primary hover:text-hover cursor-pointer text-xs font-medium transition-colors'
          >
            {t.login.form.forgotPassword}
          </button>
        </div>
      </div>

      <Button
        type='submit'
        variant='primary'
        fullWidth
        isLoading={isSubmitting}
        loadingLabel={t.login.form.submittingButton}
        className='mt-1'
      >
        {t.login.form.submitButton}
      </Button>
    </form>
  )
}
