'use client'

import { useEffect, useState } from 'react'
import { useSearchParams } from 'next/navigation'
import { AppShell } from '@/components/AppShell'
import { PositionDetailView } from '@/components/PositionDetailView'
import type { AssetPosition } from '@/components/PositionListTable/types'
import { useLanguageContext } from '@/contexts/LanguageContext'
import { getDemoPositions, saveDemoPositions } from '@/storage/demoPositions'
import { getHideValues } from '@/storage/privacy'
import { CRYPTO_POSITIONS } from '../../consts'

export const CryptoDetail = () => {
  const searchParams = useSearchParams()
  const { t } = useLanguageContext()
  const [positions, setPositions] = useState<AssetPosition[]>(CRYPTO_POSITIONS)
  const [hideValues, setHideValues] = useState(false)

  useEffect(() => {
    const storedHide = getHideValues()
    const storedPositions = getDemoPositions('crypto', CRYPTO_POSITIONS)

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
      saveDemoPositions('crypto', next)
      return next
    })
  }

  const handleAddLot = (lot: { quantity: number; buyPrice: number }) => {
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

  const handleRemoveLot = (lotId: string) => {
    updateCurrentPosition((pos) => ({
      ...pos,
      lots: pos.lots.filter((item) => item.id !== lotId),
    }))
  }

  return (
    <AppShell
      activeNav='investments'
      title={
        position ? `${position.ticker} · ${position.name}` : t.crypto.title
      }
      subtitle={t.positions.lotsSectionSubtitle}
    >
      <PositionDetailView
        position={position}
        backHref='/investments/crypto'
        backLabel={t.crypto.backToList}
        accentVariant='violet'
        quantityDecimals={6}
        hideValues={hideValues}
        onAddLot={handleAddLot}
        onEditLot={handleEditLot}
        onSellLot={handleRemoveLot}
        onDeleteLot={handleRemoveLot}
      />
    </AppShell>
  )
}
