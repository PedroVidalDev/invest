import type { ReactNode } from 'react'
import type { ThemeMode, ThemePreference } from '@/storage/theme'

export interface ThemeContextValue {
  theme: ThemeMode
  preference: ThemePreference
  toggleTheme: () => void
  setTheme: (theme: ThemeMode) => void
  setPreference: (preference: ThemePreference) => void
}

export interface ThemeProviderProps {
  children: ReactNode
}
