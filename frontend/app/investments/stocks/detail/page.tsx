import { Suspense } from 'react'
import { StockDetail } from '@/screens/Stocks/components/StockDetail'

export default function StockDetailPage() {
  return (
    <Suspense fallback={<div className='bg-invest-canvas min-h-dvh' />}>
      <StockDetail />
    </Suspense>
  )
}
