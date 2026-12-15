'use client'

import { useLanguageContext } from '@/contexts/LanguageContext'
import {
  formatCurrencyBRL,
  formatPercentSigned,
  MASKED_CURRENCY,
} from '@/utils/format'
import { INDEXER_BADGE_MAP } from '../../consts'
import type { FixedIncomeCardProps } from './types'

export const FixedIncomeCard = ({
  fund,
  hideValues,
  onEdit,
}: FixedIncomeCardProps) => {
  const { language, t } = useLanguageContext()
  const style = INDEXER_BADGE_MAP[fund.indexer]

  const profitAmount = fund.currentAmount - fund.appliedAmount
  const profitPercent =
    fund.appliedAmount > 0 ? (profitAmount / fund.appliedAmount) * 100 : 0
  const isPositive = profitAmount >= 0

  return (
    <article className='bg-surface/95 border-border-subtle shadow-invest-card flex flex-col justify-between rounded-3xl border p-6 backdrop-blur-xl transition-colors hover:border-primary/45'>
      <div>
        <div className='flex items-start justify-between gap-3'>
          <div className='flex items-start gap-3'>
            <span
              className={`${style.iconBgClass} inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border`}
              aria-hidden='true'
            >
              <svg
                viewBox='0 0 24 24'
                fill='none'
                className='h-5 w-5'
                stroke='currentColor'
                strokeWidth='1.9'
              >
                <path
                  strokeLinecap='round'
                  strokeLinejoin='round'
                  d='M12 3l7 3v5c0 4.5-3 8.2-7 10-4-1.8-7-5.5-7-10V6l7-3z'
                />
              </svg>
            </span>

            <div className='min-w-0'>
              <div className='flex flex-wrap items-center gap-2'>
                <h2 className='text-foreground text-base font-bold tracking-tight'>
                  {fund.name}
                </h2>
                <span
                  className={`${style.badgeClass} rounded-full border px-2 py-0.5 text-[10px] font-semibold`}
                >
                  {t.fixedIncome.indexers[fund.indexer]}
                </span>
              </div>
              <p className='text-muted mt-0.5 text-xs'>{fund.rateLabel}</p>
            </div>
          </div>

          <button
            type='button'
            onClick={() => onEdit(fund)}
            className='bg-surface-elevated border-border-subtle text-muted hover:text-foreground hover:border-primary/50 inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold transition-colors'
          >
            <svg
              viewBox='0 0 24 24'
              fill='none'
              className='h-3.5 w-3.5'
              stroke='currentColor'
              strokeWidth='1.9'
              aria-hidden='true'
            >
              <path
                strokeLinecap='round'
                strokeLinejoin='round'
                d='M15.2 5.2l3.6 3.6M4 20h4l10.8-10.8a2.1 2.1 0 00-3-3L5 17v3z'
              />
            </svg>
            <span>{t.fixedIncome.editButton}</span>
          </button>
        </div>

        {/* Main Current Value + Profit Indicator */}
        <div className='mt-6 flex flex-wrap items-end justify-between gap-3'>
          <div>
            <p className='text-muted text-[11px] font-medium'>
              {t.fixedIncome.currentLabel}
            </p>
            <p className='text-foreground mt-0.5 text-2xl font-bold tracking-tight tabular-nums sm:text-3xl'>
              {hideValues
                ? MASKED_CURRENCY
                : formatCurrencyBRL(fund.currentAmount, language)}
            </p>
          </div>

          <div
            className={[
              'inline-flex flex-col items-end rounded-2xl border px-3.5 py-2 tabular-nums',
              isPositive
                ? 'bg-accent-emerald/12 border-accent-emerald/25 text-accent-emerald'
                : 'bg-error-surface border-error/30 text-error-text',
            ].join(' ')}
          >
            <span className='text-[10px] font-medium opacity-80'>
              {t.fixedIncome.profitLabel}
            </span>
            <span className='text-xs font-bold sm:text-sm'>
              {hideValues
                ? '•••'
                : `${isPositive ? '+' : ''} ${formatCurrencyBRL(profitAmount, language)} (${formatPercentSigned(profitPercent, language)})`}
            </span>
          </div>
        </div>
      </div>

      {/* Bottom Details Strip */}
      <div className='border-border-subtle mt-5 grid grid-cols-3 gap-2 border-t pt-4'>
        <div className='bg-surface-elevated/60 rounded-xl px-3 py-2'>
          <p className='text-muted text-[10px]'>{t.fixedIncome.appliedLabel}</p>
          <p className='text-foreground mt-0.5 text-xs font-semibold tabular-nums'>
            {hideValues
              ? MASKED_CURRENCY
              : formatCurrencyBRL(fund.appliedAmount, language)}
          </p>
        </div>
        <div className='bg-surface-elevated/60 rounded-xl px-3 py-2'>
          <p className='text-muted text-[10px]'>
            {t.fixedIncome.liquidityLabel}
          </p>
          <p className='text-foreground mt-0.5 text-xs font-semibold'>
            {fund.liquidity}
          </p>
        </div>
        <div className='bg-surface-elevated/60 rounded-xl px-3 py-2'>
          <p className='text-muted text-[10px]'>
            {t.fixedIncome.maturityLabel}
          </p>
          <p className='text-foreground mt-0.5 text-xs font-semibold'>
            {fund.maturity}
          </p>
        </div>
      </div>
    </article>
  )
}
