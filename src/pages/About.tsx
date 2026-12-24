import { useState } from 'react'
import { Check, Info, Play } from 'lucide-react'
import { useI18n } from '../i18n'
import { usePageMeta } from '../hooks/usePageMeta'
import { stats } from '../data/clinic'
import { founder } from '../data/doctors'
import { PageHero } from '../components/ui/PageHero'
import { SectionIntro } from '../components/ui/DisplayText'
import { Reveal } from '../components/ui/Reveal'
import { Button } from '../components/ui/Button'
import { AnimatedNumber } from '../components/ui/AnimatedNumber'
import { FilmModal, type FilmSource } from '../components/ui/FilmModal'
import { CtaBand } from '../components/ui/CtaBand'

export function About() {
  const { t } = useI18n()
  usePageMeta(t.meta.about.title, t.meta.about.desc)
  const a = t.about
  const [filmOpen, setFilmOpen] = useState(false)

  const legacyFilm: FilmSource = {
    src: '/videos/legacy.mp4',
    poster: '/images/cases/legacy-poster.webp',
    title: t.home.film.title,
    subtitle: t.labels.patientFilm,
    externalHref: 'https://www.zekridental.com/',
  }

  return (
    <>
      <PageHero
        eyebrow={a.hero.eyebrow}
        title={a.hero.title}
        intro={a.hero.intro}
        visual={{
          src: '/images/clinic/hall.webp',
          alt: t.about.story.editorialCaption,
          position: 'center 45%',
          badge: t.common.editorialVisual,
          caption: t.about.story.editorialCaption,
        }}
      />

      {/* ── Statement ── */}
      <section className="bg-ivory py-20 md:py-28">
        <div className="wrap grid gap-10 lg:grid-cols-12 lg:gap-14">
          <Reveal className="lg:col-span-7">
            <p className="eyebrow text-bronze">{a.intro.eyebrow}</p>
            <p className="display mt-6 text-[clamp(1.8rem,3.4vw,3.05rem)] leading-[1.14] text-ink">
              {a.intro.bold}
            </p>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-5 lg:pt-12">
            <p className="text-[0.98rem] leading-relaxed text-ink/65">{a.intro.body}</p>
            <p className="mt-8 flex items-center gap-3 text-[0.68rem] font-bold uppercase tracking-[0.17em] text-bronze">
              <span aria-hidden="true" className="h-px w-8 bg-bronze/50" />
              {a.intro.signature}
            </p>
          </Reveal>
        </div>
      </section>

      {/* ── Story ── */}
      <section className="relative overflow-hidden bg-cream py-24 md:py-32">
        <div className="wrap">
          <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-6">
              <Reveal>
                <SectionIntro eyebrow={a.story.eyebrow} title={a.story.title} />
              </Reveal>
              <Reveal delay={0.1}>
                <div className="mt-7 max-w-xl space-y-5 text-[0.98rem] leading-relaxed text-ink/65">
                  <p>{a.story.p1}</p>
                  <p>{a.story.p2}</p>
                </div>
              </Reveal>
              <Reveal delay={0.16}>
                <div className="mt-9">
                  <Button
                    variant="ink"
                    onClick={() => setFilmOpen(true)}
                    icon={<Play className="h-4 w-4 fill-current" aria-hidden="true" />}
                  >
                    {a.story.filmCta}
                  </Button>
                </div>
              </Reveal>
            </div>

            <Reveal delay={0.12} className="lg:col-span-6">
              <figure className="relative mx-auto max-w-lg lg:ms-auto lg:me-0">
                <div aria-hidden="true" className="arch absolute -inset-4 border border-bronze/25" />
                <div className="arch relative overflow-hidden bg-ivory-deep shadow-[0_50px_90px_-50px_rgba(16,35,41,0.5)]">
                  <img
                    src="/images/clinic/corridor.webp"
                    alt={a.story.caption}
                    loading="lazy"
                    decoding="async"
                    className="aspect-[4/4.6] w-full object-cover"
                    style={{ objectPosition: 'center 55%' }}
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-ink/55 via-transparent to-transparent"
                  />
                  <span className="absolute start-5 top-5 rounded-full bg-ink/70 px-4 py-1.5 text-[0.6rem] font-bold uppercase tracking-[0.18em] text-champagne-light backdrop-blur-md">
                    {a.story.badge}
                  </span>
                </div>
                <figcaption className="mx-auto mt-7 max-w-md text-center text-[0.78rem] leading-relaxed text-ink/55">
                  {a.story.caption}
                  <span className="mt-1 block text-[0.66rem] text-ink/40">{a.story.editorialCaption}</span>
                </figcaption>
              </figure>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── Founder ── */}
      <section className="grain relative isolate overflow-hidden bg-ink py-24 text-ivory md:py-32">
        <div aria-hidden="true" className="page-scrim absolute inset-0 opacity-70" />
        <div className="wrap relative z-10">
          <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-16">
            <Reveal className="lg:col-span-5">
              <figure className="relative mx-auto w-full max-w-[21rem] lg:max-w-none">
                <div aria-hidden="true" className="arch absolute -inset-4 border border-champagne/30" />
                <div className="arch relative overflow-hidden bg-ink-soft shadow-[0_44px_80px_-40px_rgba(0,0,0,0.8)]">
                  <img
                    src={founder.image}
                    alt={t.home.legacy.imageAlt}
                    loading="lazy"
                    decoding="async"
                    className="aspect-[4/5] w-full object-cover"
                    style={{ objectPosition: 'center 16%' }}
                  />
                </div>
                <figcaption className="mx-auto mt-7 max-w-[18rem] text-center text-[0.64rem] font-semibold uppercase leading-relaxed tracking-[0.16em] text-champagne-light">
                  {a.founder.caption}
                </figcaption>
              </figure>
            </Reveal>

            <div className="lg:col-span-7">
              <Reveal>
                <SectionIntro tone="dark" eyebrow={a.founder.eyebrow} title={a.founder.title} />
              </Reveal>
              <Reveal delay={0.1}>
                <div className="mt-7 max-w-xl space-y-5 text-[0.98rem] leading-relaxed text-ivory/65">
                  <p>{a.founder.p1}</p>
                  <p>{a.founder.p2}</p>
                </div>
              </Reveal>
              <Reveal delay={0.16}>
                <div className="mt-9">
                  <Button to={`/specialists/${founder.slug}`} variant="primary">
                    {a.founder.cta}
                  </Button>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* ── Growth ── */}
      <section className="bg-ivory py-24 md:py-28">
        <div className="wrap">
          <Reveal>
            <SectionIntro eyebrow={a.growth.eyebrow} title={a.growth.title} intro={a.growth.intro} />
          </Reveal>

          <div className="mt-14 grid grid-cols-2 gap-y-10 border-y border-ink/10 py-10 lg:grid-cols-4">
            {stats.map((stat, index) => (
              <Reveal
                key={stat.key}
                delay={index * 0.06}
                className={
                  index % 2 === 1 ? 'border-s border-ink/10 ps-6 lg:ps-8' : index !== 0 ? 'lg:border-s lg:border-ink/10 lg:ps-8' : ''
                }
              >
                <span className="display block text-[clamp(2.6rem,4.6vw,4rem)] font-light leading-none text-ink">
                  {stat.key === 'founded' ? (
                    t.stats.founded
                  ) : (
                    <AnimatedNumber value={stat.value} decimals={stat.decimals} suffix={stat.suffix} />
                  )}
                </span>
                <span className="mt-2 block text-[0.66rem] font-semibold uppercase tracking-[0.18em] text-ink/50">
                  {t.stats[stat.labelKey]}
                </span>
              </Reveal>
            ))}
          </div>

          <p className="mt-5 flex items-center gap-2 text-[0.7rem] text-ink/45">
            <Info className="h-3.5 w-3.5 text-bronze" aria-hidden="true" />
            {a.growth.note} {t.stats.note}
          </p>
        </div>
      </section>

      {/* ── Facility ── */}
      <section className="bg-cream py-24 md:py-32">
        <div className="wrap">
          <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-6">
              <Reveal>
                <SectionIntro eyebrow={a.facility.eyebrow} title={a.facility.title} />
              </Reveal>
              <Reveal delay={0.1}>
                <div className="mt-7 max-w-xl space-y-5 text-[0.98rem] leading-relaxed text-ink/65">
                  <p>{a.facility.p1}</p>
                  <p>{a.facility.p2}</p>
                </div>
              </Reveal>
              <p className="mt-6 flex max-w-xl items-start gap-2.5 text-[0.72rem] leading-relaxed text-ink/45">
                <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-bronze" aria-hidden="true" />
                {a.facility.note}
              </p>
              <Reveal delay={0.16}>
                <div className="mt-8">
                  <Button to="/services" variant="ink">
                    {a.facility.cta}
                  </Button>
                </div>
              </Reveal>
            </div>

            <Reveal delay={0.12} className="lg:col-span-6">
              <div className="grid grid-cols-2 gap-x-4 gap-y-6 sm:gap-x-5">
                <figure className="col-span-2">
                  <div className="overflow-hidden rounded-[2rem] bg-ivory-deep shadow-[0_30px_60px_-40px_rgba(16,35,41,0.45)]">
                    <img
                      src="/images/clinic/corridor.webp"
                      alt={a.facility.captions[0]}
                      loading="lazy"
                      decoding="async"
                      className="aspect-[16/9] w-full object-cover transition-transform duration-[1.4s] ease-lux hover:scale-[1.03]"
                      style={{ objectPosition: 'center 50%' }}
                    />
                  </div>
                  <figcaption className="mt-2.5 text-[0.64rem] uppercase tracking-[0.12em] text-ink/40">
                    {a.facility.captions[0]}
                  </figcaption>
                </figure>
                <figure>
                  <div className="arch-sm overflow-hidden bg-ivory-deep shadow-[0_30px_60px_-40px_rgba(16,35,41,0.45)]">
                    <img
                      src="/images/clinic/lounge.webp"
                      alt={a.facility.captions[1]}
                      loading="lazy"
                      decoding="async"
                      className="aspect-[3/4] w-full object-cover transition-transform duration-[1.4s] ease-lux hover:scale-[1.03]"
                      style={{ objectPosition: 'center 45%' }}
                    />
                  </div>
                  <figcaption className="mt-2.5 text-[0.64rem] uppercase tracking-[0.12em] text-ink/40">
                    {a.facility.captions[1]}
                  </figcaption>
                </figure>
                <figure className="mt-8">
                  <div className="overflow-hidden rounded-[1.75rem] bg-ivory-deep shadow-[0_30px_60px_-40px_rgba(16,35,41,0.45)]">
                    <img
                      src="/images/clinic/treatment-room.webp"
                      alt={a.facility.captions[2]}
                      loading="lazy"
                      decoding="async"
                      className="aspect-[3/4] w-full object-cover transition-transform duration-[1.4s] ease-lux hover:scale-[1.03]"
                      style={{ objectPosition: 'center 50%' }}
                    />
                  </div>
                  <figcaption className="mt-2.5 text-[0.64rem] uppercase tracking-[0.12em] text-ink/40">
                    {a.facility.captions[2]}
                  </figcaption>
                </figure>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── Philosophy ── */}
      <section className="grain relative isolate overflow-hidden bg-ink py-24 text-ivory md:py-32">
        <div aria-hidden="true" className="page-scrim absolute inset-0 opacity-70" />
        <div className="wrap relative z-10">
          <Reveal>
            <SectionIntro tone="dark" eyebrow={a.philosophy.eyebrow} title={a.philosophy.title} intro={a.philosophy.intro} align="center" />
          </Reveal>

          <div className="mt-14 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {a.philosophy.items.map((item, index) => (
              <Reveal key={item.title} delay={index * 0.07}>
                <div className="border-t border-champagne/30 pt-6">
                  <span className="font-display text-2xl italic text-champagne-light">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <h3 className="mt-4 font-display text-[1.65rem] font-medium leading-tight text-ivory">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-[0.9rem] leading-relaxed text-ivory/60">{item.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Experience ── */}
      <section className="bg-ivory py-24 md:py-32">
        <div className="wrap">
          <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-6">
              <Reveal>
                <SectionIntro eyebrow={a.experience.eyebrow} title={a.experience.title} />
              </Reveal>
              <Reveal delay={0.1}>
                <div className="mt-7 max-w-xl space-y-5 text-[0.98rem] leading-relaxed text-ink/65">
                  <p>{a.experience.p1}</p>
                  <p>{a.experience.p2}</p>
                </div>
              </Reveal>

              <ul className="mt-8 grid max-w-xl gap-x-6 gap-y-3 sm:grid-cols-2">
                {a.experience.features.map((feature, index) => (
                  <Reveal key={feature} delay={index * 0.04}>
                    <li className="flex items-center gap-3 text-[0.9rem] text-ink/75">
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-champagne/20 text-bronze">
                        <Check className="h-3.5 w-3.5" strokeWidth={2.2} aria-hidden="true" />
                      </span>
                      {feature}
                    </li>
                  </Reveal>
                ))}
              </ul>

              <p className="mt-6 flex max-w-xl items-start gap-2.5 text-[0.72rem] leading-relaxed text-ink/45">
                <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-bronze" aria-hidden="true" />
                {a.experience.note}
              </p>
            </div>

            <Reveal delay={0.12} className="lg:col-span-6">
              <div className="grid grid-cols-12 items-start gap-4 sm:gap-5">
                <figure className="col-span-7">
                  <div className="arch overflow-hidden bg-ivory-deep shadow-[0_40px_80px_-50px_rgba(16,35,41,0.5)]">
                    <img
                      src="/images/clinic/unit-detail.webp"
                      alt={a.experience.captions[0]}
                      loading="lazy"
                      decoding="async"
                      className="aspect-[4/5] w-full object-cover"
                    />
                  </div>
                  <figcaption className="mt-2.5 text-[0.64rem] uppercase tracking-[0.12em] text-ink/40">
                    {a.experience.captions[0]}
                  </figcaption>
                </figure>
                <figure className="col-span-5 mt-16">
                  <div className="overflow-hidden rounded-[1.75rem] border-[5px] border-ivory bg-ivory-deep shadow-[0_40px_80px_-40px_rgba(16,35,41,0.55)]">
                    <img
                      src="/images/clinic/sterilization.webp"
                      alt={a.experience.captions[1]}
                      loading="lazy"
                      decoding="async"
                      className="aspect-[4/5] w-full object-cover"
                    />
                  </div>
                  <figcaption className="mt-2.5 text-[0.64rem] uppercase tracking-[0.12em] text-ink/40">
                    {a.experience.captions[1]}
                  </figcaption>
                </figure>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <CtaBand
        eyebrow={t.home.finalCta.eyebrow}
        title={t.home.finalCta.title}
        text={t.home.finalCta.text}
        primary={{ label: t.home.finalCta.primary, to: '/appointment' }}
        secondary={{ label: t.home.finalCta.secondary, to: '/contact' }}
        image="/images/clinic/treatment-room.webp"
      />

      <FilmModal open={filmOpen} onClose={() => setFilmOpen(false)} film={legacyFilm} />
    </>
  )
}
