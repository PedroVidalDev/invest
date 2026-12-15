'use client'

import Link from 'next/link'
import { useLanguageContext } from '@/contexts/LanguageContext'
import { NavIcon } from '../NavIcon'
import type { MobileBottomNavProps } from './types'

export const MobileBottomNav = ({ items, activeNav }: MobileBottomNavProps) => {
  const { t } = useLanguageContext()
  const visibleItems = items.filter((item) => item.mobileVisible)

  return (
    <nav
      aria-label={t.nav.mobileAriaLabel}
      className='border-border-subtle bg-surface/95 fixed inset-x-0 bottom-0 z-30 border-t px-2 py-2 backdrop-blur-xl lg:hidden'
    >
      <div className='mx-auto grid max-w-md grid-cols-4 gap-1'>
        {visibleItems.map((item) => {
          const isActive = item.id === activeNav
          const label = t.nav.items[item.id]
          const classes = [
            'flex flex-col items-center justify-center gap-1 rounded-xl py-1.5 text-[11px] font-medium transition-colors',
            isActive ? 'text-primary' : 'text-muted',
          ].join(' ')

          const inner = (
            <>
              <NavIcon id={item.id} className='h-4 w-4' />
              <span>{label}</span>
            </>
          )

          if (item.href) {
            return (
              <Link
                key={item.id}
                href={item.href}
                aria-current={isActive ? 'page' : undefined}
                className={classes}
              >
                {inner}
              </Link>
            )
          }

          return (
            <span key={item.id} aria-disabled='true' className={classes}>
              {inner}
            </span>
          )
        })}
      </div>
    </nav>
  )
}
