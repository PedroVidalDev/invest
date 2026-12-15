import type { EquityByTypeItem, MarketAssetCategory } from '../../types'

export interface AssetTypeCardsProps {
  items: EquityByTypeItem[]
  selectedCategory: MarketAssetCategory | 'all'
  hideValues: boolean
  onSelectCategory: (category: MarketAssetCategory | 'all') => void
}
