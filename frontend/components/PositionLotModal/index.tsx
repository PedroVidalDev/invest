'use client'

import { useEffect, useMemo, useState, type FormEvent } from 'react'
import { Button } from '@/components/Button'
import { ErrorBanner } from '@/components/ErrorBanner'
import { IdleCashFundingField } from '@/components/IdleCashFundingField'
import { TextInput } from '@/components/TextInput'
import { useLanguageContext } from '@/contexts/LanguageContext'
import { formatMessage } from '@/i18n'
import { getUnappliedCash } from '@/storage/demoCash'
import { formatCurrencyBRL } from '@/utils/format'
import { TickerAutocomplete } from './components/TickerAutocomplete'
import { getCatalogByAssetKind } from './consts'
import type { PositionLotModalProps } from './types'

const parseNumeric = (raw: string): number =>
  Number.parseFloat(raw.trim().replace(',', '.'))

export const PositionLotModal = ({
  isOpen,
  mode,
  assetKind = 'stock',
  assetTicker = '',
  editingLot = null,
  onClose,
  onSave,
}: PositionLotModalProps) => {
  const { language, t } = useLanguageContext()
  const availableCash = getUnappliedCash()
  const catalog = useMemo(() => getCatalogByAssetKind(assetKind), [assetKind])

  const [ticker, setTicker] = useState('')
  const [quantity, setQuantity] = useState(
    editingLot ? String(editingLot.quantity) : '',
  )
  const [buyPrice, setBuyPrice] = useState(
    editingLot ? String(editingLot.buyPrice) : '',
  )
  const [useIdleCash, setUseIdleCash] = useState(false)
  const [idleCashAmount, setIdleCashAmount] = useState('')
  const [error, setError] = useState<string | null>(null)

  const matchedAsset = useMemo(() => {
    const normalized = ticker.trim().toUpperCase()
    if (!normalized) return null
    return (
      catalog.find((item) => item.ticker.toUpperCase() === normalized) ?? null
    )
  }, [catalog, ticker])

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

  const parsedQtyPreview = parseNumeric(quantity)
  const parsedBuyPreview = parseNumeric(buyPrice)
  const purchaseTotal =
    Number.isFinite(parsedQtyPreview) &&
    parsedQtyPreview > 0 &&
    Number.isFinite(parsedBuyPreview) &&
    parsedBuyPreview > 0
      ? parsedQtyPreview * parsedBuyPreview
      : 0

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

    if (isAddAsset && !matchedAsset) {
      setError(t.positions.formModal.validationInvalidTicker)
      return
    }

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

    const totalCost = parsedQuantity * parsedBuyPrice
    let idleCashUsed = 0

    if (!isEditLot && useIdleCash) {
      const parsedIdle = parseNumeric(idleCashAmount)
      if (!Number.isFinite(parsedIdle) || parsedIdle <= 0) {
        setError(t.positions.formModal.validationRequired)
        return
      }
      if (parsedIdle > availableCash + 0.005) {
        setError(t.positions.idleCashFunding.validationExceedsAvailable)
        return
      }
      if (parsedIdle > totalCost + 0.005) {
        setError(t.positions.idleCashFunding.validationExceedsTotal)
        return
      }
      idleCashUsed = Math.min(parsedIdle, availableCash, totalCost)
    }

    if (isAddAsset && matchedAsset) {
      onSave({
        ticker: matchedAsset.ticker,
        name: matchedAsset.name,
        currentPrice: matchedAsset.currentPrice,
        quantity: parsedQuantity,
        buyPrice: parsedBuyPrice,
        idleCashUsed,
      })
      onClose()
      return
    }

    onSave({
      quantity: parsedQuantity,
      buyPrice: parsedBuyPrice,
      idleCashUsed,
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
            <>
              <TickerAutocomplete
                value={ticker}
                options={catalog}
                selectedAsset={matchedAsset}
                onChange={(nextValue) => {
                  setTicker(nextValue)
                  setError(null)
                }}
                onSelect={(asset) => {
                  setTicker(asset.ticker)
                  setError(null)
                }}
              />

              {/* Auto-filled Read-Only Asset Name + Live Quote Indicator */}
              <div className='flex flex-col gap-1.5'>
                <div className='flex flex-wrap items-center justify-between gap-2'>
                  <span className='text-foreground/90 text-xs font-medium tracking-wide'>
                    {t.positions.formModal.nameLabel}
                  </span>
                  {matchedAsset && (
                    <span className='bg-accent-emerald/15 text-accent-emerald rounded-full px-2.5 py-0.5 text-[11px] font-semibold tabular-nums'>
                      {formatMessage(t.positions.formModal.externalQuoteBadge, {
                        price: formatCurrencyBRL(
                          matchedAsset.currentPrice,
                          language,
                        ),
                      })}
                    </span>
                  )}
                </div>

                <input
                  type='text'
                  readOnly
                  tabIndex={-1}
                  aria-readonly='true'
                  value={matchedAsset?.name ?? ''}
                  placeholder={t.positions.formModal.nameAutoPlaceholder}
                  className='bg-surface-elevated/60 border-border-subtle/80 text-foreground placeholder:text-subtle h-12 w-full cursor-not-allowed rounded-xl border px-3.5 text-base font-medium outline-none sm:text-sm'
                />
              </div>
            </>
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

          {!isEditLot && (
            <IdleCashFundingField
              enabled={useIdleCash}
              availableCash={availableCash}
              purchaseTotal={purchaseTotal}
              amountRaw={idleCashAmount}
              onToggleEnabled={(enabled) => {
                setUseIdleCash(enabled)
                setError(null)
              }}
              onChangeAmount={(value) => {
                setIdleCashAmount(value)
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
