'use client'

import { useLanguageContext } from '@/contexts/LanguageContext'
import { formatMessage } from '@/i18n'
import {
  PREVIEW_ALLOCATIONS,
  PREVIEW_TIMEFRAME_KEYS,
  PREVIEW_TOTAL_BALANCE,
} from './consts'

export const PortfolioPreview = () => {
  const { language, t } = useLanguageContext()

  const formatCurrency = (value: number) =>
    new Intl.NumberFormat(language, {
      style: 'currency',
      currency: 'BRL',
    }).format(value)

  const formatPercent = (value: number, fractionDigits = 2) =>
    `${new Intl.NumberFormat(language, {
      minimumFractionDigits: fractionDigits,
      maximumFractionDigits: fractionDigits,
    }).format(value)}%`

  return (
    <div className='flex flex-col gap-4'>
      {/* Balance & Area Chart Card */}
      <div className='rounded-3xl border border-white/10 bg-white/[0.06] p-5 backdrop-blur-xl'>
        <div className='flex items-start justify-between gap-4'>
          <div>
            <p className='text-xs font-medium text-white/65'>
              {t.authShell.preview.totalBalance}
            </p>
            <p className='mt-1 text-3xl font-bold tracking-tight text-white tabular-nums'>
              {formatCurrency(PREVIEW_TOTAL_BALANCE)}
            </p>
            <p className='text-accent-emerald mt-1 inline-flex items-center gap-1 text-xs font-medium tabular-nums'>
              <svg
                viewBox='0 0 16 16'
                fill='none'
                className='h-3.5 w-3.5'
                stroke='currentColor'
                strokeWidth='2'
                aria-hidden='true'
              >
                <path
                  strokeLinecap='round'
                  strokeLinejoin='round'
                  d='M3 11.5L12.5 4M6 4h6.5v6.5'
                />
              </svg>
              {t.authShell.preview.monthlyGain}
            </p>
          </div>

          <span className='bg-accent-emerald/15 border-accent-emerald/30 text-accent-emerald inline-flex items-center rounded-full border px-2.5 py-1 text-[11px] font-semibold'>
            {t.authShell.preview.trendingUp}
          </span>
        </div>

        {/* Smooth Emerald Area Chart */}
        <div className='mt-4 h-24 w-full' aria-hidden='true'>
          <svg
            viewBox='0 0 360 96'
            fill='none'
            preserveAspectRatio='none'
            className='h-full w-full'
          >
            <defs>
              <linearGradient id='investAreaFill' x1='0' y1='0' x2='0' y2='1'>
                <stop
                  offset='0%'
                  stopColor='var(--color-accent-emerald)'
                  stopOpacity='0.34'
                />
                <stop
                  offset='100%'
                  stopColor='var(--color-primary)'
                  stopOpacity='0.0'
                />
              </linearGradient>
            </defs>
            <path
              d='M0 84 C 24 80, 38 72, 62 70 C 86 68, 102 64, 128 58 C 154 52, 170 60, 196 46 C 222 32, 238 44, 264 34 C 290 24, 312 18, 332 22 C 344 24, 352 12, 360 8 L 360 96 L 0 96 Z'
              fill='url(#investAreaFill)'
            />
            <path
              d='M0 84 C 24 80, 38 72, 62 70 C 86 68, 102 64, 128 58 C 154 52, 170 60, 196 46 C 222 32, 238 44, 264 34 C 290 24, 312 18, 332 22 C 344 24, 352 12, 360 8'
              stroke='var(--color-accent-emerald)'
              strokeWidth='2.5'
              strokeLinecap='round'
            />
          </svg>
        </div>

        {/* Timeframe Selector Pills */}
        <div className='mt-3 flex items-center justify-between gap-1'>
          {PREVIEW_TIMEFRAME_KEYS.map((period) => {
            const isActive = period === '1M'
            return (
              <span
                key={period}
                className={[
                  'rounded-full px-2.5 py-1 text-[11px] font-medium',
                  isActive
                    ? 'bg-primary text-white shadow-sm shadow-primary/40'
                    : 'text-white/55',
                ].join(' ')}
              >
                {t.dashboard.totalEquity.timeframes[period].label}
              </span>
            )
          })}
        </div>
      </div>

      {/* Asset Breakdown Card */}
      <div className='rounded-3xl border border-white/10 bg-white/[0.05] p-4 backdrop-blur-xl'>
        <div className='mb-3 flex items-center justify-between'>
          <span className='text-xs font-semibold text-white'>
            {t.authShell.preview.myEquity}
          </span>
          <span className='text-[11px] text-white/55'>
            {t.authShell.preview.assetClassesCount}
          </span>
        </div>

        <div className='flex flex-col gap-2.5'>
          {PREVIEW_ALLOCATIONS.map((item) => (
            <div
              key={item.categoryKey}
              className='flex items-center justify-between rounded-xl border border-white/[0.06] bg-white/[0.04] px-3 py-2'
            >
              <div className='flex items-center gap-2.5'>
                <span
                  className={`${item.dotClass} h-2.5 w-2.5 rounded-full`}
                  aria-hidden='true'
                />
                <div>
                  <p className='text-xs font-medium text-white'>
                    {t.authShell.preview.categories[item.categoryKey]}
                  </p>
                  <p className='text-[11px] text-white/55 tabular-nums'>
                    {formatMessage(t.authShell.preview.portfolioShare, {
                      share: formatPercent(item.share, 1),
                    })}
                  </p>
                </div>
              </div>
              <div className='text-right tabular-nums'>
                <p className='text-xs font-semibold text-white'>
                  {formatCurrency(item.amount)}
                </p>
                <p className='text-accent-emerald text-[11px] font-medium'>
                  +{formatPercent(item.change, 2)}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Insight Banner */}
      <div className='border-accent-emerald/25 bg-accent-emerald/10 flex items-center gap-3 rounded-2xl border px-4 py-3'>
        <span
          className='bg-accent-emerald/20 text-accent-emerald inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl'
          aria-hidden='true'
        >
          <svg
            viewBox='0 0 24 24'
            fill='none'
            className='h-4 w-4'
            stroke='currentColor'
            strokeWidth='2'
          >
            <path
              strokeLinecap='round'
              strokeLinejoin='round'
              d='M12 3v2m0 14v2m9-9h-2M5 12H3m15.364 6.364l-1.414-1.414M7.05 7.05L5.636 5.636m12.728 0l-1.414 1.414M7.05 16.95l-1.414 1.414'
            />
          </svg>
        </span>
        <div className='min-w-0'>
          <p className='text-xs font-semibold text-white'>
            {t.authShell.preview.insightTitle}
          </p>
          <p className='text-[11px] leading-snug text-white/70'>
            {t.authShell.preview.insightSubtitle}
          </p>
        </div>
      </div>
    </div>
  )
}
