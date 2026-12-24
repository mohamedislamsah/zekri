import clsx from 'clsx'
import { ExternalLink } from 'lucide-react'
import { useI18n } from '../../i18n'
import { clinic, stats } from '../../data/clinic'
import { AnimatedNumber } from '../ui/AnimatedNumber'
import { services } from '../../data/services'
import { Marquee } from '../ui/Marquee'

export function StatsBand() {
  const { t } = useI18n()
  return (
    <section className="relative border-b border-ivory/10 bg-ink-deep text-ivory">
      <div className="wrap py-10 md:py-12">
        <div className="grid grid-cols-2 gap-y-8 lg:grid-cols-4">
          {stats.map((stat, index) => (
            <div
              key={stat.key}
              className={clsx(
                'flex flex-col gap-1.5 px-4 sm:px-6 lg:px-9',
                index === 0 && 'ps-0 lg:ps-0',
                index % 2 === 1 && 'border-s border-ivory/10',
                index !== 0 && 'lg:border-s lg:border-ivory/10',
              )}
            >
              <span className="display text-[clamp(2.4rem,4.4vw,3.7rem)] font-light leading-none text-champagne-light">
                {stat.key === 'founded' ? (
                  t.stats.founded
                ) : (
                  <AnimatedNumber value={stat.value} decimals={stat.decimals} suffix={stat.suffix} />
                )}
              </span>
              <span className="text-[0.66rem] font-semibold uppercase tracking-[0.18em] text-ivory/55">
                {t.stats[stat.labelKey]}
              </span>
            </div>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-t border-ivory/10 pt-5 text-[0.68rem] text-ivory/40">
          <span className="eyebrow text-[0.6rem] text-champagne/80">{t.home.trust.eyebrow}</span>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <span>{t.stats.note}</span>
            <a
              href={clinic.google.reviews}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-ivory/70 underline decoration-ivory/20 underline-offset-4 transition-colors hover:text-champagne-light"
            >
              {t.stats.googleLink}
              <ExternalLink className="h-3 w-3" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

export function SpecialtyStrip() {
  const { t, pick } = useI18n()
  const items = services.map((service) => pick(service.name))
  return (
    <section aria-label={t.nav.treatments} className="overflow-hidden border-b border-ink/10 bg-ivory-deep py-4">
      <Marquee items={items} tone="light" />
    </section>
  )
}
