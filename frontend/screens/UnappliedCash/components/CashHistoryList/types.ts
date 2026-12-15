import type { UnappliedCashHistoryItem } from '@/storage/demoCash'
import type { CashHistoryFilter } from '../../types'

export interface CashHistoryListProps {
  items: UnappliedCashHistoryItem[]
  filter: CashHistoryFilter
  hideValues: boolean
  onSelectFilter: (filter: CashHistoryFilter) => void
}
