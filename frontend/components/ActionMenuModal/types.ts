export type ActionMenuIcon = 'edit' | 'sell' | 'delete'
export type ActionMenuTone = 'primary' | 'emerald' | 'danger'

export interface ActionMenuItem {
  id: string
  label: string
  description: string
  icon: ActionMenuIcon
  tone: ActionMenuTone
  onSelect: () => void
}

export interface ActionMenuModalProps {
  isOpen: boolean
  title: string
  subtitle: string
  closeAriaLabel: string
  actions: ActionMenuItem[]
  onClose: () => void
}
