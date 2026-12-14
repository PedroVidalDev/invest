export const CODE_LENGTH = 6

export const sanitizeDigits = (value: string): string =>
  value.replace(/\D/g, '').slice(0, CODE_LENGTH)

export const formatCooldown = (seconds: number): string => {
  const mins = Math.floor(seconds / 60)
  const secs = seconds % 60
  if (mins === 0) return `${secs}s`
  return `${mins}:${String(secs).padStart(2, '0')}`
}
