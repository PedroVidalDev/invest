'use client'

import Link from 'next/link'
import { AppShell } from '@/components/AppShell'
import { useLanguageContext } from '@/contexts/LanguageContext'
import { PROFILE_OPTIONS } from './consts'
import type { ProfileOptionKey } from './types'

const renderOptionIcon = (key: ProfileOptionKey) => {
  switch (key) {
    case 'preferences':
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
            d='M4 7h9m4 0h3M13 7a2 2 0 104 0 2 2 0 00-4 0zM4 17h3m4 0h9M7 17a2 2 0 104 0 2 2 0 00-4 0z'
          />
        </svg>
      )
    case 'personalData':
      return (
        <svg
          viewBox='0 0 24 24'
          fill='none'
          className='h-5 w-5'
          stroke='currentColor'
          strokeWidth='1.9'
          aria-hidden='true'
        >
          <circle cx='12' cy='8' r='4' />
          <path strokeLinecap='round' d='M5 20a7 7 0 0114 0' />
        </svg>
      )
    case 'security':
      return (
        <svg
          viewBox='0 0 24 24'
          fill='none'
          className='h-5 w-5'
          stroke='currentColor'
          strokeWidth='1.9'
          aria-hidden='true'
        >
          <rect x='5' y='11' width='14' height='9' rx='2' />
          <path strokeLinecap='round' d='M8 11V8a4 4 0 018 0v3' />
        </svg>
      )
    case 'integrations':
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
            d='M10 14l4-4m-6.5 6.5a3.5 3.5 0 010-5l2-2a3.5 3.5 0 015 0m2 0a3.5 3.5 0 010 5l-2 2a3.5 3.5 0 01-5 0'
          />
        </svg>
      )
    case 'notifications':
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
            d='M15 17H5.5a1.5 1.5 0 01-1.2-2.4L6 12.2V9a6 6 0 1112 0v3.2l1.7 2.4a1.5 1.5 0 01-1.2 2.4H15zm-5 0a2 2 0 004 0'
          />
        </svg>
      )
    case 'privacy':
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
            d='M12 3l7 3v5c0 4.5-3 8.2-7 10-4-1.8-7-5.5-7-10V6l7-3z'
          />
        </svg>
      )
  }
}

export const Profile = () => {
  const { t } = useLanguageContext()

  return (
    <AppShell
      activeNav='profile'
      title={t.profile.title}
      subtitle={t.profile.subtitle}
    >
      {/* Compact User Identity Card */}
      <section className='bg-surface/95 border-border-subtle shadow-invest-card flex flex-wrap items-center justify-between gap-4 rounded-3xl border p-5 backdrop-blur-xl sm:p-6'>
        <div className='flex items-center gap-4'>
          <span className='bg-primary/20 text-primary border-primary/35 inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border text-lg font-bold'>
            NT
          </span>
          <div>
            <h2 className='text-foreground text-lg font-bold tracking-tight'>
              Natan
            </h2>
            <p className='text-muted text-xs'>natan@invest.app</p>
          </div>
        </div>

        <span className='bg-accent-emerald/15 text-accent-emerald border-accent-emerald/25 rounded-full border px-3 py-1 text-xs font-semibold'>
          {t.profile.memberRole}
        </span>
      </section>

      {/* Options: Vertical List on Mobile, Grid on Desktop */}
      <section className='grid grid-cols-1 gap-3.5 md:grid-cols-2 xl:grid-cols-3'>
        {PROFILE_OPTIONS.map((option) => {
          const copy = t.profile.options[option.key]
          const isEnabled = Boolean(option.href)

          const cardInner = (
            <div className='flex h-full flex-col justify-between gap-4'>
              <div className='flex items-start justify-between gap-3'>
                <span
                  className={`${option.iconBgClass} inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border`}
                >
                  {renderOptionIcon(option.key)}
                </span>

                {isEnabled ? (
                  <span className='text-primary inline-flex items-center gap-1 text-xs font-semibold'>
                    <span>{t.profile.openAction}</span>
                    <svg
                      viewBox='0 0 24 24'
                      fill='none'
                      className='h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5'
                      stroke='currentColor'
                      strokeWidth='2'
                      aria-hidden='true'
                    >
                      <path
                        strokeLinecap='round'
                        strokeLinejoin='round'
                        d='M9 6l6 6-6 6'
                      />
                    </svg>
                  </span>
                ) : (
                  <span className='bg-surface-elevated border-border-subtle text-subtle rounded-full border px-2.5 py-0.5 text-[10px] font-medium'>
                    {t.nav.comingSoon}
                  </span>
                )}
              </div>

              <div>
                <h3 className='text-foreground text-sm font-bold'>
                  {copy.title}
                </h3>
                <p className='text-muted mt-1 text-xs leading-relaxed'>
                  {copy.description}
                </p>
              </div>
            </div>
          )

          if (option.href) {
            return (
              <Link
                key={option.key}
                href={option.href}
                className='bg-surface/95 border-border-subtle hover:border-primary/60 shadow-invest-card group rounded-3xl border p-5 backdrop-blur-xl transition-all duration-150 hover:-translate-y-0.5'
              >
                {cardInner}
              </Link>
            )
          }

          return (
            <div
              key={option.key}
              aria-disabled='true'
              className='bg-surface/70 border-border-subtle/70 cursor-default rounded-3xl border p-5 opacity-75 backdrop-blur-xl'
            >
              {cardInner}
            </div>
          )
        })}
      </section>
    </AppShell>
  )
}
