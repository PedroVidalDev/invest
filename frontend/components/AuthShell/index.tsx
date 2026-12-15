import Link from 'next/link'
import { BrandLogo } from '@/components/BrandLogo'
import { ThemeToggle } from '@/components/ThemeToggle'
import { PortfolioPreview } from './components/PortfolioPreview'
import { AUTH_TABS } from './consts'
import type { AuthShellProps } from './types'

export const AuthShell = ({
  activeTab,
  title,
  subtitle,
  showTabSwitcher = true,
  children,
  footer,
}: AuthShellProps) => (
  <div className='bg-invest-canvas min-h-dvh w-full'>
    <div className='grid min-h-dvh w-full grid-cols-1 lg:grid-cols-12'>
      {/* Left Brand & Portfolio Showcase Panel (Desktop only) */}
      <aside className='bg-invest-hero relative hidden overflow-hidden border-r border-white/10 p-10 lg:col-span-6 lg:flex xl:p-14'>
        <div className='relative z-10 mx-auto flex h-full w-full max-w-xl flex-col justify-between'>
          <div className='flex items-center justify-between'>
            <BrandLogo inverted />
            <span className='rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[11px] font-medium text-white/80'>
              Gestão patrimonial inteligente
            </span>
          </div>

          <div className='my-8 flex flex-col gap-6'>
            <div className='max-w-md'>
              <h1 className='text-3xl leading-tight font-bold tracking-tight text-white xl:text-4xl'>
                Seu futuro financeiro começa agora.
              </h1>
              <p className='mt-2.5 text-sm leading-relaxed text-white/70'>
                Centralize seus investimentos, acompanhe a rentabilidade em
                tempo real e receba alertas de preço no momento certo.
              </p>
            </div>

            <PortfolioPreview />
          </div>

          <p className='text-xs text-white/45'>
            © {new Date().getFullYear()} Invest. Plataforma segura para
            acompanhar sua evolução financeira.
          </p>
        </div>
      </aside>

      {/* Authentication Form Panel (Centered on Mobile, Right Half on Desktop) */}
      <main className='flex min-h-dvh flex-col justify-between px-4 py-5 sm:px-8 sm:py-8 lg:col-span-6 lg:px-12 lg:py-10'>
        <header className='flex items-center justify-end'>
          <ThemeToggle />
        </header>

        <div className='mx-auto flex w-full max-w-md flex-1 flex-col items-center justify-center py-6 sm:py-8'>
          <div className='mb-6 flex flex-col items-center text-center lg:hidden'>
            <BrandLogo size='md' />
            <p className='text-muted mt-2 text-xs'>
              Seu futuro financeiro começa agora.
            </p>
          </div>

          <div className='bg-surface/95 border-border-subtle shadow-invest-card w-full rounded-2xl border p-5 backdrop-blur-xl sm:rounded-3xl sm:p-8'>
            {showTabSwitcher && (
              <nav
                aria-label='Alternar entre entrar e criar conta'
                className='bg-surface-elevated border-border-subtle mb-6 grid grid-cols-2 rounded-full border p-1'
              >
                {AUTH_TABS.map((tab) => {
                  const isActive = tab.id === activeTab
                  return (
                    <Link
                      key={tab.id}
                      href={tab.href}
                      aria-current={isActive ? 'page' : undefined}
                      className={[
                        'rounded-full py-2.5 text-center text-xs font-semibold transition-all duration-150 sm:py-2',
                        isActive
                          ? 'bg-primary text-white shadow-sm shadow-primary/30'
                          : 'text-muted hover:text-foreground',
                      ].join(' ')}
                    >
                      {tab.label}
                    </Link>
                  )
                })}
              </nav>
            )}

            <div className='mb-5 sm:mb-6'>
              <h2 className='text-foreground text-xl font-bold tracking-tight sm:text-2xl'>
                {title}
              </h2>
              <p className='text-muted mt-1.5 text-sm leading-relaxed'>
                {subtitle}
              </p>
            </div>

            {children}

            {footer && (
              <div className='border-border-subtle mt-6 border-t pt-5 text-center text-xs'>
                {footer}
              </div>
            )}
          </div>
        </div>

        <footer className='text-subtle text-center text-[11px] lg:text-right'>
          Conexão protegida · Autenticação JWT
        </footer>
      </main>
    </div>
  </div>
)
