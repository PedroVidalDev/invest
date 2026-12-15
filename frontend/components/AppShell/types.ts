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
  href?: string
  mobileVisible?: boolean
  comingSoon?: boolean
}

export interface AppShellProps {
  activeNav: AppNavId
  title: string
  subtitle?: string
  headerAction?: ReactNode
  children: ReactNode
}
