import type { PurchaseLot } from '@/components/PositionListTable/types'
import type { SellAssetKind } from '@/components/SellPositionModal/types'

export type PositionFormMode = 'add-asset' | 'add-lot' | 'edit-lot'

export interface PositionFormResult {
  ticker?: string
  name?: string
  currentPrice?: number
  quantity: number
  buyPrice: number
  idleCashUsed?: number
}

export interface PositionLotModalProps {
  isOpen: boolean
  mode: PositionFormMode
  assetKind?: SellAssetKind
  assetTicker?: string
  editingLot?: PurchaseLot | null
  onClose: () => void
  onSave: (result: PositionFormResult) => void
}
