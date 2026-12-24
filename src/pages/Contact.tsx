import { useState, type FormEvent } from 'react'
import {
  CheckCircle2,
  ChevronDown,
  Clock,
  ExternalLink,
  Info,
  MapPin,
  Phone,
  Send,
} from 'lucide-react'
import clsx from 'clsx'
import { useI18n } from '../i18n'
import { usePageMeta } from '../hooks/usePageMeta'
import { clinic, whatsappLink } from '../data/clinic'
import { PageHero } from '../components/ui/PageHero'
import { Reveal } from '../components/ui/Reveal'
import { Button } from '../components/ui/Button'
import { CtaBand } from '../components/ui/CtaBand'
import { FacebookIcon, InstagramIcon, WhatsAppIcon } from '../components/ui/SocialIcons'

interface FormErrors {
  name?: string
  phone?: string
  message?: string
}

const fieldBase =
  'w-full rounded-xl border bg-cream/60 px-4 py-3 text-sm text-ink placeholder:text-ink/30 transition-colors duration-300 focus:border-bronze focus:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-champagne/40'

export function Contact() {
  const { t } = useI18n()
  usePageMeta(t.meta.contact.title, t.meta.contact.desc)
  const c = t.contact
  const f = c.form

  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [subjectIndex, setSubjectIndex] = useState(0)
  const [message, setMessage] = useState('')
  const [errors, setErrors] = useState<FormErrors>({})
  const [submitted, setSubmitted] = useState(false)

  const composeWhatsApp = () => {
    const lines = [
      f.waPrefill,
      '',
      `${f.name}: ${name.trim()}`,
      `${f.phone}: ${phone.trim()}`,
      `${f.subject}: ${f.subjects[subjectIndex]}`,
      '',
      message.trim(),
    ]
    return whatsappLink(lines.join('\n'))
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const nextErrors: FormErrors = {}
    if (name.trim() === '') nextErrors.name = f.nameError
    if (phone.replace(/\D/g, '').length < 8) nextErrors.phone = f.phoneError
    if (message.trim().length < 4) nextErrors.message = f.messageError
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return
    setSubmitted(true)
  }

  const resetForm = () => {
    setName('')
    setPhone('')
    setSubjectIndex(0)
    setMessage('')
    setErrors({})
    setSubmitted(false)
  }

  return (
    <>
      <PageHero
        eyebrow={c.hero.eyebrow}
        title={c.hero.title}
        intro={c.hero.intro}
        visual={{
          src: '/images/clinic/consultation.webp',
          alt: t.common.conceptVisual,
          position: 'center 40%',
          badge: t.common.editorialVisual,
          caption: t.common.conceptVisual,
        }}
      />

      <section className="bg-ivory py-20 md:py-28">
        <div className="wrap">
          <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
            {/* ── Clinic information ── */}
            <Reveal className="lg:col-span-5">
              <div className="h-full rounded-[2rem] border border-ink/8 bg-cream p-7 sm:p-8">
                <p className="eyebrow text-bronze">{t.footer.visit}</p>
                <div className="mt-8 space-y-8">
                  {/* Address */}
                  <div className="flex gap-4">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-ink/10 bg-white text-bronze">
                      <MapPin className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <h2 className="text-[0.62rem] font-bold uppercase tracking-[0.19em] text-ink/40">
                        {c.info.addressLabel}
                      </h2>
                      <p className="mt-1.5 whitespace-pre-line font-display text-[1.35rem] leading-snug text-ink">
                        {c.info.addressValue}
                      </p>
                      <a
                        href={clinic.maps.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-3 inline-flex items-center gap-2 text-[0.66rem] font-bold uppercase tracking-[0.16em] text-bronze transition-colors duration-300 hover:text-ink"
                      >
                        {t.common.getDirections}
                        <ExternalLink className="dir-flip h-3 w-3" aria-hidden="true" />
                      </a>
                    </div>
                  </div>

                  {/* Phones */}
                  <div className="flex gap-4 border-t border-ink/8 pt-8">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-ink/10 bg-white text-bronze">
                      <Phone className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <h2 className="text-[0.62rem] font-bold uppercase tracking-[0.19em] text-ink/40">
                        {c.info.phoneLabel}
                      </h2>
                      <ul className="mt-2 grid grid-cols-1 gap-x-5 gap-y-1.5 min-[420px]:grid-cols-2">
                        {clinic.phones.map((entry) => (
                          <li key={entry.tel}>
                            <a
                              href={`tel:${entry.tel}`}
                              dir="ltr"
                              className="inline-block text-[0.98rem] font-semibold tracking-wide text-ink transition-colors duration-300 hover:text-bronze"
                            >
                              {entry.display}
                            </a>
                          </li>
                        ))}
                      </ul>
                      <p className="mt-2.5 text-[0.72rem] text-ink/45">{c.info.phoneNote}</p>
                    </div>
                  </div>

                  {/* WhatsApp */}
                  <div className="flex gap-4 border-t border-ink/8 pt-8">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#1f9d63]/20 bg-[#eaf6ef] text-[#17824f]">
                      <WhatsAppIcon className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <h2 className="text-[0.62rem] font-bold uppercase tracking-[0.19em] text-ink/40">
                        {c.info.whatsappLabel}
                      </h2>
                      <a
                        href={whatsappLink(t.booking.confirmation.whatsappIntro)}
                        target="_blank"
                        rel="noopener noreferrer"
                        dir="ltr"
                        className="mt-1.5 inline-block text-[0.98rem] font-semibold tracking-wide text-ink transition-colors duration-300 hover:text-bronze"
                      >
                        {c.info.whatsappValue}
                      </a>
                      <p className="mt-1 text-[0.72rem] text-ink/45">{t.booking.aside.whatsapp}</p>
                    </div>
                  </div>

                  {/* Hours */}
                  <div className="flex gap-4 border-t border-ink/8 pt-8">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-ink/10 bg-white text-bronze">
                      <Clock className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <h2 className="text-[0.62rem] font-bold uppercase tracking-[0.19em] text-ink/40">
                        {c.info.hoursLabel}
                      </h2>
                      <p className="mt-1.5 whitespace-pre-line text-[0.92rem] font-semibold leading-relaxed text-ink">
                        {c.info.hoursValue}
                      </p>
                      <p className="mt-1 text-[0.85rem] text-ink/55">{c.info.hoursClosed}</p>
                      <p className="mt-2.5 flex items-start gap-2 text-[0.72rem] leading-relaxed text-ink/45">
                        <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-bronze" aria-hidden="true" />
                        {c.info.hoursNote}
                      </p>
                    </div>
                  </div>

                  {/* Socials */}
                  <div className="flex items-start gap-4 border-t border-ink/8 pt-8">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-ink/10 bg-white text-bronze">
                      <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <h2 className="text-[0.62rem] font-bold uppercase tracking-[0.19em] text-ink/40">
                        {c.info.socialLabel}
                      </h2>
                      <div className="mt-3 flex items-center gap-2.5">
                        <a
                          href={clinic.social.facebook}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${t.footer.follow} — Facebook`}
                          className="flex h-10 w-10 items-center justify-center rounded-full border border-ink/12 bg-white text-ink transition-all duration-300 hover:border-ink hover:bg-ink hover:text-ivory"
                        >
                          <FacebookIcon className="h-4 w-4" />
                        </a>
                        <a
                          href={clinic.social.instagram}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${t.footer.follow} — Instagram`}
                          className="flex h-10 w-10 items-center justify-center rounded-full border border-ink/12 bg-white text-ink transition-all duration-300 hover:border-ink hover:bg-ink hover:text-ivory"
                        >
                          <InstagramIcon className="h-4 w-4" />
                        </a>
                        <a
                          href={whatsappLink()}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${t.footer.follow} — WhatsApp`}
                          className="flex h-10 w-10 items-center justify-center rounded-full border border-ink/12 bg-white text-ink transition-all duration-300 hover:border-[#1f9d63] hover:bg-[#1f9d63] hover:text-white"
                        >
                          <WhatsAppIcon className="h-4 w-4" />
                        </a>
                      </div>
                      <p className="mt-3 text-[0.72rem] text-ink/45">{c.info.directionsNote}</p>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>

            {/* ── Inquiry form ── */}
            <Reveal delay={0.1} className="lg:col-span-7">
              <div className="h-full rounded-[2rem] border border-ink/8 bg-white p-7 shadow-[0_36px_70px_-52px_rgba(16,35,41,0.5)] sm:p-10">
                {submitted ? (
                  <div role="status" aria-live="polite" className="flex h-full flex-col">
                    <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[#e6efe9] text-[#2c5a47]">
                      <CheckCircle2 className="h-7 w-7" strokeWidth={1.7} aria-hidden="true" />
                    </span>
                    <p className="eyebrow mt-6 text-bronze">{f.demoTitle}</p>
                    <h2 className="display mt-4 text-[clamp(2rem,3.6vw,2.9rem)] text-ink">
                      {f.successTitle}
                    </h2>
                    <p className="mt-4 max-w-lg text-[0.95rem] leading-relaxed text-ink/60">
                      {f.successText}
                    </p>

                    <div className="mt-7 rounded-2xl border border-ink/8 bg-cream p-5 sm:p-6">
                      <p className="text-[0.82rem] leading-relaxed text-ink/55">{f.demoText}</p>
                      <div className="mt-5">
                        <Button href={composeWhatsApp()} variant="primary" className="w-full sm:w-auto">
                          {f.whatsappCta}
                        </Button>
                      </div>
                    </div>

                    <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-ink/8 pt-6">
                      <Button
                        href={`tel:${clinic.phones[0].tel}`}
                        variant="outline-ink"
                        size="sm"
                        icon={<Phone className="h-3.5 w-3.5" aria-hidden="true" />}
                      >
                        {t.common.callClinic}
                      </Button>
                      <button
                        type="button"
                        onClick={resetForm}
                        className="text-[0.66rem] font-bold uppercase tracking-[0.17em] text-ink/55 underline decoration-ink/20 underline-offset-4 transition-colors duration-300 hover:text-ink"
                      >
                        {t.booking.confirmation.newCta}
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate>
                    <p className="eyebrow text-bronze">{c.hero.eyebrow}</p>
                    <h2 className="display mt-4 text-[clamp(2rem,3.6vw,2.9rem)] text-ink">{f.title}</h2>
                    <p className="mt-3 max-w-lg text-[0.92rem] leading-relaxed text-ink/55">{f.intro}</p>

                    <div className="mt-8 grid gap-5 sm:grid-cols-2">
                      <div>
                        <label htmlFor="contact-name" className="mb-2 block text-[0.64rem] font-bold uppercase tracking-[0.17em] text-ink/55">
                          {f.name}
                        </label>
                        <input
                          id="contact-name"
                          name="name"
                          type="text"
                          autoComplete="name"
                          value={name}
                          onChange={(event) => {
                            setName(event.target.value)
                            if (errors.name) setErrors((previous) => ({ ...previous, name: undefined }))
                          }}
                          aria-invalid={Boolean(errors.name)}
                          aria-describedby={errors.name ? 'contact-name-error' : undefined}
                          className={clsx(fieldBase, errors.name ? 'border-[#b4543f]' : 'border-ink/12')}
                        />
                        {errors.name && (
                          <p id="contact-name-error" className="mt-1.5 text-[0.72rem] font-medium text-[#a3402d]">
                            {errors.name}
                          </p>
                        )}
                      </div>

                      <div>
                        <label htmlFor="contact-phone" className="mb-2 block text-[0.64rem] font-bold uppercase tracking-[0.17em] text-ink/55">
                          {f.phone}
                        </label>
                        <input
                          id="contact-phone"
                          name="phone"
                          type="tel"
                          inputMode="tel"
                          autoComplete="tel"
                          dir="ltr"
                          value={phone}
                          onChange={(event) => {
                            setPhone(event.target.value)
                            if (errors.phone) setErrors((previous) => ({ ...previous, phone: undefined }))
                          }}
                          aria-invalid={Boolean(errors.phone)}
                          aria-describedby={errors.phone ? 'contact-phone-error' : undefined}
                          className={clsx(fieldBase, 'text-start', errors.phone ? 'border-[#b4543f]' : 'border-ink/12')}
                        />
                        {errors.phone && (
                          <p id="contact-phone-error" className="mt-1.5 text-[0.72rem] font-medium text-[#a3402d]">
                            {errors.phone}
                          </p>
                        )}
                      </div>

                      <div className="sm:col-span-2">
                        <label htmlFor="contact-subject" className="mb-2 block text-[0.64rem] font-bold uppercase tracking-[0.17em] text-ink/55">
                          {f.subject}
                        </label>
                        <div className="relative">
                          <select
                            id="contact-subject"
                            name="subject"
                            value={subjectIndex}
                            onChange={(event) => setSubjectIndex(Number(event.target.value))}
                            className={clsx(fieldBase, 'appearance-none border-ink/12 pe-10')}
                          >
                            {f.subjects.map((subject, index) => (
                              <option key={subject} value={index}>
                                {subject}
                              </option>
                            ))}
                          </select>
                          <ChevronDown
                            className="pointer-events-none absolute end-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink/40"
                            aria-hidden="true"
                          />
                        </div>
                      </div>

                      <div className="sm:col-span-2">
                        <label htmlFor="contact-message" className="mb-2 block text-[0.64rem] font-bold uppercase tracking-[0.17em] text-ink/55">
                          {f.message}
                        </label>
                        <textarea
                          id="contact-message"
                          name="message"
                          rows={5}
                          value={message}
                          onChange={(event) => {
                            setMessage(event.target.value)
                            if (errors.message) setErrors((previous) => ({ ...previous, message: undefined }))
                          }}
                          placeholder={f.messagePh}
                          aria-invalid={Boolean(errors.message)}
                          aria-describedby={errors.message ? 'contact-message-error' : undefined}
                          className={clsx(fieldBase, 'resize-y', errors.message ? 'border-[#b4543f]' : 'border-ink/12')}
                        />
                        {errors.message && (
                          <p id="contact-message-error" className="mt-1.5 text-[0.72rem] font-medium text-[#a3402d]">
                            {errors.message}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="mt-7 flex flex-wrap items-center gap-4">
                      <Button type="submit" variant="primary" size="lg" icon={<Send className="h-4 w-4" aria-hidden="true" />}>
                        {f.submit}
                      </Button>
                      <p className="max-w-xs text-[0.7rem] leading-relaxed text-ink/45">{f.formNote}</p>
                    </div>
                  </form>
                )}

                {!submitted && (
                  <div className="mt-8 rounded-2xl border border-bronze/20 bg-cream p-5 sm:p-6">
                    <p className="text-[0.64rem] font-bold uppercase tracking-[0.18em] text-bronze">
                      {f.demoTitle}
                    </p>
                    <p className="mt-2 text-[0.82rem] leading-relaxed text-ink/60">{f.demoText}</p>
                    <div className="mt-4 flex flex-wrap items-center gap-3">
                      <a
                        href={whatsappLink(f.waPrefill)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full bg-[#1f9d63] px-4 py-2 text-[0.62rem] font-bold uppercase tracking-[0.15em] text-white transition-colors duration-300 hover:bg-[#188452]"
                      >
                        <WhatsAppIcon className="h-3.5 w-3.5" />
                        {f.whatsappCta}
                      </a>
                      <a
                        href={`tel:${clinic.phones[0].tel}`}
                        className="inline-flex items-center gap-2 rounded-full border border-ink/15 px-4 py-2 text-[0.62rem] font-bold uppercase tracking-[0.15em] text-ink/70 transition-colors duration-300 hover:border-ink hover:text-ink"
                      >
                        <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                        {t.common.callClinic}
                      </a>
                    </div>
                  </div>
                )}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── Map + FAQ teaser ── */}
      <section className="bg-cream py-20 md:py-24">
        <div className="wrap">
          <div className="grid gap-6 lg:grid-cols-12 lg:gap-8">
            <Reveal className="lg:col-span-8">
              <div className="overflow-hidden rounded-[2rem] border border-ink/8 bg-white">
                <div className="flex flex-wrap items-center justify-between gap-4 p-6 sm:px-8 sm:py-6">
                  <div>
                    <p className="eyebrow text-bronze">{c.map.title}</p>
                    <p className="mt-1.5 text-[0.82rem] text-ink/45">{c.info.directionsNote}</p>
                  </div>
                  <Button href={clinic.maps.link} variant="outline-ink" size="sm">
                    {c.map.cta}
                  </Button>
                </div>
                <div className="border-t border-ink/8">
                  <iframe
                    src={clinic.maps.embed}
                    title={c.map.iframeTitle}
                    loading="lazy"
                    allowFullScreen
                    referrerPolicy="no-referrer-when-downgrade"
                    className="h-[340px] w-full border-0 sm:h-[400px]"
                  />
                </div>
                <p className="px-6 py-4 text-[0.68rem] text-ink/40 sm:px-8">{c.map.caption}</p>
              </div>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-4">
              <div className="grain relative isolate flex h-full flex-col justify-between overflow-hidden rounded-[2rem] bg-ink p-8 text-ivory sm:p-9">
                <div
                  aria-hidden="true"
                  className="absolute -end-24 -top-24 h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(185,154,106,0.28),transparent_68%)]"
                />
                <div className="relative">
                  <p className="eyebrow text-champagne-light">{c.hero.eyebrow}</p>
                  <h2 className="display mt-5 text-[clamp(2rem,3.2vw,2.9rem)] text-ivory">
                    {c.faq.title}
                  </h2>
                  <p className="mt-4 text-[0.92rem] leading-relaxed text-ivory/60">{c.faq.text}</p>
                </div>
                <div className="relative mt-10">
                  <Button to="/faq" variant="primary" className="w-full sm:w-auto">
                    {c.faq.cta}
                  </Button>
                </div>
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
        secondary={{ label: t.home.finalCta.secondary, href: whatsappLink(t.booking.confirmation.whatsappIntro) }}
        image="/images/clinic/treatment-room.webp"
      />
    </>
  )
}
