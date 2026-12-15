import type { TimeframeKey, TimeframeSeries } from '../../types'

export interface TotalEquityCardProps {
  totalAmount: number
  investedAmount: number
  profitAmount: number
  timeframes: TimeframeSeries[]
  activeTimeframe: TimeframeKey
  hideValues: boolean
  onSelectTimeframe: (key: TimeframeKey) => void
  onToggleHideValues: () => void
}
