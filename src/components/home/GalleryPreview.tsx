import { useState } from 'react'
import { Play } from 'lucide-react'
import { useI18n } from '../../i18n'
import { galleryItems, type GalleryItem } from '../../data/gallery'
import { SectionIntro } from '../ui/DisplayText'
import { Reveal } from '../ui/Reveal'
import { Button } from '../ui/Button'
import { FilmModal, type FilmSource } from '../ui/FilmModal'

export function GalleryPreview() {
  const { t, pick } = useI18n()
  const h = t.home.gallery
  const [film, setFilm] = useState<FilmSource | null>(null)
  const cases = galleryItems.filter((item) => item.kind === 'case').slice(0, 4)

  const openFilm = (item: GalleryItem) => {
    if (!item.video) return
    setFilm({
      src: item.video,
      poster: item.image,
      title: pick(item.title),
      subtitle: t.labels.clinicCase,
      externalHref: 'https://www.zekridental.com/',
    })
  }

  return (
    <section className="grain relative isolate overflow-hidden bg-ink py-24 text-ivory md:py-32">
      <div aria-hidden="true" className="page-scrim absolute inset-0 opacity-60" />

      <div className="wrap relative z-10">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <SectionIntro tone="dark" eyebrow={h.eyebrow} title={h.title} intro={h.intro} className="max-w-2xl" />
          <Button to="/gallery" variant="outline-light" size="sm" className="self-start md:self-auto">
            {h.cta}
          </Button>
        </div>

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {cases.map((item, index) => (
            <Reveal key={item.id} delay={index * 0.07}>
              <button
                type="button"
                onClick={() => openFilm(item)}
                aria-label={`${h.play}: ${pick(item.title)}`}
                className="group relative block w-full overflow-hidden rounded-[1.5rem] border border-ivory/10 bg-ink-soft text-start"
              >
                <img
                  src={item.image}
                  alt={pick(item.alt)}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[4/5] w-full object-cover transition-transform duration-[1.3s] ease-lux group-hover:scale-[1.06]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-ink-deep via-ink/15 to-transparent"
                />
                <span className="absolute start-4 top-4 rounded-full border border-white/15 bg-ink/60 px-3 py-1 text-[0.55rem] font-bold uppercase tracking-[0.18em] text-ivory/85 backdrop-blur-md">
                  {t.labels.clinicCase}
                </span>
                <span className="absolute start-1/2 top-[38%] flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-ink/45 text-ivory backdrop-blur-md transition-all duration-500 group-hover:scale-110 group-hover:border-champagne group-hover:bg-champagne group-hover:text-ink">
                  <Play className="h-5 w-5 fill-current ps-0.5" aria-hidden="true" />
                </span>
                <span className="absolute inset-x-0 bottom-0 p-5">
                  <span className="block font-display text-[1.42rem] font-medium leading-tight text-ivory">
                    {pick(item.title)}
                  </span>
                  <span className="mt-1 block text-[0.68rem] leading-snug text-ivory/55">
                    {pick(item.caption)}
                  </span>
                </span>
              </button>
            </Reveal>
          ))}
        </div>

        <p className="mt-8 max-w-3xl text-[0.72rem] leading-relaxed text-ivory/45">{h.note}</p>
      </div>

      <FilmModal open={film !== null} onClose={() => setFilm(null)} film={film} />
    </section>
  )
}
