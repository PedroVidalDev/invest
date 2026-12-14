'use client'

import { useCallback, useEffect, useMemo, useState } from 'react'
import { getTheme, saveTheme, type ThemeMode } from '@/storage/theme'
import { ThemeContext } from './index'
import type { ThemeProviderProps } from './types'

const applyThemeAttribute = (theme: ThemeMode): void => {
  if (typeof document === 'undefined') return
  document.documentElement.setAttribute('data-theme', theme)
}

export const ThemeProvider = ({ children }: ThemeProviderProps) => {
  const [theme, setThemeState] = useState<ThemeMode>('dark')

  useEffect(() => {
    const stored = getTheme()
    applyThemeAttribute(stored)

    if (stored !== 'dark') {
      const frame = window.requestAnimationFrame(() => {
        setThemeState(stored)
      })
      return () => window.cancelAnimationFrame(frame)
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
