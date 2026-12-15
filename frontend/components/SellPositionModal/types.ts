import type { CryptoConversionCurrency } from '@/storage/preferences'

export type SellAssetKind = 'stock' | 'crypto'

export interface SellPositionPayload {
  quantity: number
  currency: CryptoConversionCurrency
  proceedsBrl: number
}

export interface SellPositionModalProps {
  isOpen: boolean
  assetKind: SellAssetKind
  ticker: string
  unitPriceBrl: number
  maxQuantity: number
  initialQuantity?: number
  quantityDecimals?: number
  onClose: () => void
  onConfirmSell: (payload: SellPositionPayload) => void
}
