'use client'

import { useEffect, useState } from 'react'
import { useSearchParams } from 'next/navigation'
import { AppShell } from '@/components/AppShell'
import { PositionDetailView } from '@/components/PositionDetailView'
import { applyLotSale } from '@/components/PositionListTable/helpers'
import type { AssetPosition } from '@/components/PositionListTable/types'
import type { SellPositionPayload } from '@/components/SellPositionModal/types'
import { useLanguageContext } from '@/contexts/LanguageContext'
import { addUnappliedCash, subtractUnappliedCash } from '@/storage/demoCash'
import { getDemoPositions, saveDemoPositions } from '@/storage/demoPositions'
import { getHideValues } from '@/storage/privacy'
import { STOCK_POSITIONS } from '../../consts'

export const StockDetail = () => {
  const searchParams = useSearchParams()
  const { t } = useLanguageContext()
  const [positions, setPositions] = useState<AssetPosition[]>(STOCK_POSITIONS)
  const [hideValues, setHideValues] = useState(false)

  useEffect(() => {
    const storedHide = getHideValues()
    const storedPositions = getDemoPositions('stocks', STOCK_POSITIONS)

    const frame = window.requestAnimationFrame(() => {
      if (storedHide) setHideValues(storedHide)
      setPositions(storedPositions)
    })
    return () => window.cancelAnimationFrame(frame)
  }, [])

  const ticker = searchParams.get('ticker')?.toUpperCase() ?? ''
  const position =
    positions.find((item) => item.ticker.toUpperCase() === ticker) ?? null

  const updateCurrentPosition = (
    updater: (pos: AssetPosition) => AssetPosition,
  ) => {
    setPositions((prev) => {
      const next = prev.map((item) =>
        item.ticker.toUpperCase() === ticker ? updater(item) : item,
      )
      saveDemoPositions('stocks', next)
      return next
    })
  }

  const handleAddLot = (lot: {
    quantity: number
    buyPrice: number
    idleCashUsed?: number
  }) => {
    if (lot.idleCashUsed && lot.idleCashUsed > 0) {
      subtractUnappliedCash(lot.idleCashUsed, {
        kind: 'asset_purchase',
        ticker,
      })
    }

    updateCurrentPosition((pos) => ({
      ...pos,
      lots: [
        ...pos.lots,
        {
          id: `lot-${Date.now()}`,
          quantity: lot.quantity,
          buyPrice: lot.buyPrice,
        },
      ],
    }))
  }

  const handleEditLot = (
    lotId: string,
    lot: { quantity: number; buyPrice: number },
  ) => {
    updateCurrentPosition((pos) => ({
      ...pos,
      lots: pos.lots.map((item) =>
        item.id === lotId
          ? { ...item, quantity: lot.quantity, buyPrice: lot.buyPrice }
          : item,
      ),
    }))
  }

  const handleSellLot = (lotId: string, payload: SellPositionPayload) => {
    addUnappliedCash(payload.proceedsBrl, {
      kind: 'stock_sale',
      ticker,
    })
    updateCurrentPosition((pos) => ({
      ...pos,
      lots: applyLotSale(pos.lots, lotId, payload.quantity),
    }))
  }

  const handleDeleteLot = (lotId: string) => {
    updateCurrentPosition((pos) => ({
      ...pos,
      lots: pos.lots.filter((item) => item.id !== lotId),
    }))
  }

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
        assetKind='stock'
        backHref='/investments/stocks'
        backLabel={t.stocks.backToList}
        accentVariant='emerald'
        quantityDecimals={0}
        hideValues={hideValues}
        onAddLot={handleAddLot}
        onEditLot={handleEditLot}
        onSellLot={handleSellLot}
        onDeleteLot={handleDeleteLot}
      />
    </AppShell>
  )
}
