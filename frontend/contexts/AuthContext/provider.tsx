'use client'

import { useCallback, useEffect, useMemo, useState } from 'react'
import { login, type LoginPayload } from '@/services/auth'
import { getUserById, type UserProfile } from '@/services/user'
import {
  decodeAuthToken,
  getAuthToken,
  removeAuthToken,
  saveAuthToken,
} from '@/storage/authToken'
import { AuthContext } from './index'
import type { AuthProviderProps } from './types'

export const AuthProvider = ({ children }: AuthProviderProps) => {
  const [user, setUser] = useState<UserProfile | null>(null)
  const [token, setToken] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  const clearSession = useCallback(() => {
    removeAuthToken()
    setToken(null)
    setUser(null)
  }, [])

  const loadUserFromToken = useCallback(
    async (accessToken: string): Promise<UserProfile | null> => {
      const decoded = decodeAuthToken(accessToken)
      if (!decoded) {
        clearSession()
        return null
      }

      try {
        const profile = await getUserById(decoded.sub)
        setToken(accessToken)
        setUser(profile)
        return profile
      } catch {
        clearSession()
        return null
      }
    },
    [clearSession],
  )

  useEffect(() => {
    let active = true

    const hydrate = async () => {
      const storedToken = getAuthToken()
      if (!storedToken) {
        if (active) setIsLoading(false)
        return
      }

      const decoded = decodeAuthToken(storedToken)
      if (!decoded) {
        removeAuthToken()
        if (active) setIsLoading(false)
        return
      }

      try {
        const profile = await getUserById(decoded.sub)
        if (active) {
          setToken(storedToken)
          setUser(profile)
        }
      } catch {
        removeAuthToken()
      } finally {
        if (active) setIsLoading(false)
      }
    }

    void hydrate()

    return () => {
      active = false
    }
  }, [])

  const signIn = useCallback(
    async (payload: LoginPayload): Promise<UserProfile> => {
      const { accessToken } = await login(payload)
      saveAuthToken(accessToken)

      const decoded = decodeAuthToken(accessToken)
      if (!decoded) {
        clearSession()
        throw new Error('Token de autenticação inválido.')
      }

      const profile = await getUserById(decoded.sub)
      setToken(accessToken)
      setUser(profile)
      return profile
    },
    [clearSession],
  )

  const refreshUser = useCallback(async (): Promise<UserProfile | null> => {
    const activeToken = getAuthToken()
    if (!activeToken) {
      clearSession()
      return null
    }
    return loadUserFromToken(activeToken)
  }, [clearSession, loadUserFromToken])

  const value = useMemo(
    () => ({
      user,
      token,
      isAuthenticated: Boolean(token && user),
      isLoading,
      signIn,
      refreshUser,
      signOut: clearSession,
    }),
    [user, token, isLoading, signIn, refreshUser, clearSession],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
