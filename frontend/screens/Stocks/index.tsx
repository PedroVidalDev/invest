'use client'

import { useEffect, useState } from 'react'
import { AppShell } from '@/components/AppShell'
import { Button } from '@/components/Button'
import { PositionListTable } from '@/components/PositionListTable'
import { applyFifoSale } from '@/components/PositionListTable/helpers'
import type { AssetPosition } from '@/components/PositionListTable/types'
import { PositionLotModal } from '@/components/PositionLotModal'
import type { PositionFormResult } from '@/components/PositionLotModal/types'
import type { SellPositionPayload } from '@/components/SellPositionModal/types'
import { useLanguageContext } from '@/contexts/LanguageContext'
import { addUnappliedCash, subtractUnappliedCash } from '@/storage/demoCash'
import { getDemoPositions, saveDemoPositions } from '@/storage/demoPositions'
import { getHideValues } from '@/storage/privacy'
import { STOCK_POSITIONS } from './consts'

export const Stocks = () => {
  const { t } = useLanguageContext()
  const [positions, setPositions] = useState<AssetPosition[]>(STOCK_POSITIONS)
  const [hideValues, setHideValues] = useState(false)
  const [isAddOpen, setIsAddOpen] = useState(false)

  useEffect(() => {
    const storedHide = getHideValues()
    const storedPositions = getDemoPositions('stocks', STOCK_POSITIONS)

    const frame = window.requestAnimationFrame(() => {
      if (storedHide) setHideValues(storedHide)
      setPositions(storedPositions)
    })
    return () => window.cancelAnimationFrame(frame)
  }, [])

  const updatePositions = (
    updater: (prev: AssetPosition[]) => AssetPosition[],
  ) => {
    setPositions((prev) => {
      const next = updater(prev)
      saveDemoPositions('stocks', next)
      return next
    })
  }

  const handleAddAsset = (result: PositionFormResult) => {
    if (!result.ticker || !result.name || !result.currentPrice) return
    if (result.idleCashUsed && result.idleCashUsed > 0) {
      subtractUnappliedCash(result.idleCashUsed, {
        kind: 'asset_purchase',
        ticker: result.ticker,
      })
    }

    const newLot = {
      id: `lot-${Date.now()}`,
      quantity: result.quantity,
      buyPrice: result.buyPrice,
    }

    updatePositions((prev) => {
      const existing = prev.find(
        (item) => item.ticker.toUpperCase() === result.ticker,
      )
      if (existing) {
        return prev.map((item) =>
          item.ticker.toUpperCase() === result.ticker
            ? {
                ...item,
                currentPrice: result.currentPrice ?? item.currentPrice,
                lots: [...item.lots, newLot],
              }
            : item,
        )
      }

      return [
        ...prev,
        {
          ticker: result.ticker!,
          name: result.name!,
          currentPrice: result.currentPrice!,
          lots: [newLot],
        },
      ]
    })
  }

  const handleSellPosition = (ticker: string, payload: SellPositionPayload) => {
    addUnappliedCash(payload.proceedsBrl, {
      kind: 'stock_sale',
      ticker,
    })
    updatePositions((prev) =>
      prev.flatMap((item) => {
        if (item.ticker !== ticker) return [item]
        const remainingLots = applyFifoSale(item.lots, payload.quantity)
        if (remainingLots.length === 0) return []
        return [{ ...item, lots: remainingLots }]
      }),
    )
  }

  const handleDeletePosition = (ticker: string) => {
    updatePositions((prev) => prev.filter((item) => item.ticker !== ticker))
  }

  return (
    <AppShell
      activeNav='investments'
      title={t.stocks.title}
      subtitle={t.stocks.subtitle}
      headerAction={
        <Button variant='emerald' size='md' onClick={() => setIsAddOpen(true)}>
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
          <span>{t.stocks.addButton}</span>
        </Button>
      }
    >
      <PositionListTable
        positions={positions}
        assetKind='stock'
        tableTitle={t.stocks.tableTitle}
        assetColumnLabel={t.stocks.assetColumn}
        detailBasePath='/investments/stocks/detail'
        accentVariant='emerald'
        quantityDecimals={0}
        hideValues={hideValues}
        onSellPosition={handleSellPosition}
        onDeletePosition={handleDeletePosition}
      />

      <PositionLotModal
        key={isAddOpen ? 'add-stock-open' : 'add-stock-closed'}
        isOpen={isAddOpen}
        mode='add-asset'
        assetKind='stock'
        onClose={() => setIsAddOpen(false)}
        onSave={handleAddAsset}
      />
    </AppShell>
  )
}
