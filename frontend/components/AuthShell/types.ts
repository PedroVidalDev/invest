import type { ReactNode } from 'react'

export type AuthRouteTab = 'login' | 'register'

export interface AuthShellProps {
  activeTab: AuthRouteTab
  title: string
  subtitle: string
  showTabSwitcher?: boolean
  children: ReactNode
  footer?: ReactNode
}
