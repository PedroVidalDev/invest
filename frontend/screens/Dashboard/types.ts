export type MarketAssetCategory = 'fixed_income' | 'stocks' | 'fiis' | 'crypto'

export type AssetCategory = MarketAssetCategory | 'unapplied'

export type TimeframeKey = '1D' | '1S' | '1M' | '3M' | '1A' | 'TODOS'

export interface TimeframeSeries {
  key: TimeframeKey
  deltaAmount: number
  deltaPercent: number
  points: number[]
}

export interface EquityByTypeItem {
  category: AssetCategory
  amount: number
  allocationPercent: number
  monthlyChangePercent: number | null
  assetCount: number | null
}

export type MarketAssetLiquidityKey = 'liquidityD0' | 'liquidityD1'
export type MarketAssetNameKey = 'treasurySelicName' | 'treasuryIpcaName'

export interface MarketAssetItem {
  id: string
  ticker: string
  name?: string
  nameKey?: MarketAssetNameKey
  category: MarketAssetCategory
  price: number
  change24h: number
  volumeLabel?: string
  liquidityKey?: MarketAssetLiquidityKey
  sparkline: number[]
  defaultFavorite?: boolean
}
