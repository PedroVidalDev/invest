'use client'

import { useEffect, useState, type FormEvent } from 'react'
import { Button } from '@/components/Button'
import { ErrorBanner } from '@/components/ErrorBanner'
import { TextInput } from '@/components/TextInput'
import { useLanguageContext } from '@/contexts/LanguageContext'
import { formatMessage } from '@/i18n'
import {
  CRYPTO_CONVERSION_CURRENCIES,
  getCryptoConversionCurrency,
  type CryptoConversionCurrency,
} from '@/storage/preferences'
import {
  formatConvertedCurrency,
  formatCurrencyBRL,
  formatQuantity,
} from '@/utils/format'
import type { SellPositionModalProps } from './types'

const parseNumeric = (raw: string): number =>
  Number.parseFloat(raw.trim().replace(',', '.'))

export const SellPositionModal = ({
  isOpen,
  assetKind,
  ticker,
  unitPriceBrl,
  maxQuantity,
  initialQuantity,
  quantityDecimals = 2,
  onClose,
  onConfirmSell,
}: SellPositionModalProps) => {
  const { language, t } = useLanguageContext()
  const preferredCurrency = getCryptoConversionCurrency()

  const [quantityRaw, setQuantityRaw] = useState(
    initialQuantity !== undefined ? String(initialQuantity) : '',
  )
  const [selectedCurrency, setSelectedCurrency] =
    useState<CryptoConversionCurrency>(
      assetKind === 'crypto' ? preferredCurrency : 'BRL',
    )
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

  const isCrypto = assetKind === 'crypto'
  const parsedQuantity = parseNumeric(quantityRaw)
  const hasValidQuantity =
    Number.isFinite(parsedQuantity) &&
    parsedQuantity > 0 &&
    parsedQuantity <= maxQuantity + 1e-9
  const proceedsBrl = hasValidQuantity ? parsedQuantity * unitPriceBrl : 0
  const formattedMax = formatQuantity(maxQuantity, language, quantityDecimals)

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    if (!Number.isFinite(parsedQuantity) || parsedQuantity <= 0) {
      setError(t.positions.sellModal.validationRequired)
      return
    }

    if (parsedQuantity > maxQuantity + 1e-9) {
      setError(
        formatMessage(t.positions.sellModal.validationExceedsMax, {
          max: formattedMax,
          ticker,
        }),
      )
      return
    }

    const clampedQuantity = Math.min(parsedQuantity, maxQuantity)
    onConfirmSell({
      quantity: clampedQuantity,
      currency: isCrypto ? selectedCurrency : 'BRL',
      proceedsBrl: clampedQuantity * unitPriceBrl,
    })
    onClose()
  }

  return (
    <div
      role='dialog'
      aria-modal='true'
      aria-labelledby='sell-position-modal-title'
      className='fixed inset-0 z-50 flex items-end justify-center p-4 sm:items-center'
    >
      <div
        onClick={onClose}
        aria-hidden='true'
        className='animate-modal-backdrop fixed inset-0 bg-black/60 backdrop-blur-sm'
      />

      <div className='animate-modal-panel bg-surface border-border-subtle shadow-invest-card relative z-10 max-h-[90dvh] w-full max-w-lg overflow-y-auto rounded-3xl border p-6 sm:p-7'>
        <div className='flex items-start justify-between gap-4'>
          <div>
            <h2
              id='sell-position-modal-title'
              className='text-foreground text-xl font-bold tracking-tight'
            >
              {formatMessage(t.positions.sellModal.title, { ticker })}
            </h2>
            <p className='text-muted mt-1 text-xs leading-relaxed'>
              {isCrypto
                ? t.positions.sellModal.subtitleCrypto
                : t.positions.sellModal.subtitleStock}
            </p>
          </div>

          <button
            type='button'
            onClick={onClose}
            aria-label={t.positions.sellModal.closeAria}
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

          {/* Quantity Input + Max Button */}
          <div className='flex flex-col gap-1.5'>
            <TextInput
              label={t.positions.sellModal.quantityLabel}
              inputMode='decimal'
              placeholder={t.positions.sellModal.quantityPlaceholder}
              value={quantityRaw}
              onChange={(event) => {
                setQuantityRaw(event.target.value)
                setError(null)
              }}
            />
            <div className='flex items-center justify-between text-[11px]'>
              <span className='text-muted tabular-nums'>
                {formatMessage(t.positions.sellModal.availableHint, {
                  max: formattedMax,
                  ticker,
                })}
              </span>
              <button
                type='button'
                onClick={() => {
                  setQuantityRaw(String(maxQuantity))
                  setError(null)
                }}
                className='text-primary hover:text-hover cursor-pointer font-semibold transition-colors'
              >
                {t.positions.sellModal.maxButton}
              </button>
            </div>
          </div>

          {/* Destination / Currency Selection */}
          {isCrypto ? (
            <div className='flex flex-col gap-2'>
              <div className='flex items-center justify-between'>
                <span className='text-foreground/90 text-xs font-medium'>
                  {t.positions.sellModal.conversionCurrencyLabel}
                </span>
                {selectedCurrency === preferredCurrency && (
                  <span className='bg-accent-violet/15 text-accent-violet rounded-full px-2 py-0.5 text-[10px] font-semibold'>
                    {t.positions.sellModal.defaultPreferenceTag}
                  </span>
                )}
              </div>

              <div className='grid grid-cols-4 gap-1.5'>
                {CRYPTO_CONVERSION_CURRENCIES.map((currency) => {
                  const isActive = selectedCurrency === currency
                  return (
                    <button
                      key={currency}
                      type='button'
                      onClick={() => setSelectedCurrency(currency)}
                      aria-pressed={isActive}
                      className={[
                        'cursor-pointer rounded-xl border py-2.5 text-xs font-bold transition-all duration-150',
                        isActive
                          ? 'bg-accent-violet border-accent-violet text-white shadow-sm'
                          : 'bg-surface-input border-border-subtle text-muted hover:text-foreground',
                      ].join(' ')}
                    >
                      {currency}
                    </button>
                  )
                })}
              </div>
            </div>
          ) : (
            <div className='bg-accent-cyan/10 border-accent-cyan/30 flex items-start gap-3 rounded-2xl border p-3.5'>
              <span
                className='bg-accent-cyan/20 text-accent-cyan inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl'
                aria-hidden='true'
              >
                <svg
                  viewBox='0 0 24 24'
                  fill='none'
                  className='h-4 w-4'
                  stroke='currentColor'
                  strokeWidth='1.9'
                >
                  <rect x='3' y='6' width='18' height='13' rx='2.5' />
                  <path
                    strokeLinecap='round'
                    strokeLinejoin='round'
                    d='M3 10.5h18M15 14.5h2.5'
                  />
                </svg>
              </span>
              <div>
                <p className='text-foreground text-xs font-semibold'>
                  {t.positions.sellModal.stockDestinationTitle}
                </p>
                <p className='text-muted mt-0.5 text-[11px] leading-relaxed'>
                  {t.positions.sellModal.stockDestinationSubtitle}
                </p>
              </div>
            </div>
          )}

          {/* Live Proceeds Preview */}
          <div className='bg-surface-elevated/80 border-border-subtle rounded-2xl border p-4'>
            <p className='text-muted text-[11px] font-medium'>
              {t.positions.sellModal.previewLabel}
            </p>
            {hasValidQuantity ? (
              <div className='mt-1.5'>
                <p className='text-accent-emerald text-2xl font-bold tracking-tight tabular-nums'>
                  {isCrypto
                    ? formatConvertedCurrency(
                        proceedsBrl,
                        selectedCurrency,
                        language,
                      )
                    : formatCurrencyBRL(proceedsBrl, language)}
                </p>
                <p className='text-muted mt-1 text-[11px] tabular-nums'>
                  {isCrypto
                    ? formatMessage(
                        t.positions.sellModal.previewConversionNote,
                        { brl: formatCurrencyBRL(proceedsBrl, language) },
                      )
                    : t.positions.sellModal.previewCreditNote}
                </p>
              </div>
            ) : (
              <p className='text-subtle mt-1.5 text-xs'>
                {t.positions.sellModal.previewEmpty}
              </p>
            )}
          </div>

          <div className='mt-2 flex items-center justify-end gap-2.5'>
            <Button
              type='button'
              variant='secondary'
              size='md'
              onClick={onClose}
            >
              {t.positions.sellModal.cancelButton}
            </Button>
            <Button type='submit' variant='emerald' size='md'>
              {t.positions.sellModal.confirmButton}
            </Button>
          </div>
        </form>
      </div>
    </div>
  )
}
