import type { RecoveryFieldErrors, RecoveryFormValues } from '../../types'

export interface PasswordRecoveryFormProps {
  values: RecoveryFormValues
  fieldErrors: RecoveryFieldErrors
  codeSent: boolean
  isSubmitting: boolean
  error: string | null
  successMessage: string | null
  onChange: (field: keyof RecoveryFormValues, value: string) => void
  onRequestCode: () => void
  onConfirmReset: () => void
  onBackToLogin: () => void
}
