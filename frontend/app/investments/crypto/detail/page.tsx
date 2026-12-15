import { Suspense } from 'react'
import { CryptoDetail } from '@/screens/Crypto/components/CryptoDetail'

export default function CryptoDetailPage() {
  return (
    <Suspense fallback={<div className='bg-invest-canvas min-h-dvh' />}>
      <CryptoDetail />
    </Suspense>
  )
}
