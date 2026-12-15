'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { ActionMenuModal } from '@/components/ActionMenuModal'
import { ConfirmActionModal } from '@/components/ConfirmActionModal'
import { SellPositionModal } from '@/components/SellPositionModal'
import { useLanguageContext } from '@/contexts/LanguageContext'
import { formatMessage } from '@/i18n'
import {
  formatCurrencyBRL,
  formatPercentSigned,
  formatQuantity,
  MASKED_CURRENCY,
} from '@/utils/format'
import { computePositionMetrics } from './helpers'
import type { AssetPosition, PositionListTableProps } from './types'

export const PositionListTable = ({
  positions,
  assetKind,
  tableTitle,
  assetColumnLabel,
  detailBasePath,
  accentVariant,
  quantityDecimals = 2,
  hideValues,
  onSellPosition,
  onDeletePosition,
}: PositionListTableProps) => {
  const router = useRouter()
  const { language, t } = useLanguageContext()
  const [menuTarget, setMenuTarget] = useState<AssetPosition | null>(null)
  const [sellTarget, setSellTarget] = useState<AssetPosition | null>(null)
  const [deleteTarget, setDeleteTarget] = useState<AssetPosition | null>(null)

  const badgeClass =
    accentVariant === 'emerald'
      ? 'bg-accent-emerald/15 text-accent-emerald border-accent-emerald/25'
      : 'bg-accent-violet/15 text-accent-violet border-accent-violet/25'

  const summary = positions.reduce(
    (acc, pos) => {
      const metrics = computePositionMetrics(pos)
      return {
        invested: acc.invested + metrics.totalInvested,
        current: acc.current + metrics.currentValue,
      }
    },
    { invested: 0, current: 0 },
  )
  const totalProfit = summary.current - summary.invested
  const totalProfitPercent =
    summary.invested > 0 ? (totalProfit / summary.invested) * 100 : 0
  const isTotalPositive = totalProfit >= 0

  const sellTargetMaxQty = sellTarget
    ? computePositionMetrics(sellTarget).totalQuantity
    : 0

  return (
    <div className='flex flex-col gap-5'>
      {/* Top KPI Summary */}
      <section className='grid grid-cols-1 gap-4 sm:grid-cols-3'>
        <div className='bg-surface/95 border-border-subtle shadow-invest-card rounded-3xl border p-5 backdrop-blur-xl'>
          <p className='text-muted text-xs font-medium'>
            {t.positions.totalPosition}
          </p>
          <p className='text-foreground mt-1.5 text-2xl font-bold tracking-tight tabular-nums'>
            {hideValues
              ? MASKED_CURRENCY
              : formatCurrencyBRL(summary.current, language)}
          </p>
        </div>

        <div className='bg-surface/95 border-border-subtle shadow-invest-card rounded-3xl border p-5 backdrop-blur-xl'>
          <p className='text-muted text-xs font-medium'>
            {t.positions.totalInvested}
          </p>
          <p className='text-foreground mt-1.5 text-2xl font-bold tracking-tight tabular-nums'>
            {hideValues
              ? MASKED_CURRENCY
              : formatCurrencyBRL(summary.invested, language)}
          </p>
        </div>

        <div className='bg-surface/95 border-border-subtle shadow-invest-card rounded-3xl border p-5 backdrop-blur-xl'>
          <p className='text-muted text-xs font-medium'>
            {t.positions.totalResult}
          </p>
          <div className='mt-1.5 flex flex-wrap items-baseline gap-2'>
            <p
              className={[
                'text-2xl font-bold tracking-tight tabular-nums',
                isTotalPositive ? 'text-accent-emerald' : 'text-error-text',
              ].join(' ')}
            >
              {hideValues
                ? MASKED_CURRENCY
                : `${isTotalPositive ? '+' : ''} ${formatCurrencyBRL(totalProfit, language)}`}
            </p>
            <span
              className={[
                'rounded-full px-2 py-0.5 text-xs font-semibold tabular-nums',
                isTotalPositive
                  ? 'bg-accent-emerald/15 text-accent-emerald'
                  : 'bg-error-surface text-error-text',
              ].join(' ')}
            >
              {formatPercentSigned(totalProfitPercent, language)}
            </span>
          </div>
        </div>
      </section>

      {/* Positions Table */}
      <section className='bg-surface/95 border-border-subtle shadow-invest-card rounded-3xl border p-5 backdrop-blur-xl sm:p-6'>
        <div className='mb-4 flex items-center justify-between gap-2'>
          <h2 className='text-foreground text-lg font-bold tracking-tight'>
            {tableTitle}
          </h2>
          <span className='bg-surface-elevated border-border-subtle text-muted rounded-full border px-2.5 py-0.5 text-[11px] font-medium tabular-nums'>
            {positions.length}{' '}
            {positions.length === 1
              ? t.dashboard.marketTable.assetSingular
              : t.dashboard.marketTable.assetPlural}
          </span>
        </div>

        <div className='overflow-x-auto'>
          {positions.length === 0 ? (
            <div className='bg-surface-elevated/50 border-border-subtle flex flex-col items-center justify-center rounded-2xl border border-dashed px-6 py-12 text-center'>
              <p className='text-foreground text-sm font-semibold'>
                {t.positions.emptyListTitle}
              </p>
              <p className='text-muted mt-1 text-xs'>
                {t.positions.emptyListDescription}
              </p>
            </div>
          ) : (
            <table className='w-full min-w-[600px] border-collapse text-left'>
              <thead>
                <tr className='border-border-subtle text-subtle border-b text-[11px] font-semibold tracking-wider uppercase'>
                  <th className='py-3 pr-4'>{assetColumnLabel}</th>
                  <th className='hidden py-3 pr-4 text-right sm:table-cell'>
                    {t.positions.quantity}
                  </th>
                  <th className='py-3 pr-4 text-right'>
                    {t.positions.averagePrice}
                  </th>
                  <th className='py-3 pr-4 text-right'>
                    {t.positions.currentPrice}
                  </th>
                  <th className='py-3 pr-4 text-right'>{t.positions.result}</th>
                  <th className='w-12 py-3 text-right'>
                    <span className='sr-only'>{t.positions.actionsColumn}</span>
                  </th>
                </tr>
              </thead>
              <tbody className='divide-border-subtle/60 divide-y'>
                {positions.map((position) => {
                  const metrics = computePositionMetrics(position)
                  const isPositive = metrics.profitAmount >= 0
                  const href = `${detailBasePath}?ticker=${encodeURIComponent(position.ticker)}`

                  return (
                    <tr
                      key={position.ticker}
                      role='link'
                      tabIndex={0}
                      onClick={() => router.push(href)}
                      onKeyDown={(event) => {
                        if (event.key === 'Enter' || event.key === ' ') {
                          event.preventDefault()
                          router.push(href)
                        }
                      }}
                      className='hover:bg-surface-elevated/65 focus-visible:bg-surface-elevated/80 group cursor-pointer transition-colors outline-none'
                    >
                      <td className='py-4 pr-4'>
                        <div className='flex items-center gap-3'>
                          <span
                            className={`${badgeClass} inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border text-[11px] font-bold tracking-tight`}
                          >
                            {position.ticker.slice(0, 4)}
                          </span>
                          <div className='min-w-0'>
                            <p className='text-foreground text-sm font-semibold'>
                              {position.ticker}
                            </p>
                            <p className='text-muted truncate text-xs'>
                              {position.name}
                            </p>
                          </div>
                        </div>
                      </td>

                      <td className='text-muted hidden py-4 pr-4 text-right text-sm font-medium tabular-nums sm:table-cell'>
                        {hideValues
                          ? '•••'
                          : formatQuantity(
                              metrics.totalQuantity,
                              language,
                              quantityDecimals,
                            )}
                      </td>

                      <td className='text-foreground py-4 pr-4 text-right text-sm font-medium tabular-nums'>
                        {formatCurrencyBRL(metrics.averagePrice, language)}
                      </td>

                      <td className='text-foreground py-4 pr-4 text-right text-sm font-semibold tabular-nums'>
                        {formatCurrencyBRL(position.currentPrice, language)}
                      </td>

                      <td className='py-4 pr-4 text-right'>
                        <div className='flex flex-col items-end gap-0.5 tabular-nums'>
                          <span
                            className={[
                              'inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold',
                              isPositive
                                ? 'bg-accent-emerald/15 text-accent-emerald'
                                : 'bg-error-surface text-error-text',
                            ].join(' ')}
                          >
                            {formatPercentSigned(
                              metrics.profitPercent,
                              language,
                            )}
                          </span>
                          <span className='text-muted text-[11px]'>
                            {hideValues
                              ? '•••'
                              : `${isPositive ? '+' : ''} ${formatCurrencyBRL(metrics.profitAmount, language)}`}
                          </span>
                        </div>
                      </td>

                      <td className='py-4 text-right'>
                        <button
                          type='button'
                          onClick={(event) => {
                            event.stopPropagation()
                            setMenuTarget(position)
                          }}
                          aria-label={formatMessage(
                            t.positions.openActionsAria,
                            {
                              item: position.ticker,
                            },
                          )}
                          aria-haspopup='dialog'
                          className='text-muted hover:text-foreground hover:bg-surface-elevated border-transparent hover:border-border-subtle inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border transition-colors'
                        >
                          <svg
                            viewBox='0 0 24 24'
                            fill='currentColor'
                            className='h-4 w-4'
                            aria-hidden='true'
                          >
                            <circle cx='12' cy='5' r='1.75' />
                            <circle cx='12' cy='12' r='1.75' />
                            <circle cx='12' cy='19' r='1.75' />
                          </svg>
                        </button>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          )}
        </div>
      </section>

      {/* Animated 3-dots Action Menu */}
      <ActionMenuModal
        isOpen={Boolean(menuTarget)}
        title={
          menuTarget
            ? formatMessage(t.positions.menu.title, {
                item: menuTarget.ticker,
              })
            : ''
        }
        subtitle={t.positions.menu.subtitle}
        closeAriaLabel={t.positions.menu.closeAria}
        onClose={() => setMenuTarget(null)}
        actions={
          menuTarget
            ? [
                {
                  id: 'sell',
                  label: t.positions.menu.sell,
                  description: t.positions.menu.sellDescription,
                  icon: 'sell',
                  tone: 'emerald',
                  onSelect: () => setSellTarget(menuTarget),
                },
                {
                  id: 'delete',
                  label: t.positions.menu.delete,
                  description: t.positions.menu.deleteDescription,
                  icon: 'delete',
                  tone: 'danger',
                  onSelect: () => setDeleteTarget(menuTarget),
                },
              ]
            : []
        }
      />

      {/* Sell Modal (Empty quantity input from general table) */}
      <SellPositionModal
        key={sellTarget ? `sell-pos-${sellTarget.ticker}` : 'sell-pos-closed'}
        isOpen={Boolean(sellTarget)}
        assetKind={assetKind}
        ticker={sellTarget?.ticker ?? ''}
        unitPriceBrl={sellTarget?.currentPrice ?? 0}
        maxQuantity={sellTargetMaxQty}
        quantityDecimals={quantityDecimals}
        onClose={() => setSellTarget(null)}
        onConfirmSell={(payload) => {
          if (!sellTarget) return
          onSellPosition(sellTarget.ticker, payload)
        }}
      />

      {/* Confirmation Modal for Delete */}
      <ConfirmActionModal
        isOpen={Boolean(deleteTarget)}
        title={t.positions.confirm.deleteTitle}
        description={
          deleteTarget
            ? formatMessage(t.positions.confirm.deletePositionDescription, {
                item: deleteTarget.ticker,
              })
            : ''
        }
        confirmLabel={t.positions.confirm.deleteConfirmButton}
        cancelLabel={t.positions.confirm.cancelButton}
        closeAriaLabel={t.positions.confirm.closeAria}
        tone='danger'
        onClose={() => setDeleteTarget(null)}
        onConfirm={() => {
          if (!deleteTarget) return
          onDeletePosition(deleteTarget.ticker)
        }}
      />
    </div>
  )
}
