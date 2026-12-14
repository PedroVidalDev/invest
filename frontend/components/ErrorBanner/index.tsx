import type { ErrorBannerProps } from './types'

export const ErrorBanner = ({ message }: ErrorBannerProps) => (
  <div
    role='alert'
    className='bg-error-surface border-error/35 text-error-text flex items-start gap-2.5 rounded-xl border px-3.5 py-3 text-xs leading-relaxed'
  >
    <svg
      viewBox='0 0 24 24'
      fill='none'
      className='mt-0.5 h-4 w-4 shrink-0'
      stroke='currentColor'
      strokeWidth='2'
      aria-hidden='true'
    >
      <circle cx='12' cy='12' r='9' />
      <path strokeLinecap='round' d='M12 8v4m0 4h.01' />
    </svg>
    <span>{message}</span>
  </div>
)
