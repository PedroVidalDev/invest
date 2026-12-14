export type RegisterStep = 'form' | 'verify'

export interface RegisterFormValues {
  name: string
  email: string
  password: string
  confirmPassword: string
}

export interface RegisterFieldErrors {
  name?: string
  email?: string
  password?: string
  confirmPassword?: string
}
