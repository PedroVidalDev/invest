export type ProfileOptionKey =
  | 'preferences'
  | 'personalData'
  | 'security'
  | 'integrations'
  | 'notifications'
  | 'privacy'

export interface ProfileOptionItem {
  key: ProfileOptionKey
  href?: string
  iconBgClass: string
}
