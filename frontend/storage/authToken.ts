const AUTH_TOKEN_KEY = 'invest@token'

export interface DecodedAuthToken {
  sub: string
  email?: string
  category?: string
  exp?: number
}

const isBrowser = (): boolean => typeof window !== 'undefined'

export const saveAuthToken = (token: string): void => {
  if (!isBrowser()) return
  window.localStorage.setItem(AUTH_TOKEN_KEY, token)
}

export const getAuthToken = (): string | null => {
  if (!isBrowser()) return null
  return window.localStorage.getItem(AUTH_TOKEN_KEY)
}

export const removeAuthToken = (): void => {
  if (!isBrowser()) return
  window.localStorage.removeItem(AUTH_TOKEN_KEY)
}

export const decodeAuthToken = (token: string): DecodedAuthToken | null => {
  if (!isBrowser()) return null

  const parts = token.split('.')
  if (parts.length !== 3) return null

  try {
    const base64 = parts[1].replace(/-/g, '+').replace(/_/g, '/')
    const padded = base64.padEnd(Math.ceil(base64.length / 4) * 4, '=')
    const payload = JSON.parse(window.atob(padded)) as DecodedAuthToken

    if (!payload.sub) return null
    if (payload.exp && payload.exp * 1000 <= Date.now()) return null

    return payload
  } catch {
    return null
  }
}
