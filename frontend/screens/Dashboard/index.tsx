'use client'

import { useState } from 'react'
import { AppShell } from '@/components/AppShell'
import { AssetTypeCards } from './components/AssetTypeCards'
import { MarketAssetsTable } from './components/MarketAssetsTable'
import type { CategoryFilter } from './components/MarketAssetsTable/types'
import { TotalEquityCard } from './components/TotalEquityCard'
import {
  EQUITY_BY_TYPE,
  EQUITY_TIMEFRAMES,
  MARKET_ASSETS,
  TOTAL_EQUITY_AMOUNT,
  TOTAL_INVESTED_AMOUNT,
  TOTAL_PROFIT_AMOUNT,
} from './consts'
import type { TimeframeKey } from './types'

const INITIAL_FAVORITE_IDS = new Set(
  MARKET_ASSETS.filter((asset) => asset.defaultFavorite).map(
    (asset) => asset.id,
  ),
)

export const Dashboard = () => {
  const [hideValues, setHideValues] = useState(false)
  const [activeTimeframe, setActiveTimeframe] = useState<TimeframeKey>('1M')
  const [selectedCategory, setSelectedCategory] =
    useState<CategoryFilter>('all')
  const [favoritesOnly, setFavoritesOnly] = useState(false)
  const [favoriteIds, setFavoriteIds] =
    useState<Set<string>>(INITIAL_FAVORITE_IDS)

  const handleToggleFavoriteAsset = (assetId: string) => {
    setFavoriteIds((prev) => {
      const next = new Set(prev)
      if (next.has(assetId)) {
        next.delete(assetId)
      } else {
        next.add(assetId)
      }
      return next
    })
  }

  return (
    <AppShell
      activeNav='dashboard'
      title='Olá, Natan'
      subtitle='Seu futuro financeiro começa agora.'
      headerAction={
        <span className='bg-surface/90 border-border-subtle text-muted inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-medium'>
          <span
            className='bg-accent-emerald h-2 w-2 rounded-full'
            aria-hidden='true'
          />
          <span>Mercado em tempo real</span>
        </span>
      }
    >
      {/* Top Heritage Overview: Total + Separated by Asset Type */}
      <div className='grid grid-cols-1 gap-5 xl:grid-cols-12'>
        <div className='xl:col-span-5'>
          <TotalEquityCard
            totalAmount={TOTAL_EQUITY_AMOUNT}
            investedAmount={TOTAL_INVESTED_AMOUNT}
            profitAmount={TOTAL_PROFIT_AMOUNT}
            timeframes={EQUITY_TIMEFRAMES}
            activeTimeframe={activeTimeframe}
            hideValues={hideValues}
            onSelectTimeframe={setActiveTimeframe}
            onToggleHideValues={() => setHideValues((prev) => !prev)}
          />
        </div>

        <div className='xl:col-span-7'>
          <AssetTypeCards
            items={EQUITY_BY_TYPE}
            selectedCategory={selectedCategory}
            hideValues={hideValues}
            onSelectCategory={setSelectedCategory}
          />
        </div>
      </div>

      {/* Bottom Current Asset Values Table with Favorites Filter */}
      <MarketAssetsTable
        assets={MARKET_ASSETS}
        selectedCategory={selectedCategory}
        favoritesOnly={favoritesOnly}
        favoriteIds={favoriteIds}
        onSelectCategory={setSelectedCategory}
        onToggleFavoritesOnly={() => setFavoritesOnly((prev) => !prev)}
        onToggleFavoriteAsset={handleToggleFavoriteAsset}
      />
    </AppShell>
  )
}
