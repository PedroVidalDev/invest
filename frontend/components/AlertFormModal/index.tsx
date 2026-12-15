'use client'

import { useEffect, useMemo, useState, type FormEvent } from 'react'
import { Button } from '@/components/Button'
import { ErrorBanner } from '@/components/ErrorBanner'
import { TickerAutocomplete } from '@/components/PositionLotModal/components/TickerAutocomplete'
import { getCatalogByAssetKind } from '@/components/PositionLotModal/consts'
import { TextInput } from '@/components/TextInput'
import { useLanguageContext } from '@/contexts/LanguageContext'
import { formatMessage } from '@/i18n'
import type {
  AlertAssetKind,
  AlertRuleCondition,
  InvestmentAlert,
} from '@/storage/demoAlerts'
import {
  CRYPTO_CONVERSION_CURRENCIES,
  getCryptoConversionCurrency,
  type CryptoConversionCurrency,
} from '@/storage/preferences'
import { formatCurrencyBRL } from '@/utils/format'
import type { AlertFormModalProps } from './types'

const INVESTMENT_TYPES: AlertAssetKind[] = ['stock', 'crypto']
const ALERT_CONDITIONS: AlertRuleCondition[] = ['ABOVE', 'BELOW']

const parseNumeric = (raw: string): number =>
  Number.parseFloat(raw.trim().replace(',', '.'))

export const AlertFormModal = ({
  isOpen,
  editingAlert = null,
  prefill = null,
  onClose,
  onSave,
}: AlertFormModalProps) => {
  const { language, t } = useLanguageContext()
  const preferredCurrency = getCryptoConversionCurrency()

  const [assetKind, setAssetKind] = useState<AlertAssetKind | null>(
    editingAlert?.assetKind ?? prefill?.assetKind ?? null,
  )
  const [ticker, setTicker] = useState(
    editingAlert?.ticker ?? prefill?.ticker ?? '',
  )
  const [condition, setCondition] = useState<AlertRuleCondition>(
    editingAlert?.condition ?? 'ABOVE',
  )
  const [targetPrice, setTargetPrice] = useState(
    editingAlert ? String(editingAlert.targetPrice) : '',
  )
  const [sellQuantity, setSellQuantity] = useState(
    editingAlert
      ? String(editingAlert.sellQuantity)
      : prefill
        ? String(prefill.sellQuantity)
        : '',
  )
  const [convertCurrency, setConvertCurrency] =
    useState<CryptoConversionCurrency>(
      editingAlert?.convertCurrency ?? preferredCurrency,
    )
  const [error, setError] = useState<string | null>(null)

  const catalog = useMemo(
    () => (assetKind ? getCatalogByAssetKind(assetKind) : []),
    [assetKind],
  )

  const matchedAsset = useMemo(() => {
    const normalized = ticker.trim().toUpperCase()
    if (!normalized || !assetKind) return null

    const fromCatalog = catalog.find(
      (item) => item.ticker.toUpperCase() === normalized,
    )
    if (fromCatalog) return fromCatalog

    if (
      prefill &&
      prefill.assetKind === assetKind &&
      prefill.ticker.toUpperCase() === normalized
    ) {
      return {
        ticker: prefill.ticker,
        name: prefill.assetName,
        currentPrice: 0,
      }
    }

    if (
      editingAlert &&
      editingAlert.assetKind === assetKind &&
      editingAlert.ticker.toUpperCase() === normalized
    ) {
      return {
        ticker: editingAlert.ticker,
        name: editingAlert.assetName,
        currentPrice: 0,
      }
    }

    return null
  }, [assetKind, catalog, editingAlert, prefill, ticker])

  useEffect(() => {
    if (!isOpen) return

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isOpen, onClose])

  if (!isOpen) return null

  const isEditing = Boolean(editingAlert)

  const handleSelectKind = (nextKind: AlertAssetKind) => {
    if (nextKind === assetKind) return
    setAssetKind(nextKind)
    setTicker('')
    setError(null)
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    if (!assetKind) {
      setError(t.alerts.form.validationSelectType)
      return
    }

    if (!matchedAsset) {
      setError(t.alerts.form.validationInvalidTicker)
      return
    }

    const parsedTarget = parseNumeric(targetPrice)
    const parsedSellQty = parseNumeric(sellQuantity)

    if (
      !Number.isFinite(parsedTarget) ||
      parsedTarget <= 0 ||
      !Number.isFinite(parsedSellQty) ||
      parsedSellQty <= 0
    ) {
      setError(t.alerts.form.validationInvalidValues)
      return
    }

    const savedAlert: InvestmentAlert = {
      id: editingAlert?.id ?? `alert-${Date.now()}`,
      assetKind,
      ticker: matchedAsset.ticker,
      assetName: matchedAsset.name,
      condition,
      targetPrice: parsedTarget,
      sellQuantity: parsedSellQty,
      convertCurrency: assetKind === 'crypto' ? convertCurrency : undefined,
      status: editingAlert?.status ?? 'active',
    }

    onSave(savedAlert)
    onClose()
  }

  return (
    <div
      role='dialog'
      aria-modal='true'
      aria-labelledby='alert-form-modal-title'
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
              id='alert-form-modal-title'
              className='text-foreground text-xl font-bold tracking-tight'
            >
              {isEditing ? t.alerts.form.editTitle : t.alerts.form.addTitle}
            </h2>
            <p className='text-muted mt-1 text-xs leading-relaxed'>
              {isEditing
                ? t.alerts.form.editSubtitle
                : t.alerts.form.addSubtitle}
            </p>
          </div>

          <button
            type='button'
            onClick={onClose}
            aria-label={t.alerts.form.closeAria}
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

          {/* Step 1: Investment Type Selector */}
          <div className='flex flex-col gap-2'>
            <span className='text-foreground/90 text-xs font-medium tracking-wide'>
              {t.alerts.form.investmentTypeLabel}
            </span>

            <div className='grid grid-cols-2 gap-2.5'>
              {INVESTMENT_TYPES.map((typeOption) => {
                const isSelected = assetKind === typeOption
                const isCrypto = typeOption === 'crypto'

                return (
                  <button
                    key={typeOption}
                    type='button'
                    onClick={() => handleSelectKind(typeOption)}
                    aria-pressed={isSelected}
                    className={[
                      'flex cursor-pointer items-center gap-3 rounded-2xl border px-4 py-3 text-left transition-all duration-150',
                      isSelected
                        ? isCrypto
                          ? 'bg-accent-violet/15 border-accent-violet ring-accent-violet/25 ring-2'
                          : 'bg-accent-emerald/15 border-accent-emerald ring-accent-emerald/25 ring-2'
                        : 'bg-surface-elevated/60 border-border-subtle hover:border-primary/50',
                    ].join(' ')}
                  >
                    <span
                      className={[
                        'inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border',
                        isCrypto
                          ? 'bg-accent-violet/15 text-accent-violet border-accent-violet/30'
                          : 'bg-accent-emerald/15 text-accent-emerald border-accent-emerald/30',
                      ].join(' ')}
                      aria-hidden='true'
                    >
                      {isCrypto ? (
                        <svg
                          viewBox='0 0 24 24'
                          fill='none'
                          className='h-4 w-4'
                          stroke='currentColor'
                          strokeWidth='1.9'
                        >
                          <circle cx='12' cy='12' r='8' />
                          <path
                            strokeLinecap='round'
                            strokeLinejoin='round'
                            d='M9.5 9h4a1.5 1.5 0 010 3h-4m0-3v6m0-3h4.5a1.5 1.5 0 010 3h-4.5'
                          />
                        </svg>
                      ) : (
                        <svg
                          viewBox='0 0 24 24'
                          fill='none'
                          className='h-4 w-4'
                          stroke='currentColor'
                          strokeWidth='1.9'
                        >
                          <path
                            strokeLinecap='round'
                            strokeLinejoin='round'
                            d='M4 16l5-5 4 4 7-7m0 0h-5m5 0v5'
                          />
                        </svg>
                      )}
                    </span>
                    <span className='text-foreground text-sm font-semibold'>
                      {t.alerts.form.investmentTypes[typeOption]}
                    </span>
                  </button>
                )
              })}
            </div>
          </div>

          {/* Step 2: Fields revealed ONLY after choosing an investment type */}
          {!assetKind ? (
            <div className='bg-surface-elevated/50 border-border-subtle rounded-2xl border border-dashed px-4 py-6 text-center'>
              <p className='text-muted text-xs leading-relaxed'>
                {t.alerts.form.selectTypePrompt}
              </p>
            </div>
          ) : (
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

              {/* Auto-filled Read-Only Asset Name + Live Quote */}
              <div className='flex flex-col gap-1.5'>
                <div className='flex flex-wrap items-center justify-between gap-2'>
                  <span className='text-foreground/90 text-xs font-medium tracking-wide'>
                    {t.positions.formModal.nameLabel}
                  </span>
                  {matchedAsset && matchedAsset.currentPrice > 0 && (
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

              {/* Rule Selector (Above / Below) */}
              <div className='flex flex-col gap-1.5'>
                <span className='text-foreground/90 text-xs font-medium tracking-wide'>
                  {t.alerts.form.ruleLabel}
                </span>
                <div className='bg-surface-elevated/80 border-border-subtle grid grid-cols-2 gap-1 rounded-full border p-1'>
                  {ALERT_CONDITIONS.map((cond) => {
                    const isSelected = condition === cond
                    return (
                      <button
                        key={cond}
                        type='button'
                        onClick={() => setCondition(cond)}
                        aria-pressed={isSelected}
                        className={[
                          'cursor-pointer rounded-full py-2 text-xs font-semibold transition-all duration-150',
                          isSelected
                            ? 'bg-primary text-white shadow-sm shadow-primary/30'
                            : 'text-muted hover:text-foreground',
                        ].join(' ')}
                      >
                        {t.alerts.conditions[cond]}
                      </button>
                    )
                  })}
                </div>
              </div>

              {/* Target Price & Sell Quantity */}
              <div className='grid grid-cols-1 gap-3 sm:grid-cols-2'>
                <TextInput
                  label={t.alerts.form.targetPriceLabel}
                  inputMode='decimal'
                  placeholder={t.alerts.form.targetPricePlaceholder}
                  value={targetPrice}
                  onChange={(event) => {
                    setTargetPrice(event.target.value)
                    setError(null)
                  }}
                />

                <TextInput
                  label={t.alerts.form.sellQuantityLabel}
                  inputMode='decimal'
                  placeholder={t.alerts.form.sellQuantityPlaceholder}
                  value={sellQuantity}
                  onChange={(event) => {
                    setSellQuantity(event.target.value)
                    setError(null)
                  }}
                />
              </div>

              {/* Conversion Currency (Crypto) or Unapplied Cash Notice (Stock) */}
              {assetKind === 'crypto' ? (
                <div className='flex flex-col gap-2'>
                  <div className='flex items-center justify-between'>
                    <span className='text-foreground/90 text-xs font-medium'>
                      {t.alerts.form.conversionCurrencyLabel}
                    </span>
                    {convertCurrency === preferredCurrency && (
                      <span className='bg-accent-violet/15 text-accent-violet rounded-full px-2 py-0.5 text-[10px] font-semibold'>
                        {t.positions.sellModal.defaultPreferenceTag}
                      </span>
                    )}
                  </div>

                  <div className='grid grid-cols-4 gap-1.5'>
                    {CRYPTO_CONVERSION_CURRENCIES.map((currency) => {
                      const isActive = convertCurrency === currency
                      return (
                        <button
                          key={currency}
                          type='button'
                          onClick={() => setConvertCurrency(currency)}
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
                <p className='bg-accent-cyan/10 border-accent-cyan/30 text-muted rounded-2xl border px-3.5 py-2.5 text-xs leading-relaxed'>
                  {t.alerts.form.stockDestinationNote}
                </p>
              )}
            </>
          )}

          <div className='mt-2 flex items-center justify-end gap-2.5'>
            <Button
              type='button'
              variant='secondary'
              size='md'
              onClick={onClose}
            >
              {t.alerts.form.cancelButton}
            </Button>
            {assetKind && (
              <Button type='submit' variant='emerald' size='md'>
                {isEditing
                  ? t.alerts.form.saveEditButton
                  : t.alerts.form.saveNewButton}
              </Button>
            )}
          </div>
        </form>
      </div>
    </div>
  )
}
