export interface PurchaseLot {
  id: string
  quantity: number
  buyPrice: number
}

export interface AssetPosition {
  ticker: string
  name: string
  currentPrice: number
  lots: PurchaseLot[]
}

export interface PositionListTableProps {
  positions: AssetPosition[]
  tableTitle: string
  assetColumnLabel: string
  detailBasePath: string
  accentVariant: 'emerald' | 'violet'
  quantityDecimals?: number
  hideValues: boolean
  onSellPosition: (ticker: string) => void
  onDeletePosition: (ticker: string) => void
}
