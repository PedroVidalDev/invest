'use client'

import { useEffect, useState } from 'react'
import { AppShell } from '@/components/AppShell'
import { Button } from '@/components/Button'
import { PositionListTable } from '@/components/PositionListTable'
import type { AssetPosition } from '@/components/PositionListTable/types'
import { PositionLotModal } from '@/components/PositionLotModal'
import type { PositionFormResult } from '@/components/PositionLotModal/types'
import { useLanguageContext } from '@/contexts/LanguageContext'
import { getDemoPositions, saveDemoPositions } from '@/storage/demoPositions'
import { getHideValues } from '@/storage/privacy'
import { CRYPTO_POSITIONS } from './consts'

export const Crypto = () => {
  const { t } = useLanguageContext()
  const [positions, setPositions] = useState<AssetPosition[]>(CRYPTO_POSITIONS)
  const [hideValues, setHideValues] = useState(false)
  const [isAddOpen, setIsAddOpen] = useState(false)

  useEffect(() => {
    const storedHide = getHideValues()
    const storedPositions = getDemoPositions('crypto', CRYPTO_POSITIONS)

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
      saveDemoPositions('crypto', next)
      return next
    })
  }

  const handleAddAsset = (result: PositionFormResult) => {
    if (!result.ticker || !result.name || !result.currentPrice) return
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

  const handleRemovePosition = (ticker: string) => {
    updatePositions((prev) => prev.filter((item) => item.ticker !== ticker))
  }

  return (
    <AppShell
      activeNav='investments'
      title={t.crypto.title}
      subtitle={t.crypto.subtitle}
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
          <span>{t.crypto.addButton}</span>
        </Button>
      }
    >
      <PositionListTable
        positions={positions}
        tableTitle={t.crypto.tableTitle}
        assetColumnLabel={t.crypto.assetColumn}
        detailBasePath='/investments/crypto/detail'
        accentVariant='violet'
        quantityDecimals={6}
        hideValues={hideValues}
        onSellPosition={handleRemovePosition}
        onDeletePosition={handleRemovePosition}
      />

      <PositionLotModal
        key={isAddOpen ? 'add-crypto-open' : 'add-crypto-closed'}
        isOpen={isAddOpen}
        mode='add-asset'
        onClose={() => setIsAddOpen(false)}
        onSave={handleAddAsset}
      />
    </AppShell>
  )
}
