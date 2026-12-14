import type { BrandLogoProps } from './types'

export const BrandLogo = ({
  inverted = false,
  size = 'md',
}: BrandLogoProps) => {
  const iconDimensions = size === 'sm' ? 'h-8 w-8' : 'h-10 w-10'
  const textSize = size === 'sm' ? 'text-lg' : 'text-xl'
  const textColor = inverted ? 'text-white' : 'text-foreground'

  return (
    <div className='inline-flex items-center gap-2.5 select-none'>
      <span
        className={`${iconDimensions} bg-primary/20 border-primary/40 relative inline-flex items-center justify-center rounded-xl border shadow-inner`}
        aria-hidden='true'
      >
        <svg
          viewBox='0 0 24 24'
          fill='none'
          className='h-5 w-5'
          xmlns='http://www.w3.org/2000/svg'
        >
          <path
            d='M4 16.5L9.5 11L13 14.5L20 7.5'
            stroke='currentColor'
            strokeWidth='2.2'
            strokeLinecap='round'
            strokeLinejoin='round'
            className='text-accent-emerald'
          />
          <path
            d='M15 7.5H20V12.5'
            stroke='currentColor'
            strokeWidth='2.2'
            strokeLinecap='round'
            strokeLinejoin='round'
            className='text-accent-emerald'
          />
        </svg>
      </span>
      <span className={`${textSize} ${textColor} font-semibold tracking-tight`}>
        Invest
      </span>
    </div>
  )
}
