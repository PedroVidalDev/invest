'use client'

import { useLanguageContext } from '@/contexts/LanguageContext'
import { formatMessage } from '@/i18n'
import { CATEGORY_STYLE_MAP } from '../../consts'
import {
  buildLinePath,
  formatCurrencyBRL,
  formatPercentSigned,
} from '../../helpers'
import { CATEGORY_FILTER_KEYS } from './consts'
import { filterMarketAssets, getTickerBadgeText } from './helpers'
import type { CategoryFilter, MarketAssetsTableProps } from './types'

const SPARKLINE_WIDTH = 88
const SPARKLINE_HEIGHT = 28

export const MarketAssetsTable = ({
  assets,
  selectedCategory,
  favoritesOnly,
  favoriteIds,
  onSelectCategory,
  onToggleFavoritesOnly,
  onToggleFavoriteAsset,
}: MarketAssetsTableProps) => {
  const { language, t } = useLanguageContext()

  const filteredAssets = filterMarketAssets(
    assets,
    selectedCategory,
    favoritesOnly,
    favoriteIds,
  )

  const getCategoryFilterLabel = (key: CategoryFilter): string =>
    key === 'all'
      ? t.dashboard.marketTable.allFilter
      : t.dashboard.assetTypes.items[key].shortLabel

  return (
    <section
      aria-label={t.dashboard.marketTable.sectionAriaLabel}
      className='bg-surface/95 border-border-subtle shadow-invest-card rounded-3xl border p-5 backdrop-blur-xl sm:p-6'
    >
      {/* Header & Filters */}
      <div className='flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between'>
        <div>
          <div className='flex items-center gap-2.5'>
            <h2 className='text-foreground text-lg font-bold tracking-tight'>
              {t.dashboard.marketTable.title}
            </h2>
            <span className='bg-surface-elevated border-border-subtle text-muted rounded-full border px-2.5 py-0.5 text-[11px] font-medium tabular-nums'>
              {filteredAssets.length}{' '}
              {filteredAssets.length === 1
                ? t.dashboard.marketTable.assetSingular
                : t.dashboard.marketTable.assetPlural}
            </span>
          </div>
          <p className='text-muted mt-1 text-xs'>
            {t.dashboard.marketTable.subtitle}
          </p>
        </div>

        <div className='flex flex-wrap items-center gap-2'>
          {/* Category Filter Pills */}
          <div
            role='tablist'
            aria-label={t.dashboard.marketTable.filterByCategoryAria}
            className='bg-surface-elevated/80 border-border-subtle flex flex-wrap items-center gap-1 rounded-full border p-1'
          >
            {CATEGORY_FILTER_KEYS.map((key) => {
              const isActive = selectedCategory === key
              return (
                <button
                  key={key}
                  type='button'
                  role='tab'
                  aria-selected={isActive}
                  onClick={() => onSelectCategory(key)}
                  className={[
                    'cursor-pointer rounded-full px-3 py-1.5 text-xs font-semibold transition-all duration-150',
                    isActive
                      ? 'bg-primary text-white shadow-sm shadow-primary/30'
                      : 'text-muted hover:text-foreground',
                  ].join(' ')}
                >
                  {getCategoryFilterLabel(key)}
                </button>
              )
            })}
          </div>

          {/* Favorites Filter Button */}
          <button
            type='button'
            onClick={onToggleFavoritesOnly}
            aria-pressed={favoritesOnly}
            className={[
              'inline-flex cursor-pointer items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold transition-all duration-150',
              favoritesOnly
                ? 'bg-warning/15 border-warning/50 text-warning-highlight shadow-sm'
                : 'bg-surface-elevated/80 border-border-subtle text-muted hover:text-foreground hover:border-warning/40',
            ].join(' ')}
          >
            <svg
              viewBox='0 0 24 24'
              fill={favoritesOnly ? 'currentColor' : 'none'}
              className='h-3.5 w-3.5'
              stroke='currentColor'
              strokeWidth='2'
              aria-hidden='true'
            >
              <path
                strokeLinecap='round'
                strokeLinejoin='round'
                d='M12 3.5l2.7 5.47 6.04.88-4.37 4.26 1.03 6.02L12 17.28l-5.4 2.85 1.03-6.02-4.37-4.26 6.04-.88L12 3.5z'
              />
            </svg>
            <span>{t.dashboard.marketTable.favoritesButton}</span>
            <span
              className={[
                'rounded-full px-1.5 py-0.5 text-[10px] tabular-nums',
                favoritesOnly
                  ? 'bg-warning/25 text-warning-highlight'
                  : 'bg-surface text-muted',
              ].join(' ')}
            >
              {favoriteIds.size}
            </span>
          </button>
        </div>
      </div>

      {/* Table */}
      <div className='mt-5 overflow-x-auto'>
        {filteredAssets.length === 0 ? (
          <div className='bg-surface-elevated/50 border-border-subtle flex flex-col items-center justify-center rounded-2xl border border-dashed px-6 py-12 text-center'>
            <p className='text-foreground text-sm font-semibold'>
              {t.dashboard.marketTable.emptyTitle}
            </p>
            <p className='text-muted mt-1 max-w-sm text-xs leading-relaxed'>
              {favoritesOnly
                ? t.dashboard.marketTable.emptyFavoritesDescription
                : t.dashboard.marketTable.emptyCategoryDescription}
            </p>
            <button
              type='button'
              onClick={() => {
                onSelectCategory('all')
                if (favoritesOnly) onToggleFavoritesOnly()
              }}
              className='text-primary hover:text-hover mt-4 cursor-pointer text-xs font-semibold transition-colors'
            >
              {t.dashboard.marketTable.clearFilters}
            </button>
          </div>
        ) : (
          <table className='w-full min-w-[640px] border-collapse text-left'>
            <thead>
              <tr className='border-border-subtle text-subtle border-b text-[11px] font-semibold tracking-wider uppercase'>
                <th className='w-11 py-3 pr-2 pl-2'>
                  <span className='sr-only'>
                    {t.dashboard.marketTable.columns.favorite}
                  </span>
                </th>
                <th className='py-3 pr-4'>
                  {t.dashboard.marketTable.columns.asset}
                </th>
                <th className='py-3 pr-4'>
                  {t.dashboard.marketTable.columns.type}
                </th>
                <th className='py-3 pr-4 text-right'>
                  {t.dashboard.marketTable.columns.currentPrice}
                </th>
                <th className='py-3 pr-4 text-right'>
                  {t.dashboard.marketTable.columns.change24h}
                </th>
                <th className='hidden py-3 pr-4 text-right md:table-cell'>
                  {t.dashboard.marketTable.columns.volume}
                </th>
                <th className='py-3 pr-2 text-right'>
                  {t.dashboard.marketTable.columns.trend7d}
                </th>
              </tr>
            </thead>
            <tbody className='divide-border-subtle/60 divide-y'>
              {filteredAssets.map((asset) => {
                const style = CATEGORY_STYLE_MAP[asset.category]
                const categoryShortLabel =
                  t.dashboard.assetTypes.items[asset.category].shortLabel
                const isFavorite = favoriteIds.has(asset.id)
                const isPositive = asset.change24h >= 0
                const displayName = asset.nameKey
                  ? t.dashboard.marketTable[asset.nameKey]
                  : (asset.name ?? asset.ticker)
                const displayVolume = asset.liquidityKey
                  ? t.dashboard.marketTable[asset.liquidityKey]
                  : (asset.volumeLabel ?? '')
                const sparkPath = buildLinePath(
                  asset.sparkline,
                  SPARKLINE_WIDTH,
                  SPARKLINE_HEIGHT,
                  4,
                )

                return (
                  <tr
                    key={asset.id}
                    className='hover:bg-surface-elevated/55 group transition-colors'
                  >
                    <td className='py-3.5 pr-2 pl-2'>
                      <button
                        type='button'
                        onClick={() => onToggleFavoriteAsset(asset.id)}
                        aria-label={formatMessage(
                          isFavorite
                            ? t.dashboard.marketTable.removeFavoriteAria
                            : t.dashboard.marketTable.addFavoriteAria,
                          { ticker: asset.ticker },
                        )}
                        aria-pressed={isFavorite}
                        className={[
                          'inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg transition-colors',
                          isFavorite
                            ? 'text-warning-highlight hover:bg-warning/15'
                            : 'text-subtle hover:text-warning-highlight hover:bg-surface-elevated',
                        ].join(' ')}
                      >
                        <svg
                          viewBox='0 0 24 24'
                          fill={isFavorite ? 'currentColor' : 'none'}
                          className='h-4 w-4'
                          stroke='currentColor'
                          strokeWidth='1.9'
                          aria-hidden='true'
                        >
                          <path
                            strokeLinecap='round'
                            strokeLinejoin='round'
                            d='M12 3.5l2.7 5.47 6.04.88-4.37 4.26 1.03 6.02L12 17.28l-5.4 2.85 1.03-6.02-4.37-4.26 6.04-.88L12 3.5z'
                          />
                        </svg>
                      </button>
                    </td>

                    <td className='py-3.5 pr-4'>
                      <div className='flex items-center gap-3'>
                        <span
                          className={`${style.iconBgClass} inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border text-[11px] font-bold tracking-tight`}
                        >
                          {getTickerBadgeText(asset.ticker)}
                        </span>
                        <div className='min-w-0'>
                          <p className='text-foreground text-sm font-semibold'>
                            {asset.ticker}
                          </p>
                          <p className='text-muted truncate text-xs'>
                            {displayName}
                          </p>
                        </div>
                      </div>
                    </td>

                    <td className='py-3.5 pr-4'>
                      <span
                        className={`${style.badgeClass} inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold`}
                      >
                        <span
                          className={`${style.dotClass} h-1.5 w-1.5 rounded-full`}
                          aria-hidden='true'
                        />
                        {categoryShortLabel}
                      </span>
                    </td>

                    <td className='text-foreground py-3.5 pr-4 text-right text-sm font-semibold tabular-nums'>
                      {formatCurrencyBRL(asset.price, language)}
                    </td>

                    <td className='py-3.5 pr-4 text-right'>
                      <span
                        className={[
                          'inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold tabular-nums',
                          isPositive
                            ? 'bg-accent-emerald/15 text-accent-emerald'
                            : 'bg-error-surface text-error-text',
                        ].join(' ')}
                      >
                        {formatPercentSigned(asset.change24h, language)}
                      </span>
                    </td>

                    <td className='text-muted hidden py-3.5 pr-4 text-right text-xs tabular-nums md:table-cell'>
                      {displayVolume}
                    </td>

                    <td className='py-3.5 pr-2'>
                      <div className='ml-auto h-7 w-22' aria-hidden='true'>
                        <svg
                          viewBox={`0 0 ${SPARKLINE_WIDTH} ${SPARKLINE_HEIGHT}`}
                          fill='none'
                          className='h-full w-full'
                        >
                          <path
                            d={sparkPath}
                            stroke={
                              isPositive
                                ? 'var(--color-accent-emerald)'
                                : 'var(--color-error)'
                            }
                            strokeWidth='2'
                            strokeLinecap='round'
                            strokeLinejoin='round'
                          />
                        </svg>
                      </div>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        )}
      </div>
    </section>
  )
}
