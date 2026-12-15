import type { AppNavId, AppNavItem } from '../../types'

export interface VerticalNavProps {
  items: AppNavItem[]
  activeNav: AppNavId
  onOpenInvestmentsModal: () => void
}
