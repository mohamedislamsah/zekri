import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { X } from 'lucide-react'
import { useLockBodyScroll } from '../../hooks/useLockBodyScroll'
import { useI18n } from '../../i18n'

export interface FilmSource {
  src: string
  poster?: string
  title: string
  subtitle?: string
  externalHref?: string
}

interface FilmModalProps {
  open: boolean
  onClose: () => void
  film: FilmSource | null
}

/** Accessible video modal with a graceful fallback when a film cannot load. */
export function FilmModal({ open, onClose, film }: FilmModalProps) {
  const { t } = useI18n()
  const [failed, setFailed] = useState(false)
  useLockBodyScroll(open)

  useEffect(() => {
    setFailed(false)
  }, [film?.src])

  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])

  return createPortal(
    <AnimatePresence>
      {open && film && (
        <motion.div
          key="film-modal"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-[130] flex items-center justify-center p-4 sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={film.title}
        >
          <button
            type="button"
            tabIndex={-1}
            aria-label={t.common.close}
            onClick={onClose}
            className="absolute inset-0 h-full w-full cursor-default bg-ink-deep/92 backdrop-blur-md"
          />

          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-full max-w-4xl overflow-hidden rounded-3xl border border-ivory/10 bg-ink shadow-2xl"
          >
            <div className="flex items-center justify-between gap-4 border-b border-ivory/10 px-5 py-4 sm:px-7">
              <div className="min-w-0">
                {film.subtitle && (
                  <p className="text-[0.6rem] font-bold uppercase tracking-[0.24em] text-champagne-light">
                    {film.subtitle}
                  </p>
                )}
                <h2 className="truncate font-display text-2xl text-ivory">{film.title}</h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label={t.common.close}
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-ivory/20 text-ivory transition-colors duration-300 hover:border-champagne hover:text-champagne-light"
              >
                <X className="h-4 w-4" strokeWidth={1.8} />
              </button>
            </div>

            {failed ? (
              <div className="flex aspect-video flex-col items-center justify-center gap-5 p-8 text-center">
                <p className="max-w-sm text-sm text-ivory/65">{t.home.film.fallback}</p>
                {film.externalHref && (
                  <a
                    href={film.externalHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-outline-light btn-sm"
                  >
                    {t.home.film.download}
                  </a>
                )}
              </div>
            ) : (
              <video
                key={film.src}
                src={film.src}
                poster={film.poster}
                controls
                autoPlay
                playsInline
                preload="metadata"
                onError={() => setFailed(true)}
                className="aspect-video max-h-[72vh] w-full bg-black"
              />
            )}

            {!failed && film.externalHref && (
              <div className="flex items-center justify-between gap-4 border-t border-ivory/10 px-5 py-3 text-[0.65rem] text-ivory/45 sm:px-7">
                <span>{t.home.film.body}</span>
                <a
                  href={film.externalHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="shrink-0 underline decoration-ivory/30 underline-offset-4 transition-colors hover:text-champagne-light"
                >
                  {t.home.film.download}
                </a>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  )
}
