'use client'

import { useEffect, useId, useMemo, useState } from 'react'
import { AppShell } from '@/components/AppShell'
import { useLanguageContext } from '@/contexts/LanguageContext'
import { formatMessage } from '@/i18n'
import { DEFAULT_UNAPPLIED_CASH, getUnappliedCash } from '@/storage/demoCash'
import { getHideValues, saveHideValues } from '@/storage/privacy'
import { AssetTypeCards } from './components/AssetTypeCards'
import { MarketAssetsTable } from './components/MarketAssetsTable'
import type { CategoryFilter } from './components/MarketAssetsTable/types'
import { TotalEquityCard } from './components/TotalEquityCard'
import {
  BASE_INVESTED_EQUITY,
  EQUITY_BY_TYPE,
  EQUITY_TIMEFRAMES,
  MARKET_ASSETS,
  TOTAL_INVESTED_AMOUNT,
  TOTAL_PROFIT_AMOUNT,
} from './consts'
import type { EquityByTypeItem, TimeframeKey } from './types'

const INITIAL_FAVORITE_IDS = new Set(
  MARKET_ASSETS.filter((asset) => asset.defaultFavorite).map(
    (asset) => asset.id,
  ),
)

export const Dashboard = () => {
  const { t } = useLanguageContext()
  const breakdownPanelId = useId()
  const [hideValues, setHideValues] = useState(false)
  const [unappliedCash, setUnappliedCash] = useState(DEFAULT_UNAPPLIED_CASH)
  const [isBreakdownOpen, setIsBreakdownOpen] = useState(false)
  const [activeTimeframe, setActiveTimeframe] = useState<TimeframeKey>('1M')
  const [selectedCategory, setSelectedCategory] =
    useState<CategoryFilter>('all')
  const [favoritesOnly, setFavoritesOnly] = useState(false)
  const [favoriteIds, setFavoriteIds] =
    useState<Set<string>>(INITIAL_FAVORITE_IDS)

  useEffect(() => {
    const storedHide = getHideValues()
    const storedCash = getUnappliedCash()

    const frame = window.requestAnimationFrame(() => {
      if (storedHide) setHideValues(storedHide)
      if (storedCash !== DEFAULT_UNAPPLIED_CASH) setUnappliedCash(storedCash)
    })

    return () => window.cancelAnimationFrame(frame)
  }, [])

  const totalEquity = BASE_INVESTED_EQUITY + unappliedCash

  const equityBreakdown = useMemo<EquityByTypeItem[]>(() => {
    const investedItems = EQUITY_BY_TYPE.map((item) => ({
      ...item,
      allocationPercent:
        totalEquity > 0 ? (item.amount / totalEquity) * 100 : 0,
    }))

    return [
      ...investedItems,
      {
        category: 'unapplied',
        amount: unappliedCash,
        allocationPercent:
          totalEquity > 0 ? (unappliedCash / totalEquity) * 100 : 0,
        monthlyChangePercent: null,
        assetCount: null,
      },
    ]
  }, [totalEquity, unappliedCash])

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
      {/* Top Heritage Overview: Total (accordion on mobile) + Separated by Asset Type + Unapplied Cash */}
      <div className='grid grid-cols-1 gap-0 xl:grid-cols-12 xl:gap-5'>
        <div className='xl:col-span-5'>
          <TotalEquityCard
            totalAmount={totalEquity}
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
              items={equityBreakdown}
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
