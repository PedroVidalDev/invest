import { apiRequest } from '@/services/client'

export type UserCategory = 'ADMIN' | 'USER'

export interface UserProfile {
  id: string
  name: string
  email: string
  photo: string | null
  active: boolean
  category: UserCategory
  verifiedAt: string | null
}

export interface CreateUserPayload {
  name: string
  email: string
  password: string
  photo?: string | null
}

export const createUser = (payload: CreateUserPayload): Promise<UserProfile> =>
  apiRequest<UserProfile>('/users', {
    method: 'POST',
    body: {
      name: payload.name,
      email: payload.email,
      password: payload.password,
      photo: payload.photo ?? null,
    },
    skipAuth: true,
  })

export const getUserById = (id: string): Promise<UserProfile> =>
  apiRequest<UserProfile>(`/users/${id}`, {
    method: 'GET',
  })
