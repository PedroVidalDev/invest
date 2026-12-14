'use client'

import { createContext, useContext } from 'react'
import type { AuthContextValue } from './types'

export const AuthContext = createContext<AuthContextValue | undefined>(
  undefined,
)

export const useAuthContext = (): AuthContextValue => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuthContext must be used within an AuthProvider')
  }
  return context
}
