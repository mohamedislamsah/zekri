import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Check, ChevronDown, Globe } from 'lucide-react'
import clsx from 'clsx'
import { LANGS, useI18n } from '../../i18n'

/** Language chooser with keyboard/outside-click dismissal. Persists choice via I18nProvider. */
export function LanguageSelector({
  align = 'end',
  className,
}: {
  align?: 'start' | 'end'
  className?: string
}) {
  const { lang, setLang, t } = useI18n()
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return
    const onPointerDown = (event: MouseEvent | TouchEvent) => {
      if (ref.current && !ref.current.contains(event.target as Node)) setOpen(false)
    }
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    document.addEventListener('mousedown', onPointerDown)
    document.addEventListener('touchstart', onPointerDown)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onPointerDown)
      document.removeEventListener('touchstart', onPointerDown)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  const current = LANGS.find((entry) => entry.code === lang) ?? LANGS[0]

  return (
    <div ref={ref} className={clsx('relative', className)}>
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label={`${t.nav.language}: ${current.label}`}
        className="inline-flex h-10 items-center gap-2 rounded-full border border-ivory/20 px-3.5 text-ivory/85 transition-colors duration-300 hover:border-champagne hover:text-champagne-light"
      >
        <Globe className="h-[15px] w-[15px]" strokeWidth={1.7} aria-hidden="true" />
        <span className="text-[0.66rem] font-bold tracking-[0.16em]">{current.short}</span>
        <ChevronDown
          className={clsx('h-3.5 w-3.5 opacity-70 transition-transform duration-300', open && 'rotate-180')}
          aria-hidden="true"
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.ul
            role="menu"
            aria-label={t.nav.language}
            initial={{ opacity: 0, y: 6, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 4, scale: 0.98 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className={clsx(
              'absolute z-50 mt-2 min-w-[10.75rem] origin-top overflow-hidden rounded-2xl border border-ivory/10 bg-ink-soft p-1.5 shadow-2xl shadow-black/40',
              align === 'end' ? 'end-0' : 'start-0',
            )}
          >
            {LANGS.map((entry) => {
              const active = entry.code === lang
              return (
                <li key={entry.code} role="none">
                  <button
                    type="button"
                    role="menuitemradio"
                    aria-checked={active}
                    lang={entry.code}
                    onClick={() => {
                      setLang(entry.code)
                      setOpen(false)
                    }}
                    className={clsx(
                      'flex w-full items-center justify-between gap-4 rounded-xl px-3.5 py-2.5 text-start text-sm transition-colors duration-200',
                      active
                        ? 'bg-champagne/15 text-champagne-light'
                        : 'text-ivory/80 hover:bg-ivory/5 hover:text-ivory',
                    )}
                  >
                    <span className="flex items-center gap-3">
                      <span className="w-6 text-[0.6rem] font-bold tracking-[0.14em] text-champagne-light/75">
                        {entry.short}
                      </span>
                      <span>{entry.label}</span>
                    </span>
                    {active && <Check className="h-4 w-4 shrink-0" strokeWidth={2} aria-hidden="true" />}
                  </button>
                </li>
              )
            })}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  )
}
