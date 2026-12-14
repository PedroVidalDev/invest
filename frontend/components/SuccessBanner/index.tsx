import type { SuccessBannerProps } from './types'

export const SuccessBanner = ({ message }: SuccessBannerProps) => (
  <div
    role='status'
    className='bg-success-surface border-success-highlight/35 text-success-text flex items-start gap-2.5 rounded-xl border px-3.5 py-3 text-xs leading-relaxed'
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
      <path
        strokeLinecap='round'
        strokeLinejoin='round'
        d='M8.5 12.5l2.3 2.3 4.7-5'
      />
    </svg>
    <span>{message}</span>
  </div>
)
