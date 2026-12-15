import type { MarketAssetItem } from '../../types'
import type { CategoryFilter } from './types'

export const filterMarketAssets = (
  assets: MarketAssetItem[],
  selectedCategory: CategoryFilter,
  favoritesOnly: boolean,
  favoriteIds: Set<string>,
): MarketAssetItem[] =>
  assets.filter((asset) => {
    if (selectedCategory !== 'all' && asset.category !== selectedCategory) {
      return false
    }
    if (favoritesOnly && !favoriteIds.has(asset.id)) {
      return false
    }
    return true
  })

export const getTickerBadgeText = (ticker: string): string =>
  ticker
    .replace(/[^A-Z0-9]/gi, '')
    .slice(0, 3)
    .toUpperCase()
