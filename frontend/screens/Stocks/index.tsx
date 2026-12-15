'use client'

import { useEffect, useState } from 'react'
import { AppShell } from '@/components/AppShell'
import { PositionListTable } from '@/components/PositionListTable'
import { useLanguageContext } from '@/contexts/LanguageContext'
import { getHideValues } from '@/storage/privacy'
import { STOCK_POSITIONS } from './consts'

export const Stocks = () => {
  const { t } = useLanguageContext()
  const [hideValues, setHideValues] = useState(false)

  useEffect(() => {
    const stored = getHideValues()
    if (!stored) return

    const frame = window.requestAnimationFrame(() => {
      setHideValues(stored)
    })
    return () => window.cancelAnimationFrame(frame)
  }, [])

  return (
    <AppShell
      activeNav='investments'
      title={t.stocks.title}
      subtitle={t.stocks.subtitle}
    >
      <PositionListTable
        positions={STOCK_POSITIONS}
        tableTitle={t.stocks.tableTitle}
        assetColumnLabel={t.stocks.assetColumn}
        detailBasePath='/investments/stocks/detail'
        accentVariant='emerald'
        quantityDecimals={0}
        hideValues={hideValues}
      />
    </AppShell>
  )
}
