import type { AppLanguage } from '@/storage/language'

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

export const formatAllocationPercent = (
  value: number,
  locale: AppLanguage = 'pt-BR',
): string =>
  `${new Intl.NumberFormat(locale, {
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
  }).format(value)}%`

export const buildLinePath = (
  points: number[],
  width: number,
  height: number,
  paddingY = 8,
): string => {
  if (points.length === 0) return ''
  const min = Math.min(...points)
  const max = Math.max(...points)
  const range = Math.max(max - min, 1)
  const usableHeight = height - paddingY * 2
  const stepX = points.length > 1 ? width / (points.length - 1) : width

  return points
    .map((point, index) => {
      const x = Number((index * stepX).toFixed(2))
      const normalized = (point - min) / range
      const y = Number(
        (height - paddingY - normalized * usableHeight).toFixed(2),
      )
      return `${index === 0 ? 'M' : 'L'} ${x} ${y}`
    })
    .join(' ')
}

export const buildAreaPath = (
  points: number[],
  width: number,
  height: number,
  paddingY = 8,
): string => {
  const line = buildLinePath(points, width, height, paddingY)
  if (!line) return ''
  return `${line} L ${width} ${height} L 0 ${height} Z`
}
