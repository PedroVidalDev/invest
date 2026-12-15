'use client'

import { createContext, useContext } from 'react'
import type { LanguageContextValue } from './types'

export const LanguageContext = createContext<LanguageContextValue | undefined>(
  undefined,
)

export const useLanguageContext = (): LanguageContextValue => {
  const context = useContext(LanguageContext)
  if (!context) {
    throw new Error('useLanguageContext must be used within a LanguageProvider')
  }
  return context
}
