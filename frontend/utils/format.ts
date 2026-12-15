import type { AppLanguage } from '@/storage/language'
import type { CryptoConversionCurrency } from '@/storage/preferences'

export const MASKED_CURRENCY = 'R$ •••••••'

export const BRL_TO_CONVERSION_RATE: Record<CryptoConversionCurrency, number> =
  {
    BRL: 1,
    USDT: 1 / 5.55,
    USDC: 1 / 5.55,
    USD: 1 / 5.55,
  }

export const formatCurrencyBRL = (
  value: number,
  locale: AppLanguage = 'pt-BR',
): string =>
  new Intl.NumberFormat(locale, {
    style: 'currency',
    currency: 'BRL',
  }).format(value)

export const formatConvertedCurrency = (
  amountInBrl: number,
  currency: CryptoConversionCurrency,
  locale: AppLanguage = 'pt-BR',
): string => {
  const converted = amountInBrl * BRL_TO_CONVERSION_RATE[currency]

  if (currency === 'BRL') {
    return formatCurrencyBRL(converted, locale)
  }

  if (currency === 'USD') {
    return new Intl.NumberFormat(locale, {
      style: 'currency',
      currency: 'USD',
    }).format(converted)
  }

  const formattedNumber = new Intl.NumberFormat(locale, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(converted)
  return `${formattedNumber} ${currency}`
}

export const formatPercentSigned = (
  value: number,
  locale: AppLanguage = 'pt-BR',
): string => {
  const formatted = new Intl.NumberFormat(locale, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(Math.abs(value))
  const prefix = value >= 0 ? '+' : '-'
  return `${prefix}${formatted}%`
}

export const formatQuantity = (
  value: number,
  locale: AppLanguage = 'pt-BR',
  maxFractionDigits = 6,
): string =>
  new Intl.NumberFormat(locale, {
    minimumFractionDigits: 0,
    maximumFractionDigits: maxFractionDigits,
  }).format(value)
