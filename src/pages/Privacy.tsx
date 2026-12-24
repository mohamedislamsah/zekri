import { useI18n } from '../i18n'
import { usePageMeta } from '../hooks/usePageMeta'
import { PageHero } from '../components/ui/PageHero'
import { Reveal } from '../components/ui/Reveal'
import { Button } from '../components/ui/Button'

export function Privacy() {
  const { t } = useI18n()
  usePageMeta(t.meta.privacy.title, t.meta.privacy.desc)
  const p = t.privacy
  const sections = p.sections.map((section, index) => ({
    ...section,
    id: `privacy-${index + 1}`,
    number: String(index + 1).padStart(2, '0'),
  }))

  return (
    <>
      <PageHero eyebrow={p.hero.eyebrow} title={p.hero.title} intro={p.hero.intro} size="compact" />

      <section className="bg-ivory py-16 md:py-24">
        <div className="wrap">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            {/* Table of contents */}
            <div className="lg:col-span-4">
              <nav aria-label={p.hero.eyebrow} className="lg:sticky lg:top-28">
                <p className="eyebrow text-bronze">{p.hero.eyebrow}</p>
                <ol className="mt-6 space-y-1 border-s border-ink/10">
                  {sections.map((section) => (
                    <li key={section.id}>
                      <a
                        href={`#${section.id}`}
                        className="group flex items-baseline gap-3 border-s border-transparent ps-4 py-2 -ms-px text-[0.86rem] leading-snug text-ink/55 transition-colors duration-300 hover:border-bronze hover:text-ink"
                      >
                        <span className="text-[0.62rem] font-bold tracking-[0.12em] text-bronze/70 tabular-nums">
                          {section.number}
                        </span>
                        <span className="font-medium">{section.title}</span>
                      </a>
                    </li>
                  ))}
                </ol>

                <div className="mt-8 hidden lg:flex lg:flex-wrap lg:gap-3">
                  <Button to="/" variant="outline-ink" size="sm">
                    {t.common.backHome}
                  </Button>
                  <Button to="/contact" variant="primary" size="sm">
                    {t.common.contactTeam}
                  </Button>
                </div>
              </nav>
            </div>

            {/* Sections */}
            <div className="lg:col-span-8">
              <div className="space-y-12 md:space-y-16">
                {sections.map((section, index) => (
                  <Reveal key={section.id} delay={Math.min(index * 0.04, 0.2)}>
                    <article id={section.id} className="scroll-mt-28">
                      <div className="flex items-baseline gap-4">
                        <span className="font-display text-[1.1rem] italic text-bronze">{section.number}</span>
                        <h2 className="font-display text-[clamp(1.8rem,3.2vw,2.5rem)] font-medium leading-tight text-ink">
                          {section.title}
                        </h2>
                      </div>
                      <div className="mt-5 space-y-4 border-s border-ink/10 ps-6 sm:ps-8">
                        {section.paragraphs.map((paragraph, paragraphIndex) => (
                          <p key={paragraphIndex} className="max-w-2xl text-[0.95rem] leading-relaxed text-ink/65">
                            {paragraph}
                          </p>
                        ))}
                      </div>
                    </article>
                  </Reveal>
                ))}
              </div>

              <div className="mt-14 flex flex-wrap gap-3 border-t border-ink/10 pt-10 lg:hidden">
                <Button to="/" variant="outline-ink" size="sm">
                  {t.common.backHome}
                </Button>
                <Button to="/contact" variant="primary" size="sm">
                  {t.common.contactTeam}
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
