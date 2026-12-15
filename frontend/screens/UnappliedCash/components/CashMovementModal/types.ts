import type { CashMovementMode } from '../../types'

export interface CashMovementModalProps {
  isOpen: boolean
  mode: CashMovementMode
  availableBalance: number
  onClose: () => void
  onConfirm: (payload: { amount: number; note: string }) => void
}
