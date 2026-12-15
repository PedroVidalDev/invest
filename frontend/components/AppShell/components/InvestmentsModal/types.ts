export interface InvestmentsModalProps {
  isOpen: boolean
  onClose: () => void
}

export type InvestmentOptionKey = 'fixedIncome' | 'stocks' | 'crypto'

export interface InvestmentModalOption {
  key: InvestmentOptionKey
  href: string
  iconBgClass: string
  borderHoverClass: string
  tagClass: string
}
