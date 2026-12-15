'use client'

import { useEffect, useId, useState } from 'react'
import { AppShell } from '@/components/AppShell'
import { useLanguageContext } from '@/contexts/LanguageContext'
import { formatMessage } from '@/i18n'
import { getHideValues, saveHideValues } from '@/storage/privacy'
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
  const { t } = useLanguageContext()
  const breakdownPanelId = useId()
  const [hideValues, setHideValues] = useState(false)
  const [isBreakdownOpen, setIsBreakdownOpen] = useState(false)
  const [activeTimeframe, setActiveTimeframe] = useState<TimeframeKey>('1M')
  const [selectedCategory, setSelectedCategory] =
    useState<CategoryFilter>('all')
  const [favoritesOnly, setFavoritesOnly] = useState(false)
  const [favoriteIds, setFavoriteIds] =
    useState<Set<string>>(INITIAL_FAVORITE_IDS)

  useEffect(() => {
    const stored = getHideValues()
    if (!stored) return

    const frame = window.requestAnimationFrame(() => {
      setHideValues(stored)
    })

    return () => window.cancelAnimationFrame(frame)
  }, [])

  const handleToggleHideValues = () => {
    setHideValues((prev) => {
      const next = !prev
      saveHideValues(next)
      return next
    })
  }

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
      title={formatMessage(t.dashboard.greeting, { name: 'Natan' })}
      subtitle={t.common.brandTagline}
      headerAction={
        <span className='bg-surface/90 border-border-subtle text-muted inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-medium'>
          <span
            className='bg-accent-emerald h-2 w-2 rounded-full'
            aria-hidden='true'
          />
          <span>{t.dashboard.realtimeBadge}</span>
        </span>
      }
    >
      {/* Top Heritage Overview: Total (accordion on mobile) + Separated by Asset Type */}
      <div className='grid grid-cols-1 gap-0 xl:grid-cols-12 xl:gap-5'>
        <div className='xl:col-span-5'>
          <TotalEquityCard
            totalAmount={TOTAL_EQUITY_AMOUNT}
            investedAmount={TOTAL_INVESTED_AMOUNT}
            profitAmount={TOTAL_PROFIT_AMOUNT}
            timeframes={EQUITY_TIMEFRAMES}
            activeTimeframe={activeTimeframe}
            hideValues={hideValues}
            isBreakdownOpen={isBreakdownOpen}
            breakdownPanelId={breakdownPanelId}
            onSelectTimeframe={setActiveTimeframe}
            onToggleHideValues={handleToggleHideValues}
            onToggleBreakdown={() => setIsBreakdownOpen((prev) => !prev)}
          />
        </div>

        <div
          id={breakdownPanelId}
          className={[
            'grid transition-[grid-template-rows,opacity,margin] duration-300 ease-out xl:col-span-7 xl:mt-0 xl:grid-rows-[1fr] xl:opacity-100',
            isBreakdownOpen
              ? 'mt-4 grid-rows-[1fr] opacity-100'
              : 'pointer-events-none mt-0 grid-rows-[0fr] opacity-0 xl:pointer-events-auto',
          ].join(' ')}
        >
          <div className='overflow-hidden xl:overflow-visible'>
            <AssetTypeCards
              items={EQUITY_BY_TYPE}
              selectedCategory={selectedCategory}
              hideValues={hideValues}
              onSelectCategory={setSelectedCategory}
            />
          </div>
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
