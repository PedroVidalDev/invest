'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ActionMenuModal } from '@/components/ActionMenuModal'
import { AlertFormModal } from '@/components/AlertFormModal'
import { Button } from '@/components/Button'
import { ConfirmActionModal } from '@/components/ConfirmActionModal'
import { computePositionMetrics } from '@/components/PositionListTable/helpers'
import type { PurchaseLot } from '@/components/PositionListTable/types'
import { PositionLotModal } from '@/components/PositionLotModal'
import { SellPositionModal } from '@/components/SellPositionModal'
import { SuccessBanner } from '@/components/SuccessBanner'
import { useLanguageContext } from '@/contexts/LanguageContext'
import { formatMessage } from '@/i18n'
import { upsertDemoAlert } from '@/storage/demoAlerts'
import {
  formatCurrencyBRL,
  formatPercentSigned,
  formatQuantity,
  MASKED_CURRENCY,
} from '@/utils/format'
import type { PositionDetailViewProps } from './types'

export const PositionDetailView = ({
  position,
  assetKind,
  backHref,
  backLabel,
  accentVariant,
  quantityDecimals = 2,
  hideValues,
  onAddLot,
  onEditLot,
  onSellLot,
  onDeleteLot,
}: PositionDetailViewProps) => {
  const { language, t } = useLanguageContext()

  const [menuLot, setMenuLot] = useState<PurchaseLot | null>(null)
  const [sellLot, setSellLot] = useState<PurchaseLot | null>(null)
  const [deleteLot, setDeleteLot] = useState<PurchaseLot | null>(null)
  const [isAddLotOpen, setIsAddLotOpen] = useState(false)
  const [editingLot, setEditingLot] = useState<PurchaseLot | null>(null)
  const [isAlertModalOpen, setIsAlertModalOpen] = useState(false)
  const [alertSavedMessage, setAlertSavedMessage] = useState<string | null>(
    null,
  )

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
      {/* Top Navigation & Action CTAs */}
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

        <div className='flex flex-wrap items-center gap-2.5'>
          <Button
            type='button'
            variant='emerald'
            size='md'
            onClick={() => setIsAddLotOpen(true)}
          >
            <svg
              viewBox='0 0 24 24'
              fill='none'
              className='h-4 w-4'
              stroke='currentColor'
              strokeWidth='2.2'
              aria-hidden='true'
            >
              <path
                strokeLinecap='round'
                strokeLinejoin='round'
                d='M12 5v14M5 12h14'
              />
            </svg>
            <span>{t.positions.addPurchaseButton}</span>
          </Button>

          {/* Register Alert Button (reuses AlertFormModal prefilled for this asset) */}
          <Button
            type='button'
            variant='primary'
            size='md'
            onClick={() => setIsAlertModalOpen(true)}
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
                d='M15 17H5.5a1.5 1.5 0 01-1.2-2.4L6 12.2V9a6 6 0 1112 0v3.2l1.7 2.4a1.5 1.5 0 01-1.2 2.4H15zm-5 0a2 2 0 004 0'
              />
            </svg>
            <span>{t.positions.registerAlertButton}</span>
          </Button>
        </div>
      </div>

      {alertSavedMessage && <SuccessBanner message={alertSavedMessage} />}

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
          {position.lots.length === 0 ? (
            <div className='bg-surface-elevated/50 border-border-subtle flex flex-col items-center justify-center rounded-2xl border border-dashed px-6 py-12 text-center'>
              <p className='text-foreground text-sm font-semibold'>
                {t.positions.emptyLotsTitle}
              </p>
              <p className='text-muted mt-1 text-xs'>
                {t.positions.emptyLotsDescription}
              </p>
            </div>
          ) : (
            <table className='w-full min-w-[480px] border-collapse text-left'>
              <thead>
                <tr className='border-border-subtle text-subtle border-b text-[11px] font-semibold tracking-wider uppercase'>
                  <th className='py-3 pr-4'>{t.positions.quantity}</th>
                  <th className='py-3 pr-4 text-right'>
                    {t.positions.buyPrice}
                  </th>
                  <th className='hidden py-3 pr-4 text-right sm:table-cell'>
                    {t.positions.currentLotValue}
                  </th>
                  <th className='py-3 pr-4 text-right'>
                    {t.positions.lotResult}
                  </th>
                  <th className='w-12 py-3 text-right'>
                    <span className='sr-only'>{t.positions.actionsColumn}</span>
                  </th>
                </tr>
              </thead>
              <tbody className='divide-border-subtle/60 divide-y'>
                {position.lots.map((lot) => {
                  const lotCost = lot.quantity * lot.buyPrice
                  const lotCurrent = lot.quantity * position.currentPrice
                  const lotProfit = lotCurrent - lotCost
                  const lotPercent =
                    lotCost > 0 ? (lotProfit / lotCost) * 100 : 0
                  const isPositive = lotProfit >= 0

                  return (
                    <tr
                      key={lot.id}
                      className='hover:bg-surface-elevated/55 transition-colors'
                    >
                      <td className='text-foreground py-3.5 pr-4 text-sm font-semibold tabular-nums'>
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

                      <td className='text-muted hidden py-3.5 pr-4 text-right text-sm tabular-nums sm:table-cell'>
                        {hideValues
                          ? MASKED_CURRENCY
                          : formatCurrencyBRL(lotCurrent, language)}
                      </td>

                      <td className='py-3.5 pr-4 text-right'>
                        <div className='flex flex-col items-end gap-0.5 tabular-nums'>
                          <span
                            className={[
                              'inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold',
                              isPositive
                                ? 'bg-accent-emerald/15 text-accent-emerald'
                                : 'bg-error-surface text-error-text',
                            ].join(' ')}
                          >
                            {formatPercentSigned(lotPercent, language)}
                          </span>
                          <span className='text-muted text-[11px]'>
                            {hideValues
                              ? '•••'
                              : `${isPositive ? '+' : ''} ${formatCurrencyBRL(lotProfit, language)}`}
                          </span>
                        </div>
                      </td>

                      <td className='py-3.5 text-right'>
                        <button
                          type='button'
                          onClick={() => setMenuLot(lot)}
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

      {/* Animated 3-dots Action Menu for Lot */}
      <ActionMenuModal
        isOpen={Boolean(menuLot)}
        title={formatMessage(t.positions.menu.title, { item: position.ticker })}
        subtitle={t.positions.menu.subtitle}
        closeAriaLabel={t.positions.menu.closeAria}
        onClose={() => setMenuLot(null)}
        actions={
          menuLot
            ? [
                {
                  id: 'edit',
                  label: t.positions.menu.edit,
                  description: t.positions.menu.editDescription,
                  icon: 'edit',
                  tone: 'primary',
                  onSelect: () => setEditingLot(menuLot),
                },
                {
                  id: 'sell',
                  label: t.positions.menu.sell,
                  description: t.positions.menu.sellDescription,
                  icon: 'sell',
                  tone: 'emerald',
                  onSelect: () => setSellLot(menuLot),
                },
                {
                  id: 'delete',
                  label: t.positions.menu.delete,
                  description: t.positions.menu.deleteDescription,
                  icon: 'delete',
                  tone: 'danger',
                  onSelect: () => setDeleteLot(menuLot),
                },
              ]
            : []
        }
      />

      {/* Sell Modal (Auto-filled with selected lot quantity!) */}
      <SellPositionModal
        key={sellLot ? `sell-lot-${sellLot.id}` : 'sell-lot-closed'}
        isOpen={Boolean(sellLot)}
        assetKind={assetKind}
        ticker={position.ticker}
        unitPriceBrl={position.currentPrice}
        maxQuantity={sellLot?.quantity ?? 0}
        initialQuantity={sellLot?.quantity}
        quantityDecimals={quantityDecimals}
        onClose={() => setSellLot(null)}
        onConfirmSell={(payload) => {
          if (!sellLot) return
          onSellLot(sellLot.id, payload)
        }}
      />

      {/* Confirmation Modal for Delete Lot */}
      <ConfirmActionModal
        isOpen={Boolean(deleteLot)}
        title={t.positions.confirm.deleteTitle}
        description={formatMessage(t.positions.confirm.deleteLotDescription, {
          item: position.ticker,
        })}
        confirmLabel={t.positions.confirm.deleteConfirmButton}
        cancelLabel={t.positions.confirm.cancelButton}
        closeAriaLabel={t.positions.confirm.closeAria}
        tone='danger'
        onClose={() => setDeleteLot(null)}
        onConfirm={() => {
          if (!deleteLot) return
          onDeleteLot(deleteLot.id)
        }}
      />

      {/* Add Lot Modal */}
      <PositionLotModal
        key={isAddLotOpen ? 'add-lot-open' : 'add-lot-closed'}
        isOpen={isAddLotOpen}
        mode='add-lot'
        assetTicker={position.ticker}
        onClose={() => setIsAddLotOpen(false)}
        onSave={(result) =>
          onAddLot({
            quantity: result.quantity,
            buyPrice: result.buyPrice,
            idleCashUsed: result.idleCashUsed,
          })
        }
      />

      {/* Edit Lot Modal */}
      <PositionLotModal
        key={editingLot?.id ?? 'edit-lot-closed'}
        isOpen={Boolean(editingLot)}
        mode='edit-lot'
        assetTicker={position.ticker}
        editingLot={editingLot}
        onClose={() => setEditingLot(null)}
        onSave={(result) => {
          if (!editingLot) return
          onEditLot(editingLot.id, {
            quantity: result.quantity,
            buyPrice: result.buyPrice,
          })
        }}
      />

      {/* Reusable Alert Form Modal (Prefilled with asset type, ticker, and sell quantity) */}
      <AlertFormModal
        key={
          isAlertModalOpen
            ? `alert-prefill-${position.ticker}-${metrics.totalQuantity}`
            : 'alert-prefill-closed'
        }
        isOpen={isAlertModalOpen}
        prefill={{
          assetKind,
          ticker: position.ticker,
          assetName: position.name,
          sellQuantity: metrics.totalQuantity,
        }}
        onClose={() => setIsAlertModalOpen(false)}
        onSave={(alert) => {
          upsertDemoAlert(alert)
          setAlertSavedMessage(
            formatMessage(t.alerts.createdBanner, { ticker: alert.ticker }),
          )
        }}
      />
    </div>
  )
}
