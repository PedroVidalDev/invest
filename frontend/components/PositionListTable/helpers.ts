import type { AssetPosition } from './types'

export interface ComputedPositionMetrics {
  totalQuantity: number
  totalInvested: number
  averagePrice: number
  currentValue: number
  profitAmount: number
  profitPercent: number
}

export const computePositionMetrics = (
  position: AssetPosition,
): ComputedPositionMetrics => {
  const totalQuantity = position.lots.reduce(
    (sum, lot) => sum + lot.quantity,
    0,
  )
  const totalInvested = position.lots.reduce(
    (sum, lot) => sum + lot.quantity * lot.buyPrice,
    0,
  )
  const averagePrice = totalQuantity > 0 ? totalInvested / totalQuantity : 0
  const currentValue = totalQuantity * position.currentPrice
  const profitAmount = currentValue - totalInvested
  const profitPercent =
    totalInvested > 0 ? (profitAmount / totalInvested) * 100 : 0

  return {
    totalQuantity,
    totalInvested,
    averagePrice,
    currentValue,
    profitAmount,
    profitPercent,
  }
}
