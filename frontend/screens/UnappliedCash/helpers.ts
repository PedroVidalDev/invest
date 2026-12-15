import { formatMessage } from '@/i18n'
import type { TranslationDictionary } from '@/i18n/types'
import type { UnappliedCashHistoryItem } from '@/storage/demoCash'
import type { AppLanguage } from '@/storage/language'

export const resolveHistoryDescription = (
  item: UnappliedCashHistoryItem,
  t: TranslationDictionary,
): string => {
  if (item.note) return item.note

  if (item.noteKey) {
    const template = t.unappliedCash.defaultNotes[item.noteKey]
    return item.ticker
      ? formatMessage(template, { ticker: item.ticker })
      : template
  }

  if (item.kind === 'stock_sale' && item.ticker) {
    return formatMessage(t.unappliedCash.defaultNotes.stockSaleSample, {
      ticker: item.ticker,
    })
  }

  if (item.kind === 'asset_purchase' && item.ticker) {
    return formatMessage(t.unappliedCash.defaultNotes.assetPurchaseSample, {
      ticker: item.ticker,
    })
  }

  return item.direction === 'in'
    ? t.unappliedCash.defaultNotes.manualDeposit
    : t.unappliedCash.defaultNotes.manualWithdraw
}

export const formatHistoryTimestamp = (
  isoString: string,
  locale: AppLanguage,
): string => {
  const date = new Date(isoString)
  if (Number.isNaN(date.getTime())) return isoString
  return new Intl.DateTimeFormat(locale, {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(date)
}
