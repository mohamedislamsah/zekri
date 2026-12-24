import { useI18n } from '../../i18n'
import { SectionIntro } from '../ui/DisplayText'
import { Reveal } from '../ui/Reveal'
import { Button } from '../ui/Button'

export function Journey() {
  const { t } = useI18n()
  const j = t.home.journey

  return (
    <section className="bg-cream py-24 md:py-32">
      <div className="wrap">
        <SectionIntro eyebrow={j.eyebrow} title={j.title} intro={j.intro} className="max-w-2xl" />

        <div className="mt-14 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {j.steps.map((step, index) => (
            <Reveal key={step.n} delay={index * 0.08}>
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-bronze/40 bg-ivory font-display text-lg font-medium italic text-bronze">
                  {step.n}
                </span>
                <span className="h-px flex-1 bg-ink/10" aria-hidden="true" />
              </div>
              <h3 className="mt-5 font-display text-[1.55rem] font-medium leading-snug text-ink">
                {step.title}
              </h3>
              <p className="mt-2.5 text-[0.9rem] leading-relaxed text-ink/60">{step.text}</p>
            </Reveal>
          ))}
        </div>

        <div className="mt-12">
          <Button to="/appointment" variant="ink" size="lg">
            {j.cta}
          </Button>
        </div>
      </div>
    </section>
  )
}
