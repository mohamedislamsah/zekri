import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowUpRight, Check, Info, Phone } from 'lucide-react'
import clsx from 'clsx'
import { useI18n } from '../i18n'
import { usePageMeta } from '../hooks/usePageMeta'
import { doctors, getDoctor } from '../data/doctors'
import { getService, services } from '../data/services'
import { clinic, whatsappLink } from '../data/clinic'
import { DisplayText } from '../components/ui/DisplayText'
import { Reveal } from '../components/ui/Reveal'
import { Button } from '../components/ui/Button'
import { CtaBand } from '../components/ui/CtaBand'
import { NotFound } from './NotFound'

export function DoctorDetail() {
  const { slug } = useParams<{ slug: string }>()
  const { t, pick } = useI18n()
  const doctor = getDoctor(slug)
  const isFounder = Boolean(doctor?.verified)
  const d = t.doctor

  usePageMeta(
    doctor ? `${pick(doctor.name)} — Zekri Dental Clinic` : t.meta.specialists.title,
    doctor ? `${pick(doctor.role)} · ${pick(doctor.departmentLabel)}` : t.meta.specialists.desc,
  )

  if (!doctor) return <NotFound />

  const name = pick(doctor.name)
  const role = pick(doctor.role)
  const departmentLabel = pick(doctor.departmentLabel)
  const nameFilled = (template: string) => template.replace('{name}', name)

  const aboutParagraphs = isFounder
    ? [d.aboutFounder1, d.aboutFounder2, d.aboutFounder3]
    : [nameFilled(d.aboutTeam1), d.aboutTeam2]
  const focus = isFounder ? d.focusFounder : d.focusTeam

  const waText = `${t.booking.confirmation.whatsappIntro}\n${t.booking.review.doctorLabel}: ${name}`
  const bookingHref = `/appointment?doctor=${doctor.slug}`
  const others = doctors.filter((entry) => entry.slug !== doctor.slug)

  const founderServices = doctor.slug === 'zekri-abdennacer'
    ? Array.from(
        new Set([
          ...services.filter((service) => service.doctorSlug === doctor.slug).map((service) => service.slug),
          'zirconia',
          'oral-surgery',
        ]),
      )
        .map((serviceSlug) => getService(serviceSlug))
        .filter((service) => service !== undefined)
    : []

  return (
    <>
      {/* ── Profile hero ── */}
      <section className="grain relative isolate overflow-hidden bg-ink pb-16 pt-32 text-ivory md:pb-20 md:pt-40">
        <div aria-hidden="true" className="page-scrim absolute inset-0" />
        <div
          aria-hidden="true"
          className="ring-pattern absolute -end-48 -top-48 h-[36rem] w-[36rem] rounded-full opacity-45 [mask-image:radial-gradient(circle,black,transparent_72%)]"
        />

        <div className="wrap relative z-10">
          <Link
            to="/specialists"
            className="inline-flex items-center gap-2 text-[0.66rem] font-bold uppercase tracking-[0.18em] text-ivory/55 transition-colors duration-300 hover:text-champagne-light"
          >
            <ArrowLeft className="dir-flip h-3.5 w-3.5" aria-hidden="true" />
            {d.backToTeam}
          </Link>

          <div className="mt-9 grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <Reveal className="lg:col-span-5">
              <figure className="relative mx-auto w-full max-w-[21rem] lg:max-w-none">
                <div aria-hidden="true" className="arch absolute -inset-4 border border-champagne/30" />
                <div className="arch relative overflow-hidden bg-ink-soft shadow-[0_44px_80px_-40px_rgba(0,0,0,0.8)]">
                  <img
                    src={doctor.image}
                    alt={pick(doctor.imageAlt)}
                    loading="eager"
                    decoding="async"
                    className="aspect-[4/5] w-full object-cover"
                    style={{ objectPosition: 'center 15%' }}
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-transparent"
                  />
                </div>
                <span
                  className={clsx(
                    'absolute -top-3 start-1/2 -translate-x-1/2 whitespace-nowrap rounded-full px-4 py-1.5 text-[0.58rem] font-bold uppercase tracking-[0.18em] shadow-lg',
                    isFounder ? 'bg-champagne text-ink' : 'border border-champagne/30 bg-ink text-champagne-light',
                  )}
                >
                  {isFounder ? d.founderBadge : d.teamBadge}
                </span>
              </figure>
            </Reveal>

            <div className="lg:col-span-7">
              <p className="eyebrow text-champagne-light">{t.specialistsPage.hero.eyebrow}</p>
              <h1 className="display mt-5 text-[clamp(2.7rem,5.6vw,5rem)] text-ivory">
                <DisplayText text={name} tone="dark" />
              </h1>
              <p className="mt-5 max-w-xl font-display text-[1.4rem] font-normal italic leading-snug text-champagne-light">
                {role}
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-2.5">
                <span className="rounded-full border border-ivory/15 px-3.5 py-1.5 text-[0.66rem] text-ivory/70">
                  <span className="text-ivory/45">{d.departmentLabel}:</span> {departmentLabel}
                </span>
                <span
                  className={clsx(
                    'inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[0.62rem] font-semibold',
                    isFounder ? 'bg-[#e6efe9]/95 text-[#2c5a47]' : 'border border-champagne/25 bg-champagne/10 text-champagne-light',
                  )}
                >
                  <span
                    aria-hidden="true"
                    className={clsx('h-1.5 w-1.5 rounded-full', isFounder ? 'bg-[#3f7f63]' : 'bg-champagne')}
                  />
                  {isFounder ? d.verifiedLabel : d.pendingLabel}
                </span>
              </div>

              <div className="mt-8">
                <p className="text-[0.6rem] font-bold uppercase tracking-[0.2em] text-ivory/40">{d.focusTitle}</p>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {focus.map((item) => (
                    <li
                      key={item}
                      className="inline-flex items-center gap-2 rounded-full border border-ivory/12 bg-ivory/[0.04] px-3.5 py-1.5 text-[0.78rem] text-ivory/75"
                    >
                      <Check className="h-3 w-3 text-champagne" strokeWidth={2.4} aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-9 flex flex-wrap items-center gap-3 sm:gap-4">
                <Button to={bookingHref} variant="primary" size="lg">
                  {t.common.bookAppointment}
                </Button>
                <Button href={whatsappLink(waText)} variant="outline-light" size="lg">
                  {d.askWhatsApp}
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Profile + location card ── */}
      <section className="bg-ivory py-20 md:py-28">
        <div className="wrap">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-7">
              <Reveal>
                <p className="eyebrow text-bronze">{d.profileTitle}</p>
                <div className="mt-6 max-w-2xl space-y-5 text-[0.98rem] leading-relaxed text-ink/65">
                  {aboutParagraphs.map((paragraph, index) => (
                    <p key={index} className={index === 0 ? 'text-[1.12rem] leading-relaxed text-ink/80' : ''}>
                      {paragraph}
                    </p>
                  ))}
                </div>
              </Reveal>

              <Reveal delay={0.08}>
                <div className="mt-8 max-w-2xl rounded-2xl border border-bronze/20 bg-cream p-5 sm:p-6">
                  <p className="flex items-start gap-3 text-[0.86rem] leading-relaxed text-ink/65">
                    <Info className="mt-0.5 h-4 w-4 shrink-0 text-bronze" aria-hidden="true" />
                    <span>
                      {isFounder ? d.verificationFounder : nameFilled(d.verificationPending)}
                    </span>
                  </p>
                </div>
              </Reveal>
            </div>

            <div className="lg:col-span-5">
              <Reveal delay={0.1}>
                <aside className="rounded-[2rem] border border-ink/10 bg-cream p-7 shadow-[0_36px_70px_-52px_rgba(16,35,41,0.5)] sm:p-8 lg:sticky lg:top-28">
                  <p className="eyebrow text-bronze">{d.bookWith}</p>
                  <h2 className="display mt-4 text-[clamp(1.8rem,3vw,2.4rem)] text-ink">{name}</h2>
                  <p className="mt-2 text-[0.9rem] text-ink/55">{role}</p>

                  <div className="mt-6 flex flex-col gap-3">
                    <Button to={bookingHref} variant="primary" className="w-full">
                      {t.common.bookAppointment}
                    </Button>
                    <Button href={whatsappLink(waText)} variant="outline-ink" className="w-full">
                      {t.common.whatsappUs}
                    </Button>
                    <Button
                      href={`tel:${clinic.phones[0].tel}`}
                      variant="outline-ink"
                      className="w-full"
                      icon={<Phone className="h-4 w-4" aria-hidden="true" />}
                    >
                      {t.common.callClinic}
                    </Button>
                  </div>

                  <div className="mt-6 border-t border-ink/8 pt-5">
                    <p className="text-[0.72rem] leading-relaxed text-ink/45">{d.profileNote}</p>
                  </div>
                </aside>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* ── Founder's related treatments ── */}
      {founderServices.length > 0 && (
        <section className="bg-cream py-20 md:py-24">
          <div className="wrap">
            <Reveal>
              <p className="eyebrow text-bronze">{t.serviceDetail.relatedEyebrow}</p>
              <h2 className="display mt-5 text-[clamp(2.1rem,4vw,3.2rem)] text-ink">{d.relatedTitle}</h2>
            </Reveal>
            <div className="mt-10 grid gap-5 sm:grid-cols-3">
              {founderServices.map((service, index) => (
                <Reveal key={service.slug} delay={index * 0.07} className="h-full">
                  <Link
                    to={`/services/${service.slug}`}
                    className="group flex h-full flex-col overflow-hidden rounded-[1.6rem] border border-ink/8 bg-white transition-all duration-500 ease-lux hover:-translate-y-1 hover:border-bronze/30 hover:shadow-[0_28px_50px_-32px_rgba(16,35,41,0.4)]"
                  >
                    <div className="relative overflow-hidden">
                      <img
                        src={service.image}
                        alt={pick(service.imageAlt)}
                        loading="lazy"
                        decoding="async"
                        style={{ objectPosition: service.position }}
                        className="aspect-[16/10] w-full object-cover transition-transform duration-[1.2s] ease-lux group-hover:scale-[1.05]"
                      />
                      <span className="absolute start-4 top-4 rounded-full bg-cream/92 px-3 py-1 text-[0.55rem] font-bold uppercase tracking-[0.16em] text-ink/80 backdrop-blur-md">
                        {t.serviceCats[service.category]} · {service.index}
                      </span>
                    </div>
                    <div className="flex flex-1 flex-col p-5 sm:p-6">
                      <h3 className="font-display text-[1.6rem] font-medium leading-tight text-ink">
                        {pick(service.name)}
                      </h3>
                      <p className="mt-2 flex-1 text-[0.86rem] leading-relaxed text-ink/60">
                        {pick(service.tagline)}
                      </p>
                      <div className="mt-5 flex items-center justify-between border-t border-ink/8 pt-4">
                        <span className="text-[0.62rem] font-bold uppercase tracking-[0.17em] text-ink">
                          {t.common.exploreTreatment}
                        </span>
                        <ArrowUpRight
                          className="dir-flip h-4 w-4 text-ink transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                          aria-hidden="true"
                        />
                      </div>
                    </div>
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── Other specialists ── */}
      <section className="bg-ivory py-20 md:py-24">
        <div className="wrap">
          <Reveal>
            <div className="flex flex-wrap items-end justify-between gap-6">
              <div>
                <p className="eyebrow text-bronze">{t.specialistsPage.directory.eyebrow}</p>
                <h2 className="display mt-5 text-[clamp(2.1rem,4vw,3.2rem)] text-ink">{d.otherTitle}</h2>
              </div>
              <Button to="/specialists" variant="outline-ink" size="sm">
                {d.backToTeam}
              </Button>
            </div>
          </Reveal>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {others.map((other, index) => (
              <Reveal key={other.slug} delay={index * 0.06} className="h-full">
                <Link
                  to={`/specialists/${other.slug}`}
                  className="group flex h-full flex-col overflow-hidden rounded-[1.6rem] border border-ink/8 bg-white transition-all duration-500 ease-lux hover:-translate-y-1 hover:border-bronze/30 hover:shadow-[0_26px_50px_-32px_rgba(16,35,41,0.4)]"
                >
                  <div className="relative overflow-hidden bg-ink">
                    <img
                      src={other.image}
                      alt={pick(other.imageAlt)}
                      loading="lazy"
                      decoding="async"
                      className="aspect-[4/3.4] w-full object-cover transition-transform duration-[1.3s] ease-lux group-hover:scale-[1.05]"
                      style={{ objectPosition: 'center 15%' }}
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-ink/85 via-transparent to-transparent"
                    />
                  </div>
                  <div className="flex flex-1 items-center justify-between gap-3 p-5">
                    <div>
                      <h3 className="font-display text-[1.4rem] font-medium leading-tight text-ink">
                        {pick(other.name)}
                      </h3>
                      <p className="mt-1 text-[0.66rem] font-semibold uppercase tracking-[0.13em] text-bronze">
                        {pick(other.role)}
                      </p>
                    </div>
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-ink/15 text-ink transition-all duration-500 group-hover:border-ink group-hover:bg-ink group-hover:text-ivory">
                      <ArrowUpRight className="dir-flip h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        eyebrow={t.home.finalCta.eyebrow}
        title={t.home.finalCta.title}
        text={t.home.finalCta.text}
        primary={{ label: t.home.finalCta.primary, to: bookingHref }}
        secondary={{ label: t.home.finalCta.secondary, to: '/contact' }}
        image="/images/clinic/treatment-room.webp"
      />
    </>
  )
}
