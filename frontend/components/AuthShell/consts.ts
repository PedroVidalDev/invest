import type { AuthRouteTab } from './types'

export interface AuthTabOption {
  id: AuthRouteTab
  label: string
  href: string
}

export const AUTH_TABS: AuthTabOption[] = [
  { id: 'login', label: 'Entrar', href: '/login' },
  { id: 'register', label: 'Criar conta', href: '/register' },
]
