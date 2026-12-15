const THEME_STORAGE_KEY = 'invest@theme'

export type ThemeMode = 'dark' | 'light'
export type ThemePreference = ThemeMode | 'system'

const isBrowser = (): boolean => typeof window !== 'undefined'

export const saveTheme = (theme: ThemeMode): void => {
  if (!isBrowser()) return
  window.localStorage.setItem(THEME_STORAGE_KEY, theme)
}

export const clearStoredTheme = (): void => {
  if (!isBrowser()) return
  window.localStorage.removeItem(THEME_STORAGE_KEY)
}

export const getStoredTheme = (): ThemeMode | null => {
  if (!isBrowser()) return null
  const stored = window.localStorage.getItem(THEME_STORAGE_KEY)
  if (stored === 'light' || stored === 'dark') {
    return stored
  }
  return null
}

export const getSystemTheme = (): ThemeMode => {
  if (!isBrowser() || typeof window.matchMedia !== 'function') {
    return 'dark'
  }
  return window.matchMedia('(prefers-color-scheme: light)').matches
    ? 'light'
    : 'dark'
}

export const getTheme = (): ThemeMode => getStoredTheme() ?? getSystemTheme()
