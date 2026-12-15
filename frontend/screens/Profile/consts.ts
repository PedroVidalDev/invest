import type { ProfileOptionItem } from './types'

export const PROFILE_OPTIONS: ProfileOptionItem[] = [
  {
    key: 'preferences',
    href: '/profile/preferences',
    iconBgClass: 'bg-primary/15 text-primary border-primary/30',
  },
  {
    key: 'personalData',
    iconBgClass:
      'bg-accent-emerald/15 text-accent-emerald border-accent-emerald/25',
  },
  {
    key: 'security',
    iconBgClass: 'bg-warning/15 text-warning-highlight border-warning/25',
  },
  {
    key: 'integrations',
    iconBgClass:
      'bg-accent-violet/15 text-accent-violet border-accent-violet/25',
  },
  {
    key: 'notifications',
    iconBgClass: 'bg-primary/15 text-primary border-primary/25',
  },
  {
    key: 'privacy',
    iconBgClass:
      'bg-accent-emerald/15 text-accent-emerald border-accent-emerald/25',
  },
]
