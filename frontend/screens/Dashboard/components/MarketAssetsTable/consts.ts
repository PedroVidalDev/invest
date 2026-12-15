import type { CategoryFilter } from './types'

export interface CategoryFilterOption {
  id: CategoryFilter
  label: string
}

export const CATEGORY_FILTER_OPTIONS: CategoryFilterOption[] = [
  { id: 'all', label: 'Todos' },
  { id: 'crypto', label: 'Criptomoedas' },
  { id: 'stocks', label: 'Ações' },
  { id: 'fiis', label: 'FIIs' },
  { id: 'fixed_income', label: 'Renda Fixa' },
]
