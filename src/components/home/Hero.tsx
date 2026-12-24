import { motion, useReducedMotion } from 'framer-motion'
import { MapPin } from 'lucide-react'
import clsx from 'clsx'
import { useI18n } from '../../i18n'
import { DisplayText } from '../ui/DisplayText'
import { Reveal } from '../ui/Reveal'
import { Button } from '../ui/Button'
import { RotatingSeal } from '../ui/RotatingSeal'
import { ToothGlyph } from '../ui/Logo'
import { Stars } from '../ui/Stars'
import { clinic } from '../../data/clinic'

const ease = [0.22, 1, 0.36, 1] as const

export function Hero() {
  const { t } = useI18n()
  const reduce = useReducedMotion()
  const h = t.home.hero

  return (
    <section className="grain relative isolate flex min-h-[100svh] items-end overflow-hidden bg-ink text-ivory lg:items-center">
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <img
          src="/images/clinic/corridor.webp"
          alt=""
          aria-hidden="true"
          fetchPriority="high"
          decoding="async"
          className={clsx('h-full w-full object-cover', !reduce && 'hero-media')}
          style={{ objectPosition: '58% 45%' }}
        />
        <div aria-hidden="true" className="hero-scrim absolute inset-0" />
        <div
          aria-hidden="true"
          className="ring-pattern absolute -end-40 top-1/4 h-[40rem] w-[40rem] rounded-full opacity-30 [mask-image:radial-gradient(circle,black,transparent_70%)]"
        />
      </div>

      <div className="wrap relative z-10 w-full pb-24 pt-36 sm:pb-28 lg:pb-32 lg:pt-40">
        <div className="max-w-3xl xl:max-w-[52rem]">
          <Reveal>
            <p className="eyebrow text-champagne-light">{h.eyebrow}</p>
          </Reveal>

          <motion.h1
            initial={reduce ? false : { opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.08, ease }}
            className="display mt-7 text-[clamp(2.85rem,7.1vw,6.5rem)] text-ivory"
          >
            <DisplayText text={h.title} tone="dark" />
          </motion.h1>

          <motion.p
            initial={reduce ? false : { opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.24, ease }}
            className="mt-7 max-w-xl text-[1rem] leading-relaxed text-ivory/70 sm:text-[1.06rem]"
          >
            {h.subtitle}
          </motion.p>

          <motion.div
            initial={reduce ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.38, ease }}
            className="mt-10 flex flex-wrap items-center gap-3 sm:gap-4"
          >
            <Button to="/services" variant="primary" size="lg">
              {t.common.exploreTreatments}
            </Button>
            <Button to="/about" variant="outline-light" size="lg">
              {h.ctaSecondary}
            </Button>
          </motion.div>

          <motion.div
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.58 }}
            className="mt-12 flex flex-wrap items-center gap-x-7 gap-y-4 text-[0.82rem]"
          >
            <span className="flex items-center gap-3">
              <Stars value={clinic.google.rating} starClass="h-3.5 w-3.5" className="text-champagne" />
              <span className="text-ivory/80">
                <span className="font-semibold text-ivory">{clinic.google.rating}</span> {h.rating}
              </span>
            </span>
            <span aria-hidden="true" className="hidden h-4 w-px bg-ivory/20 sm:block" />
            <span className="text-ivory/60">{t.home.legacy.badge}</span>
            <span aria-hidden="true" className="hidden h-4 w-px bg-ivory/20 sm:block" />
            <span className="inline-flex items-center gap-2 text-ivory/60">
              <MapPin className="h-3.5 w-3.5 text-champagne" aria-hidden="true" />
              {clinic.address.full}
            </span>
          </motion.div>
        </div>
      </div>

      <RotatingSeal
        text={h.seal}
        className="pointer-events-none absolute bottom-14 end-[4.5%] z-10 hidden h-36 w-36 opacity-90 lg:block xl:end-[6%] xl:h-44 xl:w-44"
      >
        <div className="flex flex-col items-center gap-1">
          <ToothGlyph className="h-9 w-9" />
          <span className="text-[0.5rem] font-bold tracking-[0.24em]">EST. 2017</span>
        </div>
      </RotatingSeal>

      <div className="absolute bottom-7 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-3 text-[0.58rem] font-semibold uppercase tracking-[0.24em] text-ivory/45 lg:flex">
        <span>{t.common.scrollDown}</span>
        <span className="relative h-10 w-px overflow-hidden bg-ivory/15">
          <span className="absolute inset-0 block bg-champagne [animation:scrollLine_2.6s_ease-in-out_infinite]" />
        </span>
      </div>
    </section>
  )
}
