'use client'

import { useEffect, useState, type FormEvent } from 'react'
import { Button } from '@/components/Button'
import { ErrorBanner } from '@/components/ErrorBanner'
import { TextInput } from '@/components/TextInput'
import { useLanguageContext } from '@/contexts/LanguageContext'
import { formatMessage } from '@/i18n'
import { formatCurrencyBRL } from '@/utils/format'
import type { CashMovementModalProps } from './types'

const parseAmount = (raw: string): number =>
  Number.parseFloat(raw.trim().replace(',', '.'))

export const CashMovementModal = ({
  isOpen,
  mode,
  availableBalance,
  onClose,
  onConfirm,
}: CashMovementModalProps) => {
  const { language, t } = useLanguageContext()
  const [amountRaw, setAmountRaw] = useState('')
  const [note, setNote] = useState('')
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!isOpen) return

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isOpen, onClose])

  if (!isOpen) return null

  const isAdd = mode === 'add'

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    const parsed = parseAmount(amountRaw)
    if (!Number.isFinite(parsed) || parsed <= 0) {
      setError(t.unappliedCash.modal.validationRequired)
      return
    }

    if (!isAdd && parsed > availableBalance + 0.005) {
      setError(
        formatMessage(t.unappliedCash.modal.validationExceedsBalance, {
          amount: formatCurrencyBRL(availableBalance, language),
        }),
      )
      return
    }

    onConfirm({
      amount: isAdd ? parsed : Math.min(parsed, availableBalance),
      note: note.trim(),
    })
    onClose()
  }

  return (
    <div
      role='dialog'
      aria-modal='true'
      aria-labelledby='cash-movement-modal-title'
      className='fixed inset-0 z-50 flex items-end justify-center p-4 sm:items-center'
    >
      <div
        onClick={onClose}
        aria-hidden='true'
        className='animate-modal-backdrop fixed inset-0 bg-black/60 backdrop-blur-sm'
      />

      <div className='animate-modal-panel bg-surface border-border-subtle shadow-invest-card relative z-10 w-full max-w-md rounded-3xl border p-6 sm:p-7'>
        <div className='flex items-start justify-between gap-4'>
          <div>
            <h2
              id='cash-movement-modal-title'
              className='text-foreground text-xl font-bold tracking-tight'
            >
              {isAdd
                ? t.unappliedCash.modal.addTitle
                : t.unappliedCash.modal.removeTitle}
            </h2>
            <p className='text-muted mt-1 text-xs leading-relaxed'>
              {isAdd
                ? t.unappliedCash.modal.addSubtitle
                : t.unappliedCash.modal.removeSubtitle}
            </p>
          </div>

          <button
            type='button'
            onClick={onClose}
            aria-label={t.unappliedCash.modal.closeAria}
            className='bg-surface-elevated border-border-subtle text-muted hover:text-foreground inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-xl border transition-colors'
          >
            <svg
              viewBox='0 0 24 24'
              fill='none'
              className='h-4 w-4'
              stroke='currentColor'
              strokeWidth='2'
              aria-hidden='true'
            >
              <path
                strokeLinecap='round'
                strokeLinejoin='round'
                d='M6 6l12 12M18 6L6 18'
              />
            </svg>
          </button>
        </div>

        <form
          onSubmit={handleSubmit}
          className='mt-5 flex flex-col gap-4'
          noValidate
        >
          {error && <ErrorBanner message={error} />}

          <div className='flex flex-col gap-1.5'>
            <TextInput
              label={t.unappliedCash.modal.amountLabel}
              inputMode='decimal'
              placeholder={t.unappliedCash.modal.amountPlaceholder}
              value={amountRaw}
              onChange={(event) => {
                setAmountRaw(event.target.value)
                setError(null)
              }}
            />
            {!isAdd && (
              <div className='flex items-center justify-between text-[11px]'>
                <span className='text-muted tabular-nums'>
                  {formatMessage(t.unappliedCash.modal.availableHint, {
                    amount: formatCurrencyBRL(availableBalance, language),
                  })}
                </span>
                {availableBalance > 0 && (
                  <button
                    type='button'
                    onClick={() => {
                      setAmountRaw(String(availableBalance))
                      setError(null)
                    }}
                    className='text-primary hover:text-hover cursor-pointer font-semibold transition-colors'
                  >
                    {t.unappliedCash.modal.maxButton}
                  </button>
                )}
              </div>
            )}
          </div>

          <TextInput
            label={t.unappliedCash.modal.noteLabel}
            placeholder={
              isAdd
                ? t.unappliedCash.modal.noteAddPlaceholder
                : t.unappliedCash.modal.noteRemovePlaceholder
            }
            value={note}
            onChange={(event) => setNote(event.target.value)}
          />

          <div className='mt-2 flex items-center justify-end gap-2.5'>
            <Button
              type='button'
              variant='secondary'
              size='md'
              onClick={onClose}
            >
              {t.unappliedCash.modal.cancelButton}
            </Button>
            <Button
              type='submit'
              variant={isAdd ? 'emerald' : 'primary'}
              size='md'
            >
              {isAdd
                ? t.unappliedCash.modal.confirmAddButton
                : t.unappliedCash.modal.confirmRemoveButton}
            </Button>
          </div>
        </form>
      </div>
    </div>
  )
}
