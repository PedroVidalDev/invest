'use client'

import { useEffect, useState } from 'react'
import { AppShell } from '@/components/AppShell'
import { Button } from '@/components/Button'
import { useLanguageContext } from '@/contexts/LanguageContext'
import {
  addUnappliedCash,
  DEFAULT_UNAPPLIED_CASH,
  getUnappliedCash,
  getUnappliedCashHistory,
  INITIAL_CASH_HISTORY,
  subtractUnappliedCash,
  type UnappliedCashHistoryItem,
} from '@/storage/demoCash'
import { getHideValues } from '@/storage/privacy'
import { formatCurrencyBRL, MASKED_CURRENCY } from '@/utils/format'
import { CashHistoryList } from './components/CashHistoryList'
import { CashMovementModal } from './components/CashMovementModal'
import type { CashHistoryFilter, CashMovementMode } from './types'

export const UnappliedCash = () => {
  const { language, t } = useLanguageContext()
  const [balance, setBalance] = useState(DEFAULT_UNAPPLIED_CASH)
  const [history, setHistory] =
    useState<UnappliedCashHistoryItem[]>(INITIAL_CASH_HISTORY)
  const [hideValues, setHideValues] = useState(false)
  const [filter, setFilter] = useState<CashHistoryFilter>('all')
  const [modalMode, setModalMode] = useState<CashMovementMode | null>(null)

  useEffect(() => {
    const storedHide = getHideValues()
    const storedBalance = getUnappliedCash()
    const storedHistory = getUnappliedCashHistory()

    const frame = window.requestAnimationFrame(() => {
      if (storedHide) setHideValues(storedHide)
      setBalance(storedBalance)
      setHistory(storedHistory)
    })
    return () => window.cancelAnimationFrame(frame)
  }, [])

  const totalInflows = history
    .filter((item) => item.direction === 'in')
    .reduce((sum, item) => sum + item.amount, 0)

  const totalOutflows = history
    .filter((item) => item.direction === 'out')
    .reduce((sum, item) => sum + item.amount, 0)

  const handleConfirmMovement = ({
    amount,
    note,
  }: {
    amount: number
    note: string
  }) => {
    if (!modalMode) return

    if (modalMode === 'add') {
      const nextBalance = addUnappliedCash(amount, { kind: 'deposit', note })
      setBalance(nextBalance)
    } else {
      const nextBalance = subtractUnappliedCash(amount, {
        kind: 'withdraw',
        note,
      })
      setBalance(nextBalance)
    }

    setHistory(getUnappliedCashHistory())
  }

  return (
    <AppShell
      activeNav='investments'
      title={t.unappliedCash.title}
      subtitle={t.unappliedCash.subtitle}
    >
      {/* Top Balance Hero & Flow Summary */}
      <section className='grid grid-cols-1 gap-4 lg:grid-cols-12'>
        <div className='bg-surface/95 border-border-subtle shadow-invest-card flex flex-col justify-between gap-6 rounded-3xl border p-6 backdrop-blur-xl lg:col-span-7'>
          <div className='flex flex-wrap items-start justify-between gap-3'>
            <div>
              <div className='flex flex-wrap items-center gap-2'>
                <span className='text-muted text-xs font-medium'>
                  {t.unappliedCash.balanceLabel}
                </span>
                <span className='bg-accent-cyan/15 text-accent-cyan border-accent-cyan/30 rounded-full border px-2.5 py-0.5 text-[10px] font-semibold'>
                  {t.unappliedCash.readyBadge}
                </span>
              </div>
              <p className='text-foreground mt-2 text-3xl font-bold tracking-tight tabular-nums sm:text-4xl'>
                {hideValues
                  ? MASKED_CURRENCY
                  : formatCurrencyBRL(balance, language)}
              </p>
            </div>

            <span
              className='bg-accent-cyan/15 text-accent-cyan border-accent-cyan/30 inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border'
              aria-hidden='true'
            >
              <svg
                viewBox='0 0 24 24'
                fill='none'
                className='h-5 w-5'
                stroke='currentColor'
                strokeWidth='1.9'
              >
                <rect x='3' y='6' width='18' height='13' rx='2.5' />
                <path
                  strokeLinecap='round'
                  strokeLinejoin='round'
                  d='M3 10.5h18M15 14.5h2.5'
                />
              </svg>
            </span>
          </div>

          <div className='flex flex-wrap items-center gap-3'>
            <Button
              variant='emerald'
              size='md'
              onClick={() => setModalMode('add')}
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
              <span>{t.unappliedCash.addBalanceButton}</span>
            </Button>

            <Button
              variant='secondary'
              size='md'
              disabled={balance <= 0}
              onClick={() => setModalMode('remove')}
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
                  d='M5 12h14'
                />
              </svg>
              <span>{t.unappliedCash.removeBalanceButton}</span>
            </Button>
          </div>
        </div>

        <div className='grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1'>
          <div className='bg-surface/95 border-border-subtle shadow-invest-card flex flex-col justify-center rounded-3xl border p-5 backdrop-blur-xl'>
            <p className='text-muted text-xs font-medium'>
              {t.unappliedCash.totalInflows}
            </p>
            <p className='text-accent-emerald mt-1.5 text-2xl font-bold tracking-tight tabular-nums'>
              {hideValues
                ? MASKED_CURRENCY
                : `+ ${formatCurrencyBRL(totalInflows, language)}`}
            </p>
          </div>

          <div className='bg-surface/95 border-border-subtle shadow-invest-card flex flex-col justify-center rounded-3xl border p-5 backdrop-blur-xl'>
            <p className='text-muted text-xs font-medium'>
              {t.unappliedCash.totalOutflows}
            </p>
            <p className='text-error-text mt-1.5 text-2xl font-bold tracking-tight tabular-nums'>
              {hideValues
                ? MASKED_CURRENCY
                : `- ${formatCurrencyBRL(totalOutflows, language)}`}
            </p>
          </div>
        </div>
      </section>

      {/* Activity History */}
      <CashHistoryList
        items={history}
        filter={filter}
        hideValues={hideValues}
        onSelectFilter={setFilter}
      />

      {/* Add / Remove Balance Modal */}
      <CashMovementModal
        key={modalMode ?? 'cash-modal-closed'}
        isOpen={Boolean(modalMode)}
        mode={modalMode ?? 'add'}
        availableBalance={balance}
        onClose={() => setModalMode(null)}
        onConfirm={handleConfirmMovement}
      />
    </AppShell>
  )
}
