import { useCallback, useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, Play, X } from 'lucide-react'
import { useLockBodyScroll } from '../../hooks/useLockBodyScroll'
import { useI18n } from '../../i18n'

export interface LightboxEntry {
  id: string
  title: string
  caption: string
  kindLabel: string
  image: string
  alt: string
  video?: string
}

interface GalleryLightboxProps {
  entries: LightboxEntry[]
  index: number | null
  onChange: (index: number) => void
  onClose: () => void
}

const OFFICIAL_SITE = 'https://www.zekridental.com/'

export function GalleryLightbox({ entries, index, onChange, onClose }: GalleryLightboxProps) {
  const { t, dir } = useI18n()
  const open = index !== null && index >= 0 && index < entries.length
  const current = open ? entries[index] : null
  const [videoFailed, setVideoFailed] = useState(false)
  useLockBodyScroll(open)

  useEffect(() => {
    setVideoFailed(false)
  }, [current?.id])

  const go = useCallback(
    (step: 1 | -1) => {
      if (index === null || entries.length === 0) return
      onChange((index + step + entries.length) % entries.length)
    },
    [entries.length, index, onChange],
  )

  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
      if (event.key === 'ArrowRight') go(dir === 'rtl' ? -1 : 1)
      if (event.key === 'ArrowLeft') go(dir === 'rtl' ? 1 : -1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose, go, dir])

  const labels = t.galleryPage.lightbox

  return createPortal(
    <AnimatePresence>
      {open && current && index !== null && (
        <motion.div
          key="gallery-lightbox"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-[120] flex flex-col bg-ink-deep/97 backdrop-blur-xl"
          role="dialog"
          aria-modal="true"
          aria-label={current.title}
        >
          <div className="flex items-center justify-between gap-4 px-5 py-4 sm:px-8">
            <div className="flex items-center gap-3">
              <span className="rounded-full border border-champagne/30 bg-champagne/10 px-3 py-1 text-[0.6rem] font-bold uppercase tracking-[0.2em] text-champagne-light">
                {current.kindLabel}
              </span>
              <span className="font-display text-lg text-ivory/70 tabular-nums">
                {String(index + 1).padStart(2, '0')}{' '}
                <span className="text-ivory/35">{labels.counter}</span>{' '}
                {String(entries.length).padStart(2, '0')}
              </span>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label={labels.close}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-ivory/20 text-ivory transition-colors duration-300 hover:border-champagne hover:text-champagne-light"
            >
              <X className="h-5 w-5" strokeWidth={1.7} />
            </button>
          </div>

          <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 sm:px-20">
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label={labels.prev}
              className="absolute start-3 z-10 hidden h-12 w-12 items-center justify-center rounded-full border border-ivory/20 bg-ink/50 text-ivory transition-colors duration-300 hover:border-champagne hover:text-champagne-light sm:flex sm:start-6"
            >
              <ChevronLeft className="h-5 w-5 rtl:-scale-x-100" strokeWidth={1.7} />
            </button>

            <motion.figure
              key={current.id}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="flex max-h-full w-full max-w-5xl flex-col items-center gap-4"
            >
              <div className="flex min-h-0 w-full flex-1 items-center justify-center">
                {current.video ? (
                  <div className="relative w-full max-w-4xl overflow-hidden rounded-2xl border border-ivory/10 bg-black shadow-2xl">
                    {videoFailed ? (
                      <div className="flex aspect-video flex-col items-center justify-center gap-5 p-8 text-center">
                        <p className="max-w-sm text-sm text-ivory/65">{labels.videoError}</p>
                        <a href={OFFICIAL_SITE} target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-sm">
                          {labels.watchOfficial}
                        </a>
                      </div>
                    ) : (
                      <video
                        key={current.id}
                        src={current.video}
                        poster={current.image}
                        controls
                        autoPlay
                        playsInline
                        preload="metadata"
                        onError={() => setVideoFailed(true)}
                        className="aspect-video max-h-[62vh] w-full bg-black"
                      />
                    )}
                  </div>
                ) : (
                  <img
                    src={current.image}
                    alt={current.alt}
                    className="max-h-[64vh] w-auto max-w-full rounded-2xl object-contain shadow-2xl"
                  />
                )}
              </div>

              <figcaption className="w-full max-w-3xl text-center">
                <h2 className="font-display text-[1.6rem] font-medium leading-tight text-ivory sm:text-[1.9rem]">
                  {current.title}
                </h2>
                <p className="mt-1.5 text-[0.82rem] leading-relaxed text-ivory/55">{current.caption}</p>
                {current.video && !videoFailed && (
                  <p className="mt-2 inline-flex items-center gap-2 text-[0.6rem] font-bold uppercase tracking-[0.2em] text-champagne-light/80">
                    <Play className="h-3 w-3" aria-hidden="true" /> {labels.play}
                  </p>
                )}
              </figcaption>
            </motion.figure>

            <button
              type="button"
              onClick={() => go(1)}
              aria-label={labels.next}
              className="absolute end-3 z-10 hidden h-12 w-12 items-center justify-center rounded-full border border-ivory/20 bg-ink/50 text-ivory transition-colors duration-300 hover:border-champagne hover:text-champagne-light sm:flex sm:end-6"
            >
              <ChevronRight className="h-5 w-5 rtl:-scale-x-100" strokeWidth={1.7} />
            </button>
          </div>

          <div className="flex items-center justify-center gap-3 px-5 pb-6 pt-4 sm:hidden">
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label={labels.prev}
              className="flex h-11 items-center gap-2 rounded-full border border-ivory/20 px-5 text-[0.65rem] font-bold uppercase tracking-[0.18em] text-ivory"
            >
              <ChevronLeft className="h-4 w-4 rtl:-scale-x-100" /> {t.common.previous}
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label={labels.next}
              className="flex h-11 items-center gap-2 rounded-full border border-ivory/20 px-5 text-[0.65rem] font-bold uppercase tracking-[0.18em] text-ivory"
            >
              {t.common.next} <ChevronRight className="h-4 w-4 rtl:-scale-x-100" />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  )
}
