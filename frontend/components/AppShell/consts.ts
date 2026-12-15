import type { AppNavItem } from './types'

export const APP_NAV_ITEMS: AppNavItem[] = [
  {
    id: 'dashboard',
    href: '/dashboard',
    mobileVisible: true,
  },
  {
    id: 'investments',
    mobileVisible: true,
    comingSoon: true,
  },
  {
    id: 'portfolio',
    mobileVisible: true,
    comingSoon: true,
  },
  {
    id: 'operations',
    comingSoon: true,
  },
  {
    id: 'alerts',
    comingSoon: true,
  },
  {
    id: 'profile',
    mobileVisible: true,
    comingSoon: true,
  },
]
