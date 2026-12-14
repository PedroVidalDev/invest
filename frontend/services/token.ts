import { apiRequest } from '@/services/client'

export type TokenServiceType = 'VERIFY' | 'RECOVERY'

export interface TokenResponse {
  id: string
  userId: string
  service: TokenServiceType
  expiresAt: string
  createdAt: string
}

export interface ConfirmRecoveryPayload {
  email: string
  code: string
  newPassword: string
}

export const createVerificationToken = (): Promise<TokenResponse> =>
  apiRequest<TokenResponse>('/token', {
    method: 'POST',
    body: { service: 'VERIFY' as TokenServiceType },
  })

export const verifyAccountToken = (code: string): Promise<void> =>
  apiRequest<void>('/token/verify', {
    method: 'POST',
    body: { service: 'VERIFY' as TokenServiceType, code },
  })

export const requestPasswordRecovery = (email: string): Promise<void> =>
  apiRequest<void>('/token/recovery', {
    method: 'POST',
    body: { email },
    skipAuth: true,
  })

export const confirmPasswordRecovery = (
  payload: ConfirmRecoveryPayload,
): Promise<void> =>
  apiRequest<void>('/token/recovery/confirm', {
    method: 'POST',
    body: payload,
    skipAuth: true,
  })
