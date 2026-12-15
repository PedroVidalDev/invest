const CRYPTO_CURRENCY_STORAGE_KEY = 'invest@crypto-convert-currency'

export type CryptoConversionCurrency = 'USDT' | 'BRL' | 'USDC' | 'USD'

export const CRYPTO_CONVERSION_CURRENCIES: CryptoConversionCurrency[] = [
  'USDT',
  'BRL',
  'USDC',
  'USD',
]

const isBrowser = (): boolean => typeof window !== 'undefined'

export const getCryptoConversionCurrency = (): CryptoConversionCurrency => {
  if (!isBrowser()) return 'USDT'
  const stored = window.localStorage.getItem(CRYPTO_CURRENCY_STORAGE_KEY)
  if (
    stored === 'USDT' ||
    stored === 'BRL' ||
    stored === 'USDC' ||
    stored === 'USD'
  ) {
    return stored
  }
  return 'USDT'
}

export const saveCryptoConversionCurrency = (
  currency: CryptoConversionCurrency,
): void => {
  if (!isBrowser()) return
  window.localStorage.setItem(CRYPTO_CURRENCY_STORAGE_KEY, currency)
}
