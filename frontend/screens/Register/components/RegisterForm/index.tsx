'use client'

import type { FormEvent } from 'react'
import { Button } from '@/components/Button'
import { ErrorBanner } from '@/components/ErrorBanner'
import { TextInput } from '@/components/TextInput'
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
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    onSubmit()
  }

  return (
    <form onSubmit={handleSubmit} className='flex flex-col gap-4' noValidate>
      {error && <ErrorBanner message={error} />}

      <TextInput
        label='Nome completo'
        type='text'
        name='name'
        autoComplete='name'
        placeholder='Ex.: Natan Silva'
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
        label='E-mail'
        type='email'
        name='email'
        autoComplete='email'
        placeholder='voce@exemplo.com'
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
          label='Senha'
          type='password'
          name='password'
          autoComplete='new-password'
          placeholder='Mínimo de 8 caracteres'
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
        label='Confirmar senha'
        type='password'
        name='confirmPassword'
        autoComplete='new-password'
        placeholder='Repita sua senha'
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
        loadingLabel='Criando sua conta...'
        className='mt-1'
      >
        Criar minha conta
      </Button>
    </form>
  )
}
