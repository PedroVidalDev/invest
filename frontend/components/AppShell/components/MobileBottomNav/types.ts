import type { AppNavId, AppNavItem } from '../../types'

export interface MobileBottomNavProps {
  items: AppNavItem[]
  activeNav: AppNavId
  onOpenInvestmentsModal: () => void
}
