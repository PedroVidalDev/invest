import type { AuthRouteTab } from './types'

export interface AuthTabOption {
  id: AuthRouteTab
  href: string
}

export const AUTH_TABS: AuthTabOption[] = [
  { id: 'login', href: '/login' },
  { id: 'register', href: '/register' },
]
