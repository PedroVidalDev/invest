import type { AppLanguage } from '@/storage/language'
import { enUS } from './locales/enUS'
import { ptBR } from './locales/ptBR'
import type { TranslationDictionary } from './types'

export const TRANSLATIONS: Record<AppLanguage, TranslationDictionary> = {
  'pt-BR': ptBR,
  'en-US': enUS,
}

export const formatMessage = (
  template: string,
  params: Record<string, string | number>,
): string =>
  Object.entries(params).reduce(
    (result, [key, value]) => result.replaceAll(`{${key}}`, String(value)),
    template,
  )
