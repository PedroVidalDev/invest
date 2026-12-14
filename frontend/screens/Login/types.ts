export type LoginStep = 'credentials' | 'verify' | 'recovery'

export interface LoginFormValues {
  email: string
  password: string
}

export interface LoginFieldErrors {
  email?: string
  password?: string
}

export interface RecoveryFormValues {
  email: string
  code: string
  newPassword: string
  confirmPassword: string
}

export interface RecoveryFieldErrors {
  email?: string
  code?: string
  newPassword?: string
  confirmPassword?: string
}
