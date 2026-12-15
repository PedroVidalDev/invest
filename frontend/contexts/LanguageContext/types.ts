import type { ReactNode } from 'react'
import type { TranslationDictionary } from '@/i18n/types'
import type { AppLanguage } from '@/storage/language'

export interface LanguageContextValue {
  language: AppLanguage
  setLanguage: (language: AppLanguage) => void
  toggleLanguage: () => void
  t: TranslationDictionary
}

export interface LanguageProviderProps {
  children: ReactNode
}
