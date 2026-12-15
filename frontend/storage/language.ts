const LANGUAGE_STORAGE_KEY = 'invest@language'

export type AppLanguage = 'pt-BR' | 'en-US'

const isBrowser = (): boolean => typeof window !== 'undefined'

export const saveLanguage = (language: AppLanguage): void => {
  if (!isBrowser()) return
  window.localStorage.setItem(LANGUAGE_STORAGE_KEY, language)
}

export const getStoredLanguage = (): AppLanguage | null => {
  if (!isBrowser()) return null
  const stored = window.localStorage.getItem(LANGUAGE_STORAGE_KEY)
  if (stored === 'pt-BR' || stored === 'en-US') {
    return stored
  }
  return null
}

export const getBrowserLanguage = (): AppLanguage => {
  if (!isBrowser() || typeof navigator === 'undefined') {
    return 'pt-BR'
  }
  const browserLang = navigator.language?.toLowerCase() ?? ''
  return browserLang.startsWith('en') ? 'en-US' : 'pt-BR'
}

export const getLanguage = (): AppLanguage =>
  getStoredLanguage() ?? getBrowserLanguage()
