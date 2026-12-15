import type { FixedIncomeFund, FixedIncomeIndexer } from './types'

export const FIXED_INCOME_INDEXERS: FixedIncomeIndexer[] = [
  'IPCA',
  'SELIC',
  'CDI',
  'PREFIXED',
]

export const INDEXER_BADGE_MAP: Record<
  FixedIncomeIndexer,
  { badgeClass: string; iconBgClass: string; barClass: string }
> = {
  IPCA: {
    badgeClass: 'bg-primary/15 text-primary border-primary/30',
    iconBgClass: 'bg-primary/15 text-primary border-primary/25',
    barClass: 'bg-primary',
  },
  SELIC: {
    badgeClass:
      'bg-accent-emerald/15 text-accent-emerald border-accent-emerald/30',
    iconBgClass:
      'bg-accent-emerald/15 text-accent-emerald border-accent-emerald/25',
    barClass: 'bg-accent-emerald',
  },
  CDI: {
    badgeClass: 'bg-warning/15 text-warning-highlight border-warning/30',
    iconBgClass: 'bg-warning/15 text-warning-highlight border-warning/25',
    barClass: 'bg-warning-highlight',
  },
  PREFIXED: {
    badgeClass:
      'bg-accent-violet/15 text-accent-violet border-accent-violet/30',
    iconBgClass:
      'bg-accent-violet/15 text-accent-violet border-accent-violet/25',
    barClass: 'bg-accent-violet',
  },
}

export const INITIAL_FIXED_INCOME_FUNDS: FixedIncomeFund[] = [
  {
    id: 'ipca-2035',
    name: 'Tesouro IPCA+ 2035',
    indexer: 'IPCA',
    rateLabel: 'IPCA + 6,45% a.a.',
    appliedAmount: 15000.0,
    currentAmount: 17180.4,
    liquidity: 'D+1',
    maturity: 'Mai/2035',
  },
  {
    id: 'selic-2029',
    name: 'Tesouro SELIC 2029',
    indexer: 'SELIC',
    rateLabel: 'SELIC + 0,14% a.a.',
    appliedAmount: 12400.0,
    currentAmount: 13849.81,
    liquidity: 'D+0',
    maturity: 'Mar/2029',
  },
  {
    id: 'cdb-cdi',
    name: 'CDB Liquidez Diária',
    indexer: 'CDI',
    rateLabel: '110% do CDI',
    appliedAmount: 6500.0,
    currentAmount: 7195.2,
    liquidity: 'D+0',
    maturity: 'Dez/2027',
  },
  {
    id: 'lci-pref',
    name: 'LCI Imobiliário Prefixado',
    indexer: 'PREFIXED',
    rateLabel: '11,80% a.a. (Isento IR)',
    appliedAmount: 4000.0,
    currentAmount: 4404.8,
    liquidity: 'Vencimento',
    maturity: 'Nov/2027',
  },
]
