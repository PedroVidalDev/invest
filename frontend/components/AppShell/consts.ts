import type { AppNavItem } from './types'

export const APP_NAV_ITEMS: AppNavItem[] = [
  {
    id: 'dashboard',
    href: '/dashboard',
    mobileVisible: true,
  },
  {
    id: 'investments',
    opensModal: 'investments',
    mobileVisible: true,
  },
  {
    id: 'alerts',
    mobileVisible: true,
    comingSoon: true,
  },
  {
    id: 'operations',
    comingSoon: true,
  },
  {
    id: 'profile',
    href: '/profile',
    mobileVisible: true,
  },
]
