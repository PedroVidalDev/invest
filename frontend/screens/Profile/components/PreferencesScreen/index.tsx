'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { AppShell } from '@/components/AppShell'
import { useLanguageContext } from '@/contexts/LanguageContext'
import { useThemeContext } from '@/contexts/ThemeContext'
import type { AppLanguage } from '@/storage/language'
import {
  CRYPTO_CONVERSION_CURRENCIES,
  getCryptoConversionCurrency,
  saveCryptoConversionCurrency,
  type CryptoConversionCurrency,
} from '@/storage/preferences'
import type { ThemePreference } from '@/storage/theme'

const THEME_PREFERENCES: ThemePreference[] = ['dark', 'light', 'system']

const LANGUAGE_CHOICES: Array<{
  code: AppLanguage
  shortKey: 'ptShort' | 'enShort'
  fullKey: 'ptFull' | 'enFull'
}> = [
  { code: 'pt-BR', shortKey: 'ptShort', fullKey: 'ptFull' },
  { code: 'en-US', shortKey: 'enShort', fullKey: 'enFull' },
]

const renderThemeIcon = (mode: ThemePreference) => {
  switch (mode) {
    case 'dark':
      return (
        <svg
          viewBox='0 0 24 24'
          fill='none'
          className='h-5 w-5'
          stroke='currentColor'
          strokeWidth='1.9'
          aria-hidden='true'
        >
          <path
            strokeLinecap='round'
            strokeLinejoin='round'
            d='M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z'
          />
        </svg>
      )
    case 'light':
      return (
        <svg
          viewBox='0 0 24 24'
          fill='none'
          className='h-5 w-5'
          stroke='currentColor'
          strokeWidth='1.9'
          aria-hidden='true'
        >
          <circle cx='12' cy='12' r='4' />
          <path
            strokeLinecap='round'
            d='M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32l1.41 1.41M2 12h2m16 0h2M4.93 19.07l1.41-1.41m11.32-11.32l1.41-1.41'
          />
        </svg>
      )
    case 'system':
      return (
        <svg
          viewBox='0 0 24 24'
          fill='none'
          className='h-5 w-5'
          stroke='currentColor'
          strokeWidth='1.9'
          aria-hidden='true'
        >
          <rect x='3' y='4' width='18' height='12' rx='2' />
          <path strokeLinecap='round' d='M8 20h8M12 16v4' />
        </svg>
      )
  }
}

export const PreferencesScreen = () => {
  const { preference, setPreference } = useThemeContext()
  const { language, setLanguage, t } = useLanguageContext()
  const [cryptoCurrency, setCryptoCurrency] =
    useState<CryptoConversionCurrency>('USDT')

  useEffect(() => {
    const stored = getCryptoConversionCurrency()
    if (stored === 'USDT') return

    const frame = window.requestAnimationFrame(() => {
      setCryptoCurrency(stored)
    })
    return () => window.cancelAnimationFrame(frame)
  }, [])

  const handleSelectCryptoCurrency = (currency: CryptoConversionCurrency) => {
    setCryptoCurrency(currency)
    saveCryptoConversionCurrency(currency)
  }

  return (
    <AppShell
      activeNav='profile'
      title={t.preferences.title}
      subtitle={t.preferences.subtitle}
    >
      <div>
        <Link
          href='/profile'
          className='text-muted hover:text-foreground inline-flex items-center gap-2 text-xs font-semibold transition-colors'
        >
          <svg
            viewBox='0 0 24 24'
            fill='none'
            className='h-4 w-4'
            stroke='currentColor'
            strokeWidth='2'
            aria-hidden='true'
          >
            <path
              strokeLinecap='round'
              strokeLinejoin='round'
              d='M15 6l-6 6 6 6'
            />
          </svg>
          <span>{t.preferences.backToProfile}</span>
        </Link>
      </div>

      {/* Theme Section */}
      <section className='bg-surface/95 border-border-subtle shadow-invest-card rounded-3xl border p-5 backdrop-blur-xl sm:p-6'>
        <div className='mb-4'>
          <h2 className='text-foreground text-base font-bold tracking-tight'>
            {t.preferences.themeSectionTitle}
          </h2>
          <p className='text-muted mt-1 text-xs'>
            {t.preferences.themeSectionSubtitle}
          </p>
        </div>

        <div className='grid grid-cols-1 gap-3 md:grid-cols-3'>
          {THEME_PREFERENCES.map((mode) => {
            const isSelected = preference === mode
            const copy = t.preferences.themeOptions[mode]

            return (
              <button
                key={mode}
                type='button'
                onClick={() => setPreference(mode)}
                aria-pressed={isSelected}
                className={[
                  'flex cursor-pointer flex-col gap-3 rounded-2xl border p-4 text-left transition-all duration-150',
                  isSelected
                    ? 'bg-primary/12 border-primary ring-primary/25 ring-2'
                    : 'bg-surface-elevated/60 border-border-subtle hover:border-primary/50',
                ].join(' ')}
              >
                <div className='flex items-center justify-between'>
                  <span
                    className={[
                      'inline-flex h-10 w-10 items-center justify-center rounded-xl border',
                      isSelected
                        ? 'bg-primary border-primary text-white'
                        : 'bg-surface text-muted border-border-subtle',
                    ].join(' ')}
                  >
                    {renderThemeIcon(mode)}
                  </span>

                  <span
                    className={[
                      'h-4 w-4 rounded-full border-2 transition-colors',
                      isSelected
                        ? 'border-primary bg-primary'
                        : 'border-border-subtle bg-transparent',
                    ].join(' ')}
                    aria-hidden='true'
                  />
                </div>

                <div>
                  <p className='text-foreground text-sm font-semibold'>
                    {copy.title}
                  </p>
                  <p className='text-muted mt-0.5 text-xs leading-relaxed'>
                    {copy.description}
                  </p>
                </div>
              </button>
            )
          })}
        </div>
      </section>

      {/* Language Section */}
      <section className='bg-surface/95 border-border-subtle shadow-invest-card rounded-3xl border p-5 backdrop-blur-xl sm:p-6'>
        <div className='mb-4'>
          <h2 className='text-foreground text-base font-bold tracking-tight'>
            {t.preferences.languageSectionTitle}
          </h2>
          <p className='text-muted mt-1 text-xs'>
            {t.preferences.languageSectionSubtitle}
          </p>
        </div>

        <div className='grid grid-cols-1 gap-3 sm:grid-cols-2'>
          {LANGUAGE_CHOICES.map((choice) => {
            const isSelected = language === choice.code

            return (
              <button
                key={choice.code}
                type='button'
                onClick={() => setLanguage(choice.code)}
                aria-pressed={isSelected}
                className={[
                  'flex cursor-pointer items-center justify-between gap-4 rounded-2xl border p-4 text-left transition-all duration-150',
                  isSelected
                    ? 'bg-primary/12 border-primary ring-primary/25 ring-2'
                    : 'bg-surface-elevated/60 border-border-subtle hover:border-primary/50',
                ].join(' ')}
              >
                <div className='flex items-center gap-3.5'>
                  <span
                    className={[
                      'inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border text-xs font-bold',
                      isSelected
                        ? 'bg-primary border-primary text-white'
                        : 'bg-surface border-border-subtle text-muted',
                    ].join(' ')}
                  >
                    {t.language[choice.shortKey]}
                  </span>
                  <div>
                    <p className='text-foreground text-sm font-semibold'>
                      {t.language[choice.fullKey]}
                    </p>
                    <p className='text-muted text-xs'>{choice.code}</p>
                  </div>
                </div>

                <span
                  className={[
                    'h-4 w-4 shrink-0 rounded-full border-2 transition-colors',
                    isSelected
                      ? 'border-primary bg-primary'
                      : 'border-border-subtle bg-transparent',
                  ].join(' ')}
                  aria-hidden='true'
                />
              </button>
            )
          })}
        </div>
      </section>

      {/* Default Crypto Conversion Currency Section */}
      <section className='bg-surface/95 border-border-subtle shadow-invest-card rounded-3xl border p-5 backdrop-blur-xl sm:p-6'>
        <div className='mb-4'>
          <h2 className='text-foreground text-base font-bold tracking-tight'>
            {t.preferences.cryptoCurrencySectionTitle}
          </h2>
          <p className='text-muted mt-1 text-xs leading-relaxed'>
            {t.preferences.cryptoCurrencySectionSubtitle}
          </p>
        </div>

        <div className='grid grid-cols-1 gap-3 sm:grid-cols-2'>
          {CRYPTO_CONVERSION_CURRENCIES.map((currency) => {
            const isSelected = cryptoCurrency === currency
            const copy = t.preferences.cryptoCurrencies[currency]

            return (
              <button
                key={currency}
                type='button'
                onClick={() => handleSelectCryptoCurrency(currency)}
                aria-pressed={isSelected}
                className={[
                  'flex cursor-pointer items-start justify-between gap-3 rounded-2xl border p-4 text-left transition-all duration-150',
                  isSelected
                    ? 'bg-accent-violet/12 border-accent-violet ring-accent-violet/25 ring-2'
                    : 'bg-surface-elevated/60 border-border-subtle hover:border-accent-violet/50',
                ].join(' ')}
              >
                <div className='flex items-start gap-3'>
                  <span
                    className={[
                      'inline-flex h-10 w-12 shrink-0 items-center justify-center rounded-xl border text-xs font-bold',
                      isSelected
                        ? 'bg-accent-violet border-accent-violet text-white'
                        : 'bg-surface border-border-subtle text-muted',
                    ].join(' ')}
                  >
                    {currency}
                  </span>
                  <div>
                    <p className='text-foreground text-sm font-semibold'>
                      {copy.name}
                    </p>
                    <p className='text-muted mt-0.5 text-xs leading-snug'>
                      {copy.description}
                    </p>
                  </div>
                </div>

                <span
                  className={[
                    'mt-1 h-4 w-4 shrink-0 rounded-full border-2 transition-colors',
                    isSelected
                      ? 'border-accent-violet bg-accent-violet'
                      : 'border-border-subtle bg-transparent',
                  ].join(' ')}
                  aria-hidden='true'
                />
              </button>
            )
          })}
        </div>

        <p className='text-subtle mt-4 text-xs'>
          {t.preferences.savedLocallyHint}
        </p>
      </section>
    </AppShell>
  )
}
