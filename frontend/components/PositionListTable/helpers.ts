import type { AssetPosition, PurchaseLot } from './types'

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

export const applyFifoSale = (
  lots: PurchaseLot[],
  quantityToSell: number,
): PurchaseLot[] => {
  let remaining = quantityToSell
  const updated: PurchaseLot[] = []

  for (const lot of lots) {
    if (remaining <= 1e-9) {
      updated.push(lot)
      continue
    }

    if (lot.quantity <= remaining + 1e-9) {
      remaining -= lot.quantity
      continue
    }

    updated.push({
      ...lot,
      quantity: Number((lot.quantity - remaining).toFixed(8)),
    })
    remaining = 0
  }

  return updated
}

export const applyLotSale = (
  lots: PurchaseLot[],
  lotId: string,
  quantityToSell: number,
): PurchaseLot[] =>
  lots.flatMap((lot) => {
    if (lot.id !== lotId) return [lot]
    const remaining = Number((lot.quantity - quantityToSell).toFixed(8))
    if (remaining <= 1e-9) return []
    return [{ ...lot, quantity: remaining }]
  })
