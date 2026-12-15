import type {
  SellAssetKind,
  SellPositionPayload,
} from '@/components/SellPositionModal/types'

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
  assetKind: SellAssetKind
  tableTitle: string
  assetColumnLabel: string
  detailBasePath: string
  accentVariant: 'emerald' | 'violet'
  quantityDecimals?: number
  hideValues: boolean
  onSellPosition: (ticker: string, payload: SellPositionPayload) => void
  onDeletePosition: (ticker: string) => void
}
