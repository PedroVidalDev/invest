const THEME_STORAGE_KEY = 'invest@theme'

export type ThemeMode = 'dark' | 'light'

const isBrowser = (): boolean => typeof window !== 'undefined'

export const saveTheme = (theme: ThemeMode): void => {
  if (!isBrowser()) return
  window.localStorage.setItem(THEME_STORAGE_KEY, theme)
}

export const getTheme = (): ThemeMode => {
  if (!isBrowser()) return 'dark'
  const stored = window.localStorage.getItem(THEME_STORAGE_KEY)
  return stored === 'light' ? 'light' : 'dark'
}
