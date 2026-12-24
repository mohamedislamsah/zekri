import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowUpRight, Check, Info, Users } from 'lucide-react'
import { useI18n } from '../i18n'
import { usePageMeta } from '../hooks/usePageMeta'
import { getService, type Service } from '../data/services'
import { getDoctor } from '../data/doctors'
import { whatsappLink } from '../data/clinic'
import { PageHero } from '../components/ui/PageHero'
import { SectionIntro } from '../components/ui/DisplayText'
import { Reveal } from '../components/ui/Reveal'
import { Button } from '../components/ui/Button'
import { Accordion } from '../components/ui/Accordion'
import { CtaBand } from '../components/ui/CtaBand'
import { NotFound } from './NotFound'

export function ServiceDetail() {
  const { slug } = useParams<{ slug: string }>()
  const { t, pick, lang } = useI18n()
  const service = getService(slug)
  const doctor = getDoctor(service?.doctorSlug)
  const sd = t.serviceDetail

  usePageMeta(
    service ? `${pick(service.name)} — Zekri Dental Clinic` : t.meta.services.title,
    service ? pick(service.short) : t.meta.services.desc,
  )

  if (!service) return <NotFound />

  const related = service.related
    .map((relatedSlug) => getService(relatedSlug))
    .filter((entry): entry is Service => Boolean(entry))
  const paragraphs = service.overview[lang]
  const indications = service.indications[lang]
  const process = service.process[lang]
  const faqs = service.faqs[lang]

  const waText = `${t.booking.confirmation.whatsappIntro}\n${t.booking.review.treatmentLabel}: ${pick(service.name)}`
  const bookingHref = `/appointment?service=${service.slug}`

  return (
    <>
      <PageHero
        eyebrow={`${service.index} · ${t.serviceCats[service.category]}`}
        title={pick(service.name)}
        intro={pick(service.tagline)}
        visual={{
          src: service.image,
          alt: pick(service.imageAlt),
          position: service.position,
          badge: t.common.editorialVisual,
          caption: sd.visualNote,
        }}
      >
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="rounded-full border border-champagne/35 bg-champagne/10 px-4 py-1.5 text-[0.62rem] font-bold uppercase tracking-[0.17em] text-champagne-light">
            {t.serviceCats[service.category]}
          </span>
          <span className="rounded-full border border-ivory/15 px-4 py-1.5 text-[0.68rem] text-ivory/65">
            {pick(service.atGlance.duration)}
          </span>
        </div>
      </PageHero>

      {/* ── Overview + at a glance ── */}
      <section className="bg-ivory py-20 md:py-28">
        <div className="wrap">
          <Link
            to="/services"
            className="inline-flex items-center gap-2 text-[0.66rem] font-bold uppercase tracking-[0.18em] text-ink/55 transition-colors duration-300 hover:text-bronze"
          >
            <ArrowLeft className="dir-flip h-3.5 w-3.5" aria-hidden="true" />
            {sd.back}
          </Link>

          <div className="mt-10 grid gap-12 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-7">
              <Reveal>
                <p className="eyebrow text-bronze">{sd.overviewEyebrow}</p>
                <div className="mt-6 space-y-5">
                  {paragraphs.map((paragraph, index) => (
                    <p
                      key={index}
                      className={
                        index === 0
                          ? 'text-[1.15rem] leading-relaxed text-ink/80'
                          : 'text-[0.98rem] leading-relaxed text-ink/65'
                      }
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>
              </Reveal>

              <Reveal delay={0.1}>
                <div className="mt-12 border-t border-ink/10 pt-9">
                  <h2 className="display text-[clamp(1.9rem,3vw,2.6rem)] text-ink">{sd.indicationsTitle}</h2>
                  <p className="mt-4 max-w-xl text-[0.9rem] leading-relaxed text-ink/55">
                    {sd.indicationsIntro}
                  </p>
                  <ul className="mt-7 grid gap-x-8 gap-y-3.5 sm:grid-cols-2">
                    {indications.map((indication) => (
                      <li key={indication} className="flex items-start gap-3 text-[0.92rem] leading-relaxed text-ink/75">
                        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-champagne/25 text-bronze">
                          <Check className="h-3 w-3" strokeWidth={2.4} aria-hidden="true" />
                        </span>
                        {indication}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            </div>

            <div className="lg:col-span-5">
              <Reveal delay={0.08}>
                <aside className="rounded-[2rem] border border-ink/10 bg-cream p-7 shadow-[0_36px_70px_-52px_rgba(16,35,41,0.5)] sm:p-8 lg:sticky lg:top-28">
                  <p className="eyebrow text-bronze">{sd.glanceTitle}</p>
                  <dl className="mt-5 divide-y divide-ink/8 border-t border-ink/8">
                    <div className="flex items-baseline justify-between gap-5 py-3.5">
                      <dt className="shrink-0 text-[0.62rem] font-bold uppercase tracking-[0.16em] text-ink/45">
                        {sd.categoryLabel}
                      </dt>
                      <dd className="text-end text-[0.86rem] font-semibold text-ink/85">
                        {t.serviceCats[service.category]}
                      </dd>
                    </div>
                    <div className="flex items-baseline justify-between gap-5 py-3.5">
                      <dt className="shrink-0 text-[0.62rem] font-bold uppercase tracking-[0.16em] text-ink/45">
                        {sd.durationLabel}
                      </dt>
                      <dd className="text-end text-[0.86rem] font-semibold text-ink/85">
                        {pick(service.atGlance.duration)}
                      </dd>
                    </div>
                    <div className="flex items-baseline justify-between gap-5 py-3.5">
                      <dt className="shrink-0 text-[0.62rem] font-bold uppercase tracking-[0.16em] text-ink/45">
                        {sd.settingLabel}
                      </dt>
                      <dd className="text-end text-[0.86rem] font-semibold text-ink/85">
                        {pick(service.atGlance.setting)}
                      </dd>
                    </div>
                    <div className="flex items-baseline justify-between gap-5 py-3.5">
                      <dt className="shrink-0 text-[0.62rem] font-bold uppercase tracking-[0.16em] text-ink/45">
                        {sd.teamLabel}
                      </dt>
                      <dd className="text-end text-[0.86rem] font-semibold text-ink/85">
                        {doctor ? pick(doctor.name) : t.home.difference.pillars[0].title}
                      </dd>
                    </div>
                    <div className="flex items-baseline justify-between gap-5 py-3.5">
                      <dt className="shrink-0 text-[0.62rem] font-bold uppercase tracking-[0.16em] text-ink/45">
                        {sd.consultationLabel}
                      </dt>
                      <dd className="text-end text-[0.86rem] font-semibold text-ink/85">{sd.consultationValue}</dd>
                    </div>
                  </dl>

                  <div className="mt-6 flex flex-col gap-3">
                    <Button to={bookingHref} variant="primary" className="w-full">
                      {t.common.bookAppointment}
                    </Button>
                    <Button href={whatsappLink(waText)} variant="outline-ink" className="w-full">
                      {sd.ctaWhatsApp}
                    </Button>
                  </div>
                </aside>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* ── Process ── */}
      <section className="grain relative isolate overflow-hidden bg-ink py-24 text-ivory md:py-32">
        <div aria-hidden="true" className="page-scrim absolute inset-0 opacity-70" />
        <div className="wrap relative z-10">
          <Reveal>
            <SectionIntro
              tone="dark"
              eyebrow={sd.processEyebrow}
              title={sd.processTitle}
              intro={sd.processIntro}
            />
          </Reveal>

          <div className="mt-14 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {process.map((step, index) => (
              <Reveal key={step.title} delay={index * 0.07}>
                <div className="flex items-center gap-4 border-t border-champagne/30 pt-6">
                  <span className="font-display text-3xl italic leading-none text-champagne-light">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span aria-hidden="true" className="h-px flex-1 bg-ivory/10" />
                </div>
                <h3 className="mt-5 font-display text-[1.6rem] font-medium leading-tight text-ivory">
                  {step.title}
                </h3>
                <p className="mt-3 text-[0.9rem] leading-relaxed text-ivory/60">{step.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── FAQ + specialist ── */}
      <section className="bg-cream py-24 md:py-28">
        <div className="wrap">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-7">
              <Reveal>
                <p className="eyebrow text-bronze">{sd.faqEyebrow}</p>
                <h2 className="display mt-5 text-[clamp(2.2rem,4vw,3.4rem)] text-ink">{sd.faqTitle}</h2>
              </Reveal>
              <Reveal delay={0.08}>
                <Accordion
                  className="mt-8"
                  items={faqs.map((faq, index) => ({
                    id: `${service.slug}-faq-${index}`,
                    q: faq.q,
                    a: faq.a,
                  }))}
                  defaultOpenId={`${service.slug}-faq-0`}
                />
              </Reveal>
            </div>

            <div className="lg:col-span-5">
              <Reveal delay={0.1}>
                <article className="grain relative isolate overflow-hidden rounded-[2rem] bg-ink p-7 text-ivory shadow-[0_40px_80px_-50px_rgba(16,35,41,0.75)] sm:p-8">
                  <div aria-hidden="true" className="page-scrim absolute inset-0 opacity-80" />
                  <div className="relative z-10">
                    <p className="eyebrow text-champagne-light">{sd.specialistEyebrow}</p>
                    <h2 className="display mt-4 text-[clamp(1.9rem,3.2vw,2.6rem)] text-ivory">
                      {sd.specialistTitle}
                    </h2>

                    {doctor ? (
                      <>
                        <div className="mt-7 flex items-center gap-5">
                          <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-[1.4rem] border border-champagne/30">
                            <img
                              src={doctor.image}
                              alt={pick(doctor.imageAlt)}
                              loading="lazy"
                              decoding="async"
                              className="h-full w-full object-cover"
                              style={{ objectPosition: 'center 16%' }}
                            />
                          </div>
                          <div>
                            <span className="inline-flex items-center rounded-full border border-champagne/30 bg-champagne/10 px-3 py-1 text-[0.55rem] font-bold uppercase tracking-[0.18em] text-champagne-light">
                              {t.labels.founder}
                            </span>
                            <p className="mt-2 font-display text-[1.55rem] font-medium leading-tight">
                              {pick(doctor.name)}
                            </p>
                            <p className="mt-1 text-[0.72rem] leading-relaxed text-ivory/60">{pick(doctor.role)}</p>
                          </div>
                        </div>
                        <p className="mt-5 text-[0.85rem] leading-relaxed text-ivory/60">
                          {t.doctor.verificationFounder}
                        </p>
                        <div className="mt-6 flex flex-wrap gap-3">
                          <Button to={`/specialists/${doctor.slug}`} variant="primary" size="sm">
                            {t.common.viewProfile}
                          </Button>
                          <Button href={whatsappLink(waText)} variant="outline-light" size="sm">
                            {t.common.whatsappUs}
                          </Button>
                        </div>
                      </>
                    ) : (
                      <>
                        <div className="mt-7 flex h-14 w-14 items-center justify-center rounded-full border border-champagne/30 bg-champagne/10 text-champagne-light">
                          <Users className="h-6 w-6" strokeWidth={1.5} aria-hidden="true" />
                        </div>
                        <h3 className="mt-5 font-display text-[1.5rem] font-medium leading-tight text-ivory">
                          {sd.matchedTitle}
                        </h3>
                        <p className="mt-3 text-[0.88rem] leading-relaxed text-ivory/60">{sd.matchedText}</p>
                        <div className="mt-6 flex flex-wrap gap-3">
                          <Button to="/specialists" variant="primary" size="sm">
                            {sd.matchedCta}
                          </Button>
                          <Button href={whatsappLink(waText)} variant="outline-light" size="sm">
                            {t.common.whatsappUs}
                          </Button>
                        </div>
                      </>
                    )}
                  </div>
                </article>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* ── Related ── */}
      <section className="bg-ivory py-24 md:py-28">
        <div className="wrap">
          <Reveal>
            <SectionIntro eyebrow={sd.relatedEyebrow} title={sd.relatedTitle} />
          </Reveal>
          <div className="mt-10 grid gap-5 sm:grid-cols-2">
            {related.map((item, index) => (
              <Reveal key={item.slug} delay={index * 0.07}>
                <Link
                  to={`/services/${item.slug}`}
                  className="group flex h-full items-center gap-5 rounded-[1.6rem] border border-ink/8 bg-cream p-4 transition-all duration-500 ease-lux hover:-translate-y-1 hover:border-bronze/30 hover:shadow-[0_26px_50px_-30px_rgba(16,35,41,0.35)] sm:p-5"
                >
                  <div className="h-24 w-24 shrink-0 overflow-hidden rounded-[1.2rem] sm:h-28 sm:w-28">
                    <img
                      src={item.image}
                      alt={pick(item.imageAlt)}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-[1.2s] ease-lux group-hover:scale-[1.06]"
                      style={{ objectPosition: item.position }}
                    />
                  </div>
                  <div className="flex flex-1 items-center justify-between gap-3">
                    <div>
                      <span className="text-[0.58rem] font-bold uppercase tracking-[0.18em] text-bronze">
                        {t.serviceCats[item.category]} · {item.index}
                      </span>
                      <h3 className="mt-1 font-display text-[1.6rem] font-medium leading-tight text-ink">
                        {pick(item.name)}
                      </h3>
                      <p className="mt-1 text-[0.8rem] leading-snug text-ink/55">{pick(item.tagline)}</p>
                    </div>
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-ink/15 text-ink transition-all duration-500 group-hover:border-ink group-hover:bg-ink group-hover:text-ivory">
                      <ArrowUpRight className="dir-flip h-4 w-4" aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>

          <p className="mt-9 flex max-w-4xl items-start gap-2.5 text-[0.72rem] leading-relaxed text-ink/45">
            <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-bronze" aria-hidden="true" />
            {sd.disclaimer}
          </p>
        </div>
      </section>

      <CtaBand
        eyebrow={sd.ctaEyebrow}
        title={sd.ctaTitle}
        text={sd.ctaText}
        primary={{ label: sd.ctaPrimary, to: bookingHref }}
        secondary={{ label: sd.ctaWhatsApp, href: whatsappLink(waText) }}
        image={service.image}
      />
    </>
  )
}
