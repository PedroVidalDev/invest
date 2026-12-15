'use client'

import { useLanguageContext } from '@/contexts/LanguageContext'
import { formatMessage } from '@/i18n'
import { formatCurrencyBRL, MASKED_CURRENCY } from '@/utils/format'
import {
  formatHistoryTimestamp,
  resolveHistoryDescription,
} from '../../helpers'
import type { CashHistoryFilter } from '../../types'
import type { CashHistoryListProps } from './types'

const FILTER_KEYS: CashHistoryFilter[] = ['all', 'in', 'out']

export const CashHistoryList = ({
  items,
  filter,
  hideValues,
  onSelectFilter,
}: CashHistoryListProps) => {
  const { language, t } = useLanguageContext()

  const filteredItems =
    filter === 'all' ? items : items.filter((item) => item.direction === filter)

  return (
    <section className='bg-surface/95 border-border-subtle shadow-invest-card rounded-3xl border p-5 backdrop-blur-xl sm:p-6'>
      <div className='flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between'>
        <div>
          <div className='flex items-center gap-2.5'>
            <h2 className='text-foreground text-lg font-bold tracking-tight'>
              {t.unappliedCash.historyTitle}
            </h2>
            <span className='bg-surface-elevated border-border-subtle text-muted rounded-full border px-2.5 py-0.5 text-[11px] font-medium tabular-nums'>
              {formatMessage(t.unappliedCash.entriesCount, {
                count: filteredItems.length,
              })}
            </span>
          </div>
          <p className='text-muted mt-1 text-xs'>
            {t.unappliedCash.historySubtitle}
          </p>
        </div>

        <div
          role='tablist'
          className='bg-surface-elevated/80 border-border-subtle inline-flex self-start rounded-full border p-1 sm:self-auto'
        >
          {FILTER_KEYS.map((key) => {
            const isActive = filter === key
            return (
              <button
                key={key}
                type='button'
                role='tab'
                aria-selected={isActive}
                onClick={() => onSelectFilter(key)}
                className={[
                  'cursor-pointer rounded-full px-3 py-1.5 text-xs font-semibold transition-all duration-150',
                  isActive
                    ? 'bg-primary text-white shadow-sm shadow-primary/30'
                    : 'text-muted hover:text-foreground',
                ].join(' ')}
              >
                {t.unappliedCash.filters[key]}
              </button>
            )
          })}
        </div>
      </div>

      <div className='mt-5'>
        {filteredItems.length === 0 ? (
          <div className='bg-surface-elevated/50 border-border-subtle flex flex-col items-center justify-center rounded-2xl border border-dashed px-6 py-12 text-center'>
            <p className='text-foreground text-sm font-semibold'>
              {t.unappliedCash.emptyHistoryTitle}
            </p>
            <p className='text-muted mt-1 text-xs'>
              {t.unappliedCash.emptyHistoryDescription}
            </p>
          </div>
        ) : (
          <ul className='divide-border-subtle/60 divide-y'>
            {filteredItems.map((item) => {
              const isInflow = item.direction === 'in'
              const description = resolveHistoryDescription(item, t)

              return (
                <li
                  key={item.id}
                  className='hover:bg-surface-elevated/50 flex flex-wrap items-center justify-between gap-3 rounded-2xl px-3 py-3.5 transition-colors'
                >
                  <div className='flex min-w-0 items-center gap-3.5'>
                    <span
                      className={[
                        'inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border',
                        isInflow
                          ? 'bg-accent-emerald/15 text-accent-emerald border-accent-emerald/25'
                          : 'bg-error-surface text-error-text border-error/30',
                      ].join(' ')}
                      aria-hidden='true'
                    >
                      {isInflow ? (
                        <svg
                          viewBox='0 0 24 24'
                          fill='none'
                          className='h-4 w-4'
                          stroke='currentColor'
                          strokeWidth='2'
                        >
                          <path
                            strokeLinecap='round'
                            strokeLinejoin='round'
                            d='M12 19V5m0 0l-5 5m5-5l5 5'
                          />
                        </svg>
                      ) : (
                        <svg
                          viewBox='0 0 24 24'
                          fill='none'
                          className='h-4 w-4'
                          stroke='currentColor'
                          strokeWidth='2'
                        >
                          <path
                            strokeLinecap='round'
                            strokeLinejoin='round'
                            d='M12 5v14m0 0l-5-5m5 5l5-5'
                          />
                        </svg>
                      )}
                    </span>

                    <div className='min-w-0'>
                      <div className='flex flex-wrap items-center gap-2'>
                        <p className='text-foreground truncate text-sm font-semibold'>
                          {description}
                        </p>
                        <span
                          className={[
                            'rounded-full px-2 py-0.5 text-[10px] font-semibold',
                            isInflow
                              ? 'bg-accent-emerald/15 text-accent-emerald'
                              : 'bg-surface-elevated text-muted',
                          ].join(' ')}
                        >
                          {t.unappliedCash.kinds[item.kind]}
                        </span>
                      </div>
                      <p className='text-muted mt-0.5 text-xs'>
                        {formatHistoryTimestamp(item.createdAt, language)}
                      </p>
                    </div>
                  </div>

                  <div className='text-right tabular-nums'>
                    <p
                      className={[
                        'text-sm font-bold',
                        isInflow ? 'text-accent-emerald' : 'text-error-text',
                      ].join(' ')}
                    >
                      {hideValues
                        ? MASKED_CURRENCY
                        : `${isInflow ? '+' : '-'} ${formatCurrencyBRL(item.amount, language)}`}
                    </p>
                    <p className='text-muted mt-0.5 text-[11px]'>
                      {formatMessage(t.unappliedCash.balanceAfterLabel, {
                        balance: hideValues
                          ? MASKED_CURRENCY
                          : formatCurrencyBRL(item.balanceAfter, language),
                      })}
                    </p>
                  </div>
                </li>
              )
            })}
          </ul>
        )}
      </div>
    </section>
  )
}
