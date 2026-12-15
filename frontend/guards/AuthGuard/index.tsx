'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useAuthContext } from '@/contexts/AuthContext'
import { useLanguageContext } from '@/contexts/LanguageContext'
import type { AuthGuardProps } from './types'

export const AuthGuard = ({ children }: AuthGuardProps) => {
  const router = useRouter()
  const { isAuthenticated, isLoading } = useAuthContext()
  const { t } = useLanguageContext()

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.replace('/login')
    }
  }, [isAuthenticated, isLoading, router])

  if (isLoading || !isAuthenticated) {
    return (
      <div className='bg-invest-canvas flex min-h-screen items-center justify-center'>
        <div
          className='border-primary/30 border-t-primary h-10 w-10 animate-spin rounded-full border-2'
          aria-label={t.common.loadingSession}
        />
      </div>
    )
  }

  return <>{children}</>
}
