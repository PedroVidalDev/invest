'use client'

import { useEffect, useState } from 'react'
import { useSearchParams } from 'next/navigation'
import { AppShell } from '@/components/AppShell'
import { PositionDetailView } from '@/components/PositionDetailView'
import { useLanguageContext } from '@/contexts/LanguageContext'
import { getHideValues } from '@/storage/privacy'
import { STOCK_POSITIONS } from '../../consts'

export const StockDetail = () => {
  const searchParams = useSearchParams()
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

  const ticker = searchParams.get('ticker')?.toUpperCase() ?? ''
  const position =
    STOCK_POSITIONS.find((item) => item.ticker.toUpperCase() === ticker) ?? null

  return (
    <AppShell
      activeNav='investments'
      title={
        position ? `${position.ticker} · ${position.name}` : t.stocks.title
      }
      subtitle={t.positions.lotsSectionSubtitle}
    >
      <PositionDetailView
        position={position}
        backHref='/investments/stocks'
        backLabel={t.stocks.backToList}
        accentVariant='emerald'
        quantityDecimals={0}
        hideValues={hideValues}
      />
    </AppShell>
  )
}
