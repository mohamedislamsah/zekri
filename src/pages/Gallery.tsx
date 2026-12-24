import { useState } from 'react'
import { Play } from 'lucide-react'
import clsx from 'clsx'
import { useI18n } from '../i18n'
import { usePageMeta } from '../hooks/usePageMeta'
import {
  galleryFilters,
  galleryItems,
  type GalleryFilter,
} from '../data/gallery'
import { PageHero } from '../components/ui/PageHero'
import { Reveal } from '../components/ui/Reveal'
import { CtaBand } from '../components/ui/CtaBand'
import { GalleryLightbox, type LightboxEntry } from '../components/ui/GalleryLightbox'

export function Gallery() {
  const { t, pick } = useI18n()
  usePageMeta(t.meta.gallery.title, t.meta.gallery.desc)
  const gp = t.galleryPage

  const [filter, setFilter] = useState<GalleryFilter>('all')
  const [active, setActive] = useState<number | null>(null)

  const filtered = filter === 'all' ? galleryItems : galleryItems.filter((item) => item.categories.includes(filter))

  const entries: LightboxEntry[] = filtered.map((item) => ({
    id: item.id,
    title: pick(item.title),
    caption: pick(item.caption),
    kindLabel: gp.kinds[item.kind],
    image: item.image,
    alt: pick(item.alt),
    video: item.video,
  }))

  const countFor = (key: GalleryFilter) => {
    if (key === 'all') return galleryItems.length
    return galleryItems.filter((item) => item.categories.includes(key)).length
  }

  const selectFilter = (key: GalleryFilter) => {
    setFilter(key)
    setActive(null)
  }

  const countLabel = `${filtered.length} ${filtered.length === 1 ? gp.itemSuffix : gp.itemsSuffix}`
  const filterLabel = (key: GalleryFilter) => (key === 'all' ? gp.filters.all : gp.filters[key])

  return (
    <>
      <PageHero
        eyebrow={gp.hero.eyebrow}
        title={gp.hero.title}
        intro={gp.hero.intro}
        visual={{
          src: '/images/cases/case-1.webp',
          alt: t.home.gallery.intro,
          position: 'center 30%',
          badge: gp.kinds.case,
          caption: t.home.gallery.note,
        }}
      />

      <section className="bg-ivory py-16 md:py-24">
        <div className="wrap">
          {/* Filters */}
          <Reveal>
            <div
              role="group"
              aria-label={gp.filterLabel}
              className="flex flex-wrap items-center gap-2"
            >
              {galleryFilters.map((key) => {
                const selected = filter === key
                return (
                  <button
                    key={key}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => selectFilter(key)}
                    className={clsx(
                      'inline-flex items-center gap-2 rounded-full border px-4 py-2.5 text-[0.66rem] font-bold uppercase tracking-[0.13em] transition-all duration-300',
                      selected
                        ? 'border-ink bg-ink text-ivory'
                        : 'border-ink/12 bg-white/50 text-ink/60 hover:border-bronze/45 hover:text-ink',
                    )}
                  >
                    {filterLabel(key)}
                    <span
                      className={clsx(
                        'text-[0.58rem] font-semibold tabular-nums',
                        selected ? 'text-champagne-light' : 'text-ink/35',
                      )}
                    >
                      {String(countFor(key)).padStart(2, '0')}
                    </span>
                  </button>
                )
              })}
            </div>

            <p
              className="mt-6 text-[0.68rem] font-semibold uppercase tracking-[0.17em] text-ink/45"
              aria-live="polite"
            >
              {countLabel}
            </p>
          </Reveal>

          {/* Bento grid */}
          <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
            {filtered.map((item, index) => {
              const kindLabel = gp.kinds[item.kind]
              const isVideo = Boolean(item.video)
              return (
                <Reveal
                  key={item.id}
                  delay={Math.min((index % 6) * 0.05, 0.3)}
                  className={clsx(item.span === 'wide' && 'sm:col-span-2')}
                >
                  <button
                    type="button"
                    onClick={() => setActive(index)}
                    aria-label={`${isVideo ? gp.viewCase : gp.viewImage}: ${pick(item.title)}`}
                    className="group relative block h-full w-full overflow-hidden rounded-[1.5rem] border border-ink/8 bg-ink text-start shadow-[0_18px_40px_-28px_rgba(16,35,41,0.55)] transition-all duration-500 ease-lux hover:-translate-y-1 hover:border-bronze/30 hover:shadow-[0_34px_60px_-34px_rgba(16,35,41,0.6)]"
                  >
                    <img
                      src={item.image}
                      alt={pick(item.alt)}
                      loading="lazy"
                      decoding="async"
                      style={{ objectPosition: item.position }}
                      className={clsx(
                        'w-full object-cover transition-transform duration-[1.4s] ease-lux group-hover:scale-[1.06]',
                        item.span === 'wide' ? 'aspect-[16/10]' : 'aspect-[4/5]',
                      )}
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-ink-deep via-ink/20 to-ink/5"
                    />

                    {/* Kind label */}
                    <span
                      className={clsx(
                        'absolute start-4 top-4 rounded-full px-3 py-1 text-[0.55rem] font-bold uppercase tracking-[0.18em] backdrop-blur-md',
                        item.kind === 'case'
                          ? 'bg-champagne/95 text-ink'
                          : item.kind === 'team'
                            ? 'border border-white/20 bg-ivory/90 text-ink'
                            : 'border border-white/15 bg-ink/55 text-ivory/85',
                      )}
                    >
                      {kindLabel}
                    </span>

                    {/* Play affordance for case films */}
                    {isVideo && (
                      <span
                        aria-hidden="true"
                        className="absolute start-1/2 top-[38%] flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-ink/45 text-ivory backdrop-blur-md transition-all duration-500 group-hover:scale-110 group-hover:border-champagne group-hover:bg-champagne group-hover:text-ink"
                      >
                        <Play className="h-5 w-5 fill-current ps-0.5" />
                      </span>
                    )}

                    <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 sm:p-6">
                      <span className="block">
                        <span className="block font-display text-[1.45rem] font-medium leading-tight text-ivory sm:text-[1.6rem]">
                          {pick(item.title)}
                        </span>
                        <span className="mt-1.5 block text-[0.72rem] leading-snug text-ivory/60">
                          {pick(item.caption)}
                        </span>
                      </span>
                      <span
                        aria-hidden="true"
                        className="mb-1 hidden h-9 w-9 shrink-0 items-center justify-center rounded-full border border-ivory/20 text-ivory/85 transition-all duration-500 group-hover:border-champagne group-hover:bg-champagne group-hover:text-ink sm:flex"
                      >
                        {isVideo ? (
                          <Play className="h-3.5 w-3.5 fill-current ps-0.5" />
                        ) : (
                          <span className="text-base leading-none">+</span>
                        )}
                      </span>
                    </span>
                  </button>
                </Reveal>
              )
            })}
          </div>

          {/* Notes / consent */}
          <Reveal>
            <div className="mt-12 grid gap-6 rounded-[1.75rem] border border-ink/8 bg-cream p-6 sm:p-8 lg:grid-cols-2 lg:gap-12">
              <div>
                <p className="eyebrow text-bronze">{gp.consentTitle}</p>
                <p className="mt-3 text-[0.9rem] leading-relaxed text-ink/62">{gp.consentText}</p>
              </div>
              <p className="text-[0.82rem] leading-relaxed text-ink/50 lg:border-s lg:border-ink/10 lg:ps-12">
                {gp.note}
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <CtaBand
        eyebrow={gp.hero.eyebrow}
        title={gp.cta.title}
        text={gp.cta.text}
        primary={{ label: gp.cta.primary, to: '/appointment' }}
        secondary={{ label: gp.cta.secondary, to: '/services' }}
        image="/images/clinic/hall.webp"
      />

      <GalleryLightbox
        entries={entries}
        index={active}
        onChange={setActive}
        onClose={() => setActive(null)}
      />
    </>
  )
}
