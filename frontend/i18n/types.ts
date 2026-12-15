import type { ptBR } from './locales/ptBR'

type DeepStringify<T> = {
  readonly [K in keyof T]: T[K] extends string ? string : DeepStringify<T[K]>
}

export type TranslationDictionary = DeepStringify<typeof ptBR>
