import type { AppLanguage } from '@/storage/language'

export const MASKED_CURRENCY = 'R$ •••••••'

export const formatCurrencyBRL = (
  value: number,
  locale: AppLanguage = 'pt-BR',
): string =>
  new Intl.NumberFormat(locale, {
    style: 'currency',
    currency: 'BRL',
  }).format(value)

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

export const formatShortDate = (
  isoDate: string,
  locale: AppLanguage = 'pt-BR',
): string => {
  const [year, month, day] = isoDate.split('-').map(Number)
  if (!year || !month || !day) return isoDate
  return new Intl.DateTimeFormat(locale, {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  }).format(new Date(year, month - 1, day))
}
