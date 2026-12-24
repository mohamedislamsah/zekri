import { ExternalLink } from 'lucide-react'
import { useI18n } from '../../i18n'
import { clinic } from '../../data/clinic'
import { DisplayText } from '../ui/DisplayText'
import { Reveal } from '../ui/Reveal'
import { Button } from '../ui/Button'
import { Stars } from '../ui/Stars'

export function Reviews() {
  const { t } = useI18n()
  const r = t.home.reviews

  return (
    <section className="bg-ivory-deep py-20 md:py-28">
      <div className="wrap">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2.5rem] border border-ink/8 bg-cream px-6 py-14 text-center shadow-[0_40px_80px_-60px_rgba(16,35,41,0.4)] sm:px-12 md:py-20">
            <div
              aria-hidden="true"
              className="ring-pattern absolute -end-24 -top-24 h-96 w-96 rounded-full opacity-60"
            />
            <div
              aria-hidden="true"
              className="absolute -bottom-28 -start-20 h-72 w-72 rounded-full bg-champagne/15 blur-3xl"
            />

            <div className="relative mx-auto max-w-2xl">
              <p className="eyebrow justify-center text-bronze">{r.eyebrow}</p>
              <h2 className="display mt-5 text-[clamp(2.3rem,4.6vw,4rem)] text-ink">
                <DisplayText text={r.title} tone="light" />
              </h2>

              <div className="mt-8 flex items-end justify-center gap-4">
                <span className="font-display text-[5rem] font-medium leading-[0.8] text-ink sm:text-[6.5rem]">
                  {r.rating}
                </span>
                <div className="flex flex-col items-start gap-1.5 pb-1">
                  <Stars value={clinic.google.rating} starClass="h-5 w-5" className="text-bronze" />
                  <span className="text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-ink/45">
                    {r.outOf}
                  </span>
                </div>
              </div>

              <p className="mx-auto mt-7 max-w-xl text-[0.98rem] leading-relaxed text-ink/65">{r.body}</p>

              <div className="mt-9 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
                <Button
                  href={clinic.google.reviews}
                  variant="ink"
                  size="lg"
                  icon={<ExternalLink className="h-4 w-4" aria-hidden="true" />}
                >
                  {r.googleCta}
                </Button>
                <Button href={clinic.google.reviews} variant="outline-ink" size="lg">
                  {r.shareCta}
                </Button>
              </div>

              <p className="mt-6 text-[0.7rem] text-ink/40">{r.note}</p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
