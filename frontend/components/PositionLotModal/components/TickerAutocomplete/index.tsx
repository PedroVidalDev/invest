'use client'

import { useId, useState, type KeyboardEvent } from 'react'
import { useLanguageContext } from '@/contexts/LanguageContext'
import { formatCurrencyBRL } from '@/utils/format'
import type { TickerAutocompleteProps } from './types'

export const TickerAutocomplete = ({
  value,
  options,
  selectedAsset,
  onChange,
  onSelect,
}: TickerAutocompleteProps) => {
  const inputId = useId()
  const listboxId = useId()
  const { language, t } = useLanguageContext()

  const [isOpen, setIsOpen] = useState(false)
  const [highlightedIndex, setHighlightedIndex] = useState(0)

  const query = value.trim().toUpperCase()
  const filtered = query
    ? options.filter(
        (item) =>
          item.ticker.toUpperCase().includes(query) ||
          item.name.toUpperCase().includes(query),
      )
    : options

  const safeHighlight =
    filtered.length > 0 ? Math.min(highlightedIndex, filtered.length - 1) : -1

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (!isOpen && (event.key === 'ArrowDown' || event.key === 'ArrowUp')) {
      setIsOpen(true)
      return
    }

    if (event.key === 'ArrowDown') {
      event.preventDefault()
      if (filtered.length === 0) return
      setHighlightedIndex((prev) => (prev + 1) % filtered.length)
    } else if (event.key === 'ArrowUp') {
      event.preventDefault()
      if (filtered.length === 0) return
      setHighlightedIndex((prev) =>
        prev <= 0 ? filtered.length - 1 : prev - 1,
      )
    } else if (event.key === 'Enter' && isOpen && safeHighlight >= 0) {
      event.preventDefault()
      const chosen = filtered[safeHighlight]
      if (chosen) {
        onSelect(chosen)
        setIsOpen(false)
      }
    } else if (event.key === 'Escape' && isOpen) {
      event.stopPropagation()
      setIsOpen(false)
    }
  }

  return (
    <div className='relative flex flex-col gap-1.5'>
      <label
        htmlFor={inputId}
        className='text-foreground/90 text-xs font-medium tracking-wide'
      >
        {t.positions.formModal.tickerLabel}
      </label>

      <div className='relative flex items-center'>
        <span
          className='text-muted pointer-events-none absolute left-3.5 flex items-center'
          aria-hidden='true'
        >
          <svg
            viewBox='0 0 24 24'
            fill='none'
            className='h-4 w-4'
            stroke='currentColor'
            strokeWidth='1.9'
          >
            <circle cx='11' cy='11' r='7' />
            <path strokeLinecap='round' d='M20 20l-3.5-3.5' />
          </svg>
        </span>

        <input
          id={inputId}
          type='text'
          role='combobox'
          aria-expanded={isOpen}
          aria-controls={listboxId}
          aria-autocomplete='list'
          autoComplete='off'
          placeholder={t.positions.formModal.tickerPlaceholder}
          value={value}
          onFocus={() => setIsOpen(true)}
          onBlur={() => {
            window.setTimeout(() => setIsOpen(false), 140)
          }}
          onChange={(event) => {
            onChange(event.target.value.toUpperCase())
            setHighlightedIndex(0)
            setIsOpen(true)
          }}
          onKeyDown={handleKeyDown}
          className={[
            'bg-surface-input text-foreground placeholder:text-subtle h-12 w-full rounded-xl border pr-10 pl-10 text-base uppercase transition-colors outline-none sm:text-sm',
            selectedAsset
              ? 'border-accent-emerald/60 focus:border-accent-emerald focus:ring-accent-emerald/20 focus:ring-2'
              : 'border-border-subtle hover:border-primary/50 focus:border-primary focus:ring-primary/25 focus:ring-2',
          ].join(' ')}
        />

        {selectedAsset && (
          <span
            className='text-accent-emerald pointer-events-none absolute right-3.5 flex items-center'
            aria-hidden='true'
          >
            <svg
              viewBox='0 0 24 24'
              fill='none'
              className='h-4 w-4'
              stroke='currentColor'
              strokeWidth='2.2'
            >
              <path
                strokeLinecap='round'
                strokeLinejoin='round'
                d='M5 13l4 4L19 7'
              />
            </svg>
          </span>
        )}
      </div>

      {isOpen && (
        <ul
          id={listboxId}
          role='listbox'
          className='bg-surface border-border-subtle shadow-invest-card absolute top-full right-0 left-0 z-30 mt-1.5 max-h-56 overflow-y-auto rounded-2xl border p-1.5 backdrop-blur-xl'
        >
          {filtered.length === 0 ? (
            <li className='text-muted px-3 py-3 text-center text-xs'>
              {t.positions.formModal.tickerNoResults}
            </li>
          ) : (
            filtered.map((item, index) => {
              const isHighlighted = index === safeHighlight
              const isMatched = selectedAsset?.ticker === item.ticker

              return (
                <li
                  key={item.ticker}
                  role='option'
                  aria-selected={isMatched}
                  onMouseDown={(event) => {
                    event.preventDefault()
                    onSelect(item)
                    setIsOpen(false)
                  }}
                  onMouseEnter={() => setHighlightedIndex(index)}
                  className={[
                    'flex cursor-pointer items-center justify-between gap-3 rounded-xl px-3 py-2.5 transition-colors',
                    isHighlighted
                      ? 'bg-primary/15 text-foreground'
                      : 'text-foreground hover:bg-surface-elevated/80',
                  ].join(' ')}
                >
                  <div className='flex min-w-0 items-center gap-2.5'>
                    <span className='bg-surface-elevated border-border-subtle text-foreground inline-flex shrink-0 items-center rounded-lg border px-2 py-0.5 text-[11px] font-bold'>
                      {item.ticker}
                    </span>
                    <span className='text-muted truncate text-xs'>
                      {item.name}
                    </span>
                  </div>
                  <span className='text-foreground shrink-0 text-xs font-semibold tabular-nums'>
                    {formatCurrencyBRL(item.currentPrice, language)}
                  </span>
                </li>
              )
            })
          )}
        </ul>
      )}
    </div>
  )
}
