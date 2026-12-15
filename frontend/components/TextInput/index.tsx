'use client'

import { useId, useState } from 'react'
import { useLanguageContext } from '@/contexts/LanguageContext'
import type { TextInputProps } from './types'

export const TextInput = ({
  label,
  error,
  hint,
  leadingIcon,
  type = 'text',
  id,
  className = '',
  ...rest
}: TextInputProps) => {
  const generatedId = useId()
  const inputId = id ?? generatedId
  const { t } = useLanguageContext()
  const [showPassword, setShowPassword] = useState(false)

  const isPassword = type === 'password'
  const resolvedType = isPassword && showPassword ? 'text' : type
  const hasError = Boolean(error)

  return (
    <div className='flex flex-col gap-1.5'>
      <label
        htmlFor={inputId}
        className='text-foreground/90 text-xs font-medium tracking-wide'
      >
        {label}
      </label>

      <div className='relative flex items-center'>
        {leadingIcon && (
          <span
            className='text-muted pointer-events-none absolute left-3.5 flex items-center'
            aria-hidden='true'
          >
            {leadingIcon}
          </span>
        )}

        <input
          id={inputId}
          type={resolvedType}
          aria-invalid={hasError}
          aria-describedby={
            hasError ? `${inputId}-error` : hint ? `${inputId}-hint` : undefined
          }
          className={[
            'bg-surface-input text-foreground placeholder:text-subtle h-12 w-full rounded-xl border text-base transition-colors outline-none sm:text-sm',
            leadingIcon ? 'pl-10' : 'pl-3.5',
            isPassword ? 'pr-11' : 'pr-3.5',
            hasError
              ? 'border-error focus:border-error focus:ring-error/25 focus:ring-2'
              : 'border-border-subtle hover:border-primary/50 focus:border-primary focus:ring-primary/25 focus:ring-2',
            className,
          ]
            .filter(Boolean)
            .join(' ')}
          {...rest}
        />

        {isPassword && (
          <button
            type='button'
            onClick={() => setShowPassword((prev) => !prev)}
            className='text-muted hover:text-foreground absolute right-3 inline-flex cursor-pointer items-center justify-center rounded-lg p-1 transition-colors'
            aria-label={
              showPassword ? t.common.hidePassword : t.common.showPassword
            }
          >
            {showPassword ? (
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
                  d='M3 3l18 18M10.58 10.58a2 2 0 102.83 2.83M9.88 5.09A9.77 9.77 0 0112 4.88c5 0 9.27 3.11 10.5 7.12a10.6 10.6 0 01-4.16 5.26M6.61 6.61A10.74 10.74 0 001.5 12c1.23 4.01 5.5 7.12 10.5 7.12a9.9 9.9 0 004.1-.88'
                />
              </svg>
            ) : (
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
                  d='M1.5 12C2.73 7.99 7 4.88 12 4.88S21.27 7.99 22.5 12c-1.23 4.01-5.5 7.12-10.5 7.12S2.73 16.01 1.5 12z'
                />
                <circle cx='12' cy='12' r='3' />
              </svg>
            )}
          </button>
        )}
      </div>

      {hasError ? (
        <p id={`${inputId}-error`} className='text-error-text text-xs'>
          {error}
        </p>
      ) : hint ? (
        <p id={`${inputId}-hint`} className='text-muted text-xs'>
          {hint}
        </p>
      ) : null}
    </div>
  )
}
