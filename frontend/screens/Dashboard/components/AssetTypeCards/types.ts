import type { AssetCategory, EquityByTypeItem } from '../../types'

export interface AssetTypeCardsProps {
  items: EquityByTypeItem[]
  selectedCategory: AssetCategory | 'all'
  hideValues: boolean
  onSelectCategory: (category: AssetCategory | 'all') => void
}
