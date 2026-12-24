import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Minus, Plus } from 'lucide-react'
import clsx from 'clsx'
import { useI18n } from '../../i18n'
import { SectionIntro } from '../ui/DisplayText'

const ease = [0.22, 1, 0.36, 1] as const

const images = [
  { src: '/images/clinic/operatory.webp', position: 'center 35%' },
  { src: '/images/clinic/unit-detail.webp', position: 'center 45%' },
  { src: '/images/clinic/consultation.webp', position: 'center 45%' },
  { src: '/images/clinic/sterilization.webp', position: 'center 45%' },
]

export function Difference() {
  const { t } = useI18n()
  const d = t.home.difference
  const [active, setActive] = useState(0)

  return (
    <section className="grain relative isolate overflow-hidden bg-ink py-24 text-ivory md:py-32">
      <div aria-hidden="true" className="page-scrim absolute inset-0 opacity-70" />

      <div className="wrap relative z-10">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <SectionIntro tone="dark" eyebrow={d.eyebrow} title={d.title} intro={d.intro} />

            <div className="mt-10 border-t border-ivory/12">
              {d.pillars.map((pillar, index) => {
                const isActive = index === active
                const panelId = `difference-panel-${index}`
                return (
                  <div key={pillar.title} className="border-b border-ivory/12">
                    <button
                      type="button"
                      aria-expanded={isActive}
                      aria-controls={panelId}
                      onClick={() => setActive(index)}
                      className="group flex w-full items-start justify-between gap-4 py-5 text-start"
                    >
                      <span className="flex items-baseline gap-4">
                        <span
                          className={clsx(
                            'font-display text-sm italic transition-colors duration-300',
                            isActive ? 'text-champagne-light' : 'text-ivory/35',
                          )}
                        >
                          {String(index + 1).padStart(2, '0')}
                        </span>
                        <span
                          className={clsx(
                            'font-display text-[1.4rem] leading-snug transition-colors duration-300 sm:text-[1.55rem]',
                            isActive ? 'text-ivory' : 'text-ivory/55 group-hover:text-ivory/85',
                          )}
                        >
                          {pillar.title}
                        </span>
                      </span>
                      <span
                        aria-hidden="true"
                        className={clsx(
                          'mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border transition-all duration-500 ease-lux',
                          isActive
                            ? 'border-champagne bg-champagne text-ink'
                            : 'border-ivory/20 text-ivory/50 group-hover:border-ivory/50',
                        )}
                      >
                        {isActive ? (
                          <Minus className="h-3.5 w-3.5" strokeWidth={2} />
                        ) : (
                          <Plus className="h-3.5 w-3.5" strokeWidth={2} />
                        )}
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isActive && (
                        <motion.div
                          key="panel"
                          id={panelId}
                          role="region"
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.45, ease }}
                          className="overflow-hidden"
                        >
                          <p className="pb-6 ps-8 text-[0.92rem] leading-relaxed text-ivory/65">
                            {pillar.text}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                )
              })}
            </div>

            <p className="mt-6 text-[0.7rem] leading-relaxed text-ivory/40">{d.note}</p>
          </div>

          <div className="lg:col-span-7">
            <div className="relative mx-auto max-w-xl lg:ms-auto lg:me-0 lg:max-w-none">
              <div className="relative aspect-[4/4.4] overflow-hidden rounded-t-[999px] rounded-b-[2.5rem] border border-ivory/10 bg-ink-soft sm:aspect-[5/4.6] lg:aspect-[4/4.5]">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={active}
                    src={images[active].src}
                    alt={d.images[active]}
                    loading="lazy"
                    decoding="async"
                    style={{ objectPosition: images[active].position }}
                    initial={{ opacity: 0, scale: 1.05 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.65, ease }}
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                </AnimatePresence>
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/5 to-transparent"
                />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6 sm:p-8">
                  <div>
                    <p className="text-[0.58rem] font-bold tracking-[0.22em] text-champagne-light">
                      {String(active + 1).padStart(2, '0')} / {String(d.pillars.length).padStart(2, '0')}
                    </p>
                    <p className="mt-1.5 max-w-[16rem] font-display text-[1.7rem] font-medium leading-tight text-ivory">
                      {d.caption}
                    </p>
                  </div>
                  <span className="hidden shrink-0 rounded-full border border-ivory/20 bg-ink/50 px-3.5 py-1.5 text-[0.56rem] font-semibold uppercase tracking-[0.16em] text-ivory/70 backdrop-blur sm:inline-block">
                    {t.common.editorialVisual}
                  </span>
                </div>
              </div>
              <div
                aria-hidden="true"
                className="absolute -bottom-5 -start-5 -z-10 h-44 w-44 rounded-full border border-champagne/25"
              />
              <div
                aria-hidden="true"
                className="absolute -top-4 -end-4 -z-10 h-24 w-24 rounded-full bg-champagne/10 blur-2xl"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
