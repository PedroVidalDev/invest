'use client'

import { useRouter } from 'next/navigation'
import { BrandLogo } from '@/components/BrandLogo'
import { Button } from '@/components/Button'
import { ThemeToggle } from '@/components/ThemeToggle'
import { useAuthContext } from '@/contexts/AuthContext'

export const Dashboard = () => {
  const router = useRouter()
  const { user, signOut } = useAuthContext()

  const firstName = user?.name.trim().split(' ')[0] || 'Investidor'

  const handleSignOut = () => {
    signOut()
    router.replace('/login')
  }

  return (
    <div className='bg-invest-canvas min-h-screen'>
      <header className='border-border-subtle/70 bg-surface/70 border-b backdrop-blur-xl'>
        <div className='mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-8'>
          <BrandLogo size='sm' />
          <div className='flex items-center gap-3'>
            <ThemeToggle />
            <Button variant='secondary' size='md' onClick={handleSignOut}>
              Sair
            </Button>
          </div>
        </div>
      </header>

      <main className='mx-auto max-w-6xl px-4 py-10 sm:px-8'>
        <section className='bg-surface/90 border-border-subtle shadow-invest-card rounded-3xl border p-6 backdrop-blur-xl sm:p-8'>
          <div className='flex flex-wrap items-start justify-between gap-4'>
            <div>
              <h1 className='text-foreground text-2xl font-bold tracking-tight sm:text-3xl'>
                Olá, {firstName}
              </h1>
              <p className='text-muted mt-1 text-sm'>
                Seu futuro financeiro começa agora.
              </p>
            </div>

            <span
              className={[
                'inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold',
                user?.verifiedAt
                  ? 'bg-success-surface border-success-highlight/35 text-success-text'
                  : 'bg-warning-bg/20 border-warning/40 text-warning-highlight',
              ].join(' ')}
            >
              {user?.verifiedAt ? 'E-mail verificado' : 'Verificação pendente'}
            </span>
          </div>

          <p className='text-muted mt-6 text-sm leading-relaxed'>
            Você está autenticado como{' '}
            <span className='text-foreground font-medium'>{user?.email}</span>.
            Os módulos de carteira, operações e alertas serão integrados aqui
            nas próximas etapas.
          </p>
        </section>
      </main>
    </div>
  )
}
