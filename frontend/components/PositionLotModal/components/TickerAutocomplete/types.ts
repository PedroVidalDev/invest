import type { CatalogAssetOption } from '../../consts'

export interface TickerAutocompleteProps {
  value: string
  options: CatalogAssetOption[]
  selectedAsset: CatalogAssetOption | null
  onChange: (value: string) => void
  onSelect: (asset: CatalogAssetOption) => void
}
