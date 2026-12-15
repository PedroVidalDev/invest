'use client'

import { useLanguageContext } from '@/contexts/LanguageContext'
import {
  buildAreaPath,
  buildLinePath,
  formatCurrencyBRL,
  formatPercentSigned,
} from '../../helpers'
import type { TotalEquityCardProps } from './types'

const MASKED_VALUE = 'R$ •••••••'
const CHART_WIDTH = 360
const CHART_HEIGHT = 104

export const TotalEquityCard = ({
  totalAmount,
  investedAmount,
  profitAmount,
  timeframes,
  activeTimeframe,
  hideValues,
  isBreakdownOpen,
  breakdownPanelId,
  onSelectTimeframe,
  onToggleHideValues,
  onToggleBreakdown,
}: TotalEquityCardProps) => {
  const { language, t } = useLanguageContext()

  const selectedSeries =
    timeframes.find((item) => item.key === activeTimeframe) ?? timeframes[0]
  const selectedTimeframeCopy =
    t.dashboard.totalEquity.timeframes[selectedSeries.key]

  const linePath = buildLinePath(
    selectedSeries.points,
    CHART_WIDTH,
    CHART_HEIGHT,
  )
  const areaPath = buildAreaPath(
    selectedSeries.points,
    CHART_WIDTH,
    CHART_HEIGHT,
  )

  return (
    <section className='bg-surface/95 border-border-subtle shadow-invest-card flex h-full flex-col justify-between rounded-3xl border p-6 backdrop-blur-xl'>
      <div>
        <div className='flex items-start justify-between gap-3'>
          <div>
            <span className='text-muted text-xs font-medium tracking-wide'>
              {t.dashboard.totalEquity.label}
            </span>
            <p className='text-foreground mt-1.5 text-3xl font-bold tracking-tight tabular-nums sm:text-4xl'>
              {hideValues
                ? MASKED_VALUE
                : formatCurrencyBRL(totalAmount, language)}
            </p>
          </div>

          <button
            type='button'
            onClick={onToggleHideValues}
            aria-label={
              hideValues
                ? t.dashboard.totalEquity.showValuesAria
                : t.dashboard.totalEquity.hideValuesAria
            }
            aria-pressed={hideValues}
            className='bg-surface-elevated border-border-subtle text-muted hover:text-foreground hover:border-primary/50 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border transition-colors'
          >
            {hideValues ? (
              <svg
                viewBox='0 0 24 24'
                fill='none'
                className='h-4 w-4'
                stroke='currentColor'
                strokeWidth='1.8'
              >
                <path
                  strokeLinecap='round'
                  strokeLinejoin='round'
                  d='M3 3l18 18M10.58 10.58a2 2 0 102.83 2.83M9.88 5.09A9.77 9.77 0 0112 4.88c5 0 9.27 3.11 10.5 7.12a10.6 10.6 0 01-4.16 5.26M6.61 6.61A10.74 10.74 0 001.5 12c1.23 4.01 5.5 7.12 10.5 7.12a9.9 9.9 0 004.1-.88'
                />
              </svg>
            ) : (
              <svg
                viewBox='0 0 24 24'
                fill='none'
                className='h-4 w-4'
                stroke='currentColor'
                strokeWidth='1.8'
              >
                <path
                  strokeLinecap='round'
                  strokeLinejoin='round'
                  d='M1.5 12C2.73 7.99 7 4.88 12 4.88S21.27 7.99 22.5 12c-1.23 4.01-5.5 7.12-10.5 7.12S2.73 16.01 1.5 12z'
                />
                <circle cx='12' cy='12' r='3' />
              </svg>
            )}
          </button>
        </div>

        <div className='mt-2.5 flex flex-wrap items-center gap-2'>
          <span className='bg-accent-emerald/15 text-accent-emerald border-accent-emerald/25 inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-semibold tabular-nums'>
            <svg
              viewBox='0 0 16 16'
              fill='none'
              className='h-3 w-3'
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
            {hideValues
              ? '•••'
              : `${formatCurrencyBRL(selectedSeries.deltaAmount, language)} (${formatPercentSigned(selectedSeries.deltaPercent, language)})`}
          </span>
          <span className='text-muted text-xs'>
            {selectedTimeframeCopy.period}
          </span>
        </div>

        {/* Performance Area Chart */}
        <div className='mt-5 h-28 w-full' aria-hidden='true'>
          <svg
            viewBox={`0 0 ${CHART_WIDTH} ${CHART_HEIGHT}`}
            fill='none'
            preserveAspectRatio='none'
            className='h-full w-full'
          >
            <defs>
              <linearGradient
                id='dashboardEquityArea'
                x1='0'
                y1='0'
                x2='0'
                y2='1'
              >
                <stop
                  offset='0%'
                  stopColor='var(--color-accent-emerald)'
                  stopOpacity='0.32'
                />
                <stop
                  offset='100%'
                  stopColor='var(--color-primary)'
                  stopOpacity='0.0'
                />
              </linearGradient>
            </defs>
            <path d={areaPath} fill='url(#dashboardEquityArea)' />
            <path
              d={linePath}
              stroke='var(--color-accent-emerald)'
              strokeWidth='2.5'
              strokeLinecap='round'
              strokeLinejoin='round'
            />
          </svg>
        </div>

        {/* Timeframe Selector Pills */}
        <div
          role='tablist'
          aria-label={t.dashboard.totalEquity.periodAriaLabel}
          className='bg-surface-elevated/80 border-border-subtle mt-3 grid grid-cols-6 gap-1 rounded-full border p-1'
        >
          {timeframes.map((item) => {
            const isActive = item.key === activeTimeframe
            return (
              <button
                key={item.key}
                type='button'
                role='tab'
                aria-selected={isActive}
                onClick={() => onSelectTimeframe(item.key)}
                className={[
                  'cursor-pointer rounded-full py-1.5 text-[11px] font-semibold transition-all duration-150',
                  isActive
                    ? 'bg-primary text-white shadow-sm shadow-primary/35'
                    : 'text-muted hover:text-foreground',
                ].join(' ')}
              >
                {t.dashboard.totalEquity.timeframes[item.key].label}
              </button>
            )
          })}
        </div>
      </div>

      {/* Invested vs Profit Summary Strip + Mobile Accordion Trigger */}
      <div className='border-border-subtle mt-5 border-t pt-4'>
        <div className='grid grid-cols-2 gap-3'>
          <div className='bg-surface-elevated/60 rounded-2xl px-3.5 py-2.5'>
            <p className='text-muted text-[11px]'>
              {t.dashboard.totalEquity.totalInvested}
            </p>
            <p className='text-foreground mt-0.5 text-sm font-semibold tabular-nums'>
              {hideValues
                ? MASKED_VALUE
                : formatCurrencyBRL(investedAmount, language)}
            </p>
          </div>
          <div className='bg-surface-elevated/60 rounded-2xl px-3.5 py-2.5'>
            <p className='text-muted text-[11px]'>
              {t.dashboard.totalEquity.accumulatedProfit}
            </p>
            <p className='text-accent-emerald mt-0.5 text-sm font-semibold tabular-nums'>
              {hideValues
                ? MASKED_VALUE
                : `+ ${formatCurrencyBRL(profitAmount, language)}`}
            </p>
          </div>
        </div>

        {/* Mobile/Tablet Accordion Toggle for Asset Breakdown */}
        <button
          type='button'
          onClick={onToggleBreakdown}
          aria-expanded={isBreakdownOpen}
          aria-controls={breakdownPanelId}
          className='bg-surface-elevated/80 border-border-subtle hover:border-primary/50 mt-4 flex w-full cursor-pointer items-center justify-between rounded-2xl border px-4 py-3 text-left transition-colors xl:hidden'
        >
          <span className='flex items-center gap-2.5'>
            <span className='flex items-center gap-1' aria-hidden='true'>
              <span className='bg-primary h-2 w-2 rounded-full' />
              <span className='bg-accent-emerald h-2 w-2 rounded-full' />
              <span className='bg-warning-highlight h-2 w-2 rounded-full' />
              <span className='bg-accent-violet h-2 w-2 rounded-full' />
              <span className='bg-accent-cyan h-2 w-2 rounded-full' />
            </span>
            <span className='text-foreground text-xs font-semibold'>
              {isBreakdownOpen
                ? t.dashboard.totalEquity.hideBreakdown
                : t.dashboard.totalEquity.showBreakdown}
            </span>
          </span>

          <svg
            viewBox='0 0 24 24'
            fill='none'
            className={[
              'text-muted h-4 w-4 transition-transform duration-200',
              isBreakdownOpen ? 'rotate-180' : 'rotate-0',
            ].join(' ')}
            stroke='currentColor'
            strokeWidth='2'
            aria-hidden='true'
          >
            <path
              strokeLinecap='round'
              strokeLinejoin='round'
              d='M6 9l6 6 6-6'
            />
          </svg>
        </button>
      </div>
    </section>
  )
}
