import { Link } from 'react-router-dom'
import { ArrowUpRight, Info } from 'lucide-react'
import clsx from 'clsx'
import { useI18n } from '../../i18n'
import { services } from '../../data/services'
import { SectionIntro } from '../ui/DisplayText'
import { Reveal } from '../ui/Reveal'
import { Button } from '../ui/Button'

export function TreatmentsShowcase() {
  const { t, pick } = useI18n()
  const h = t.home.treatments

  return (
    <section className="relative bg-cream py-24 md:py-32">
      <div className="wrap">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <SectionIntro eyebrow={h.eyebrow} title={h.title} intro={h.intro} className="max-w-2xl" />
          <Button to="/services" variant="outline-ink" size="sm" className="self-start md:self-auto">
            {h.cta}
          </Button>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => {
            const featured = index === 0
            return (
              <Reveal
                key={service.slug}
                delay={Math.min(index * 0.06, 0.3)}
                className={clsx('h-full', featured && 'sm:col-span-2 lg:col-span-1')}
              >
                <Link
                  to={`/services/${service.slug}`}
                  className={clsx(
                    'group flex h-full flex-col overflow-hidden rounded-[1.75rem] border transition-all duration-500 ease-lux hover:-translate-y-1.5 hover:shadow-[0_36px_60px_-36px_rgba(16,35,41,0.45)]',
                    featured
                      ? 'border-champagne/30 bg-ink text-ivory'
                      : 'border-ink/8 bg-white text-ink',
                  )}
                >
                  <div className="relative overflow-hidden">
                    <img
                      src={service.image}
                      alt={pick(service.imageAlt)}
                      loading="lazy"
                      decoding="async"
                      style={{ objectPosition: service.position }}
                      className={clsx(
                        'w-full object-cover transition-transform duration-[1.2s] ease-lux group-hover:scale-[1.05]',
                        featured ? 'aspect-[16/9] sm:aspect-[16/8] lg:aspect-[16/10]' : 'aspect-[16/10]',
                      )}
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-ink/45 via-transparent to-transparent"
                    />
                    <span
                      className={clsx(
                        'absolute start-4 top-4 rounded-full px-3 py-1 text-[0.56rem] font-bold uppercase tracking-[0.17em] backdrop-blur-md',
                        featured ? 'bg-champagne text-ink' : 'bg-cream/90 text-ink/80',
                      )}
                    >
                      {t.serviceCats[service.category]}
                    </span>
                    <span
                      className={clsx(
                        'absolute end-4 top-4 font-display text-2xl italic leading-none',
                        featured ? 'text-champagne-light' : 'text-cream/95',
                      )}
                    >
                      {service.index}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col p-6 sm:p-7">
                    <h3 className="font-display text-[1.75rem] font-medium leading-tight">
                      {pick(service.name)}
                    </h3>
                    <p
                      className={clsx(
                        'mt-3 flex-1 text-[0.88rem] leading-relaxed',
                        featured ? 'text-ivory/65' : 'text-ink/60',
                      )}
                    >
                      {pick(service.short)}
                    </p>
                    <div
                      className={clsx(
                        'mt-6 flex items-center justify-between gap-4 border-t pt-5',
                        featured ? 'border-ivory/10' : 'border-ink/8',
                      )}
                    >
                      <span className="text-[0.64rem] font-bold uppercase tracking-[0.18em]">
                        {t.common.exploreTreatment}
                      </span>
                      <span
                        className={clsx(
                          'flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-all duration-500 group-hover:border-champagne group-hover:bg-champagne group-hover:text-ink',
                          featured ? 'border-ivory/20 text-ivory' : 'border-ink/15 text-ink',
                        )}
                      >
                        <ArrowUpRight
                          className="dir-flip h-4 w-4 transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                          aria-hidden="true"
                        />
                      </span>
                    </div>
                  </div>
                </Link>
              </Reveal>
            )
          })}
        </div>

        <p className="mt-8 flex max-w-3xl items-start gap-2.5 text-[0.72rem] leading-relaxed text-ink/45">
          <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-bronze" aria-hidden="true" />
          <span>
            {t.serviceDetail.visualNote} {t.common.priceNote}
          </span>
        </p>
      </div>
    </section>
  )
}
