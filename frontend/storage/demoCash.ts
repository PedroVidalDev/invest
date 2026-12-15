const UNAPPLIED_CASH_STORAGE_KEY = 'invest@demo-unapplied-cash'

export const DEFAULT_UNAPPLIED_CASH = 7000.0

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

export const addUnappliedCash = (delta: number): number => {
  const next = Math.max(0, Number((getUnappliedCash() + delta).toFixed(2)))
  saveUnappliedCash(next)
  return next
}

export const subtractUnappliedCash = (delta: number): number => {
  const next = Math.max(0, Number((getUnappliedCash() - delta).toFixed(2)))
  saveUnappliedCash(next)
  return next
}
