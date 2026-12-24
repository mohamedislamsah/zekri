import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight, Info } from 'lucide-react'
import clsx from 'clsx'
import { useI18n } from '../i18n'
import { usePageMeta } from '../hooks/usePageMeta'
import { services, type ServiceCategory } from '../data/services'
import { whatsappLink } from '../data/clinic'
import { PageHero } from '../components/ui/PageHero'
import { SectionIntro } from '../components/ui/DisplayText'
import { Reveal } from '../components/ui/Reveal'
import { Button } from '../components/ui/Button'

type Filter = 'all' | ServiceCategory

const categories: Filter[] = ['all', 'implantology', 'aesthetic', 'orthodontics', 'surgery', 'preventive']

export function Services() {
  const { t, pick } = useI18n()
  usePageMeta(t.meta.services.title, t.meta.services.desc)
  const p = t.servicesPage
  const [filter, setFilter] = useState<Filter>('all')

  const visible = filter === 'all' ? services : services.filter((service) => service.category === filter)

  return (
    <>
      <PageHero
        eyebrow={p.hero.eyebrow}
        title={p.hero.title}
        intro={p.hero.intro}
        visual={{
          src: '/images/clinic/operatory.webp',
          alt: t.serviceDetail.visualNote,
          position: 'center 35%',
          badge: t.common.editorialVisual,
          caption: t.serviceDetail.visualNote,
        }}
      />

      <section className="bg-ivory py-20 md:py-28">
        <div className="wrap">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <Reveal>
              <SectionIntro eyebrow={p.list.eyebrow} title={p.list.title} intro={p.list.intro} className="max-w-2xl" />
            </Reveal>
          </div>

          <Reveal delay={0.08}>
            <div
              role="group"
              aria-label={p.list.filterLabel}
              className="mt-10 flex flex-wrap gap-2 border-t border-ink/10 pt-7"
            >
              {categories.map((category) => {
                const active = filter === category
                const count =
                  category === 'all'
                    ? services.length
                    : services.filter((service) => service.category === category).length
                return (
                  <button
                    key={category}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setFilter(category)}
                    className={clsx(
                      'inline-flex items-center gap-2 rounded-full border px-4 py-2 text-[0.68rem] font-bold uppercase tracking-[0.14em] transition-all duration-300',
                      active
                        ? 'border-ink bg-ink text-ivory'
                        : 'border-ink/15 text-ink/65 hover:border-ink/50 hover:text-ink',
                    )}
                  >
                    {t.serviceCats[category]}
                    <span className={clsx('text-[0.6rem]', active ? 'text-champagne-light' : 'text-ink/35')}>
                      {String(count).padStart(2, '0')}
                    </span>
                  </button>
                )
              })}
            </div>
          </Reveal>

          {visible.length === 0 ? (
            <div className="mt-12 rounded-[2rem] border border-dashed border-ink/15 bg-cream px-6 py-16 text-center">
              <p className="font-display text-2xl text-ink/70">{p.list.empty}</p>
              <button
                type="button"
                onClick={() => setFilter('all')}
                className="mt-5 text-[0.68rem] font-bold uppercase tracking-[0.18em] text-bronze underline underline-offset-4"
              >
                {p.list.emptyReset}
              </button>
            </div>
          ) : (
            <div key={filter} className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {visible.map((service, index) => (
                <Reveal key={service.slug} delay={Math.min(index * 0.06, 0.3)} className="h-full">
                  <Link
                    to={`/services/${service.slug}`}
                    className="group flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-ink/8 bg-white transition-all duration-500 ease-lux hover:-translate-y-1.5 hover:border-bronze/25 hover:shadow-[0_36px_60px_-36px_rgba(16,35,41,0.4)]"
                  >
                    <div className="relative overflow-hidden">
                      <img
                        src={service.image}
                        alt={pick(service.imageAlt)}
                        loading="lazy"
                        decoding="async"
                        style={{ objectPosition: service.position }}
                        className="aspect-[16/10] w-full object-cover transition-transform duration-[1.2s] ease-lux group-hover:scale-[1.05]"
                      />
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-gradient-to-t from-ink/40 via-transparent to-transparent"
                      />
                      <span className="absolute start-4 top-4 rounded-full bg-cream/92 px-3 py-1 text-[0.56rem] font-bold uppercase tracking-[0.17em] text-ink/80 backdrop-blur-md">
                        {t.serviceCats[service.category]}
                      </span>
                      <span className="absolute end-4 top-3.5 font-display text-2xl italic leading-none text-cream/95">
                        {service.index}
                      </span>
                    </div>

                    <div className="flex flex-1 flex-col p-6 sm:p-7">
                      <h3 className="font-display text-[1.8rem] font-medium leading-tight text-ink">
                        {pick(service.name)}
                      </h3>
                      <p className="mt-1.5 font-display text-[1.05rem] italic leading-snug text-bronze">
                        {pick(service.tagline)}
                      </p>
                      <p className="mt-3 flex-1 text-[0.88rem] leading-relaxed text-ink/60">
                        {pick(service.short)}
                      </p>
                      <div className="mt-6 flex items-center justify-between gap-4 border-t border-ink/8 pt-5">
                        <span className="text-[0.64rem] font-bold uppercase tracking-[0.18em] text-ink">
                          {t.common.exploreTreatment}
                        </span>
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-ink/15 text-ink transition-all duration-500 group-hover:border-ink group-hover:bg-ink group-hover:text-ivory">
                          <ArrowUpRight className="dir-flip h-4 w-4" aria-hidden="true" />
                        </span>
                      </div>
                    </div>
                  </Link>
                </Reveal>
              ))}
            </div>
          )}

          <p className="mt-8 flex max-w-3xl items-start gap-2.5 text-[0.72rem] leading-relaxed text-ink/45">
            <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-bronze" aria-hidden="true" />
            <span>
              {t.serviceDetail.visualNote} {t.common.priceNote}
            </span>
          </p>
        </div>
      </section>

      {/* Help band */}
      <section className="bg-ivory pb-24 pt-2 md:pb-28">
        <div className="wrap">
          <Reveal>
            <div className="grain relative isolate overflow-hidden rounded-[2.25rem] bg-ink px-6 py-12 text-ivory sm:px-12 md:px-16 md:py-16">
              <div aria-hidden="true" className="page-scrim absolute inset-0 opacity-80" />
              <div
                aria-hidden="true"
                className="ring-pattern absolute -end-24 -top-24 h-80 w-80 rounded-full opacity-40"
              />
              <div className="relative z-10 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
                <div className="max-w-xl">
                  <p className="eyebrow text-champagne-light">{p.list.eyebrow}</p>
                  <h2 className="display mt-4 text-[clamp(2rem,4vw,3.2rem)] text-ivory">{p.help.title}</h2>
                  <p className="mt-4 text-[0.95rem] leading-relaxed text-ivory/65">{p.help.text}</p>
                </div>
                <div className="flex shrink-0 flex-wrap gap-3">
                  <Button to="/appointment" variant="primary">
                    {p.help.ctaBook}
                  </Button>
                  <Button href={whatsappLink(t.booking.confirmation.whatsappIntro)} variant="outline-light">
                    {p.help.ctaWhatsApp}
                  </Button>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
