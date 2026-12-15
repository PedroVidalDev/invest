import type { ReactNode } from 'react'

export type AppNavId =
  | 'dashboard'
  | 'investments'
  | 'portfolio'
  | 'operations'
  | 'alerts'
  | 'profile'

export interface AppNavItem {
  id: AppNavId
  label: string
  href?: string
  mobileVisible?: boolean
  badge?: string
}

export interface AppShellProps {
  activeNav: AppNavId
  title: string
  subtitle?: string
  headerAction?: ReactNode
  children: ReactNode
}
