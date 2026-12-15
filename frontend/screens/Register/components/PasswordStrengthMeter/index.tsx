'use client'

import { useLanguageContext } from '@/contexts/LanguageContext'
import { STRENGTH_BAR_INDEXES, STRENGTH_LEVEL_MAP } from './consts'
import { evaluatePasswordStrength } from './helpers'
import type { PasswordStrengthMeterProps } from './types'

export const PasswordStrengthMeter = ({
  password,
}: PasswordStrengthMeterProps) => {
  const { t } = useLanguageContext()

  if (!password) return null

  const level = evaluatePasswordStrength(password)
  const config = STRENGTH_LEVEL_MAP[level]

  return (
    <div className='flex flex-col gap-1.5 pt-0.5'>
      <div className='grid grid-cols-4 gap-1.5' aria-hidden='true'>
        {STRENGTH_BAR_INDEXES.map((bar) => (
          <span
            key={bar}
            className={[
              'h-1.5 rounded-full transition-colors duration-200',
              bar <= level ? config.barClass : 'bg-border-subtle',
            ].join(' ')}
          />
        ))}
      </div>
      <div className='flex items-center justify-between text-[11px]'>
        <span className='text-muted'>{t.register.strength.label}</span>
        {config.labelKey && (
          <span className={`${config.textClass} font-semibold`}>
            {t.register.strength[config.labelKey]}
          </span>
        )}
      </div>
    </div>
  )
}
