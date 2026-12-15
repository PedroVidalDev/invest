'use client'

import { useLanguageContext } from '@/contexts/LanguageContext'
import type { AppLanguage } from '@/storage/language'

const LANGUAGE_OPTIONS: Array<{
  code: AppLanguage
  shortKey: 'ptShort' | 'enShort'
  fullKey: 'ptFull' | 'enFull'
}> = [
  { code: 'pt-BR', shortKey: 'ptShort', fullKey: 'ptFull' },
  { code: 'en-US', shortKey: 'enShort', fullKey: 'enFull' },
]

export const LanguageToggle = () => {
  const { language, setLanguage, t } = useLanguageContext()

  return (
    <div
      role='group'
      aria-label={t.language.switchAriaLabel}
      className='bg-surface-elevated/80 border-border-subtle inline-flex items-center rounded-full border p-0.5'
    >
      {LANGUAGE_OPTIONS.map((option) => {
        const isActive = language === option.code
        return (
          <button
            key={option.code}
            type='button'
            onClick={() => setLanguage(option.code)}
            aria-pressed={isActive}
            title={t.language[option.fullKey]}
            className={[
              'cursor-pointer rounded-full px-2.5 py-1 text-[11px] font-semibold transition-all duration-150',
              isActive
                ? 'bg-primary text-white shadow-sm shadow-primary/30'
                : 'text-muted hover:text-foreground',
            ].join(' ')}
          >
            {t.language[option.shortKey]}
          </button>
        )
      })}
    </div>
  )
}
