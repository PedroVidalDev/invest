import type { RegisterFieldErrors, RegisterFormValues } from '../../types'

export interface RegisterFormProps {
  values: RegisterFormValues
  fieldErrors: RegisterFieldErrors
  error: string | null
  isSubmitting: boolean
  onChange: (field: keyof RegisterFormValues, value: string) => void
  onSubmit: () => void
}
