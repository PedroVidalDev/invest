import type { AssetPosition } from '@/components/PositionListTable/types'

export interface PositionDetailViewProps {
  position: AssetPosition | null
  backHref: string
  backLabel: string
  accentVariant: 'emerald' | 'violet'
  quantityDecimals?: number
  hideValues: boolean
}
