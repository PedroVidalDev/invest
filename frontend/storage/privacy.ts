const HIDE_VALUES_STORAGE_KEY = 'invest@hide-values'

const isBrowser = (): boolean => typeof window !== 'undefined'

export const getHideValues = (): boolean => {
  if (!isBrowser()) return false
  return window.localStorage.getItem(HIDE_VALUES_STORAGE_KEY) === 'true'
}

export const saveHideValues = (hide: boolean): void => {
  if (!isBrowser()) return
  window.localStorage.setItem(HIDE_VALUES_STORAGE_KEY, String(hide))
}
