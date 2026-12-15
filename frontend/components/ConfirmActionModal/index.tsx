'use client'

import { useEffect } from 'react'
import { Button } from '@/components/Button'
import type { ConfirmActionModalProps } from './types'

export const ConfirmActionModal = ({
  isOpen,
  title,
  description,
  confirmLabel,
  cancelLabel,
  closeAriaLabel,
  tone,
  onConfirm,
  onClose,
}: ConfirmActionModalProps) => {
  useEffect(() => {
    if (!isOpen) return

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isOpen, onClose])

  if (!isOpen) return null

  const isDanger = tone === 'danger'

  return (
    <div
      role='dialog'
      aria-modal='true'
      aria-labelledby='confirm-action-modal-title'
      className='fixed inset-0 z-50 flex items-end justify-center p-4 sm:items-center'
    >
      <div
        onClick={onClose}
        aria-hidden='true'
        className='animate-modal-backdrop fixed inset-0 bg-black/60 backdrop-blur-sm'
      />

      <div className='animate-modal-panel bg-surface border-border-subtle shadow-invest-card relative z-10 w-full max-w-md rounded-3xl border p-6'>
        <div className='flex items-start justify-between gap-4'>
          <div className='flex items-start gap-3.5'>
            <span
              className={[
                'inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border',
                isDanger
                  ? 'bg-error-surface text-error-text border-error/35'
                  : 'bg-accent-emerald/15 text-accent-emerald border-accent-emerald/30',
              ].join(' ')}
              aria-hidden='true'
            >
              {isDanger ? (
                <svg
                  viewBox='0 0 24 24'
                  fill='none'
                  className='h-5 w-5'
                  stroke='currentColor'
                  strokeWidth='1.9'
                >
                  <path
                    strokeLinecap='round'
                    strokeLinejoin='round'
                    d='M4 7h16M10 11v6m4-6v6M6 7l1 12a2 2 0 002 2h6a2 2 0 002-2l1-12M9 7V5a1 1 0 011-1h4a1 1 0 011 1v2'
                  />
                </svg>
              ) : (
                <svg
                  viewBox='0 0 24 24'
                  fill='none'
                  className='h-5 w-5'
                  stroke='currentColor'
                  strokeWidth='1.9'
                >
                  <path
                    strokeLinecap='round'
                    strokeLinejoin='round'
                    d='M12 4v16m0-16l-4 4m4-4l4 4M5 20h14'
                  />
                </svg>
              )}
            </span>

            <div>
              <h2
                id='confirm-action-modal-title'
                className='text-foreground text-lg font-bold tracking-tight'
              >
                {title}
              </h2>
              <p className='text-muted mt-1.5 text-xs leading-relaxed sm:text-sm'>
                {description}
              </p>
            </div>
          </div>

          <button
            type='button'
            onClick={onClose}
            aria-label={closeAriaLabel}
            className='bg-surface-elevated border-border-subtle text-muted hover:text-foreground inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-xl border transition-colors'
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

        <div className='mt-6 flex items-center justify-end gap-2.5'>
          <Button type='button' variant='secondary' size='md' onClick={onClose}>
            {cancelLabel}
          </Button>
          {isDanger ? (
            <button
              type='button'
              onClick={() => {
                onConfirm()
                onClose()
              }}
              className='bg-error hover:bg-error/90 inline-flex h-11 cursor-pointer items-center justify-center rounded-xl px-4 text-sm font-semibold text-white transition-colors'
            >
              {confirmLabel}
            </button>
          ) : (
            <Button
              type='button'
              variant='emerald'
              size='md'
              onClick={() => {
                onConfirm()
                onClose()
              }}
            >
              {confirmLabel}
            </Button>
          )}
        </div>
      </div>
    </div>
  )
}
