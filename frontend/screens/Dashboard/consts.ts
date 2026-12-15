import type {
  AssetCategory,
  EquityByTypeItem,
  MarketAssetItem,
  TimeframeSeries,
} from './types'

export const TOTAL_EQUITY_AMOUNT = 125847.32
export const TOTAL_INVESTED_AMOUNT = 110420.0
export const TOTAL_PROFIT_AMOUNT = 15427.32

export const CATEGORY_STYLE_MAP: Record<
  AssetCategory,
  {
    shortLabel: string
    badgeClass: string
    iconBgClass: string
    barClass: string
    dotClass: string
  }
> = {
  fixed_income: {
    shortLabel: 'Renda Fixa',
    badgeClass: 'bg-primary/15 text-primary border-primary/30',
    iconBgClass: 'bg-primary/15 text-primary border-primary/25',
    barClass: 'bg-primary',
    dotClass: 'bg-primary',
  },
  stocks: {
    shortLabel: 'Ações',
    badgeClass:
      'bg-accent-emerald/15 text-accent-emerald border-accent-emerald/30',
    iconBgClass:
      'bg-accent-emerald/15 text-accent-emerald border-accent-emerald/25',
    barClass: 'bg-accent-emerald',
    dotClass: 'bg-accent-emerald',
  },
  fiis: {
    shortLabel: 'FIIs',
    badgeClass: 'bg-warning/15 text-warning-highlight border-warning/30',
    iconBgClass: 'bg-warning/15 text-warning-highlight border-warning/25',
    barClass: 'bg-warning-highlight',
    dotClass: 'bg-warning-highlight',
  },
  crypto: {
    shortLabel: 'Criptomoedas',
    badgeClass:
      'bg-accent-violet/15 text-accent-violet border-accent-violet/30',
    iconBgClass:
      'bg-accent-violet/15 text-accent-violet border-accent-violet/25',
    barClass: 'bg-accent-violet',
    dotClass: 'bg-accent-violet',
  },
}

export const EQUITY_TIMEFRAMES: TimeframeSeries[] = [
  {
    key: '1D',
    periodLabel: 'hoje',
    deltaAmount: 642.18,
    deltaPercent: 0.51,
    points: [32, 34, 31, 37, 40, 38, 45, 49, 47, 54],
  },
  {
    key: '1S',
    periodLabel: 'na semana',
    deltaAmount: 2184.9,
    deltaPercent: 1.77,
    points: [28, 33, 30, 39, 44, 42, 51, 56, 53, 62],
  },
  {
    key: '1M',
    periodLabel: 'no mês',
    deltaAmount: 8532.17,
    deltaPercent: 7.26,
    points: [18, 25, 24, 32, 39, 34, 52, 60, 58, 76, 86],
  },
  {
    key: '3M',
    periodLabel: 'em 3 meses',
    deltaAmount: 11410.45,
    deltaPercent: 9.97,
    points: [22, 20, 29, 36, 41, 48, 46, 59, 68, 74, 88],
  },
  {
    key: '1A',
    periodLabel: 'em 12 meses',
    deltaAmount: 19842.6,
    deltaPercent: 18.72,
    points: [14, 19, 26, 23, 35, 44, 49, 58, 66, 79, 92],
  },
  {
    key: 'TODOS',
    periodLabel: 'desde o início',
    deltaAmount: 28647.32,
    deltaPercent: 29.47,
    points: [10, 16, 22, 28, 33, 45, 51, 61, 70, 82, 95],
  },
]

export const EQUITY_BY_TYPE: EquityByTypeItem[] = [
  {
    category: 'fixed_income',
    label: 'Renda Fixa',
    subtitle: 'Tesouro Direto · CDBs',
    amount: 42630.21,
    allocationPercent: 33.9,
    monthlyChangePercent: 1.24,
    assetCount: 5,
  },
  {
    category: 'stocks',
    label: 'Ações (B3)',
    subtitle: 'Renda Variável · Crescimento',
    amount: 38742.15,
    allocationPercent: 30.8,
    monthlyChangePercent: 3.67,
    assetCount: 8,
  },
  {
    category: 'fiis',
    label: 'Fundos Imobiliários',
    subtitle: 'Dividendos · Renda passiva',
    amount: 24591.73,
    allocationPercent: 19.5,
    monthlyChangePercent: 2.41,
    assetCount: 6,
  },
  {
    category: 'crypto',
    label: 'Criptomoedas',
    subtitle: 'Ativos digitais · Inovação',
    amount: 12883.23,
    allocationPercent: 10.2,
    monthlyChangePercent: 4.12,
    assetCount: 4,
  },
]

export const MARKET_ASSETS: MarketAssetItem[] = [
  {
    id: 'btc',
    ticker: 'BTC',
    name: 'Bitcoin',
    category: 'crypto',
    price: 512480.0,
    change24h: 3.42,
    volumeLabel: 'R$ 184,2 bi',
    sparkline: [42, 46, 44, 52, 58, 55, 68, 74],
    defaultFavorite: true,
  },
  {
    id: 'eth',
    ticker: 'ETH',
    name: 'Ethereum',
    category: 'crypto',
    price: 17840.5,
    change24h: 2.18,
    volumeLabel: 'R$ 72,6 bi',
    sparkline: [36, 40, 39, 44, 48, 52, 50, 62],
    defaultFavorite: true,
  },
  {
    id: 'sol',
    ticker: 'SOL',
    name: 'Solana',
    category: 'crypto',
    price: 1042.9,
    change24h: -1.35,
    volumeLabel: 'R$ 19,4 bi',
    sparkline: [68, 65, 62, 64, 58, 56, 54, 51],
  },
  {
    id: 'petr4',
    ticker: 'PETR4',
    name: 'Petrobras PN',
    category: 'stocks',
    price: 38.42,
    change24h: 1.84,
    volumeLabel: 'R$ 1,92 bi',
    sparkline: [40, 42, 41, 46, 49, 48, 55, 59],
    defaultFavorite: true,
  },
  {
    id: 'vale3',
    ticker: 'VALE3',
    name: 'Vale ON',
    category: 'stocks',
    price: 61.15,
    change24h: -0.72,
    volumeLabel: 'R$ 1,45 bi',
    sparkline: [58, 56, 57, 54, 53, 55, 51, 50],
  },
  {
    id: 'itub4',
    ticker: 'ITUB4',
    name: 'Itaú Unibanco PN',
    category: 'stocks',
    price: 35.88,
    change24h: 1.12,
    volumeLabel: 'R$ 1,18 bi',
    sparkline: [45, 46, 48, 47, 51, 54, 53, 58],
    defaultFavorite: true,
  },
  {
    id: 'wege3',
    ticker: 'WEGE3',
    name: 'WEG ON',
    category: 'stocks',
    price: 52.7,
    change24h: 2.65,
    volumeLabel: 'R$ 680 mi',
    sparkline: [34, 38, 41, 40, 47, 53, 59, 66],
  },
  {
    id: 'hglg11',
    ticker: 'HGLG11',
    name: 'CSHG Logística FII',
    category: 'fiis',
    price: 158.9,
    change24h: 0.64,
    volumeLabel: 'R$ 12,4 mi',
    sparkline: [48, 49, 50, 49, 51, 52, 53, 55],
  },
  {
    id: 'mxrf11',
    ticker: 'MXRF11',
    name: 'Maxi Renda FII',
    category: 'fiis',
    price: 9.84,
    change24h: 0.31,
    volumeLabel: 'R$ 18,7 mi',
    sparkline: [50, 50, 51, 52, 51, 52, 53, 54],
  },
  {
    id: 'tesouro-selic',
    ticker: 'SELIC 2029',
    name: 'Tesouro Selic 2029',
    category: 'fixed_income',
    price: 15428.65,
    change24h: 0.05,
    volumeLabel: 'Liquidez D+0',
    sparkline: [40, 43, 46, 49, 52, 55, 58, 61],
  },
  {
    id: 'tesouro-ipca',
    ticker: 'IPCA+ 2035',
    name: 'Tesouro IPCA+ 2035',
    category: 'fixed_income',
    price: 2318.4,
    change24h: 0.48,
    volumeLabel: 'Liquidez D+1',
    sparkline: [44, 45, 47, 46, 49, 51, 54, 57],
  },
]
