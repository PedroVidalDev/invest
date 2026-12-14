import type { ReactNode } from 'react'
import type { LoginPayload } from '@/services/auth'
import type { UserProfile } from '@/services/user'

export interface AuthContextValue {
  user: UserProfile | null
  token: string | null
  isAuthenticated: boolean
  isLoading: boolean
  signIn: (payload: LoginPayload) => Promise<UserProfile>
  refreshUser: () => Promise<UserProfile | null>
  signOut: () => void
}

export interface AuthProviderProps {
  children: ReactNode
}
