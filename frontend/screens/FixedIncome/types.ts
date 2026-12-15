export type FixedIncomeIndexer = 'IPCA' | 'SELIC' | 'CDI' | 'PREFIXED'

export interface FixedIncomeFund {
  id: string
  name: string
  indexer: FixedIncomeIndexer
  rateLabel: string
  appliedAmount: number
  currentAmount: number
  liquidity: string
  maturity: string
}

export interface FixedIncomeFormValues {
  name: string
  indexer: FixedIncomeIndexer
  rateLabel: string
  appliedAmount: string
  currentAmount: string
  liquidity: string
  maturity: string
}
