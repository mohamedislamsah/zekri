import { Link } from 'react-router-dom'
import { ArrowUpRight, Users } from 'lucide-react'
import { useI18n } from '../../i18n'
import { doctors, founder } from '../../data/doctors'
import { SectionIntro } from '../ui/DisplayText'
import { Reveal } from '../ui/Reveal'
import { Button, TextLink } from '../ui/Button'

export function SpecialistsPreview() {
  const { t, pick } = useI18n()
  const h = t.home.specialists
  const others = doctors.filter((doctor) => doctor.slug !== founder.slug)

  return (
    <section className="bg-ivory py-24 md:py-32">
      <div className="wrap">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <SectionIntro eyebrow={h.eyebrow} title={h.title} intro={h.intro} className="max-w-2xl" />
          <Button to="/specialists" variant="outline-ink" size="sm" className="self-start md:self-auto">
            {h.cta}
          </Button>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-12 lg:gap-7">
          <Reveal className="lg:col-span-5">
            <article className="group relative flex h-full flex-col overflow-hidden rounded-[2rem] border border-ink/8 bg-ink text-ivory">
              <div className="relative overflow-hidden">
                <img
                  src={founder.image}
                  alt={pick(founder.imageAlt)}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[4/4.4] w-full object-cover transition-transform duration-[1.4s] ease-lux group-hover:scale-[1.04]"
                  style={{ objectPosition: 'center 16%' }}
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-ink via-ink/25 to-transparent"
                />
                <span className="absolute start-5 top-5 rounded-full bg-champagne px-3.5 py-1.5 text-[0.58rem] font-bold uppercase tracking-[0.2em] text-ink">
                  {t.labels.founder}
                </span>
                <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
                  <p className="font-display text-[2.1rem] font-medium leading-none">
                    {pick(founder.name)}
                  </p>
                  <p className="mt-2 max-w-xs text-[0.76rem] leading-relaxed text-champagne-light">
                    {pick(founder.role)}
                  </p>
                </div>
              </div>

              <div className="flex flex-1 flex-col p-6 sm:p-8">
                <p className="text-[0.92rem] leading-relaxed text-ivory/65">{h.founderNote}</p>
                <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-ivory/10 pt-5">
                  <TextLink to={`/specialists/${founder.slug}`} tone="dark">
                    {h.viewFounder}
                  </TextLink>
                  <span className="inline-flex items-center gap-2 rounded-full border border-ivory/15 px-3.5 py-1.5 text-[0.62rem] font-semibold text-ivory/65">
                    <Users className="h-3.5 w-3.5 text-champagne" aria-hidden="true" />
                    {t.stats.specialists} {h.countUnit}
                  </span>
                </div>
              </div>
            </article>
          </Reveal>

          <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
            {others.map((doctor, index) => (
              <Reveal key={doctor.slug} delay={index * 0.06} className="h-full">
                <Link
                  to={`/specialists/${doctor.slug}`}
                  className="group flex h-full items-center gap-4 rounded-[1.6rem] border border-ink/8 bg-cream p-4 transition-all duration-500 ease-lux hover:-translate-y-1 hover:border-bronze/30 hover:shadow-[0_26px_50px_-30px_rgba(16,35,41,0.35)] sm:flex-col sm:items-stretch sm:p-5"
                >
                  <div className="relative w-24 shrink-0 overflow-hidden rounded-[1.2rem] sm:w-full">
                    <img
                      src={doctor.image}
                      alt={pick(doctor.imageAlt)}
                      loading="lazy"
                      decoding="async"
                      className="aspect-[4/5] w-full object-cover transition-transform duration-[1.2s] ease-lux group-hover:scale-[1.05]"
                      style={{ objectPosition: 'center 14%' }}
                    />
                  </div>
                  <div className="flex flex-1 items-center justify-between gap-3">
                    <div>
                      <h3 className="font-display text-[1.5rem] font-medium leading-tight text-ink">
                        {pick(doctor.name)}
                      </h3>
                      <p className="mt-1 text-[0.66rem] font-semibold uppercase tracking-[0.14em] text-bronze">
                        {pick(doctor.role)}
                      </p>
                    </div>
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-ink/15 text-ink transition-all duration-500 group-hover:border-ink group-hover:bg-ink group-hover:text-ivory">
                      <ArrowUpRight className="dir-flip h-4 w-4" aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>

        <p className="mt-8 max-w-3xl text-[0.72rem] leading-relaxed text-ink/45">{h.directoryNote}</p>
      </div>
    </section>
  )
}
