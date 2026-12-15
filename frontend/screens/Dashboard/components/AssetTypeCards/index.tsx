'use client'

import { useLanguageContext } from '@/contexts/LanguageContext'
import { formatMessage } from '@/i18n'
import { CATEGORY_STYLE_MAP } from '../../consts'
import {
  formatAllocationPercent,
  formatCurrencyBRL,
  formatPercentSigned,
} from '../../helpers'
import type { AssetCategory } from '../../types'
import type { AssetTypeCardsProps } from './types'

const MASKED_VALUE = 'R$ •••••••'

const renderCategoryIcon = (category: AssetCategory) => {
  switch (category) {
    case 'fixed_income':
      return (
        <svg
          viewBox='0 0 24 24'
          fill='none'
          className='h-4 w-4'
          stroke='currentColor'
          strokeWidth='1.9'
          aria-hidden='true'
        >
          <path
            strokeLinecap='round'
            strokeLinejoin='round'
            d='M12 3l7 3v5c0 4.5-3 8.2-7 10-4-1.8-7-5.5-7-10V6l7-3z'
          />
        </svg>
      )
    case 'stocks':
      return (
        <svg
          viewBox='0 0 24 24'
          fill='none'
          className='h-4 w-4'
          stroke='currentColor'
          strokeWidth='1.9'
          aria-hidden='true'
        >
          <path
            strokeLinecap='round'
            strokeLinejoin='round'
            d='M4 16l5-5 4 4 7-7m0 0h-5m5 0v5'
          />
        </svg>
      )
    case 'fiis':
      return (
        <svg
          viewBox='0 0 24 24'
          fill='none'
          className='h-4 w-4'
          stroke='currentColor'
          strokeWidth='1.9'
          aria-hidden='true'
        >
          <path
            strokeLinecap='round'
            strokeLinejoin='round'
            d='M4 20h16M6 20V6a1 1 0 011-1h6a1 1 0 011 1v14m0-9h3a1 1 0 011 1v8M9 9h2m-2 4h2'
          />
        </svg>
      )
    case 'crypto':
      return (
        <svg
          viewBox='0 0 24 24'
          fill='none'
          className='h-4 w-4'
          stroke='currentColor'
          strokeWidth='1.9'
          aria-hidden='true'
        >
          <circle cx='12' cy='12' r='8' />
          <path
            strokeLinecap='round'
            strokeLinejoin='round'
            d='M9.5 9h4a1.5 1.5 0 010 3h-4m0-3v6m0-3h4.5a1.5 1.5 0 010 3h-4.5'
          />
        </svg>
      )
  }
}

export const AssetTypeCards = ({
  items,
  selectedCategory,
  hideValues,
  onSelectCategory,
}: AssetTypeCardsProps) => {
  const { language, t } = useLanguageContext()

  return (
    <section
      aria-label={t.dashboard.assetTypes.sectionAriaLabel}
      className='grid h-full grid-cols-1 gap-4 sm:grid-cols-2'
    >
      {items.map((item) => {
        const style = CATEGORY_STYLE_MAP[item.category]
        const copy = t.dashboard.assetTypes.items[item.category]
        const isSelected = selectedCategory === item.category
        const isPositive = item.monthlyChangePercent >= 0

        return (
          <button
            key={item.category}
            type='button'
            onClick={() => onSelectCategory(isSelected ? 'all' : item.category)}
            aria-pressed={isSelected}
            className={[
              'bg-surface/95 shadow-invest-card group flex cursor-pointer flex-col justify-between rounded-3xl border p-5 text-left backdrop-blur-xl transition-all duration-150',
              isSelected
                ? 'border-primary ring-primary/25 ring-2'
                : 'border-border-subtle hover:border-primary/50',
            ].join(' ')}
          >
            <div className='flex items-start justify-between gap-3'>
              <div className='flex items-center gap-3'>
                <span
                  className={`${style.iconBgClass} inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border`}
                >
                  {renderCategoryIcon(item.category)}
                </span>
                <div className='min-w-0'>
                  <p className='text-foreground text-sm font-semibold'>
                    {copy.label}
                  </p>
                  <p className='text-muted truncate text-[11px]'>
                    {copy.subtitle}
                  </p>
                </div>
              </div>

              <span
                className={[
                  'shrink-0 rounded-full px-2.5 py-0.5 text-[11px] font-semibold tabular-nums',
                  isPositive
                    ? 'bg-accent-emerald/15 text-accent-emerald'
                    : 'bg-error-surface text-error-text',
                ].join(' ')}
              >
                {formatPercentSigned(item.monthlyChangePercent, language)}
              </span>
            </div>

            <div className='mt-6'>
              <div className='flex items-baseline justify-between gap-2'>
                <p className='text-foreground text-2xl font-bold tracking-tight tabular-nums'>
                  {hideValues
                    ? MASKED_VALUE
                    : formatCurrencyBRL(item.amount, language)}
                </p>
                <span className='text-muted text-xs font-medium tabular-nums'>
                  {formatAllocationPercent(item.allocationPercent, language)}
                </span>
              </div>

              {/* Allocation Progress Bar */}
              <div className='bg-surface-elevated mt-3 h-1.5 w-full overflow-hidden rounded-full'>
                <div
                  className={`${style.barClass} h-full rounded-full transition-all duration-300`}
                  style={{
                    width: `${Math.min(item.allocationPercent * 2.2, 100)}%`,
                  }}
                />
              </div>

              <div className='mt-2.5 flex items-center justify-between text-[11px]'>
                <span className='text-muted'>
                  {formatMessage(t.dashboard.assetTypes.assetsCount, {
                    count: item.assetCount,
                  })}
                </span>
                <span className='text-primary font-medium opacity-85 transition-opacity group-hover:opacity-100'>
                  {isSelected
                    ? t.dashboard.assetTypes.activeFilter
                    : t.dashboard.assetTypes.filterTable}
                </span>
              </div>
            </div>
          </button>
        )
      })}
    </section>
  )
}
