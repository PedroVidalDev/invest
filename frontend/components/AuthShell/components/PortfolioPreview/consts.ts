export interface AllocationItem {
  label: string
  share: string
  amount: string
  change: string
  dotClass: string
}

export const PREVIEW_TIMEFRAMES = ['1D', '1S', '1M', '3M', '1A', 'TODOS']

export const PREVIEW_ALLOCATIONS: AllocationItem[] = [
  {
    label: 'Renda Fixa',
    share: '33,9%',
    amount: 'R$ 42.630,21',
    change: '+1,24%',
    dotClass: 'bg-primary',
  },
  {
    label: 'Ações',
    share: '30,8%',
    amount: 'R$ 38.742,15',
    change: '+3,67%',
    dotClass: 'bg-accent-emerald',
  },
  {
    label: 'Fundos Imobiliários',
    share: '19,5%',
    amount: 'R$ 24.591,73',
    change: '+2,41%',
    dotClass: 'bg-warning-highlight',
  },
  {
    label: 'Criptomoedas',
    share: '10,2%',
    amount: 'R$ 12.883,23',
    change: '+4,12%',
    dotClass: 'bg-accent-violet',
  },
]
