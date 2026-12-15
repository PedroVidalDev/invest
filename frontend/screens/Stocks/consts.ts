import type { AssetPosition } from '@/components/PositionListTable/types'

export const STOCK_POSITIONS: AssetPosition[] = [
  {
    ticker: 'PETR4',
    name: 'Petrobras PN',
    currentPrice: 38.42,
    lots: [
      { id: 'petr-1', quantity: 100, buyPrice: 34.1 },
      { id: 'petr-2', quantity: 120, buyPrice: 36.85 },
      { id: 'petr-3', quantity: 80, buyPrice: 39.2 },
    ],
  },
  {
    ticker: 'ITUB4',
    name: 'Itaú Unibanco PN',
    currentPrice: 35.88,
    lots: [
      { id: 'itub-1', quantity: 150, buyPrice: 31.4 },
      { id: 'itub-2', quantity: 100, buyPrice: 33.9 },
      { id: 'itub-3', quantity: 70, buyPrice: 35.1 },
    ],
  },
  {
    ticker: 'WEGE3',
    name: 'WEG ON',
    currentPrice: 52.7,
    lots: [
      { id: 'wege-1', quantity: 90, buyPrice: 44.5 },
      { id: 'wege-2', quantity: 60, buyPrice: 49.8 },
    ],
  },
  {
    ticker: 'VALE3',
    name: 'Vale ON',
    currentPrice: 61.15,
    lots: [
      { id: 'vale-1', quantity: 75, buyPrice: 64.2 },
      { id: 'vale-2', quantity: 55, buyPrice: 59.4 },
    ],
  },
]
