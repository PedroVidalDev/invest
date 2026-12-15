'use client'

import {
  useRef,
  useState,
  type ClipboardEvent,
  type FormEvent,
  type KeyboardEvent,
} from 'react'
import { Button } from '@/components/Button'
import { ErrorBanner } from '@/components/ErrorBanner'
import { SuccessBanner } from '@/components/SuccessBanner'
import { useLanguageContext } from '@/contexts/LanguageContext'
import { formatMessage } from '@/i18n'
import { CODE_LENGTH, formatCooldown, sanitizeDigits } from './helpers'
import type { VerificationCodeFormProps } from './types'

export const VerificationCodeForm = ({
  email,
  isSubmitting,
  isResending,
  cooldownSeconds,
  error,
  successMessage,
  onSubmit,
  onResend,
  onSkip,
  skipLabel,
}: VerificationCodeFormProps) => {
  const { t } = useLanguageContext()
  const [digits, setDigits] = useState<string[]>(() =>
    Array.from({ length: CODE_LENGTH }, () => ''),
  )
  const inputsRef = useRef<Array<HTMLInputElement | null>>([])

  const code = digits.join('')
  const isComplete = code.length === CODE_LENGTH

  const updateDigit = (index: number, rawValue: string) => {
    const cleaned = sanitizeDigits(rawValue)
    if (!cleaned) {
      setDigits((prev) => prev.map((d, i) => (i === index ? '' : d)))
      return
    }

    if (cleaned.length > 1) {
      const next = Array.from(
        { length: CODE_LENGTH },
        (_, i) => cleaned[i] ?? '',
      )
      setDigits(next)
      const focusIdx = Math.min(cleaned.length, CODE_LENGTH - 1)
      inputsRef.current[focusIdx]?.focus()
      return
    }

    setDigits((prev) => prev.map((d, i) => (i === index ? cleaned : d)))
    if (index < CODE_LENGTH - 1) {
      inputsRef.current[index + 1]?.focus()
    }
  }

  const handleKeyDown = (
    index: number,
    event: KeyboardEvent<HTMLInputElement>,
  ) => {
    if (event.key === 'Backspace' && !digits[index] && index > 0) {
      inputsRef.current[index - 1]?.focus()
    }
    if (event.key === 'ArrowLeft' && index > 0) {
      inputsRef.current[index - 1]?.focus()
    }
    if (event.key === 'ArrowRight' && index < CODE_LENGTH - 1) {
      inputsRef.current[index + 1]?.focus()
    }
  }

  const handlePaste = (event: ClipboardEvent<HTMLInputElement>) => {
    const pasted = sanitizeDigits(event.clipboardData.getData('text'))
    if (!pasted) return
    event.preventDefault()

    const next = Array.from({ length: CODE_LENGTH }, (_, i) => pasted[i] ?? '')
    setDigits(next)
    const focusIdx = Math.min(pasted.length, CODE_LENGTH - 1)
    inputsRef.current[focusIdx]?.focus()
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!isComplete) return
    onSubmit(code)
  }

  return (
    <form onSubmit={handleSubmit} className='flex flex-col gap-5' noValidate>
      <div className='bg-surface-elevated/70 border-border-subtle rounded-2xl border p-4'>
        <p className='text-muted text-xs leading-relaxed'>
          {t.verification.descriptionPrefix}{' '}
          <span className='text-foreground font-semibold'>{email}</span>.{' '}
          {t.verification.descriptionSuffix}
        </p>
      </div>

      {error && <ErrorBanner message={error} />}
      {successMessage && <SuccessBanner message={successMessage} />}

      <div className='flex flex-col gap-2'>
        <span className='text-foreground/90 text-xs font-medium'>
          {t.verification.codeLabel}
        </span>
        <div className='grid grid-cols-6 gap-1.5 sm:gap-2.5'>
          {digits.map((digit, index) => (
            <input
              key={index}
              ref={(el) => {
                inputsRef.current[index] = el
              }}
              type='text'
              inputMode='numeric'
              autoComplete={index === 0 ? 'one-time-code' : 'off'}
              maxLength={CODE_LENGTH}
              value={digit}
              onChange={(event) => updateDigit(index, event.target.value)}
              onKeyDown={(event) => handleKeyDown(index, event)}
              onPaste={handlePaste}
              aria-label={formatMessage(t.verification.digitAriaLabel, {
                index: index + 1,
                total: CODE_LENGTH,
              })}
              className='bg-surface-input border-border-subtle text-foreground focus:border-primary focus:ring-primary/25 h-12 w-full rounded-xl border text-center text-base font-semibold tabular-nums transition-colors outline-none focus:ring-2 sm:h-13 sm:text-lg'
            />
          ))}
        </div>
      </div>

      <Button
        type='submit'
        variant='emerald'
        fullWidth
        disabled={!isComplete}
        isLoading={isSubmitting}
        loadingLabel={t.verification.confirmingButton}
      >
        {t.verification.confirmButton}
      </Button>

      <div className='flex flex-col items-center gap-2 pt-1'>
        <button
          type='button'
          onClick={onResend}
          disabled={isResending || cooldownSeconds > 0}
          className='text-primary hover:text-hover disabled:text-muted cursor-pointer text-xs font-medium transition-colors disabled:cursor-not-allowed'
        >
          {isResending
            ? t.verification.resending
            : cooldownSeconds > 0
              ? formatMessage(t.verification.resendCountdown, {
                  time: formatCooldown(cooldownSeconds),
                })
              : t.verification.resendAction}
        </button>

        {onSkip && (
          <button
            type='button'
            onClick={onSkip}
            className='text-muted hover:text-foreground cursor-pointer text-xs transition-colors'
          >
            {skipLabel ?? t.verification.defaultSkipLabel}
          </button>
        )}
      </div>
    </form>
  )
}
