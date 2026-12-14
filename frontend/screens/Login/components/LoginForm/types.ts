import type { LoginFieldErrors, LoginFormValues } from '../../types'

export interface LoginFormProps {
  values: LoginFormValues
  fieldErrors: LoginFieldErrors
  error: string | null
  successMessage: string | null
  isSubmitting: boolean
  onChange: (field: keyof LoginFormValues, value: string) => void
  onSubmit: () => void
  onForgotPassword: () => void
}
