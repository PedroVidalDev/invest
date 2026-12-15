'use client'

import { useEffect } from 'react'
import Link from 'next/link'
import { useLanguageContext } from '@/contexts/LanguageContext'
import { INVESTMENT_MODAL_OPTIONS } from './consts'
import type { InvestmentOptionKey, InvestmentsModalProps } from './types'

const renderOptionIcon = (key: InvestmentOptionKey) => {
  switch (key) {
    case 'fixedIncome':
      return (
        <svg
          viewBox='0 0 24 24'
          fill='none'
          className='h-5 w-5'
          stroke='currentColor'
          strokeWidth='1.9'
          aria-hidden='true'
        >
          <path
            strokeLinecap='round'
            strokeLinejoin='round'
            d='M12 3l7 3v5c0 4.5-3 8.2-7 10-4-1.8-7-5.5-7-10V6l7-3z'
          />
        </svg>
      )
    case 'stocks':
      return (
        <svg
          viewBox='0 0 24 24'
          fill='none'
          className='h-5 w-5'
          stroke='currentColor'
          strokeWidth='1.9'
          aria-hidden='true'
        >
          <path
            strokeLinecap='round'
            strokeLinejoin='round'
            d='M4 16l5-5 4 4 7-7m0 0h-5m5 0v5'
          />
        </svg>
      )
    case 'crypto':
      return (
        <svg
          viewBox='0 0 24 24'
          fill='none'
          className='h-5 w-5'
          stroke='currentColor'
          strokeWidth='1.9'
          aria-hidden='true'
        >
          <circle cx='12' cy='12' r='8' />
          <path
            strokeLinecap='round'
            strokeLinejoin='round'
            d='M9.5 9h4a1.5 1.5 0 010 3h-4m0-3v6m0-3h4.5a1.5 1.5 0 010 3h-4.5'
          />
        </svg>
      )
    case 'unapplied':
      return (
        <svg
          viewBox='0 0 24 24'
          fill='none'
          className='h-5 w-5'
          stroke='currentColor'
          strokeWidth='1.9'
          aria-hidden='true'
        >
          <rect x='3' y='6' width='18' height='13' rx='2.5' />
          <path
            strokeLinecap='round'
            strokeLinejoin='round'
            d='M3 10.5h18M15 14.5h2.5'
          />
        </svg>
      )
  }
}

export const InvestmentsModal = ({
  isOpen,
  onClose,
}: InvestmentsModalProps) => {
  const { t } = useLanguageContext()

  useEffect(() => {
    if (!isOpen) return

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isOpen, onClose])

  if (!isOpen) return null

  return (
    <div
      role='dialog'
      aria-modal='true'
      aria-labelledby='investments-modal-title'
      className='fixed inset-0 z-50 flex items-end justify-center p-4 sm:items-center'
    >
      {/* Backdrop */}
      <div
        onClick={onClose}
        aria-hidden='true'
        className='animate-modal-backdrop fixed inset-0 bg-black/60 backdrop-blur-sm'
      />

      {/* Panel */}
      <div className='animate-modal-panel bg-surface border-border-subtle shadow-invest-card relative z-10 w-full max-w-lg rounded-3xl border p-6 sm:p-7'>
        <div className='flex items-start justify-between gap-4'>
          <div>
            <h2
              id='investments-modal-title'
              className='text-foreground text-xl font-bold tracking-tight'
            >
              {t.investmentsModal.title}
            </h2>
            <p className='text-muted mt-1 text-xs leading-relaxed sm:text-sm'>
              {t.investmentsModal.subtitle}
            </p>
          </div>

          <button
            type='button'
            onClick={onClose}
            aria-label={t.investmentsModal.closeAria}
            className='bg-surface-elevated border-border-subtle text-muted hover:text-foreground hover:border-primary/50 inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-xl border transition-colors'
          >
            <svg
              viewBox='0 0 24 24'
              fill='none'
              className='h-4 w-4'
              stroke='currentColor'
              strokeWidth='2'
              aria-hidden='true'
            >
              <path
                strokeLinecap='round'
                strokeLinejoin='round'
                d='M6 6l12 12M18 6L6 18'
              />
            </svg>
          </button>
        </div>

        <div className='mt-5 flex flex-col gap-3'>
          {INVESTMENT_MODAL_OPTIONS.map((option) => {
            const copy = t.investmentsModal.options[option.key]
            return (
              <Link
                key={option.key}
                href={option.href}
                onClick={onClose}
                className={[
                  'bg-surface-elevated/70 border-border-subtle group flex items-center justify-between gap-4 rounded-2xl border p-4 transition-all duration-150 hover:-translate-y-0.5',
                  option.borderHoverClass,
                ].join(' ')}
              >
                <div className='flex items-start gap-3.5'>
                  <span
                    className={`${option.iconBgClass} inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border`}
                  >
                    {renderOptionIcon(option.key)}
                  </span>
                  <div className='min-w-0'>
                    <div className='flex flex-wrap items-center gap-2'>
                      <p className='text-foreground text-sm font-semibold'>
                        {copy.title}
                      </p>
                      <span
                        className={`${option.tagClass} rounded-full px-2 py-0.5 text-[10px] font-semibold`}
                      >
                        {copy.tag}
                      </span>
                    </div>
                    <p className='text-muted mt-1 text-xs leading-relaxed'>
                      {copy.description}
                    </p>
                  </div>
                </div>

                <svg
                  viewBox='0 0 24 24'
                  fill='none'
                  className='text-muted group-hover:text-foreground h-4 w-4 shrink-0 transition-transform duration-150 group-hover:translate-x-0.5'
                  stroke='currentColor'
                  strokeWidth='2'
                  aria-hidden='true'
                >
                  <path
                    strokeLinecap='round'
                    strokeLinejoin='round'
                    d='M9 6l6 6-6 6'
                  />
                </svg>
              </Link>
            )
          })}
        </div>
      </div>
    </div>
  )
}
