'use client'

import { useEffect, useState, type FormEvent } from 'react'
import { Button } from '@/components/Button'
import { ErrorBanner } from '@/components/ErrorBanner'
import { TextInput } from '@/components/TextInput'
import { useLanguageContext } from '@/contexts/LanguageContext'
import { formatMessage } from '@/i18n'
import type { PositionLotModalProps } from './types'

const parseNumeric = (raw: string): number =>
  Number.parseFloat(raw.trim().replace(',', '.'))

export const PositionLotModal = ({
  isOpen,
  mode,
  assetTicker = '',
  editingLot = null,
  onClose,
  onSave,
}: PositionLotModalProps) => {
  const { t } = useLanguageContext()

  const [ticker, setTicker] = useState('')
  const [name, setName] = useState('')
  const [quantity, setQuantity] = useState(
    editingLot ? String(editingLot.quantity) : '',
  )
  const [buyPrice, setBuyPrice] = useState(
    editingLot ? String(editingLot.buyPrice) : '',
  )
  const [currentPrice, setCurrentPrice] = useState('')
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

  const isAddAsset = mode === 'add-asset'
  const isEditLot = mode === 'edit-lot'

  const title = isAddAsset
    ? t.positions.formModal.addAssetTitle
    : isEditLot
      ? formatMessage(t.positions.formModal.editLotTitle, {
          ticker: assetTicker,
        })
      : formatMessage(t.positions.formModal.addLotTitle, {
          ticker: assetTicker,
        })

  const subtitle = isAddAsset
    ? t.positions.formModal.addAssetSubtitle
    : isEditLot
      ? t.positions.formModal.editLotSubtitle
      : t.positions.formModal.addLotSubtitle

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    const parsedQuantity = parseNumeric(quantity)
    const parsedBuyPrice = parseNumeric(buyPrice)

    if (
      !Number.isFinite(parsedQuantity) ||
      parsedQuantity <= 0 ||
      !Number.isFinite(parsedBuyPrice) ||
      parsedBuyPrice <= 0
    ) {
      setError(t.positions.formModal.validationRequired)
      return
    }

    if (isAddAsset) {
      const parsedCurrent = currentPrice.trim()
        ? parseNumeric(currentPrice)
        : parsedBuyPrice

      if (
        !ticker.trim() ||
        !name.trim() ||
        !Number.isFinite(parsedCurrent) ||
        parsedCurrent <= 0
      ) {
        setError(t.positions.formModal.validationRequired)
        return
      }

      onSave({
        ticker: ticker.trim().toUpperCase(),
        name: name.trim(),
        currentPrice: parsedCurrent,
        quantity: parsedQuantity,
        buyPrice: parsedBuyPrice,
      })
      onClose()
      return
    }

    onSave({
      quantity: parsedQuantity,
      buyPrice: parsedBuyPrice,
    })
    onClose()
  }

  return (
    <div
      role='dialog'
      aria-modal='true'
      aria-labelledby='position-lot-modal-title'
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
              id='position-lot-modal-title'
              className='text-foreground text-xl font-bold tracking-tight'
            >
              {title}
            </h2>
            <p className='text-muted mt-1 text-xs leading-relaxed'>
              {subtitle}
            </p>
          </div>

          <button
            type='button'
            onClick={onClose}
            aria-label={t.positions.formModal.closeAria}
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

          {isAddAsset && (
            <div className='grid grid-cols-1 gap-3 sm:grid-cols-2'>
              <TextInput
                label={t.positions.formModal.tickerLabel}
                placeholder={t.positions.formModal.tickerPlaceholder}
                value={ticker}
                onChange={(event) => {
                  setTicker(event.target.value)
                  setError(null)
                }}
              />
              <TextInput
                label={t.positions.formModal.nameLabel}
                placeholder={t.positions.formModal.namePlaceholder}
                value={name}
                onChange={(event) => {
                  setName(event.target.value)
                  setError(null)
                }}
              />
            </div>
          )}

          <div className='grid grid-cols-1 gap-3 sm:grid-cols-2'>
            <TextInput
              label={t.positions.formModal.quantityLabel}
              inputMode='decimal'
              placeholder={t.positions.formModal.quantityPlaceholder}
              value={quantity}
              onChange={(event) => {
                setQuantity(event.target.value)
                setError(null)
              }}
            />
            <TextInput
              label={t.positions.formModal.buyPriceLabel}
              inputMode='decimal'
              placeholder={t.positions.formModal.buyPricePlaceholder}
              value={buyPrice}
              onChange={(event) => {
                setBuyPrice(event.target.value)
                setError(null)
              }}
            />
          </div>

          {isAddAsset && (
            <TextInput
              label={t.positions.formModal.currentPriceLabel}
              inputMode='decimal'
              placeholder={t.positions.formModal.currentPricePlaceholder}
              value={currentPrice}
              onChange={(event) => {
                setCurrentPrice(event.target.value)
                setError(null)
              }}
            />
          )}

          <div className='mt-2 flex items-center justify-end gap-2.5'>
            <Button
              type='button'
              variant='secondary'
              size='md'
              onClick={onClose}
            >
              {t.positions.formModal.cancelButton}
            </Button>
            <Button type='submit' variant='emerald' size='md'>
              {isEditLot
                ? t.positions.formModal.saveEditButton
                : t.positions.formModal.saveAddButton}
            </Button>
          </div>
        </form>
      </div>
    </div>
  )
}
