import type { ReactNode } from 'react'
import type { ThemeMode } from '@/storage/theme'

export interface ThemeContextValue {
  theme: ThemeMode
  toggleTheme: () => void
  setTheme: (theme: ThemeMode) => void
}

export interface ThemeProviderProps {
  children: ReactNode
}
