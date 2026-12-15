export interface IdleCashFundingFieldProps {
  enabled: boolean
  availableCash: number
  purchaseTotal: number
  amountRaw: string
  onToggleEnabled: (enabled: boolean) => void
  onChangeAmount: (value: string) => void
}
