import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import { en, type Dict } from './en'
import { fr } from './fr'
import { ar } from './ar'
import type { Lang, Loc } from '../data/types'

export const dictionaries: Record<Lang, Dict> = { en, fr, ar }

export interface LangMeta {
  code: Lang
  label: string
  short: string
  dir: 'ltr' | 'rtl'
}

export const LANGS: LangMeta[] = [
  { code: 'en', label: 'English', short: 'EN', dir: 'ltr' },
  { code: 'fr', label: 'Français', short: 'FR', dir: 'ltr' },
  { code: 'ar', label: 'العربية', short: 'AR', dir: 'rtl' },
]

const STORAGE_KEY = 'zekri-concept-lang'

function isLang(value: string | null): value is Lang {
  return value === 'en' || value === 'fr' || value === 'ar'
}

function detectLang(): Lang {
  if (typeof window === 'undefined') return 'en'
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY)
    if (isLang(saved)) return saved
  } catch {
    // Storage can be unavailable in private contexts — fall through to browser language.
  }
  const nav = window.navigator.language?.toLowerCase() ?? ''
  if (nav.startsWith('fr')) return 'fr'
  if (nav.startsWith('ar')) return 'ar'
  return 'en'
}

interface I18nContextValue {
  lang: Lang
  dir: 'ltr' | 'rtl'
  t: Dict
  setLang: (lang: Lang) => void
  pick: (value: Loc) => string
}

const I18nContext = createContext<I18nContextValue | null>(null)

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(detectLang)
  const dir: 'ltr' | 'rtl' = lang === 'ar' ? 'rtl' : 'ltr'

  useEffect(() => {
    const root = document.documentElement
    root.lang = lang
    root.dir = dir
    try {
      window.localStorage.setItem(STORAGE_KEY, lang)
    } catch {
      // Ignore storage failures (private mode, blocked storage).
    }
  }, [lang, dir])

  const setLang = useCallback((next: Lang) => setLangState(next), [])
  const pick = useCallback((value: Loc) => value[lang], [lang])

  const value = useMemo<I18nContextValue>(
    () => ({ lang, dir, t: dictionaries[lang], setLang, pick }),
    [lang, dir, setLang, pick],
  )

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>
}

export function useI18n(): I18nContextValue {
  const ctx = useContext(I18nContext)
  if (!ctx) throw new Error('useI18n must be used inside <I18nProvider>')
  return ctx
}
