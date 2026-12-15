'use client'

import { useEffect } from 'react'
import type {
  ActionMenuIcon,
  ActionMenuModalProps,
  ActionMenuTone,
} from './types'

const TONE_CLASSES: Record<
  ActionMenuTone,
  { iconBg: string; borderHover: string }
> = {
  primary: {
    iconBg: 'bg-primary/15 text-primary border-primary/30',
    borderHover: 'hover:border-primary/60',
  },
  emerald: {
    iconBg: 'bg-accent-emerald/15 text-accent-emerald border-accent-emerald/30',
    borderHover: 'hover:border-accent-emerald/60',
  },
  danger: {
    iconBg: 'bg-error-surface text-error-text border-error/35',
    borderHover: 'hover:border-error/60',
  },
}

const renderActionIcon = (icon: ActionMenuIcon) => {
  switch (icon) {
    case 'edit':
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
            d='M15.2 5.2l3.6 3.6M4 20h4l10.8-10.8a2.1 2.1 0 00-3-3L5 17v3z'
          />
        </svg>
      )
    case 'sell':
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
            d='M12 4v16m0-16l-4 4m4-4l4 4M5 20h14'
          />
        </svg>
      )
    case 'delete':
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
            d='M4 7h16M10 11v6m4-6v6M6 7l1 12a2 2 0 002 2h6a2 2 0 002-2l1-12M9 7V5a1 1 0 011-1h4a1 1 0 011 1v2'
          />
        </svg>
      )
  }
}

export const ActionMenuModal = ({
  isOpen,
  title,
  subtitle,
  closeAriaLabel,
  actions,
  onClose,
}: ActionMenuModalProps) => {
  useEffect(() => {
    if (!isOpen) return

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isOpen, onClose])

  if (!isOpen) return null

  return (
    <div
      role='dialog'
      aria-modal='true'
      aria-labelledby='action-menu-modal-title'
      className='fixed inset-0 z-50 flex items-end justify-center p-4 sm:items-center'
    >
      <div
        onClick={onClose}
        aria-hidden='true'
        className='animate-modal-backdrop fixed inset-0 bg-black/60 backdrop-blur-sm'
      />

      <div className='animate-modal-panel bg-surface border-border-subtle shadow-invest-card relative z-10 w-full max-w-md rounded-3xl border p-6'>
        <div className='flex items-start justify-between gap-4'>
          <div className='min-w-0'>
            <h2
              id='action-menu-modal-title'
              className='text-foreground truncate text-lg font-bold tracking-tight'
            >
              {title}
            </h2>
            <p className='text-muted mt-1 text-xs leading-relaxed'>
              {subtitle}
            </p>
          </div>

          <button
            type='button'
            onClick={onClose}
            aria-label={closeAriaLabel}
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

        <div className='mt-5 flex flex-col gap-2.5'>
          {actions.map((action) => {
            const toneStyle = TONE_CLASSES[action.tone]
            return (
              <button
                key={action.id}
                type='button'
                onClick={() => {
                  onClose()
                  action.onSelect()
                }}
                className={[
                  'bg-surface-elevated/70 border-border-subtle group flex w-full cursor-pointer items-center justify-between gap-3.5 rounded-2xl border p-3.5 text-left transition-all duration-150 hover:-translate-y-0.5',
                  toneStyle.borderHover,
                ].join(' ')}
              >
                <div className='flex items-center gap-3.5'>
                  <span
                    className={`${toneStyle.iconBg} inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border`}
                  >
                    {renderActionIcon(action.icon)}
                  </span>
                  <div className='min-w-0'>
                    <p className='text-foreground text-sm font-semibold'>
                      {action.label}
                    </p>
                    <p className='text-muted mt-0.5 text-xs leading-snug'>
                      {action.description}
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
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}
