import type { SellAssetKind } from '@/components/SellPositionModal/types'

export interface CatalogAssetOption {
  ticker: string
  name: string
  currentPrice: number
}

export const STOCK_CATALOG: CatalogAssetOption[] = [
  { ticker: 'PETR4', name: 'Petrobras PN', currentPrice: 38.42 },
  { ticker: 'VALE3', name: 'Vale ON', currentPrice: 61.15 },
  { ticker: 'ITUB4', name: 'Itaú Unibanco PN', currentPrice: 35.88 },
  { ticker: 'WEGE3', name: 'WEG ON', currentPrice: 52.7 },
  { ticker: 'BBAS3', name: 'Banco do Brasil ON', currentPrice: 28.9 },
  { ticker: 'BBDC4', name: 'Bradesco PN', currentPrice: 14.35 },
  { ticker: 'ABEV3', name: 'Ambev ON', currentPrice: 12.64 },
  { ticker: 'B3SA3', name: 'B3 ON', currentPrice: 11.42 },
  { ticker: 'RENT3', name: 'Localiza ON', currentPrice: 43.2 },
  { ticker: 'PRIO3', name: 'PRIO ON', currentPrice: 46.8 },
  { ticker: 'SUZB3', name: 'Suzano ON', currentPrice: 58.15 },
  { ticker: 'MGLU3', name: 'Magazine Luiza ON', currentPrice: 9.85 },
]

export const CRYPTO_CATALOG: CatalogAssetOption[] = [
  { ticker: 'BTC', name: 'Bitcoin', currentPrice: 512480.0 },
  { ticker: 'ETH', name: 'Ethereum', currentPrice: 17840.5 },
  { ticker: 'SOL', name: 'Solana', currentPrice: 1042.9 },
  { ticker: 'BNB', name: 'BNB', currentPrice: 3420.0 },
  { ticker: 'XRP', name: 'XRP', currentPrice: 13.45 },
  { ticker: 'ADA', name: 'Cardano', currentPrice: 5.18 },
  { ticker: 'AVAX', name: 'Avalanche', currentPrice: 198.4 },
  { ticker: 'LINK', name: 'Chainlink', currentPrice: 124.6 },
  { ticker: 'DOT', name: 'Polkadot', currentPrice: 42.3 },
  { ticker: 'DOGE', name: 'Dogecoin', currentPrice: 1.92 },
  { ticker: 'UNI', name: 'Uniswap', currentPrice: 68.5 },
  { ticker: 'LTC', name: 'Litecoin', currentPrice: 540.0 },
]

export const getCatalogByAssetKind = (
  kind: SellAssetKind,
): CatalogAssetOption[] => (kind === 'crypto' ? CRYPTO_CATALOG : STOCK_CATALOG)
