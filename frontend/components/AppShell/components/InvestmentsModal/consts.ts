import type { InvestmentModalOption } from './types'

export const INVESTMENT_MODAL_OPTIONS: InvestmentModalOption[] = [
  {
    key: 'fixedIncome',
    href: '/investments/fixed-income',
    iconBgClass: 'bg-primary/15 text-primary border-primary/30',
    borderHoverClass: 'hover:border-primary/60',
    tagClass: 'bg-primary/15 text-primary',
  },
  {
    key: 'stocks',
    href: '/investments/stocks',
    iconBgClass:
      'bg-accent-emerald/15 text-accent-emerald border-accent-emerald/30',
    borderHoverClass: 'hover:border-accent-emerald/60',
    tagClass: 'bg-accent-emerald/15 text-accent-emerald',
  },
  {
    key: 'crypto',
    href: '/investments/crypto',
    iconBgClass:
      'bg-accent-violet/15 text-accent-violet border-accent-violet/30',
    borderHoverClass: 'hover:border-accent-violet/60',
    tagClass: 'bg-accent-violet/15 text-accent-violet',
  },
  {
    key: 'unapplied',
    href: '/investments/unapplied',
    iconBgClass: 'bg-accent-cyan/15 text-accent-cyan border-accent-cyan/30',
    borderHoverClass: 'hover:border-accent-cyan/60',
    tagClass: 'bg-accent-cyan/15 text-accent-cyan',
  },
]
