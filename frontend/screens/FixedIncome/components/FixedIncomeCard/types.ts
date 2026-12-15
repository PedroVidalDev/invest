import type { FixedIncomeFund } from '../../types'

export interface FixedIncomeCardProps {
  fund: FixedIncomeFund
  hideValues: boolean
  onEdit: (fund: FixedIncomeFund) => void
}
