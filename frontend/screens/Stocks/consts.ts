import type { AssetPosition } from '@/components/PositionListTable/types'

export const STOCK_POSITIONS: AssetPosition[] = [
  {
    ticker: 'PETR4',
    name: 'Petrobras PN',
    currentPrice: 38.42,
    lots: [
      { id: 'petr-1', date: '2026-02-14', quantity: 100, buyPrice: 34.1 },
      { id: 'petr-2', date: '2026-05-08', quantity: 120, buyPrice: 36.85 },
      { id: 'petr-3', date: '2026-09-21', quantity: 80, buyPrice: 39.2 },
    ],
  },
  {
    ticker: 'ITUB4',
    name: 'Itaú Unibanco PN',
    currentPrice: 35.88,
    lots: [
      { id: 'itub-1', date: '2026-01-19', quantity: 150, buyPrice: 31.4 },
      { id: 'itub-2', date: '2026-06-11', quantity: 100, buyPrice: 33.9 },
      { id: 'itub-3', date: '2026-10-03', quantity: 70, buyPrice: 35.1 },
    ],
  },
  {
    ticker: 'WEGE3',
    name: 'WEG ON',
    currentPrice: 52.7,
    lots: [
      { id: 'wege-1', date: '2026-03-04', quantity: 90, buyPrice: 44.5 },
      { id: 'wege-2', date: '2026-08-18', quantity: 60, buyPrice: 49.8 },
    ],
  },
  {
    ticker: 'VALE3',
    name: 'Vale ON',
    currentPrice: 61.15,
    lots: [
      { id: 'vale-1', date: '2026-04-10', quantity: 75, buyPrice: 64.2 },
      { id: 'vale-2', date: '2026-11-02', quantity: 55, buyPrice: 59.4 },
    ],
  },
]
