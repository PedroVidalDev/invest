import type { FixedIncomeFund } from '../../types'

export interface FundFormModalProps {
  isOpen: boolean
  editingFund: FixedIncomeFund | null
  onClose: () => void
  onSave: (fund: FixedIncomeFund, idleCashUsed?: number) => void
}
