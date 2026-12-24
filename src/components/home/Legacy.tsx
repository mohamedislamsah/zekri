import { useI18n } from '../../i18n'
import { SectionIntro } from '../ui/DisplayText'
import { Reveal } from '../ui/Reveal'
import { Button, TextLink } from '../ui/Button'
import { founder } from '../../data/doctors'

export function Legacy() {
  const { t, pick } = useI18n()
  const l = t.home.legacy

  return (
    <section className="relative overflow-hidden bg-ivory py-24 md:py-32">
      <div
        aria-hidden="true"
        className="absolute -end-40 top-10 h-[26rem] w-[26rem] rounded-full border border-ink/5"
      />
      <div
        aria-hidden="true"
        className="absolute -start-24 bottom-0 h-72 w-72 rounded-full bg-champagne/10 blur-3xl"
      />

      <div className="wrap relative">
        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-5">
            <div className="relative mx-auto w-full max-w-[22rem] lg:max-w-none">
              <div aria-hidden="true" className="arch absolute -inset-4 border border-bronze/25" />
              <div className="arch relative overflow-hidden bg-ivory-deep shadow-[0_50px_90px_-50px_rgba(16,35,41,0.55)]">
                <img
                  src={founder.image}
                  alt={l.imageAlt}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[4/5] w-full object-cover"
                  style={{ objectPosition: 'center 16%' }}
                />
              </div>

              <span className="absolute -top-3 end-2 rounded-full border border-champagne/40 bg-cream px-4 py-1.5 text-[0.6rem] font-bold uppercase tracking-[0.18em] text-bronze shadow-md">
                {l.badge}
              </span>

              <div className="absolute -bottom-7 end-3 max-w-[16rem] rounded-2xl border border-ink/8 bg-cream/95 px-5 py-4 shadow-[0_24px_50px_-24px_rgba(16,35,41,0.5)] backdrop-blur sm:end-5">
                <p className="font-display text-[1.3rem] font-medium leading-tight text-ink">{l.captionName}</p>
                <p className="mt-1.5 text-[0.62rem] font-semibold uppercase leading-relaxed tracking-[0.13em] text-bronze">
                  {l.captionRole}
                </p>
              </div>
            </div>
          </Reveal>

          <div className="lg:col-span-7 lg:ps-2">
            <Reveal>
              <SectionIntro eyebrow={l.eyebrow} title={l.title} />
            </Reveal>
            <Reveal delay={0.1}>
              <div className="mt-7 max-w-xl space-y-5 text-[0.98rem] leading-relaxed text-ink/65">
                <p className="text-[1.12rem] leading-relaxed text-ink/80">{l.body1}</p>
                <p>{l.body2}</p>
              </div>
            </Reveal>
            <Reveal delay={0.18}>
              <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4">
                <Button to="/about" variant="ink">
                  {l.ctaStory}
                </Button>
                <TextLink to={`/specialists/${founder.slug}`}>{l.ctaFounder}</TextLink>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
