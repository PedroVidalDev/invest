import type { ReactNode } from 'react'

export type AppNavId =
  'dashboard' | 'investments' | 'alerts' | 'operations' | 'profile'

export interface AppNavItem {
  id: AppNavId
  href?: string
  opensModal?: 'investments'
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
