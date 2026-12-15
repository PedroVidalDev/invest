const UNAPPLIED_CASH_STORAGE_KEY = 'invest@demo-unapplied-cash'
const UNAPPLIED_HISTORY_STORAGE_KEY = 'invest@demo-unapplied-history'

export const DEFAULT_UNAPPLIED_CASH = 7000.0

export type CashHistoryKind =
  'deposit' | 'withdraw' | 'stock_sale' | 'asset_purchase'

export type DefaultCashNoteKey =
  | 'monthlyContribution'
  | 'dividendsReceived'
  | 'stockSaleSample'
  | 'assetPurchaseSample'

export interface UnappliedCashHistoryItem {
  id: string
  kind: CashHistoryKind
  direction: 'in' | 'out'
  amount: number
  balanceAfter: number
  createdAt: string
  note?: string
  noteKey?: DefaultCashNoteKey
  ticker?: string
}

export const INITIAL_CASH_HISTORY: UnappliedCashHistoryItem[] = [
  {
    id: 'hist-1',
    kind: 'deposit',
    direction: 'in',
    amount: 3500.0,
    balanceAfter: 7000.0,
    createdAt: '2026-12-14T10:20:00',
    noteKey: 'monthlyContribution',
  },
  {
    id: 'hist-2',
    kind: 'asset_purchase',
    direction: 'out',
    amount: 1850.0,
    balanceAfter: 3500.0,
    createdAt: '2026-12-10T15:42:00',
    noteKey: 'assetPurchaseSample',
    ticker: 'PETR4',
  },
  {
    id: 'hist-3',
    kind: 'stock_sale',
    direction: 'in',
    amount: 2420.0,
    balanceAfter: 5350.0,
    createdAt: '2026-12-06T11:15:00',
    noteKey: 'stockSaleSample',
    ticker: 'VALE3',
  },
  {
    id: 'hist-4',
    kind: 'deposit',
    direction: 'in',
    amount: 930.0,
    balanceAfter: 2930.0,
    createdAt: '2026-12-01T09:05:00',
    noteKey: 'dividendsReceived',
  },
]

const isBrowser = (): boolean => typeof window !== 'undefined'

export const getUnappliedCash = (): number => {
  if (!isBrowser()) return DEFAULT_UNAPPLIED_CASH
  const raw = window.sessionStorage.getItem(UNAPPLIED_CASH_STORAGE_KEY)
  if (!raw) return DEFAULT_UNAPPLIED_CASH
  const parsed = Number.parseFloat(raw)
  return Number.isFinite(parsed) && parsed >= 0
    ? parsed
    : DEFAULT_UNAPPLIED_CASH
}

export const saveUnappliedCash = (amount: number): void => {
  if (!isBrowser()) return
  const safe = Math.max(0, Number(amount.toFixed(2)))
  window.sessionStorage.setItem(UNAPPLIED_CASH_STORAGE_KEY, String(safe))
}

export const getUnappliedCashHistory = (): UnappliedCashHistoryItem[] => {
  if (!isBrowser()) return INITIAL_CASH_HISTORY
  try {
    const raw = window.sessionStorage.getItem(UNAPPLIED_HISTORY_STORAGE_KEY)
    if (!raw) return INITIAL_CASH_HISTORY
    const parsed = JSON.parse(raw) as UnappliedCashHistoryItem[]
    return Array.isArray(parsed) ? parsed : INITIAL_CASH_HISTORY
  } catch {
    return INITIAL_CASH_HISTORY
  }
}

const saveUnappliedCashHistory = (items: UnappliedCashHistoryItem[]): void => {
  if (!isBrowser()) return
  window.sessionStorage.setItem(
    UNAPPLIED_HISTORY_STORAGE_KEY,
    JSON.stringify(items),
  )
}

interface CashMutationMeta {
  kind?: CashHistoryKind
  note?: string
  ticker?: string
}

export const addUnappliedCash = (
  delta: number,
  meta: CashMutationMeta = {},
): number => {
  const safeDelta = Math.max(0, Number(delta.toFixed(2)))
  const next = Math.max(0, Number((getUnappliedCash() + safeDelta).toFixed(2)))
  saveUnappliedCash(next)

  if (safeDelta > 0) {
    const entry: UnappliedCashHistoryItem = {
      id: `cash-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      kind: meta.kind ?? 'deposit',
      direction: 'in',
      amount: safeDelta,
      balanceAfter: next,
      createdAt: new Date().toISOString(),
      note: meta.note?.trim() || undefined,
      ticker: meta.ticker,
    }
    saveUnappliedCashHistory([entry, ...getUnappliedCashHistory()])
  }

  return next
}

export const subtractUnappliedCash = (
  delta: number,
  meta: CashMutationMeta = {},
): number => {
  const safeDelta = Math.max(0, Number(delta.toFixed(2)))
  const next = Math.max(0, Number((getUnappliedCash() - safeDelta).toFixed(2)))
  saveUnappliedCash(next)

  if (safeDelta > 0) {
    const entry: UnappliedCashHistoryItem = {
      id: `cash-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      kind: meta.kind ?? 'withdraw',
      direction: 'out',
      amount: safeDelta,
      balanceAfter: next,
      createdAt: new Date().toISOString(),
      note: meta.note?.trim() || undefined,
      ticker: meta.ticker,
    }
    saveUnappliedCashHistory([entry, ...getUnappliedCashHistory()])
  }

  return next
}
