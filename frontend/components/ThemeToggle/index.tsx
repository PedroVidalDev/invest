'use client'

import { useLanguageContext } from '@/contexts/LanguageContext'
import { useThemeContext } from '@/contexts/ThemeContext'

export const ThemeToggle = () => {
  const { theme, toggleTheme } = useThemeContext()
  const { t } = useLanguageContext()
  const isDark = theme === 'dark'

  return (
    <button
      type='button'
      onClick={toggleTheme}
      className='bg-surface-elevated/80 border-border-subtle text-muted hover:text-foreground hover:border-primary/50 inline-flex cursor-pointer items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-medium transition-colors'
      aria-label={isDark ? t.theme.switchToLight : t.theme.switchToDark}
    >
      {isDark ? (
        <>
          <svg
            viewBox='0 0 24 24'
            fill='none'
            className='text-warning-highlight h-3.5 w-3.5'
            stroke='currentColor'
            strokeWidth='2'
            aria-hidden='true'
          >
            <circle cx='12' cy='12' r='4' />
            <path
              strokeLinecap='round'
              d='M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32l1.41 1.41M2 12h2m16 0h2M4.93 19.07l1.41-1.41m11.32-11.32l1.41-1.41'
            />
          </svg>
          <span>{t.theme.light}</span>
        </>
      ) : (
        <>
          <svg
            viewBox='0 0 24 24'
            fill='none'
            className='text-primary h-3.5 w-3.5'
            stroke='currentColor'
            strokeWidth='2'
            aria-hidden='true'
          >
            <path
              strokeLinecap='round'
              strokeLinejoin='round'
              d='M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z'
            />
          </svg>
          <span>{t.theme.dark}</span>
        </>
      )}
    </button>
  )
}
