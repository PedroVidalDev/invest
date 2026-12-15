export type PreviewCategoryKey = 'fixedIncome' | 'stocks' | 'fiis' | 'crypto'

export interface AllocationItem {
  categoryKey: PreviewCategoryKey
  share: number
  amount: number
  change: number
  dotClass: string
}

export const PREVIEW_TIMEFRAME_KEYS = [
  '1D',
  '1S',
  '1M',
  '3M',
  '1A',
  'TODOS',
] as const

export const PREVIEW_TOTAL_BALANCE = 125847.32

export const PREVIEW_ALLOCATIONS: AllocationItem[] = [
  {
    categoryKey: 'fixedIncome',
    share: 33.9,
    amount: 42630.21,
    change: 1.24,
    dotClass: 'bg-primary',
  },
  {
    categoryKey: 'stocks',
    share: 30.8,
    amount: 38742.15,
    change: 3.67,
    dotClass: 'bg-accent-emerald',
  },
  {
    categoryKey: 'fiis',
    share: 19.5,
    amount: 24591.73,
    change: 2.41,
    dotClass: 'bg-warning-highlight',
  },
  {
    categoryKey: 'crypto',
    share: 10.2,
    amount: 12883.23,
    change: 4.12,
    dotClass: 'bg-accent-violet',
  },
]
