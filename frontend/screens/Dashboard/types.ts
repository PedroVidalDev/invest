export type AssetCategory = 'fixed_income' | 'stocks' | 'fiis' | 'crypto'

export type TimeframeKey = '1D' | '1S' | '1M' | '3M' | '1A' | 'TODOS'

export interface TimeframeSeries {
  key: TimeframeKey
  periodLabel: string
  deltaAmount: number
  deltaPercent: number
  points: number[]
}

export interface EquityByTypeItem {
  category: AssetCategory
  label: string
  subtitle: string
  amount: number
  allocationPercent: number
  monthlyChangePercent: number
  assetCount: number
}

export interface MarketAssetItem {
  id: string
  ticker: string
  name: string
  category: AssetCategory
  price: number
  change24h: number
  volumeLabel: string
  sparkline: number[]
  defaultFavorite?: boolean
}
