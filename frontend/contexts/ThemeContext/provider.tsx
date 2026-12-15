'use client'

import { useCallback, useEffect, useMemo, useState } from 'react'
import {
  clearStoredTheme,
  getStoredTheme,
  getSystemTheme,
  getTheme,
  saveTheme,
  type ThemeMode,
  type ThemePreference,
} from '@/storage/theme'
import { ThemeContext } from './index'
import type { ThemeProviderProps } from './types'

const applyThemeAttribute = (theme: ThemeMode): void => {
  if (typeof document === 'undefined') return
  document.documentElement.setAttribute('data-theme', theme)
}

export const ThemeProvider = ({ children }: ThemeProviderProps) => {
  const [theme, setThemeState] = useState<ThemeMode>('dark')
  const [preference, setPreferenceState] = useState<ThemePreference>('system')

  useEffect(() => {
    const stored = getStoredTheme()
    const resolved = getTheme()
    applyThemeAttribute(resolved)

    const frame = window.requestAnimationFrame(() => {
      setThemeState(resolved)
      setPreferenceState(stored ?? 'system')
    })

    if (typeof window.matchMedia !== 'function') {
      return () => window.cancelAnimationFrame(frame)
    }

    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)')

    const handleSystemThemeChange = (event: MediaQueryListEvent) => {
      if (getStoredTheme() !== null) return
      const next: ThemeMode = event.matches ? 'dark' : 'light'
      applyThemeAttribute(next)
      setThemeState(next)
    }

    mediaQuery.addEventListener('change', handleSystemThemeChange)

    return () => {
      window.cancelAnimationFrame(frame)
      mediaQuery.removeEventListener('change', handleSystemThemeChange)
    }
  }, [])

  const setTheme = useCallback((nextTheme: ThemeMode) => {
    setThemeState(nextTheme)
    setPreferenceState(nextTheme)
    saveTheme(nextTheme)
    applyThemeAttribute(nextTheme)
  }, [])

  const setPreference = useCallback((nextPreference: ThemePreference) => {
    if (nextPreference === 'system') {
      clearStoredTheme()
      const system = getSystemTheme()
      setPreferenceState('system')
      setThemeState(system)
      applyThemeAttribute(system)
      return
    }
    setThemeState(nextPreference)
    setPreferenceState(nextPreference)
    saveTheme(nextPreference)
    applyThemeAttribute(nextPreference)
  }, [])

  const toggleTheme = useCallback(() => {
    setThemeState((current) => {
      const next: ThemeMode = current === 'dark' ? 'light' : 'dark'
      saveTheme(next)
      applyThemeAttribute(next)
      setPreferenceState(next)
      return next
    })
  }, [])

  const value = useMemo(
    () => ({
      theme,
      preference,
      setTheme,
      setPreference,
      toggleTheme,
    }),
    [theme, preference, setTheme, setPreference, toggleTheme],
  )

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}
