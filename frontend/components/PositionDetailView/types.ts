import type {
  AssetPosition,
  PurchaseLot,
} from '@/components/PositionListTable/types'

export interface PositionDetailViewProps {
  position: AssetPosition | null
  backHref: string
  backLabel: string
  accentVariant: 'emerald' | 'violet'
  quantityDecimals?: number
  hideValues: boolean
  onAddLot: (lot: { quantity: number; buyPrice: number }) => void
  onEditLot: (
    lotId: string,
    lot: { quantity: number; buyPrice: number },
  ) => void
  onSellLot: (lotId: string) => void
  onDeleteLot: (lotId: string) => void
}

export type PendingLotConfirm = {
  action: 'sell' | 'delete'
  lot: PurchaseLot
}
