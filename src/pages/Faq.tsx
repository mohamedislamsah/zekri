import { useMemo, useState } from 'react'
import clsx from 'clsx'
import { useI18n } from '../i18n'
import { usePageMeta } from '../hooks/usePageMeta'
import { faqCategories, faqItems, type FaqCategory } from '../data/faq'
import { whatsappLink } from '../data/clinic'
import { PageHero } from '../components/ui/PageHero'
import { Accordion } from '../components/ui/Accordion'
import { Reveal } from '../components/ui/Reveal'
import { CtaBand } from '../components/ui/CtaBand'

type Filter = 'all' | FaqCategory

export function Faq() {
  const { t, pick } = useI18n()
  usePageMeta(t.meta.faq.title, t.meta.faq.desc)
  const fp = t.faqPage
  const [filter, setFilter] = useState<Filter>('all')

  const filtered = useMemo(
    () => (filter === 'all' ? faqItems : faqItems.filter((item) => item.category === filter)),
    [filter],
  )

  const items = filtered.map((item) => ({
    id: item.id,
    q: pick(item.q),
    a: pick(item.a),
  }))

  const countFor = (key: Filter) =>
    key === 'all' ? faqItems.length : faqItems.filter((item) => item.category === key).length

  const filters: Filter[] = ['all', ...faqCategories]

  return (
    <>
      <PageHero
        eyebrow={fp.hero.eyebrow}
        title={fp.hero.title}
        intro={fp.hero.intro}
        visual={{
          src: '/images/clinic/lounge.webp',
          alt: t.common.conceptVisual,
          position: 'center 40%',
          badge: t.common.editorialVisual,
          caption: t.common.conceptVisual,
        }}
      />

      <section className="bg-ivory py-20 md:py-28">
        <div className="wrap">
          <div className="mx-auto max-w-4xl">
            <Reveal>
              <div
                role="group"
                aria-label={fp.filterLabel}
                className="flex flex-wrap items-center gap-2"
              >
                {filters.map((key) => {
                  const selected = filter === key
                  return (
                    <button
                      key={key}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => setFilter(key)}
                      className={clsx(
                        'inline-flex items-center gap-2 rounded-full border px-4 py-2.5 text-[0.66rem] font-bold uppercase tracking-[0.14em] transition-all duration-300',
                        selected
                          ? 'border-ink bg-ink text-ivory'
                          : 'border-ink/12 bg-white/50 text-ink/60 hover:border-bronze/45 hover:text-ink',
                      )}
                    >
                      {fp.categories[key]}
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
            </Reveal>

            <Reveal delay={0.08}>
              {items.length === 0 ? (
                <p className="mt-12 rounded-2xl border border-dashed border-ink/15 bg-cream px-6 py-12 text-center text-sm text-ink/55">
                  {fp.empty}
                </p>
              ) : (
                <Accordion
                  key={filter}
                  items={items}
                  defaultOpenId={items[0]?.id ?? null}
                  className="mt-10"
                />
              )}
            </Reveal>

            <Reveal delay={0.12}>
              <p className="mt-8 flex items-start gap-2.5 text-[0.78rem] leading-relaxed text-ink/45">
                <span aria-hidden="true" className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-bronze" />
                {t.serviceDetail.disclaimer}
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <CtaBand
        eyebrow={fp.hero.eyebrow}
        title={fp.cta.title}
        text={fp.cta.text}
        primary={{ label: fp.cta.whatsapp, href: whatsappLink(t.booking.confirmation.whatsappIntro) }}
        secondary={{ label: fp.cta.contact, to: '/contact' }}
        image="/images/clinic/waiting-light.webp"
      />
    </>
  )
}
