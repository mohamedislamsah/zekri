import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight, Info, Search, X } from 'lucide-react'
import clsx from 'clsx'
import { useI18n } from '../i18n'
import { usePageMeta } from '../hooks/usePageMeta'
import { doctors, type Department } from '../data/doctors'
import { whatsappLink } from '../data/clinic'
import { PageHero } from '../components/ui/PageHero'
import { SectionIntro } from '../components/ui/DisplayText'
import { Reveal } from '../components/ui/Reveal'
import { CtaBand } from '../components/ui/CtaBand'

type Filter = 'all' | Department

export function Specialists() {
  const { t, pick } = useI18n()
  usePageMeta(t.meta.specialists.title, t.meta.specialists.desc)
  const sp = t.specialistsPage
  const d = sp.directory

  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState<Filter>('all')

  const departments = useMemo(() => {
    const map = new Map<Department, (typeof doctors)[number]['departmentLabel']>()
    doctors.forEach((doctor) => {
      if (!map.has(doctor.department)) map.set(doctor.department, doctor.departmentLabel)
    })
    return Array.from(map.entries())
  }, [])

  const normalize = (value: string) =>
    value
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')

  const filtered = doctors.filter((doctor) => {
    const matchesDept = filter === 'all' || doctor.department === filter
    const haystack = normalize(
      [pick(doctor.name), doctor.name.en, doctor.name.fr, doctor.name.ar, pick(doctor.role)].join(' '),
    )
    const matchesQuery = normalize(query.trim()) === '' || haystack.includes(normalize(query.trim()))
    return matchesDept && matchesQuery
  })

  const hasActiveFilters = filter !== 'all' || query.trim() !== ''
  const resetFilters = () => {
    setQuery('')
    setFilter('all')
  }

  const countLabel = `${filtered.length} ${filtered.length === 1 ? d.countSingular : d.countPlural}`

  return (
    <>
      <PageHero
        eyebrow={sp.hero.eyebrow}
        title={sp.hero.title}
        intro={sp.hero.intro}
        visual={{
          src: '/images/clinic/waiting-light.webp',
          alt: t.common.conceptVisual,
          position: 'center 60%',
          badge: t.common.editorialVisual,
          caption: t.common.conceptVisual,
        }}
      />

      <section className="bg-ivory py-20 md:py-28">
        <div className="wrap">
          <Reveal>
            <SectionIntro eyebrow={d.eyebrow} title={d.title} intro={d.intro} />
          </Reveal>

          {/* Controls */}
          <Reveal delay={0.08}>
            <div className="mt-10 flex flex-col gap-5 border-t border-ink/10 pt-7 lg:flex-row lg:items-center lg:justify-between">
              <div className="relative w-full lg:max-w-xs">
                <label htmlFor="specialist-search" className="sr-only">
                  {d.searchLabel}
                </label>
                <Search
                  className="pointer-events-none absolute start-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink/40"
                  aria-hidden="true"
                />
                <input
                  id="specialist-search"
                  type="search"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder={d.searchPlaceholder}
                  className="w-full rounded-full border border-ink/15 bg-white py-3 ps-11 pe-11 text-sm text-ink placeholder:text-ink/35 transition-colors duration-300 focus:border-bronze focus:outline-none focus-visible:ring-2 focus-visible:ring-champagne/40"
                />
                {query !== '' && (
                  <button
                    type="button"
                    onClick={() => setQuery('')}
                    aria-label={t.common.reset}
                    className="absolute end-3 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full text-ink/45 transition-colors hover:bg-ink/5 hover:text-ink"
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                  </button>
                )}
              </div>

              <div
                role="group"
                aria-label={d.filterLabel}
                className="flex flex-wrap items-center gap-2"
              >
                <button
                  type="button"
                  aria-pressed={filter === 'all'}
                  onClick={() => setFilter('all')}
                  className={clsx(
                    'rounded-full border px-4 py-2 text-[0.68rem] font-bold uppercase tracking-[0.14em] transition-all duration-300',
                    filter === 'all'
                      ? 'border-ink bg-ink text-ivory'
                      : 'border-ink/15 text-ink/65 hover:border-ink/50 hover:text-ink',
                  )}
                >
                  {t.common.all}
                </button>
                {departments.map(([key, label]) => (
                  <button
                    key={key}
                    type="button"
                    aria-pressed={filter === key}
                    onClick={() => setFilter(key)}
                    className={clsx(
                      'rounded-full border px-4 py-2 text-[0.68rem] font-bold uppercase tracking-[0.14em] transition-all duration-300',
                      filter === key
                        ? 'border-ink bg-ink text-ivory'
                        : 'border-ink/15 text-ink/65 hover:border-ink/50 hover:text-ink',
                    )}
                  >
                    {pick(label)}
                  </button>
                ))}
              </div>
            </div>

            <p className="mt-5 text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-ink/45" aria-live="polite">
              {countLabel}
            </p>
          </Reveal>

          {filtered.length === 0 ? (
            <div className="mt-10 rounded-[2rem] border border-dashed border-ink/15 bg-cream px-6 py-16 text-center">
              <h3 className="font-display text-3xl text-ink">{d.emptyTitle}</h3>
              <p className="mx-auto mt-3 max-w-md text-sm text-ink/55">{d.emptyText}</p>
              <button
                type="button"
                onClick={resetFilters}
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-[0.66rem] font-bold uppercase tracking-[0.16em] text-ivory transition-colors hover:bg-charcoal"
              >
                {d.clear}
              </button>
            </div>
          ) : (
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filtered.map((doctor, index) => (
                <Reveal key={doctor.slug} delay={Math.min(index * 0.06, 0.3)} className="h-full">
                  <Link
                    to={`/specialists/${doctor.slug}`}
                    className="group flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-ink/8 bg-white transition-all duration-500 ease-lux hover:-translate-y-1.5 hover:border-bronze/25 hover:shadow-[0_36px_60px_-36px_rgba(16,35,41,0.4)]"
                  >
                    <div className="relative overflow-hidden bg-ink">
                      <img
                        src={doctor.image}
                        alt={pick(doctor.imageAlt)}
                        loading="lazy"
                        decoding="async"
                        className="aspect-[4/4.4] w-full object-cover transition-transform duration-[1.3s] ease-lux group-hover:scale-[1.04]"
                        style={{ objectPosition: 'center 15%' }}
                      />
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-gradient-to-t from-ink via-ink/25 to-transparent"
                      />
                      <span
                        className={clsx(
                          'absolute start-4 top-4 rounded-full px-3 py-1 text-[0.55rem] font-bold uppercase tracking-[0.18em]',
                          doctor.verified
                            ? 'bg-champagne text-ink'
                            : 'border border-white/15 bg-ink/60 text-ivory/85 backdrop-blur-md',
                        )}
                      >
                        {doctor.verified ? t.doctor.founderBadge : t.doctor.teamBadge}
                      </span>
                      <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                        <h3 className="font-display text-[1.75rem] font-medium leading-tight text-ivory">
                          {pick(doctor.name)}
                        </h3>
                        <p className="mt-1 text-[0.72rem] leading-snug text-champagne-light">
                          {pick(doctor.role)}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-1 flex-col p-5 sm:p-6">
                      <p className="text-[0.58rem] font-bold uppercase tracking-[0.18em] text-ink/40">
                        {t.doctor.departmentLabel}
                      </p>
                      <p className="mt-1 text-[0.9rem] font-semibold text-ink/80">
                        {pick(doctor.departmentLabel)}
                      </p>

                      <div className="mt-4 flex flex-wrap items-center gap-2">
                        <span
                          className={clsx(
                            'inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[0.6rem] font-semibold',
                            doctor.verified
                              ? 'bg-[#e6efe9] text-[#2c5a47]'
                              : 'bg-ink/5 text-ink/55',
                          )}
                        >
                          <span
                            aria-hidden="true"
                            className={clsx(
                              'h-1.5 w-1.5 rounded-full',
                              doctor.verified ? 'bg-[#3f7f63]' : 'bg-ink/30',
                            )}
                          />
                          {doctor.verified ? d.verifiedChip : d.pendingChip}
                        </span>
                      </div>

                      <div className="mt-5 flex items-center justify-between gap-3 border-t border-ink/8 pt-4">
                        <span className="text-[0.62rem] font-bold uppercase tracking-[0.18em] text-ink">
                          {t.common.viewProfile}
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

          <p className="mt-9 flex max-w-3xl items-start gap-2.5 text-[0.72rem] leading-relaxed text-ink/45">
            <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-bronze" aria-hidden="true" />
            {d.note}
          </p>
        </div>
      </section>

      <CtaBand
        eyebrow={t.home.finalCta.eyebrow}
        title={sp.cta.title}
        text={sp.cta.text}
        primary={{ label: sp.cta.primary, to: '/appointment' }}
        secondary={{ label: sp.cta.secondary, href: whatsappLink(t.booking.confirmation.whatsappIntro) }}
        image="/images/clinic/consultation.webp"
      />
    </>
  )
}
