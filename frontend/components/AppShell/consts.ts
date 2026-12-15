import type { AppNavItem } from './types'

export const APP_NAV_ITEMS: AppNavItem[] = [
  {
    id: 'dashboard',
    label: 'Início',
    href: '/dashboard',
    mobileVisible: true,
  },
  {
    id: 'investments',
    label: 'Investimentos',
    mobileVisible: true,
    badge: 'Em breve',
  },
  {
    id: 'portfolio',
    label: 'Carteira',
    mobileVisible: true,
    badge: 'Em breve',
  },
  {
    id: 'operations',
    label: 'Operações',
    badge: 'Em breve',
  },
  {
    id: 'alerts',
    label: 'Alertas',
    badge: 'Em breve',
  },
  {
    id: 'profile',
    label: 'Perfil',
    mobileVisible: true,
    badge: 'Em breve',
  },
]
