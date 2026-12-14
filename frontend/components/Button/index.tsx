import { BUTTON_SIZE_CLASSES, BUTTON_VARIANT_CLASSES } from './consts'
import type { ButtonProps } from './types'

export const Button = ({
  variant = 'primary',
  size = 'lg',
  fullWidth = false,
  isLoading = false,
  loadingLabel,
  disabled,
  className = '',
  type = 'button',
  children,
  ...rest
}: ButtonProps) => {
  const widthClass = fullWidth ? 'w-full' : ''

  return (
    <button
      type={type}
      disabled={disabled || isLoading}
      className={[
        'inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl font-semibold transition-all duration-150 focus-visible:ring-2 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-60',
        BUTTON_VARIANT_CLASSES[variant],
        BUTTON_SIZE_CLASSES[size],
        widthClass,
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      {...rest}
    >
      {isLoading ? (
        <>
          <span
            className='h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent'
            aria-hidden='true'
          />
          <span>{loadingLabel ?? children}</span>
        </>
      ) : (
        children
      )}
    </button>
  )
}
