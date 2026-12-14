'use client'

import { createContext, useContext } from 'react'
import type { ThemeContextValue } from './types'

export const ThemeContext = createContext<ThemeContextValue | undefined>(
  undefined,
)

export const useThemeContext = (): ThemeContextValue => {
  const context = useContext(ThemeContext)
  if (!context) {
    throw new Error('useThemeContext must be used within a ThemeProvider')
  }
  return context
}
