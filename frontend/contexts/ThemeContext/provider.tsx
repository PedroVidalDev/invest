'use client'

import { useCallback, useEffect, useMemo, useState } from 'react'
import {
  getStoredTheme,
  getTheme,
  saveTheme,
  type ThemeMode,
} from '@/storage/theme'
import { ThemeContext } from './index'
import type { ThemeProviderProps } from './types'

const applyThemeAttribute = (theme: ThemeMode): void => {
  if (typeof document === 'undefined') return
  document.documentElement.setAttribute('data-theme', theme)
}

export const ThemeProvider = ({ children }: ThemeProviderProps) => {
  const [theme, setThemeState] = useState<ThemeMode>('dark')

  useEffect(() => {
    const resolved = getTheme()
    applyThemeAttribute(resolved)

    const frame = window.requestAnimationFrame(() => {
      setThemeState(resolved)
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
    saveTheme(nextTheme)
    applyThemeAttribute(nextTheme)
  }, [])

  const toggleTheme = useCallback(() => {
    setThemeState((current) => {
      const next: ThemeMode = current === 'dark' ? 'light' : 'dark'
      saveTheme(next)
      applyThemeAttribute(next)
      return next
    })
  }, [])

  const value = useMemo(
    () => ({
      theme,
      setTheme,
      toggleTheme,
    }),
    [theme, setTheme, toggleTheme],
  )

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}
