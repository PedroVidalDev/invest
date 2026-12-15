'use client'

import { useState } from 'react'
import { BrandLogo } from '@/components/BrandLogo'
import { InvestmentsModal } from './components/InvestmentsModal'
import { MobileBottomNav } from './components/MobileBottomNav'
import { VerticalNav } from './components/VerticalNav'
import { APP_NAV_ITEMS } from './consts'
import type { AppShellProps } from './types'

export const AppShell = ({
  activeNav,
  title,
  subtitle,
  headerAction,
  children,
}: AppShellProps) => {
  const [isInvestmentsOpen, setIsInvestmentsOpen] = useState(false)

  return (
    <div className='bg-invest-canvas flex min-h-dvh w-full'>
      <VerticalNav
        items={APP_NAV_ITEMS}
        activeNav={activeNav}
        onOpenInvestmentsModal={() => setIsInvestmentsOpen(true)}
      />

      <div className='flex min-w-0 flex-1 flex-col pb-20 lg:pb-0'>
        {/* Mobile Top Bar (clean brand bar — theme & language moved to Profile > Preferences) */}
        <div className='border-border-subtle/70 bg-surface/80 sticky top-0 z-20 flex items-center justify-between border-b px-4 py-3 backdrop-blur-xl lg:hidden'>
          <BrandLogo size='sm' />
        </div>

        {/* Main Content Workspace */}
        <main className='mx-auto flex w-full max-w-7xl flex-1 flex-col gap-6 px-4 py-6 sm:px-6 lg:px-8 lg:py-8'>
          <header className='flex flex-wrap items-end justify-between gap-4'>
            <div>
              <h1 className='text-foreground text-2xl font-bold tracking-tight sm:text-3xl'>
                {title}
              </h1>
              {subtitle && (
                <p className='text-muted mt-1 text-sm'>{subtitle}</p>
              )}
            </div>

            {headerAction && (
              <div className='flex items-center gap-2.5'>{headerAction}</div>
            )}
          </header>

          {children}
        </main>
      </div>

      <MobileBottomNav
        items={APP_NAV_ITEMS}
        activeNav={activeNav}
        onOpenInvestmentsModal={() => setIsInvestmentsOpen(true)}
      />

      <InvestmentsModal
        isOpen={isInvestmentsOpen}
        onClose={() => setIsInvestmentsOpen(false)}
      />
    </div>
  )
}
