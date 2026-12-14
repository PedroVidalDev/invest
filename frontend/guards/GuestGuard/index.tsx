'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useAuthContext } from '@/contexts/AuthContext'
import type { GuestGuardProps } from './types'

export const GuestGuard = ({ children }: GuestGuardProps) => {
  const router = useRouter()
  const { isAuthenticated, isLoading, user } = useAuthContext()
  const shouldRedirect =
    !isLoading && isAuthenticated && Boolean(user?.verifiedAt)

  useEffect(() => {
    if (shouldRedirect) {
      router.replace('/dashboard')
    }
  }, [shouldRedirect, router])

  if (isLoading || shouldRedirect) {
    return (
      <div className='bg-invest-canvas flex min-h-screen items-center justify-center'>
        <div
          className='border-primary/30 border-t-primary h-10 w-10 animate-spin rounded-full border-2'
          aria-label='Verificando acesso'
        />
      </div>
    )
  }

  return <>{children}</>
}
