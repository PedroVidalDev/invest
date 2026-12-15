'use client'

import Link from 'next/link'
import { BrandLogo } from '@/components/BrandLogo'
import { LanguageToggle } from '@/components/LanguageToggle'
import { ThemeToggle } from '@/components/ThemeToggle'
import { useLanguageContext } from '@/contexts/LanguageContext'
import { NavIcon } from '../NavIcon'
import type { VerticalNavProps } from './types'

export const VerticalNav = ({ items, activeNav }: VerticalNavProps) => {
  const { t } = useLanguageContext()

  return (
    <aside className='border-border-subtle bg-surface/80 sticky top-0 hidden h-dvh w-64 shrink-0 flex-col justify-between border-r px-4 py-6 backdrop-blur-xl lg:flex'>
      <div className='flex flex-col gap-8'>
        <div className='px-2'>
          <BrandLogo />
        </div>

        <nav
          aria-label={t.nav.primaryAriaLabel}
          className='flex flex-col gap-1.5'
        >
          <span className='text-subtle px-3 pb-1 text-[11px] font-semibold tracking-wider uppercase'>
            {t.nav.menuHeading}
          </span>

          {items.map((item) => {
            const isActive = item.id === activeNav
            const label = t.nav.items[item.id]
            const sharedClasses = [
              'group relative flex items-center justify-between rounded-xl px-3 py-2.5 text-sm font-medium transition-all duration-150',
              isActive
                ? 'bg-primary text-white shadow-md shadow-primary/25'
                : item.href
                  ? 'text-muted hover:bg-surface-elevated hover:text-foreground'
                  : 'text-muted/75 hover:bg-surface-elevated/60 hover:text-foreground cursor-default',
            ].join(' ')

            const content = (
              <>
                <span className='flex items-center gap-3'>
                  <NavIcon
                    id={item.id}
                    className={[
                      'h-4 w-4 transition-colors',
                      isActive
                        ? 'text-white'
                        : 'text-muted group-hover:text-foreground',
                    ].join(' ')}
                  />
                  <span>{label}</span>
                </span>

                {item.comingSoon && !isActive && (
                  <span className='bg-surface-elevated border-border-subtle text-subtle rounded-full border px-2 py-0.5 text-[10px] font-medium'>
                    {t.nav.comingSoon}
                  </span>
                )}
              </>
            )

            if (item.href) {
              return (
                <Link
                  key={item.id}
                  href={item.href}
                  aria-current={isActive ? 'page' : undefined}
                  className={sharedClasses}
                >
                  {content}
                </Link>
              )
            }

            return (
              <div key={item.id} aria-disabled='true' className={sharedClasses}>
                {content}
              </div>
            )
          })}
        </nav>
      </div>

      <div className='flex flex-col gap-3'>
        <div className='bg-surface-elevated/80 border-border-subtle flex items-center justify-between gap-2 rounded-2xl border p-3'>
          <div className='flex min-w-0 items-center gap-2.5'>
            <span className='bg-primary/20 text-primary border-primary/30 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border text-xs font-bold'>
              NT
            </span>
            <div className='min-w-0'>
              <p className='text-foreground truncate text-xs font-semibold'>
                Natan
              </p>
              <p className='text-muted truncate text-[11px]'>
                {t.nav.personalPortfolio}
              </p>
            </div>
          </div>
          <Link
            href='/login'
            className='text-muted hover:text-foreground hover:bg-surface rounded-lg p-1.5 transition-colors'
            aria-label={t.nav.goToLogin}
            title={t.nav.loginTitle}
          >
            <svg
              viewBox='0 0 24 24'
              fill='none'
              className='h-4 w-4'
              stroke='currentColor'
              strokeWidth='1.8'
              aria-hidden='true'
            >
              <path
                strokeLinecap='round'
                strokeLinejoin='round'
                d='M15 12H3m0 0l4-4m-4 4l4 4m4-11h6a2 2 0 012 2v10a2 2 0 01-2 2h-6'
              />
            </svg>
          </Link>
        </div>

        <div className='flex items-center justify-between px-1'>
          <span className='text-subtle text-[11px]'>{t.language.label}</span>
          <LanguageToggle />
        </div>

        <div className='flex items-center justify-between px-1'>
          <span className='text-subtle text-[11px]'>
            {t.theme.appearanceLabel}
          </span>
          <ThemeToggle />
        </div>
      </div>
    </aside>
  )
}
