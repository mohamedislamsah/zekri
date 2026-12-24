export type Lang = 'en' | 'fr' | 'ar'

export type Loc = Record<Lang, string>
export type LocList<T> = Record<Lang, T[]>

export const l = (en: string, fr: string, ar: string): Loc => ({ en, fr, ar })
