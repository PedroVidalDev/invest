export interface VerificationCodeFormProps {
  email: string
  isSubmitting: boolean
  isResending: boolean
  cooldownSeconds: number
  error: string | null
  successMessage: string | null
  onSubmit: (code: string) => void
  onResend: () => void
  onSkip?: () => void
  skipLabel?: string
}
