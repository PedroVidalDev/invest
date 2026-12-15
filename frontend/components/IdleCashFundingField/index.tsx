'use client'

import { TextInput } from '@/components/TextInput'
import { useLanguageContext } from '@/contexts/LanguageContext'
import { formatMessage } from '@/i18n'
import { formatCurrencyBRL } from '@/utils/format'
import type { IdleCashFundingFieldProps } from './types'

const parseNumeric = (raw: string): number =>
  Number.parseFloat(raw.trim().replace(',', '.'))

export const IdleCashFundingField = ({
  enabled,
  availableCash,
  purchaseTotal,
  amountRaw,
  onToggleEnabled,
  onChangeAmount,
}: IdleCashFundingFieldProps) => {
  const { language, t } = useLanguageContext()

  const maxUsable = Math.max(
    0,
    Number(
      Math.min(
        availableCash,
        purchaseTotal > 0 ? purchaseTotal : availableCash,
      ).toFixed(2),
    ),
  )

  const parsedAmount = parseNumeric(amountRaw)
  const effectiveIdleUsed =
    enabled && Number.isFinite(parsedAmount) && parsedAmount > 0
      ? Math.min(parsedAmount, availableCash)
      : 0
  const externalAmount = Math.max(0, purchaseTotal - effectiveIdleUsed)
  const remainingIdle = Math.max(0, availableCash - effectiveIdleUsed)

  const hasCash = availableCash > 0

  return (
    <div className='bg-surface-elevated/60 border-border-subtle rounded-2xl border p-4'>
      <label className='flex cursor-pointer items-center justify-between gap-3'>
        <span className='flex items-center gap-2.5'>
          <input
            type='checkbox'
            checked={enabled}
            disabled={!hasCash}
            onChange={(event) => {
              const nextEnabled = event.target.checked
              onToggleEnabled(nextEnabled)
              if (nextEnabled && !amountRaw.trim() && maxUsable > 0) {
                onChangeAmount(String(maxUsable))
              }
            }}
            className='accent-primary h-4 w-4 cursor-pointer rounded disabled:cursor-not-allowed'
          />
          <span className='text-foreground text-xs font-semibold'>
            {t.positions.idleCashFunding.toggleTitle}
          </span>
        </span>

        <span className='bg-accent-cyan/15 text-accent-cyan shrink-0 rounded-full px-2.5 py-0.5 text-[11px] font-semibold tabular-nums'>
          {formatMessage(t.positions.idleCashFunding.availableBadge, {
            amount: formatCurrencyBRL(availableCash, language),
          })}
        </span>
      </label>

      {!hasCash && (
        <p className='text-subtle mt-2 text-[11px]'>
          {t.positions.idleCashFunding.noBalanceHint}
        </p>
      )}

      {enabled && hasCash && (
        <div className='border-border-subtle/70 mt-3.5 flex flex-col gap-3 border-t pt-3.5'>
          <div className='flex flex-col gap-1'>
            <TextInput
              label={t.positions.idleCashFunding.amountLabel}
              inputMode='decimal'
              placeholder={String(maxUsable)}
              value={amountRaw}
              onChange={(event) => onChangeAmount(event.target.value)}
            />
            <div className='flex justify-end'>
              <button
                type='button'
                onClick={() => onChangeAmount(String(maxUsable))}
                className='text-primary hover:text-hover cursor-pointer text-[11px] font-semibold transition-colors'
              >
                {t.positions.idleCashFunding.useMaxButton}
              </button>
            </div>
          </div>

          <div className='bg-surface/80 border-border-subtle grid grid-cols-3 gap-2 rounded-xl border p-2.5 text-[11px] tabular-nums'>
            <div>
              <p className='text-muted'>
                {t.positions.idleCashFunding.fromIdleLabel}
              </p>
              <p className='text-accent-cyan mt-0.5 font-semibold'>
                {formatCurrencyBRL(effectiveIdleUsed, language)}
              </p>
            </div>
            <div>
              <p className='text-muted'>
                {t.positions.idleCashFunding.externalContributionLabel}
              </p>
              <p className='text-foreground mt-0.5 font-semibold'>
                {formatCurrencyBRL(externalAmount, language)}
              </p>
            </div>
            <div>
              <p className='text-muted'>
                {t.positions.idleCashFunding.remainingIdleLabel}
              </p>
              <p className='text-foreground mt-0.5 font-semibold'>
                {formatCurrencyBRL(remainingIdle, language)}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
