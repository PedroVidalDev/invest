import type { AssetPosition } from '@/components/PositionListTable/types'
import type {
  SellAssetKind,
  SellPositionPayload,
} from '@/components/SellPositionModal/types'

export interface PositionDetailViewProps {
  position: AssetPosition | null
  assetKind: SellAssetKind
  backHref: string
  backLabel: string
  accentVariant: 'emerald' | 'violet'
  quantityDecimals?: number
  hideValues: boolean
  onAddLot: (lot: {
    quantity: number
    buyPrice: number
    idleCashUsed?: number
  }) => void
  onEditLot: (
    lotId: string,
    lot: { quantity: number; buyPrice: number },
  ) => void
  onSellLot: (lotId: string, payload: SellPositionPayload) => void
  onDeleteLot: (lotId: string) => void
}
