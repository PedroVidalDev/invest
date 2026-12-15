import type { CryptoConversionCurrency } from '@/storage/preferences'

const ALERTS_STORAGE_KEY = 'invest@demo-alerts'

export type AlertAssetKind = 'stock' | 'crypto'
export type AlertRuleCondition = 'ABOVE' | 'BELOW'
export type AlertStatus = 'active' | 'triggered'

export interface InvestmentAlert {
  id: string
  assetKind: AlertAssetKind
  ticker: string
  assetName: string
  condition: AlertRuleCondition
  targetPrice: number
  sellQuantity: number
  convertCurrency?: CryptoConversionCurrency
  status: AlertStatus
}

export const INITIAL_DEMO_ALERTS: InvestmentAlert[] = [
  {
    id: 'alert-1',
    assetKind: 'crypto',
    ticker: 'BTC',
    assetName: 'Bitcoin',
    condition: 'ABOVE',
    targetPrice: 550000.0,
    sellQuantity: 0.006,
    convertCurrency: 'USDT',
    status: 'active',
  },
  {
    id: 'alert-2',
    assetKind: 'stock',
    ticker: 'PETR4',
    assetName: 'Petrobras PN',
    condition: 'ABOVE',
    targetPrice: 42.0,
    sellQuantity: 100,
    status: 'active',
  },
  {
    id: 'alert-3',
    assetKind: 'crypto',
    ticker: 'ETH',
    assetName: 'Ethereum',
    condition: 'BELOW',
    targetPrice: 16200.0,
    sellQuantity: 0.09,
    convertCurrency: 'BRL',
    status: 'active',
  },
  {
    id: 'alert-4',
    assetKind: 'stock',
    ticker: 'WEGE3',
    assetName: 'WEG ON',
    condition: 'ABOVE',
    targetPrice: 51.5,
    sellQuantity: 60,
    status: 'triggered',
  },
  {
    id: 'alert-5',
    assetKind: 'crypto',
    ticker: 'SOL',
    assetName: 'Solana',
    condition: 'ABOVE',
    targetPrice: 1150.0,
    sellQuantity: 1.2,
    convertCurrency: 'USDT',
    status: 'triggered',
  },
]

const isBrowser = (): boolean => typeof window !== 'undefined'

export const getDemoAlerts = (): InvestmentAlert[] => {
  if (!isBrowser()) return INITIAL_DEMO_ALERTS
  try {
    const raw = window.sessionStorage.getItem(ALERTS_STORAGE_KEY)
    if (!raw) return INITIAL_DEMO_ALERTS
    const parsed = JSON.parse(raw) as InvestmentAlert[]
    return Array.isArray(parsed) ? parsed : INITIAL_DEMO_ALERTS
  } catch {
    return INITIAL_DEMO_ALERTS
  }
}

export const saveDemoAlerts = (alerts: InvestmentAlert[]): void => {
  if (!isBrowser()) return
  window.sessionStorage.setItem(ALERTS_STORAGE_KEY, JSON.stringify(alerts))
}

export const upsertDemoAlert = (alert: InvestmentAlert): InvestmentAlert[] => {
  const current = getDemoAlerts()
  const exists = current.some((item) => item.id === alert.id)
  const next = exists
    ? current.map((item) => (item.id === alert.id ? alert : item))
    : [alert, ...current]
  saveDemoAlerts(next)
  return next
}

export const deleteDemoAlert = (alertId: string): InvestmentAlert[] => {
  const next = getDemoAlerts().filter((item) => item.id !== alertId)
  saveDemoAlerts(next)
  return next
}
