'use client'

import Link from 'next/link'
import { Button } from '@/components/Button'
import { computePositionMetrics } from '@/components/PositionListTable/helpers'
import { useLanguageContext } from '@/contexts/LanguageContext'
import { formatMessage } from '@/i18n'
import {
  formatCurrencyBRL,
  formatPercentSigned,
  formatQuantity,
  formatShortDate,
  MASKED_CURRENCY,
} from '@/utils/format'
import type { PositionDetailViewProps } from './types'

export const PositionDetailView = ({
  position,
  backHref,
  backLabel,
  accentVariant,
  quantityDecimals = 2,
  hideValues,
}: PositionDetailViewProps) => {
  const { language, t } = useLanguageContext()

  const badgeClass =
    accentVariant === 'emerald'
      ? 'bg-accent-emerald/15 text-accent-emerald border-accent-emerald/30'
      : 'bg-accent-violet/15 text-accent-violet border-accent-violet/30'

  if (!position) {
    return (
      <div className='bg-surface/95 border-border-subtle shadow-invest-card flex flex-col items-center justify-center rounded-3xl border px-6 py-14 text-center'>
        <h2 className='text-foreground text-lg font-bold'>
          {t.positions.notFoundTitle}
        </h2>
        <p className='text-muted mt-1 text-sm'>
          {t.positions.notFoundDescription}
        </p>
        <Link
          href={backHref}
          className='text-primary hover:text-hover mt-5 text-sm font-semibold transition-colors'
        >
          ← {backLabel}
        </Link>
      </div>
    )
  }

  const metrics = computePositionMetrics(position)
  const isTotalPositive = metrics.profitAmount >= 0

  return (
    <div className='flex flex-col gap-5'>
      {/* Top Navigation & Alert CTA */}
      <div className='flex flex-wrap items-center justify-between gap-3'>
        <Link
          href={backHref}
          className='text-muted hover:text-foreground inline-flex items-center gap-2 text-xs font-semibold transition-colors'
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
              d='M15 6l-6 6 6 6'
            />
          </svg>
          <span>{backLabel}</span>
        </Link>

        {/* Register Alert Button (UI-only for now) */}
        <Button type='button' variant='primary' size='md'>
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
              d='M15 17H5.5a1.5 1.5 0 01-1.2-2.4L6 12.2V9a6 6 0 1112 0v3.2l1.7 2.4a1.5 1.5 0 01-1.2 2.4H15zm-5 0a2 2 0 004 0'
            />
          </svg>
          <span>{t.positions.registerAlertButton}</span>
        </Button>
      </div>

      {/* Asset Header Summary Card */}
      <section className='bg-surface/95 border-border-subtle shadow-invest-card rounded-3xl border p-6 backdrop-blur-xl'>
        <div className='flex flex-wrap items-center justify-between gap-4'>
          <div className='flex items-center gap-3.5'>
            <span
              className={`${badgeClass} inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border text-xs font-bold tracking-tight`}
            >
              {position.ticker.slice(0, 4)}
            </span>
            <div>
              <h2 className='text-foreground text-xl font-bold tracking-tight'>
                {position.ticker}
              </h2>
              <p className='text-muted text-sm'>{position.name}</p>
            </div>
          </div>

          <div className='text-right tabular-nums'>
            <p className='text-muted text-[11px] font-medium'>
              {t.positions.currentPrice}
            </p>
            <p className='text-foreground text-2xl font-bold tracking-tight'>
              {formatCurrencyBRL(position.currentPrice, language)}
            </p>
          </div>
        </div>

        <div className='border-border-subtle mt-5 grid grid-cols-2 gap-3 border-t pt-5 lg:grid-cols-4'>
          <div className='bg-surface-elevated/60 rounded-2xl px-4 py-3'>
            <p className='text-muted text-[11px]'>{t.positions.averagePrice}</p>
            <p className='text-foreground mt-0.5 text-base font-bold tabular-nums'>
              {formatCurrencyBRL(metrics.averagePrice, language)}
            </p>
          </div>

          <div className='bg-surface-elevated/60 rounded-2xl px-4 py-3'>
            <p className='text-muted text-[11px]'>{t.positions.quantity}</p>
            <p className='text-foreground mt-0.5 text-base font-bold tabular-nums'>
              {hideValues
                ? '•••'
                : formatQuantity(
                    metrics.totalQuantity,
                    language,
                    quantityDecimals,
                  )}
            </p>
          </div>

          <div className='bg-surface-elevated/60 rounded-2xl px-4 py-3'>
            <p className='text-muted text-[11px]'>
              {t.positions.totalPosition}
            </p>
            <p className='text-foreground mt-0.5 text-base font-bold tabular-nums'>
              {hideValues
                ? MASKED_CURRENCY
                : formatCurrencyBRL(metrics.currentValue, language)}
            </p>
          </div>

          <div className='bg-surface-elevated/60 rounded-2xl px-4 py-3'>
            <p className='text-muted text-[11px]'>{t.positions.totalResult}</p>
            <p
              className={[
                'mt-0.5 text-base font-bold tabular-nums',
                isTotalPositive ? 'text-accent-emerald' : 'text-error-text',
              ].join(' ')}
            >
              {hideValues
                ? MASKED_CURRENCY
                : `${isTotalPositive ? '+' : ''} ${formatCurrencyBRL(metrics.profitAmount, language)} (${formatPercentSigned(metrics.profitPercent, language)})`}
            </p>
          </div>
        </div>
      </section>

      {/* Segmented Purchase Lots Table */}
      <section className='bg-surface/95 border-border-subtle shadow-invest-card rounded-3xl border p-5 backdrop-blur-xl sm:p-6'>
        <div className='mb-4 flex flex-wrap items-center justify-between gap-2'>
          <div>
            <h3 className='text-foreground text-lg font-bold tracking-tight'>
              {t.positions.lotsSectionTitle}
            </h3>
            <p className='text-muted mt-0.5 text-xs'>
              {t.positions.lotsSectionSubtitle}
            </p>
          </div>
          <span className='bg-surface-elevated border-border-subtle text-muted rounded-full border px-2.5 py-0.5 text-[11px] font-medium tabular-nums'>
            {formatMessage(t.positions.lotsCount, {
              count: position.lots.length,
            })}
          </span>
        </div>

        <div className='overflow-x-auto'>
          <table className='w-full min-w-[640px] border-collapse text-left'>
            <thead>
              <tr className='border-border-subtle text-subtle border-b text-[11px] font-semibold tracking-wider uppercase'>
                <th className='py-3 pr-4'>{t.positions.buyDate}</th>
                <th className='py-3 pr-4 text-right'>{t.positions.quantity}</th>
                <th className='py-3 pr-4 text-right'>{t.positions.buyPrice}</th>
                <th className='py-3 pr-4 text-right'>
                  {t.positions.currentPrice}
                </th>
                <th className='hidden py-3 pr-4 text-right md:table-cell'>
                  {t.positions.currentLotValue}
                </th>
                <th className='py-3 text-right'>{t.positions.lotResult}</th>
              </tr>
            </thead>
            <tbody className='divide-border-subtle/60 divide-y'>
              {position.lots.map((lot) => {
                const lotCost = lot.quantity * lot.buyPrice
                const lotCurrent = lot.quantity * position.currentPrice
                const lotProfit = lotCurrent - lotCost
                const lotPercent = lotCost > 0 ? (lotProfit / lotCost) * 100 : 0
                const isPositive = lotProfit >= 0

                return (
                  <tr
                    key={lot.id}
                    className='hover:bg-surface-elevated/55 transition-colors'
                  >
                    <td className='text-foreground py-3.5 pr-4 text-sm font-medium whitespace-nowrap'>
                      {formatShortDate(lot.date, language)}
                    </td>

                    <td className='text-muted py-3.5 pr-4 text-right text-sm font-medium tabular-nums'>
                      {hideValues
                        ? '•••'
                        : formatQuantity(
                            lot.quantity,
                            language,
                            quantityDecimals,
                          )}
                    </td>

                    <td className='text-foreground py-3.5 pr-4 text-right text-sm font-medium tabular-nums'>
                      {formatCurrencyBRL(lot.buyPrice, language)}
                    </td>

                    <td className='text-foreground py-3.5 pr-4 text-right text-sm font-semibold tabular-nums'>
                      {formatCurrencyBRL(position.currentPrice, language)}
                    </td>

                    <td className='text-muted hidden py-3.5 pr-4 text-right text-sm tabular-nums md:table-cell'>
                      {hideValues
                        ? MASKED_CURRENCY
                        : formatCurrencyBRL(lotCurrent, language)}
                    </td>

                    <td className='py-3.5 text-right'>
                      <div className='flex flex-col items-end gap-1 tabular-nums'>
                        <span
                          className={[
                            'inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-semibold',
                            isPositive
                              ? 'bg-accent-emerald/15 text-accent-emerald'
                              : 'bg-error-surface text-error-text',
                          ].join(' ')}
                        >
                          <span>
                            {formatPercentSigned(lotPercent, language)}
                          </span>
                          <span className='text-[10px] opacity-80'>
                            ·{' '}
                            {isPositive
                              ? t.positions.sellOpportunity
                              : t.positions.belowCost}
                          </span>
                        </span>
                        <span className='text-muted text-[11px]'>
                          {hideValues
                            ? '•••'
                            : `${isPositive ? '+' : ''} ${formatCurrencyBRL(lotProfit, language)}`}
                        </span>
                      </div>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  )
}
