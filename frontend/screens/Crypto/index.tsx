'use client'

import { useEffect, useState } from 'react'
import { AppShell } from '@/components/AppShell'
import { PositionListTable } from '@/components/PositionListTable'
import { useLanguageContext } from '@/contexts/LanguageContext'
import { getHideValues } from '@/storage/privacy'
import { CRYPTO_POSITIONS } from './consts'

export const Crypto = () => {
  const { t } = useLanguageContext()
  const [hideValues, setHideValues] = useState(false)

  useEffect(() => {
    const stored = getHideValues()
    if (!stored) return

    const frame = window.requestAnimationFrame(() => {
      setHideValues(stored)
    })
    return () => window.cancelAnimationFrame(frame)
  }, [])

  return (
    <AppShell
      activeNav='investments'
      title={t.crypto.title}
      subtitle={t.crypto.subtitle}
    >
      <PositionListTable
        positions={CRYPTO_POSITIONS}
        tableTitle={t.crypto.tableTitle}
        assetColumnLabel={t.crypto.assetColumn}
        detailBasePath='/investments/crypto/detail'
        accentVariant='violet'
        quantityDecimals={6}
        hideValues={hideValues}
      />
    </AppShell>
  )
}
