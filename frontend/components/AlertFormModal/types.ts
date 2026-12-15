import type { AlertAssetKind, InvestmentAlert } from '@/storage/demoAlerts'

export interface AlertFormPrefill {
  assetKind: AlertAssetKind
  ticker: string
  assetName: string
  sellQuantity: number
}

export interface AlertFormModalProps {
  isOpen: boolean
  editingAlert?: InvestmentAlert | null
  prefill?: AlertFormPrefill | null
  onClose: () => void
  onSave: (alert: InvestmentAlert) => void
}
