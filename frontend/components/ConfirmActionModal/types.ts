export type ConfirmModalTone = 'emerald' | 'danger'

export interface ConfirmActionModalProps {
  isOpen: boolean
  title: string
  description: string
  confirmLabel: string
  cancelLabel: string
  closeAriaLabel: string
  tone: ConfirmModalTone
  onConfirm: () => void
  onClose: () => void
}
