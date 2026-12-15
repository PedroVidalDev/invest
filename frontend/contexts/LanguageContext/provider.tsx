'use client'

import { useCallback, useEffect, useMemo, useState } from 'react'
import { TRANSLATIONS } from '@/i18n'
import { getLanguage, saveLanguage, type AppLanguage } from '@/storage/language'
import { LanguageContext } from './index'
import type { LanguageProviderProps } from './types'

const applyDocumentLanguage = (language: AppLanguage): void => {
  if (typeof document === 'undefined') return
  document.documentElement.setAttribute('lang', language)
}

export const LanguageProvider = ({ children }: LanguageProviderProps) => {
  const [language, setLanguageState] = useState<AppLanguage>('pt-BR')

  useEffect(() => {
    const resolved = getLanguage()
    applyDocumentLanguage(resolved)

    if (resolved !== 'pt-BR') {
      const frame = window.requestAnimationFrame(() => {
        setLanguageState(resolved)
      })
      return () => window.cancelAnimationFrame(frame)
    }
  }, [])

  const setLanguage = useCallback((nextLanguage: AppLanguage) => {
    setLanguageState(nextLanguage)
    saveLanguage(nextLanguage)
    applyDocumentLanguage(nextLanguage)
  }, [])

  const toggleLanguage = useCallback(() => {
    setLanguageState((current) => {
      const next: AppLanguage = current === 'pt-BR' ? 'en-US' : 'pt-BR'
      saveLanguage(next)
      applyDocumentLanguage(next)
      return next
    })
  }, [])

  const value = useMemo(
    () => ({
      language,
      setLanguage,
      toggleLanguage,
      t: TRANSLATIONS[language],
    }),
    [language, setLanguage, toggleLanguage],
  )

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  )
}
