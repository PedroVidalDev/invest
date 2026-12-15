'use client'

import { useEffect, useState, type FormEvent } from 'react'
import { Button } from '@/components/Button'
import { ErrorBanner } from '@/components/ErrorBanner'
import { IdleCashFundingField } from '@/components/IdleCashFundingField'
import { TextInput } from '@/components/TextInput'
import { useLanguageContext } from '@/contexts/LanguageContext'
import { getUnappliedCash } from '@/storage/demoCash'
import { FIXED_INCOME_INDEXERS } from '../../consts'
import type {
  FixedIncomeFormValues,
  FixedIncomeFund,
  FixedIncomeIndexer,
} from '../../types'
import type { FundFormModalProps } from './types'

const toInitialValues = (
  fund: FixedIncomeFund | null,
): FixedIncomeFormValues => {
  if (!fund) {
    return {
      name: '',
      indexer: 'IPCA',
      rateLabel: '',
      appliedAmount: '',
      currentAmount: '',
      liquidity: 'D+0',
      maturity: '',
    }
  }

  return {
    name: fund.name,
    indexer: fund.indexer,
    rateLabel: fund.rateLabel,
    appliedAmount: String(fund.appliedAmount),
    currentAmount: String(fund.currentAmount),
    liquidity: fund.liquidity,
    maturity: fund.maturity,
  }
}

const parseAmount = (raw: string): number => {
  const normalized = raw.trim().replace(',', '.')
  return Number.parseFloat(normalized)
}

export const FundFormModal = ({
  isOpen,
  editingFund,
  onClose,
  onSave,
}: FundFormModalProps) => {
  const { t } = useLanguageContext()
  const availableCash = getUnappliedCash()

  const [values, setValues] = useState<FixedIncomeFormValues>(() =>
    toInitialValues(editingFund),
  )
  const [useIdleCash, setUseIdleCash] = useState(false)
  const [idleCashAmount, setIdleCashAmount] = useState('')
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

  const isEditing = Boolean(editingFund)
  const parsedAppliedPreview = parseAmount(values.appliedAmount)
  const purchaseTotal =
    Number.isFinite(parsedAppliedPreview) && parsedAppliedPreview > 0
      ? parsedAppliedPreview
      : 0

  const updateField = (field: keyof FixedIncomeFormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }))
    setError(null)
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    const applied = parseAmount(values.appliedAmount)
    const current = values.currentAmount.trim()
      ? parseAmount(values.currentAmount)
      : applied

    if (
      !values.name.trim() ||
      !Number.isFinite(applied) ||
      applied <= 0 ||
      !Number.isFinite(current) ||
      current < 0
    ) {
      setError(t.fixedIncome.modal.validationRequired)
      return
    }

    let idleCashUsed = 0
    if (!isEditing && useIdleCash) {
      const parsedIdle = parseAmount(idleCashAmount)
      if (!Number.isFinite(parsedIdle) || parsedIdle <= 0) {
        setError(t.fixedIncome.modal.validationRequired)
        return
      }
      if (parsedIdle > availableCash + 0.005) {
        setError(t.positions.idleCashFunding.validationExceedsAvailable)
        return
      }
      if (parsedIdle > applied + 0.005) {
        setError(t.positions.idleCashFunding.validationExceedsTotal)
        return
      }
      idleCashUsed = Math.min(parsedIdle, availableCash, applied)
    }

    onSave(
      {
        id: editingFund?.id ?? `fund-${Date.now()}`,
        name: values.name.trim(),
        indexer: values.indexer,
        rateLabel:
          values.rateLabel.trim() || t.fixedIncome.indexers[values.indexer],
        appliedAmount: applied,
        currentAmount: current,
        liquidity: values.liquidity.trim() || 'D+0',
        maturity: values.maturity.trim() || '-',
      },
      idleCashUsed,
    )
    onClose()
  }

  return (
    <div
      role='dialog'
      aria-modal='true'
      aria-labelledby='fixed-income-modal-title'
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
              id='fixed-income-modal-title'
              className='text-foreground text-xl font-bold tracking-tight'
            >
              {isEditing
                ? t.fixedIncome.modal.editTitle
                : t.fixedIncome.modal.addTitle}
            </h2>
            <p className='text-muted mt-1 text-xs leading-relaxed'>
              {isEditing
                ? t.fixedIncome.modal.editSubtitle
                : t.fixedIncome.modal.addSubtitle}
            </p>
          </div>

          <button
            type='button'
            onClick={onClose}
            aria-label={t.fixedIncome.modal.closeAria}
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

          <TextInput
            label={t.fixedIncome.modal.nameLabel}
            placeholder={t.fixedIncome.modal.namePlaceholder}
            value={values.name}
            onChange={(event) => updateField('name', event.target.value)}
          />

          <div className='flex flex-col gap-1.5'>
            <span className='text-foreground/90 text-xs font-medium'>
              {t.fixedIncome.modal.indexerLabel}
            </span>
            <div className='grid grid-cols-4 gap-1.5'>
              {FIXED_INCOME_INDEXERS.map((indexer: FixedIncomeIndexer) => {
                const isSelected = values.indexer === indexer
                return (
                  <button
                    key={indexer}
                    type='button'
                    onClick={() => updateField('indexer', indexer)}
                    aria-pressed={isSelected}
                    className={[
                      'cursor-pointer rounded-xl border py-2 text-xs font-semibold transition-all duration-150',
                      isSelected
                        ? 'bg-primary border-primary text-white shadow-sm shadow-primary/30'
                        : 'bg-surface-input border-border-subtle text-muted hover:text-foreground',
                    ].join(' ')}
                  >
                    {t.fixedIncome.indexers[indexer]}
                  </button>
                )
              })}
            </div>
          </div>

          <TextInput
            label={t.fixedIncome.modal.rateLabel}
            placeholder={t.fixedIncome.modal.ratePlaceholder}
            value={values.rateLabel}
            onChange={(event) => updateField('rateLabel', event.target.value)}
          />

          <div className='grid grid-cols-1 gap-3 sm:grid-cols-2'>
            <TextInput
              label={t.fixedIncome.modal.appliedLabel}
              inputMode='decimal'
              placeholder='10000.00'
              value={values.appliedAmount}
              onChange={(event) =>
                updateField('appliedAmount', event.target.value)
              }
            />
            <TextInput
              label={t.fixedIncome.modal.currentLabel}
              inputMode='decimal'
              placeholder='11250.00'
              value={values.currentAmount}
              onChange={(event) =>
                updateField('currentAmount', event.target.value)
              }
            />
          </div>

          <div className='grid grid-cols-1 gap-3 sm:grid-cols-2'>
            <TextInput
              label={t.fixedIncome.modal.liquidityLabel}
              placeholder={t.fixedIncome.modal.liquidityPlaceholder}
              value={values.liquidity}
              onChange={(event) => updateField('liquidity', event.target.value)}
            />
            <TextInput
              label={t.fixedIncome.modal.maturityLabel}
              placeholder={t.fixedIncome.modal.maturityPlaceholder}
              value={values.maturity}
              onChange={(event) => updateField('maturity', event.target.value)}
            />
          </div>

          {!isEditing && (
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
              {t.fixedIncome.modal.cancelButton}
            </Button>
            <Button type='submit' variant='emerald' size='md'>
              {isEditing
                ? t.fixedIncome.modal.saveEditButton
                : t.fixedIncome.modal.saveNewButton}
            </Button>
          </div>
        </form>
      </div>
    </div>
  )
}
