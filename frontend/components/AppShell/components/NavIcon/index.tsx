import type { NavIconProps } from './types'

export const NavIcon = ({ id, className = 'h-4 w-4' }: NavIconProps) => {
  switch (id) {
    case 'dashboard':
      return (
        <svg
          viewBox='0 0 24 24'
          fill='none'
          className={className}
          stroke='currentColor'
          strokeWidth='1.9'
          aria-hidden='true'
        >
          <path
            strokeLinecap='round'
            strokeLinejoin='round'
            d='M3 10.5L12 3l9 7.5V20a1 1 0 01-1 1h-5.5v-6.5h-5V21H4a1 1 0 01-1-1v-9.5z'
          />
        </svg>
      )
    case 'investments':
      return (
        <svg
          viewBox='0 0 24 24'
          fill='none'
          className={className}
          stroke='currentColor'
          strokeWidth='1.9'
          aria-hidden='true'
        >
          <path
            strokeLinecap='round'
            strokeLinejoin='round'
            d='M4 19V13m6 6V9m6 10V5m4 14H2'
          />
        </svg>
      )
    case 'portfolio':
      return (
        <svg
          viewBox='0 0 24 24'
          fill='none'
          className={className}
          stroke='currentColor'
          strokeWidth='1.9'
          aria-hidden='true'
        >
          <rect x='3' y='6' width='18' height='14' rx='2.5' />
          <path
            strokeLinecap='round'
            strokeLinejoin='round'
            d='M3 10.5h18M15.5 14.5h2'
          />
        </svg>
      )
    case 'operations':
      return (
        <svg
          viewBox='0 0 24 24'
          fill='none'
          className={className}
          stroke='currentColor'
          strokeWidth='1.9'
          aria-hidden='true'
        >
          <path
            strokeLinecap='round'
            strokeLinejoin='round'
            d='M7 7h12m0 0l-3.5-3.5M19 7l-3.5 3.5M17 17H5m0 0l3.5-3.5M5 17l3.5 3.5'
          />
        </svg>
      )
    case 'alerts':
      return (
        <svg
          viewBox='0 0 24 24'
          fill='none'
          className={className}
          stroke='currentColor'
          strokeWidth='1.9'
          aria-hidden='true'
        >
          <path
            strokeLinecap='round'
            strokeLinejoin='round'
            d='M15 17H5.5a1.5 1.5 0 01-1.2-2.4L6 12.2V9a6 6 0 1112 0v3.2l1.7 2.4a1.5 1.5 0 01-1.2 2.4H15zm-5 0a2 2 0 004 0'
          />
        </svg>
      )
    case 'profile':
      return (
        <svg
          viewBox='0 0 24 24'
          fill='none'
          className={className}
          stroke='currentColor'
          strokeWidth='1.9'
          aria-hidden='true'
        >
          <circle cx='12' cy='8' r='4' />
          <path strokeLinecap='round' d='M5 20a7 7 0 0114 0' />
        </svg>
      )
  }
}
