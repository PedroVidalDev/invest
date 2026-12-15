import type { AssetCategory, MarketAssetItem } from '../../types'

export type CategoryFilter = AssetCategory | 'all'

export interface MarketAssetsTableProps {
  assets: MarketAssetItem[]
  selectedCategory: CategoryFilter
  favoritesOnly: boolean
  favoriteIds: Set<string>
  onSelectCategory: (category: CategoryFilter) => void
  onToggleFavoritesOnly: () => void
  onToggleFavoriteAsset: (assetId: string) => void
}
