'use client'

import { useEffect, useState } from 'react'
import { AppShell } from '@/components/AppShell'
import { Button } from '@/components/Button'
import { useLanguageContext } from '@/contexts/LanguageContext'
import { subtractUnappliedCash } from '@/storage/demoCash'
import { getHideValues } from '@/storage/privacy'
import {
  formatCurrencyBRL,
  formatPercentSigned,
  MASKED_CURRENCY,
} from '@/utils/format'
import { FixedIncomeCard } from './components/FixedIncomeCard'
import { FundFormModal } from './components/FundFormModal'
import { INITIAL_FIXED_INCOME_FUNDS } from './consts'
import type { FixedIncomeFund } from './types'

export const FixedIncome = () => {
  const { language, t } = useLanguageContext()
  const [funds, setFunds] = useState<FixedIncomeFund[]>(
    INITIAL_FIXED_INCOME_FUNDS,
  )
  const [hideValues, setHideValues] = useState(false)
  const [modalOpen, setModalOpen] = useState(false)
  const [editingFund, setEditingFund] = useState<FixedIncomeFund | null>(null)

  useEffect(() => {
    const stored = getHideValues()
    if (!stored) return

    const frame = window.requestAnimationFrame(() => {
      setHideValues(stored)
    })
    return () => window.cancelAnimationFrame(frame)
  }, [])

  const totalApplied = funds.reduce((sum, item) => sum + item.appliedAmount, 0)
  const totalCurrent = funds.reduce((sum, item) => sum + item.currentAmount, 0)
  const totalProfit = totalCurrent - totalApplied
  const totalProfitPercent =
    totalApplied > 0 ? (totalProfit / totalApplied) * 100 : 0

  const handleOpenAdd = () => {
    setEditingFund(null)
    setModalOpen(true)
  }

  const handleOpenEdit = (fund: FixedIncomeFund) => {
    setEditingFund(fund)
    setModalOpen(true)
  }

  const handleSaveFund = (savedFund: FixedIncomeFund, idleCashUsed = 0) => {
    if (idleCashUsed > 0) {
      subtractUnappliedCash(idleCashUsed, {
        kind: 'asset_purchase',
        ticker: savedFund.name,
      })
    }

    setFunds((prev) => {
      const exists = prev.some((item) => item.id === savedFund.id)
      if (exists) {
        return prev.map((item) => (item.id === savedFund.id ? savedFund : item))
      }
      return [...prev, savedFund]
    })
  }

  return (
    <AppShell
      activeNav='investments'
      title={t.fixedIncome.title}
      subtitle={t.fixedIncome.subtitle}
      headerAction={
        <Button variant='emerald' size='md' onClick={handleOpenAdd}>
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
          <span>{t.fixedIncome.addButton}</span>
        </Button>
      }
    >
      {/* Top KPI Summary */}
      <section className='grid grid-cols-1 gap-4 sm:grid-cols-3'>
        <div className='bg-surface/95 border-border-subtle shadow-invest-card rounded-3xl border p-5 backdrop-blur-xl'>
          <p className='text-muted text-xs font-medium'>
            {t.fixedIncome.currentTotal}
          </p>
          <p className='text-foreground mt-1.5 text-2xl font-bold tracking-tight tabular-nums'>
            {hideValues
              ? MASKED_CURRENCY
              : formatCurrencyBRL(totalCurrent, language)}
          </p>
        </div>

        <div className='bg-surface/95 border-border-subtle shadow-invest-card rounded-3xl border p-5 backdrop-blur-xl'>
          <p className='text-muted text-xs font-medium'>
            {t.fixedIncome.totalApplied}
          </p>
          <p className='text-foreground mt-1.5 text-2xl font-bold tracking-tight tabular-nums'>
            {hideValues
              ? MASKED_CURRENCY
              : formatCurrencyBRL(totalApplied, language)}
          </p>
        </div>

        <div className='bg-surface/95 border-border-subtle shadow-invest-card rounded-3xl border p-5 backdrop-blur-xl'>
          <p className='text-muted text-xs font-medium'>
            {t.fixedIncome.totalProfit}
          </p>
          <div className='mt-1.5 flex flex-wrap items-baseline gap-2'>
            <p className='text-accent-emerald text-2xl font-bold tracking-tight tabular-nums'>
              {hideValues
                ? MASKED_CURRENCY
                : `+ ${formatCurrencyBRL(totalProfit, language)}`}
            </p>
            <span className='bg-accent-emerald/15 text-accent-emerald rounded-full px-2 py-0.5 text-xs font-semibold tabular-nums'>
              {formatPercentSigned(totalProfitPercent, language)}
            </span>
          </div>
        </div>
      </section>

      {/* Separated Fund Containers (IPCA, SELIC, CDI, Prefixed...) */}
      <section className='grid grid-cols-1 gap-5 md:grid-cols-2'>
        {funds.map((fund) => (
          <FixedIncomeCard
            key={fund.id}
            fund={fund}
            hideValues={hideValues}
            onEdit={handleOpenEdit}
          />
        ))}
      </section>

      <FundFormModal
        key={editingFund?.id ?? (modalOpen ? 'new-open' : 'closed')}
        isOpen={modalOpen}
        editingFund={editingFund}
        onClose={() => setModalOpen(false)}
        onSave={handleSaveFund}
      />
    </AppShell>
  )
}
