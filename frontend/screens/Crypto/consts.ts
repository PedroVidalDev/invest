import type { AssetPosition } from '@/components/PositionListTable/types'

export const CRYPTO_POSITIONS: AssetPosition[] = [
  {
    ticker: 'BTC',
    name: 'Bitcoin',
    currentPrice: 512480.0,
    lots: [
      { id: 'btc-1', date: '2026-01-22', quantity: 0.0085, buyPrice: 438000.0 },
      { id: 'btc-2', date: '2026-06-15', quantity: 0.006, buyPrice: 486500.0 },
      { id: 'btc-3', date: '2026-10-28', quantity: 0.004, buyPrice: 524000.0 },
    ],
  },
  {
    ticker: 'ETH',
    name: 'Ethereum',
    currentPrice: 17840.5,
    lots: [
      { id: 'eth-1', date: '2026-02-09', quantity: 0.14, buyPrice: 15200.0 },
      { id: 'eth-2', date: '2026-07-19', quantity: 0.09, buyPrice: 16950.0 },
    ],
  },
  {
    ticker: 'SOL',
    name: 'Solana',
    currentPrice: 1042.9,
    lots: [
      { id: 'sol-1', date: '2026-03-18', quantity: 1.8, buyPrice: 890.0 },
      { id: 'sol-2', date: '2026-09-12', quantity: 1.2, buyPrice: 1120.0 },
    ],
  },
]
