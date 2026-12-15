import type { AssetPosition } from '@/components/PositionListTable/types'

export type PositionMarketKey = 'stocks' | 'crypto'

const getStorageKey = (market: PositionMarketKey): string =>
  `invest@demo-positions-${market}`

const isBrowser = (): boolean => typeof window !== 'undefined'

export const getDemoPositions = (
  market: PositionMarketKey,
  fallback: AssetPosition[],
): AssetPosition[] => {
  if (!isBrowser()) return fallback

  try {
    const raw = window.sessionStorage.getItem(getStorageKey(market))
    if (!raw) return fallback
    const parsed = JSON.parse(raw) as AssetPosition[]
    return Array.isArray(parsed) ? parsed : fallback
  } catch {
    return fallback
  }
}

export const saveDemoPositions = (
  market: PositionMarketKey,
  positions: AssetPosition[],
): void => {
  if (!isBrowser()) return
  window.sessionStorage.setItem(
    getStorageKey(market),
    JSON.stringify(positions),
  )
}
