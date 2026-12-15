'use client'

import { useEffect, useState } from 'react'
import { ActionMenuModal } from '@/components/ActionMenuModal'
import { AlertFormModal } from '@/components/AlertFormModal'
import { AppShell } from '@/components/AppShell'
import { Button } from '@/components/Button'
import { ConfirmActionModal } from '@/components/ConfirmActionModal'
import { useLanguageContext } from '@/contexts/LanguageContext'
import { formatMessage } from '@/i18n'
import {
  deleteDemoAlert,
  getDemoAlerts,
  INITIAL_DEMO_ALERTS,
  upsertDemoAlert,
  type InvestmentAlert,
} from '@/storage/demoAlerts'
import { formatCurrencyBRL, formatQuantity } from '@/utils/format'

export const Alerts = () => {
  const { language, t } = useLanguageContext()
  const [alerts, setAlerts] = useState<InvestmentAlert[]>(INITIAL_DEMO_ALERTS)
  const [menuTarget, setMenuTarget] = useState<InvestmentAlert | null>(null)
  const [editingAlert, setEditingAlert] = useState<InvestmentAlert | null>(null)
  const [deleteTarget, setDeleteTarget] = useState<InvestmentAlert | null>(null)
  const [isAddOpen, setIsAddOpen] = useState(false)

  useEffect(() => {
    const stored = getDemoAlerts()
    const frame = window.requestAnimationFrame(() => {
      setAlerts(stored)
    })
    return () => window.cancelAnimationFrame(frame)
  }, [])

  const handleSaveAlert = (saved: InvestmentAlert) => {
    setAlerts(upsertDemoAlert(saved))
  }

  const handleDeleteAlert = (alertId: string) => {
    setAlerts(deleteDemoAlert(alertId))
  }

  return (
    <AppShell
      activeNav='alerts'
      title={t.alerts.title}
      subtitle={t.alerts.subtitle}
      headerAction={
        <Button
          variant='emerald'
          size='md'
          onClick={() => {
            setEditingAlert(null)
            setIsAddOpen(true)
          }}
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
          <span>{t.alerts.addButton}</span>
        </Button>
      }
    >
      {/* Single Alerts Table (Active & Triggered) */}
      <section className='bg-surface/95 border-border-subtle shadow-invest-card rounded-3xl border p-5 backdrop-blur-xl sm:p-6'>
        <div className='mb-4 flex items-center justify-between gap-2'>
          <h2 className='text-foreground text-lg font-bold tracking-tight'>
            {t.alerts.tableTitle}
          </h2>
          <span className='bg-surface-elevated border-border-subtle text-muted rounded-full border px-2.5 py-0.5 text-[11px] font-medium tabular-nums'>
            {formatMessage(t.alerts.countLabel, { count: alerts.length })}
          </span>
        </div>

        <div className='overflow-x-auto'>
          {alerts.length === 0 ? (
            <div className='bg-surface-elevated/50 border-border-subtle flex flex-col items-center justify-center rounded-2xl border border-dashed px-6 py-12 text-center'>
              <p className='text-foreground text-sm font-semibold'>
                {t.alerts.emptyTitle}
              </p>
              <p className='text-muted mt-1 text-xs'>
                {t.alerts.emptyDescription}
              </p>
            </div>
          ) : (
            <table className='w-full min-w-[620px] border-collapse text-left'>
              <thead>
                <tr className='border-border-subtle text-subtle border-b text-[11px] font-semibold tracking-wider uppercase'>
                  <th className='py-3 pr-4'>{t.alerts.columns.asset}</th>
                  <th className='py-3 pr-4'>{t.alerts.columns.rule}</th>
                  <th className='py-3 pr-4'>{t.alerts.columns.sellAction}</th>
                  <th className='py-3 pr-4 text-right'>
                    {t.alerts.columns.status}
                  </th>
                  <th className='w-12 py-3 text-right'>
                    <span className='sr-only'>{t.alerts.columns.actions}</span>
                  </th>
                </tr>
              </thead>
              <tbody className='divide-border-subtle/60 divide-y'>
                {alerts.map((alert) => {
                  const isCrypto = alert.assetKind === 'crypto'
                  const isActive = alert.status === 'active'
                  const badgeClass = isCrypto
                    ? 'bg-accent-violet/15 text-accent-violet border-accent-violet/25'
                    : 'bg-accent-emerald/15 text-accent-emerald border-accent-emerald/25'
                  const formattedQty = formatQuantity(
                    alert.sellQuantity,
                    language,
                    isCrypto ? 6 : 0,
                  )

                  return (
                    <tr
                      key={alert.id}
                      className='hover:bg-surface-elevated/55 transition-colors'
                    >
                      <td className='py-4 pr-4'>
                        <div className='flex items-center gap-3'>
                          <span
                            className={`${badgeClass} inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border text-[11px] font-bold tracking-tight`}
                          >
                            {alert.ticker.slice(0, 4)}
                          </span>
                          <div className='min-w-0'>
                            <div className='flex items-center gap-2'>
                              <p className='text-foreground text-sm font-semibold'>
                                {alert.ticker}
                              </p>
                              <span
                                className={`${badgeClass} rounded-full border px-2 py-0.5 text-[10px] font-semibold`}
                              >
                                {t.alerts.kinds[alert.assetKind]}
                              </span>
                            </div>
                            <p className='text-muted truncate text-xs'>
                              {alert.assetName}
                            </p>
                          </div>
                        </div>
                      </td>

                      <td className='py-4 pr-4'>
                        <div className='flex flex-col gap-0.5 tabular-nums'>
                          <span className='text-muted text-[11px] font-medium'>
                            {t.alerts.conditions[alert.condition]}
                          </span>
                          <span className='text-foreground text-sm font-semibold'>
                            {formatCurrencyBRL(alert.targetPrice, language)}
                          </span>
                        </div>
                      </td>

                      <td className='py-4 pr-4'>
                        <div className='flex flex-wrap items-center gap-1.5 text-sm tabular-nums'>
                          <span className='text-foreground font-semibold'>
                            {formattedQty} {alert.ticker}
                          </span>
                          <span className='text-subtle'>→</span>
                          <span
                            className={[
                              'rounded-full px-2 py-0.5 text-[11px] font-semibold',
                              isCrypto
                                ? 'bg-accent-violet/15 text-accent-violet'
                                : 'bg-accent-cyan/15 text-accent-cyan',
                            ].join(' ')}
                          >
                            {isCrypto
                              ? (alert.convertCurrency ?? 'USDT')
                              : t.alerts.destinationUnapplied}
                          </span>
                        </div>
                      </td>

                      <td className='py-4 pr-4 text-right'>
                        <span
                          className={[
                            'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-semibold',
                            isActive
                              ? 'bg-accent-emerald/15 border-accent-emerald/30 text-accent-emerald'
                              : 'bg-surface-elevated border-border-subtle text-muted',
                          ].join(' ')}
                        >
                          <span
                            className={[
                              'h-1.5 w-1.5 rounded-full',
                              isActive ? 'bg-accent-emerald' : 'bg-subtle',
                            ].join(' ')}
                            aria-hidden='true'
                          />
                          {t.alerts.statuses[alert.status]}
                        </span>
                      </td>

                      <td className='py-4 text-right'>
                        <button
                          type='button'
                          onClick={() => setMenuTarget(alert)}
                          aria-label={formatMessage(
                            t.positions.openActionsAria,
                            { item: alert.ticker },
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

      {/* 3-dots Action Menu (Edit / Delete) */}
      <ActionMenuModal
        isOpen={Boolean(menuTarget)}
        title={
          menuTarget
            ? formatMessage(t.alerts.menu.title, { ticker: menuTarget.ticker })
            : ''
        }
        subtitle={t.alerts.menu.subtitle}
        closeAriaLabel={t.alerts.menu.closeAria}
        onClose={() => setMenuTarget(null)}
        actions={
          menuTarget
            ? [
                {
                  id: 'edit',
                  label: t.alerts.menu.edit,
                  description: t.alerts.menu.editDescription,
                  icon: 'edit',
                  tone: 'primary',
                  onSelect: () => {
                    setEditingAlert(menuTarget)
                    setIsAddOpen(true)
                  },
                },
                {
                  id: 'delete',
                  label: t.alerts.menu.delete,
                  description: t.alerts.menu.deleteDescription,
                  icon: 'delete',
                  tone: 'danger',
                  onSelect: () => setDeleteTarget(menuTarget),
                },
              ]
            : []
        }
      />

      {/* Reusable Alert Form Modal (Add / Edit) */}
      <AlertFormModal
        key={editingAlert?.id ?? (isAddOpen ? 'new-alert-open' : 'closed')}
        isOpen={isAddOpen}
        editingAlert={editingAlert}
        onClose={() => {
          setIsAddOpen(false)
          setEditingAlert(null)
        }}
        onSave={handleSaveAlert}
      />

      {/* Delete Confirmation Modal */}
      <ConfirmActionModal
        isOpen={Boolean(deleteTarget)}
        title={t.alerts.confirmDelete.title}
        description={
          deleteTarget
            ? formatMessage(t.alerts.confirmDelete.description, {
                ticker: deleteTarget.ticker,
              })
            : ''
        }
        confirmLabel={t.alerts.confirmDelete.confirmButton}
        cancelLabel={t.alerts.confirmDelete.cancelButton}
        closeAriaLabel={t.alerts.confirmDelete.closeAria}
        tone='danger'
        onClose={() => setDeleteTarget(null)}
        onConfirm={() => {
          if (!deleteTarget) return
          handleDeleteAlert(deleteTarget.id)
        }}
      />
    </AppShell>
  )
}
