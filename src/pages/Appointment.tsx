import { useEffect, useRef, useState, type FormEvent } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  ChevronDown,
  Info,
  Pencil,
  Phone,
  Send,
  Sparkles,
} from 'lucide-react'
import clsx from 'clsx'
import { useI18n } from '../i18n'
import { usePageMeta } from '../hooks/usePageMeta'
import { services, getService } from '../data/services'
import { doctors, getDoctor } from '../data/doctors'
import { clinic, whatsappLink } from '../data/clinic'
import { PageHero } from '../components/ui/PageHero'
import { Reveal } from '../components/ui/Reveal'
import { Button } from '../components/ui/Button'
import { DisplayText } from '../components/ui/DisplayText'
import { WhatsAppIcon } from '../components/ui/SocialIcons'

type ReasonValue = 'consult' | 'treatment' | 'followup' | 'second'
type MethodValue = 'whatsapp' | 'call'
type AvailabilityValue = 'morning' | 'afternoon' | 'evening' | 'flexible'

interface FieldErrors {
  reason?: string
  treatment?: string
  firstName?: string
  lastName?: string
  phone?: string
  wilaya?: string
  consent?: string
}

const STEP_COUNT = 5
const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1]

const fieldBase =
  'w-full rounded-xl border bg-cream/60 px-4 py-3 text-sm text-ink placeholder:text-ink/30 transition-colors duration-300 focus:border-bronze focus:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-champagne/40'

const stepKeys = ['reason', 'treatment', 'details', 'contact', 'review'] as const

function ErrorNote({ text }: { text: string }) {
  return (
    <p
      role="alert"
      className="mt-4 flex items-center gap-2 rounded-xl border border-[#b4543f]/25 bg-[#fbf1ee] px-4 py-2.5 text-[0.78rem] font-medium text-[#8f3624]"
    >
      <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
      {text}
    </p>
  )
}

interface TextFieldProps {
  id: string
  label: string
  value: string
  onChange: (value: string) => void
  error?: string
  optionalLabel?: string
  placeholder?: string
  type?: string
  inputMode?: 'text' | 'tel'
  autoComplete?: string
  dir?: 'ltr' | 'rtl'
  className?: string
}

function TextField({
  id,
  label,
  value,
  onChange,
  error,
  optionalLabel,
  placeholder,
  type = 'text',
  inputMode,
  autoComplete,
  dir,
  className,
}: TextFieldProps) {
  return (
    <div className={className}>
      <label
        htmlFor={id}
        className="mb-2 flex items-baseline justify-between gap-2 text-[0.64rem] font-bold uppercase tracking-[0.17em] text-ink/55"
      >
        <span>{label}</span>
        {optionalLabel && (
          <span className="text-[0.58rem] font-semibold normal-case tracking-normal text-ink/35">
            {optionalLabel}
          </span>
        )}
      </label>
      <input
        id={id}
        name={id}
        type={type}
        inputMode={inputMode}
        autoComplete={autoComplete}
        dir={dir}
        value={value}
        placeholder={placeholder}
        onChange={(event) => onChange(event.target.value)}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        className={clsx(fieldBase, dir === 'ltr' && 'text-start', error ? 'border-[#b4543f]' : 'border-ink/12')}
      />
      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-[0.72rem] font-medium text-[#a3402d]">
          {error}
        </p>
      )}
    </div>
  )
}

export function Appointment() {
  const { t, pick } = useI18n()
  usePageMeta(t.meta.booking.title, t.meta.booking.desc)
  const b = t.booking
  const c = b.contact

  const [searchParams] = useSearchParams()
  const presetService = getService(searchParams.get('service') ?? undefined)
  const presetDoctor = getDoctor(searchParams.get('doctor') ?? undefined)

  const [step, setStep] = useState(0)
  const [reason, setReason] = useState<ReasonValue | ''>(presetService ? 'treatment' : '')
  const [treatment, setTreatment] = useState(presetService ? presetService.slug : '')
  const [doctor, setDoctor] = useState(presetDoctor ? presetDoctor.slug : '')
  const [firstName, setFirstName] = useState('')
  const [lastName, setLastName] = useState('')
  const [phone, setPhone] = useState('')
  const [wilaya, setWilaya] = useState('')
  const [country, setCountry] = useState('')
  const [method, setMethod] = useState<MethodValue>('whatsapp')
  const [availability, setAvailability] = useState<AvailabilityValue>('flexible')
  const [notes, setNotes] = useState('')
  const [consent, setConsent] = useState(false)

  const [errors, setErrors] = useState<FieldErrors>({})
  const [submitting, setSubmitting] = useState(false)
  const [prepared, setPrepared] = useState(false)
  const [reference, setReference] = useState('')

  const formRef = useRef<HTMLDivElement>(null)
  const timerRef = useRef<number | null>(null)

  useEffect(
    () => () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current)
    },
    [],
  )

  const availabilityOptions: { value: AvailabilityValue; label: string; time: string }[] = [
    { value: 'morning', label: c.morning, time: c.morningTime },
    { value: 'afternoon', label: c.afternoon, time: c.afternoonTime },
    { value: 'evening', label: c.evening, time: c.eveningTime },
    { value: 'flexible', label: c.flexible, time: c.flexibleDesc },
  ]

  const methodOptions: { value: MethodValue; title: string; desc: string }[] = [
    { value: 'whatsapp', title: c.whatsapp, desc: c.whatsappDesc },
    { value: 'call', title: c.call, desc: c.callDesc },
  ]

  const reasonTitle = b.reason.options.find((option) => option.value === reason)?.title ?? ''
  const selectedService = getService(treatment)
  const treatmentName =
    treatment === 'not-sure' ? b.treatment.notSure : selectedService ? pick(selectedService.name) : ''
  const selectedDoctor = getDoctor(doctor)
  const doctorName = selectedDoctor ? pick(selectedDoctor.name) : b.treatment.doctorNone
  const methodInfo = methodOptions.find((option) => option.value === method) ?? methodOptions[0]
  const availabilityInfo = availabilityOptions.find((option) => option.value === availability) ?? availabilityOptions[3]
  const availabilityText = `${availabilityInfo.label} · ${availabilityInfo.time}`
  const fullName = `${firstName.trim()} ${lastName.trim()}`.trim()
  const locationText = [wilaya.trim(), country.trim()].filter(Boolean).join(', ')

  const clearError = (key: keyof FieldErrors) =>
    setErrors((previous) => (previous[key] ? { ...previous, [key]: undefined } : previous))

  const validateStep = (current: number): FieldErrors => {
    const found: FieldErrors = {}
    if (current === 0 && !reason) found.reason = b.errors.selectReason
    if (current === 1 && !treatment) found.treatment = b.errors.selectTreatment
    if (current === 2) {
      if (!firstName.trim()) found.firstName = b.details.fnameError
      if (!lastName.trim()) found.lastName = b.details.lnameError
      if (phone.replace(/\D/g, '').length < 8) found.phone = b.details.phoneError
      if (!wilaya.trim()) found.wilaya = b.details.wilayaError
    }
    if (current === STEP_COUNT - 1 && !consent) found.consent = b.review.consentError
    return found
  }

  const scrollToForm = () => {
    window.requestAnimationFrame(() => {
      formRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    })
  }

  const goToStep = (index: number) => {
    if (index > step || index === step) return
    setErrors({})
    setStep(index)
    scrollToForm()
  }

  const next = () => {
    const found = validateStep(step)
    if (Object.keys(found).length > 0) {
      setErrors((previous) => ({ ...previous, ...found }))
      return
    }
    setErrors({})
    setStep((value) => Math.min(value + 1, STEP_COUNT - 1))
    scrollToForm()
  }

  const prev = () => {
    setErrors({})
    setStep((value) => Math.max(0, value - 1))
    scrollToForm()
  }

  const whatsappMessage = () =>
    [
      b.confirmation.whatsappIntro,
      '',
      `${b.review.reasonLabel}: ${reasonTitle}`,
      `${b.review.treatmentLabel}: ${treatmentName}`,
      `${b.review.doctorLabel}: ${doctorName}`,
      `${b.review.detailsLabel}: ${fullName}${phone.trim() ? ` · ${phone.trim()}` : ''}${locationText ? ` · ${locationText}` : ''}`,
      `${b.review.contactLabel}: ${methodInfo.title}`,
      `${b.review.availabilityLabel}: ${availabilityText}`,
      ...(notes.trim() ? [`${b.review.notesLabel}: ${notes.trim()}`] : []),
    ].join('\n')

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const found = validateStep(STEP_COUNT - 1)
    if (Object.keys(found).length > 0) {
      setErrors((previous) => ({ ...previous, ...found }))
      return
    }
    setErrors({})
    setSubmitting(true)
    timerRef.current = window.setTimeout(() => {
      setReference(`ZK-${Math.random().toString(36).slice(2, 7).toUpperCase()}`)
      setSubmitting(false)
      setPrepared(true)
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }, 700)
  }

  const restart = () => {
    setPrepared(false)
    setStep(0)
    setReason('')
    setTreatment('')
    setDoctor('')
    setFirstName('')
    setLastName('')
    setPhone('')
    setWilaya('')
    setCountry('')
    setMethod('whatsapp')
    setAvailability('flexible')
    setNotes('')
    setConsent(false)
    setErrors({})
    setReference('')
    setSubmitting(false)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const reviewGroups = [
    {
      key: 'reason',
      stepIndex: 0,
      label: b.review.reasonLabel,
      lines: [reasonTitle || b.review.notProvided],
    },
    {
      key: 'treatment',
      stepIndex: 1,
      label: b.review.treatmentLabel,
      lines: [treatmentName || b.review.notProvided, `${b.review.doctorLabel}: ${doctorName}`],
    },
    {
      key: 'details',
      stepIndex: 2,
      label: b.review.detailsLabel,
      lines: [fullName || b.review.notProvided, phone.trim(), locationText].filter(Boolean),
    },
    {
      key: 'contact',
      stepIndex: 3,
      label: b.review.contactLabel,
      lines: [
        methodInfo.title,
        `${b.review.availabilityLabel}: ${availabilityText}`,
        `${b.review.notesLabel}: ${notes.trim() || b.review.notProvided}`,
      ],
    },
  ]

  const optionCard = (selected: boolean) =>
    clsx(
      'relative flex cursor-pointer flex-col rounded-2xl border p-5 transition-all duration-300 has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-champagne/60 has-[:focus-visible]:ring-offset-2',
      selected
        ? 'border-ink bg-cream shadow-[0_18px_36px_-28px_rgba(16,35,41,0.6)]'
        : 'border-ink/10 bg-white hover:border-bronze/40',
    )

  const radioDot = (selected: boolean) => (
    <span
      aria-hidden="true"
      className={clsx(
        'flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition-all duration-300',
        selected ? 'border-ink bg-ink text-ivory' : 'border-ink/20 bg-white text-transparent',
      )}
    >
      <Check className="h-3 w-3" strokeWidth={3} />
    </span>
  )

  /* ── Confirmation view ── */
  if (prepared) {
    return (
      <section className="grain relative isolate overflow-hidden bg-ink pb-24 pt-36 text-ivory md:pb-32 md:pt-44">
        <div aria-hidden="true" className="page-scrim absolute inset-0" />
        <div
          aria-hidden="true"
          className="ring-pattern absolute -top-48 -end-48 h-[36rem] w-[36rem] rounded-full opacity-45 [mask-image:radial-gradient(circle,black,transparent_72%)]"
        />
        <div className="wrap relative z-10">
          <div className="mx-auto max-w-3xl">
            <span className="flex h-16 w-16 items-center justify-center rounded-full border border-champagne/30 bg-champagne/15 text-champagne-light">
              <CheckCircle2 className="h-8 w-8" strokeWidth={1.6} aria-hidden="true" />
            </span>
            <p className="eyebrow mt-8 text-champagne-light">{b.confirmation.eyebrow}</p>
            <h1 className="display mt-5 text-[clamp(2.6rem,5.4vw,4.6rem)] text-ivory">
              <DisplayText text={b.confirmation.title} tone="dark" />
            </h1>

            <div className="mt-8 rounded-2xl border border-champagne/25 bg-ivory/[0.04] p-6">
              <p className="text-[0.64rem] font-bold uppercase tracking-[0.18em] text-champagne-light">
                {b.confirmation.demoTitle}
              </p>
              <p className="mt-2 text-[0.9rem] leading-relaxed text-ivory/65">{b.confirmation.demoText}</p>
            </div>

            <div className="mt-8 rounded-[2rem] bg-ivory p-6 text-ink sm:p-8">
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-ink/10 pb-5">
                <h2 className="font-display text-[1.7rem] font-medium leading-tight text-ink">
                  {b.confirmation.summaryTitle}
                </h2>
                <div className="text-end">
                  <p className="text-[0.58rem] font-bold uppercase tracking-[0.18em] text-ink/40">
                    {b.confirmation.refLabel}
                  </p>
                  <p dir="ltr" className="mt-0.5 font-display text-lg font-semibold tracking-wide text-bronze">
                    {reference}
                  </p>
                  <p className="text-[0.62rem] text-ink/40">{b.confirmation.refNote}</p>
                </div>
              </div>
              <dl className="divide-y divide-ink/8">
                {reviewGroups.map((group) => (
                  <div key={group.key} className="py-4">
                    <dt className="text-[0.6rem] font-bold uppercase tracking-[0.18em] text-bronze">
                      {group.label}
                    </dt>
                    <dd className="mt-1.5 space-y-1">
                      {group.lines.map((line, index) => (
                        <p
                          key={index}
                          className={
                            index === 0
                              ? 'font-display text-[1.2rem] font-medium leading-snug text-ink'
                              : 'text-[0.86rem] leading-relaxed text-ink/60'
                          }
                        >
                          {line}
                        </p>
                      ))}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3 sm:gap-4">
              <Button
                href={whatsappLink(whatsappMessage())}
                variant="primary"
                size="lg"
                icon={<WhatsAppIcon className="h-4 w-4" />}
              >
                {b.confirmation.whatsappCta}
              </Button>
              <Button
                href={`tel:${clinic.phones[0].tel}`}
                variant="outline-light"
                size="lg"
                icon={<Phone className="h-4 w-4" aria-hidden="true" />}
              >
                {b.confirmation.callCta}
              </Button>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-x-7 gap-y-3">
              <button
                type="button"
                onClick={restart}
                className="text-[0.66rem] font-bold uppercase tracking-[0.17em] text-ivory/70 underline decoration-champagne/40 underline-offset-[6px] transition-colors duration-300 hover:text-champagne-light"
              >
                {b.confirmation.newCta}
              </button>
              <Link
                to="/"
                className="text-[0.66rem] font-bold uppercase tracking-[0.17em] text-ivory/70 underline decoration-champagne/40 underline-offset-[6px] transition-colors duration-300 hover:text-champagne-light"
              >
                {b.confirmation.homeCta}
              </Link>
            </div>
          </div>
        </div>
      </section>
    )
  }

  return (
    <>
      <PageHero
        eyebrow={b.hero.eyebrow}
        title={b.hero.title}
        intro={b.hero.intro}
        visual={{
          src: '/images/clinic/treatment-room.webp',
          alt: t.common.conceptVisual,
          position: 'center 45%',
          badge: t.common.editorialVisual,
          caption: t.common.conceptVisual,
        }}
      />

      <section className="bg-ivory py-16 md:py-24">
        <div className="wrap">
          <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
            {/* ── Aside ── */}
            <Reveal className="order-2 lg:order-1 lg:col-span-4">
              <div className="space-y-5 lg:sticky lg:top-28">
                <div className="rounded-[2rem] border border-ink/8 bg-cream p-7 sm:p-8">
                  <p className="eyebrow text-bronze">{b.hero.eyebrow}</p>
                  <h2 className="display mt-4 text-[clamp(1.8rem,3vw,2.4rem)] text-ink">{b.aside.title}</h2>
                  <ol className="mt-6 space-y-4">
                    {b.aside.steps.map((item, index) => (
                      <li key={item} className="flex items-start gap-3 text-[0.9rem] leading-relaxed text-ink/65">
                        <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-ink/12 bg-white text-[0.62rem] font-bold text-ink/55">
                          {index + 1}
                        </span>
                        {item}
                      </li>
                    ))}
                  </ol>
                  <p className="mt-6 flex items-start gap-2.5 border-t border-ink/8 pt-5 text-[0.78rem] leading-relaxed text-ink/50">
                    <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-bronze" aria-hidden="true" />
                    {b.aside.note}
                  </p>
                  <p className="mt-4 inline-flex items-center gap-2 rounded-full border border-champagne/40 bg-champagne/10 px-3 py-1.5 text-[0.58rem] font-bold uppercase tracking-[0.14em] text-bronze">
                    <Sparkles className="h-3 w-3" aria-hidden="true" />
                    {b.aside.demo}
                  </p>
                </div>

                <div className="rounded-[2rem] border border-ink/8 bg-white p-7 sm:p-8">
                  <p className="text-[0.9rem] leading-relaxed text-ink/60">{b.aside.whatsapp}</p>
                  <div className="mt-5 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-1">
                    <Button
                      href={whatsappLink(b.confirmation.whatsappIntro)}
                      variant="outline-ink"
                      size="sm"
                      className="w-full"
                      icon={<WhatsAppIcon className="h-4 w-4 text-[#1f9d63]" />}
                    >
                      {t.common.whatsappUs}
                    </Button>
                    <Button
                      href={`tel:${clinic.phones[0].tel}`}
                      variant="outline-ink"
                      size="sm"
                      className="w-full"
                      icon={<Phone className="h-4 w-4" aria-hidden="true" />}
                    >
                      {b.aside.call}
                    </Button>
                  </div>
                  <p className="mt-4 text-[0.72rem] leading-relaxed text-ink/45">{b.aside.hours}</p>
                </div>
              </div>
            </Reveal>

            {/* ── Guided form ── */}
            <Reveal delay={0.08} className="order-1 lg:order-2 lg:col-span-8">
              <div
                ref={formRef}
                className="scroll-mt-28 rounded-[2rem] border border-ink/8 bg-white p-6 shadow-[0_40px_80px_-56px_rgba(16,35,41,0.55)] sm:p-9 lg:p-10"
              >
                {/* Stepper */}
                <div>
                  <p
                    className="text-[0.62rem] font-bold uppercase tracking-[0.19em] text-bronze"
                    aria-live="polite"
                  >
                    {b.stepWord} {step + 1} {b.stepOf} {b.totalSteps}
                  </p>
                  <ol className="mt-5 flex items-start" aria-label={b.hero.eyebrow}>
                    {stepKeys.map((key, index) => {
                      const isDone = index < step
                      const isCurrent = index === step
                      return (
                        <li
                          key={key}
                          className={clsx('flex items-start', index < STEP_COUNT - 1 && 'flex-1')}
                        >
                          <div className="flex w-11 shrink-0 flex-col items-center gap-1.5 sm:w-16">
                            <button
                              type="button"
                              onClick={() => goToStep(index)}
                              disabled={index > step}
                              aria-label={`${b.stepWord} ${index + 1}: ${b.steps[key]}`}
                              aria-current={isCurrent ? 'step' : undefined}
                              className={clsx(
                                'flex h-9 w-9 items-center justify-center rounded-full border text-[0.7rem] font-bold transition-all duration-300',
                                isDone
                                  ? 'border-ink bg-ink text-ivory'
                                  : isCurrent
                                    ? 'border-ink bg-champagne text-ink'
                                    : 'border-ink/15 bg-white text-ink/35',
                                index < step ? 'cursor-pointer' : 'cursor-default',
                              )}
                            >
                              {isDone ? (
                                <Check className="h-4 w-4" strokeWidth={2.5} aria-hidden="true" />
                              ) : (
                                index + 1
                              )}
                            </button>
                            <span
                              className={clsx(
                                'text-center text-[0.55rem] font-bold uppercase leading-tight tracking-[0.11em] sm:text-[0.58rem]',
                                isCurrent
                                  ? 'text-ink'
                                  : isDone
                                    ? 'text-ink/60'
                                    : 'text-ink/35',
                              )}
                            >
                              {b.steps[key]}
                            </span>
                          </div>
                          {index < STEP_COUNT - 1 && (
                            <span
                              aria-hidden="true"
                              className={clsx(
                                'mt-[1.1rem] h-px flex-1',
                                index < step ? 'bg-ink' : 'bg-ink/12',
                              )}
                            />
                          )}
                        </li>
                      )
                    })}
                  </ol>
                </div>

                <form onSubmit={handleSubmit} noValidate className="mt-8 border-t border-ink/8 pt-8">
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.div
                      key={step}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.28, ease: EASE }}
                    >
                      {/* ── Step 1: Reason ── */}
                      {step === 0 && (
                        <div>
                          <p className="eyebrow text-bronze">{b.steps.reason}</p>
                          <h2 className="mt-4 font-display text-[clamp(1.9rem,3.2vw,2.6rem)] font-medium leading-tight text-ink">
                            {b.reason.title}
                          </h2>
                          <p className="mt-2 text-[0.9rem] text-ink/50">{b.reason.help}</p>
                          {errors.reason && <ErrorNote text={errors.reason} />}

                          <div role="radiogroup" aria-label={b.reason.title} className="mt-7 grid gap-3 sm:grid-cols-2">
                            {b.reason.options.map((option) => {
                              const value = option.value as ReasonValue
                              const selected = reason === value
                              return (
                                <label key={option.value} className={optionCard(selected)}>
                                  <input
                                    type="radio"
                                    name="reason"
                                    value={option.value}
                                    checked={selected}
                                    onChange={() => {
                                      setReason(value)
                                      clearError('reason')
                                    }}
                                    className="sr-only"
                                  />
                                  <span className="flex items-start justify-between gap-3">
                                    <span className="font-display text-[1.35rem] font-medium leading-snug text-ink">
                                      {option.title}
                                    </span>
                                    {radioDot(selected)}
                                  </span>
                                  <span className="mt-2 text-[0.84rem] leading-relaxed text-ink/55">
                                    {option.desc}
                                  </span>
                                </label>
                              )
                            })}
                          </div>
                        </div>
                      )}

                      {/* ── Step 2: Treatment ── */}
                      {step === 1 && (
                        <div>
                          <p className="eyebrow text-bronze">{b.steps.treatment}</p>
                          <h2 className="mt-4 font-display text-[clamp(1.9rem,3.2vw,2.6rem)] font-medium leading-tight text-ink">
                            {b.treatment.title}
                          </h2>
                          <p className="mt-2 text-[0.9rem] text-ink/50">{b.treatment.help}</p>
                          {errors.treatment && <ErrorNote text={errors.treatment} />}

                          <div role="radiogroup" aria-label={b.treatment.title} className="mt-7 grid gap-3 sm:grid-cols-2">
                            {services.map((service) => {
                              const selected = treatment === service.slug
                              return (
                                <label key={service.slug} className={clsx(optionCard(selected), 'p-4 sm:p-5')}>
                                  <input
                                    type="radio"
                                    name="treatment"
                                    value={service.slug}
                                    checked={selected}
                                    onChange={() => {
                                      setTreatment(service.slug)
                                      clearError('treatment')
                                    }}
                                    className="sr-only"
                                  />
                                  <span className="flex items-start justify-between gap-3">
                                    <span>
                                      <span className="block text-[0.55rem] font-bold uppercase tracking-[0.18em] text-bronze">
                                        {service.index} · {t.serviceCats[service.category]}
                                      </span>
                                      <span className="mt-1 block font-display text-[1.25rem] font-medium leading-snug text-ink">
                                        {pick(service.name)}
                                      </span>
                                    </span>
                                    {radioDot(selected)}
                                  </span>
                                  <span className="mt-1.5 hidden text-[0.78rem] leading-relaxed text-ink/50 sm:block">
                                    {pick(service.tagline)}
                                  </span>
                                </label>
                              )
                            })}

                            <label
                              className={clsx(
                                optionCard(treatment === 'not-sure'),
                                'border-dashed p-4 sm:col-span-2 sm:p-5',
                              )}
                            >
                              <input
                                type="radio"
                                name="treatment"
                                value="not-sure"
                                checked={treatment === 'not-sure'}
                                onChange={() => {
                                  setTreatment('not-sure')
                                  clearError('treatment')
                                }}
                                className="sr-only"
                              />
                              <span className="flex items-start justify-between gap-3">
                                <span>
                                  <span className="block font-display text-[1.25rem] font-medium leading-snug text-ink">
                                    {b.treatment.notSure}
                                  </span>
                                  <span className="mt-1 block text-[0.82rem] text-ink/55">
                                    {b.treatment.notSureDesc}
                                  </span>
                                </span>
                                {radioDot(treatment === 'not-sure')}
                              </span>
                            </label>
                          </div>

                          <div className="mt-7 border-t border-ink/8 pt-6">
                            <label
                              htmlFor="booking-doctor"
                              className="mb-2 block text-[0.64rem] font-bold uppercase tracking-[0.17em] text-ink/55"
                            >
                              {b.treatment.doctorLabel}
                            </label>
                            <div className="relative sm:max-w-sm">
                              <select
                                id="booking-doctor"
                                name="doctor"
                                value={doctor}
                                onChange={(event) => setDoctor(event.target.value)}
                                className={clsx(fieldBase, 'appearance-none border-ink/12 pe-10')}
                              >
                                <option value="">{b.treatment.doctorNone}</option>
                                {doctors.map((entry) => (
                                  <option key={entry.slug} value={entry.slug}>
                                    {pick(entry.name)}
                                    {entry.verified ? ` · ${t.doctor.founderBadge}` : ''}
                                  </option>
                                ))}
                              </select>
                              <ChevronDown
                                className="pointer-events-none absolute end-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink/40"
                                aria-hidden="true"
                              />
                            </div>
                          </div>
                        </div>
                      )}

                      {/* ── Step 3: Details ── */}
                      {step === 2 && (
                        <div>
                          <p className="eyebrow text-bronze">{b.steps.details}</p>
                          <h2 className="mt-4 font-display text-[clamp(1.9rem,3.2vw,2.6rem)] font-medium leading-tight text-ink">
                            {b.details.title}
                          </h2>
                          <p className="mt-2 text-[0.9rem] text-ink/50">{b.details.help}</p>

                          <div className="mt-7 grid gap-5 sm:grid-cols-2">
                            <TextField
                              id="booking-first-name"
                              label={b.details.fname}
                              value={firstName}
                              onChange={(value) => {
                                setFirstName(value)
                                clearError('firstName')
                              }}
                              error={errors.firstName}
                              autoComplete="given-name"
                            />
                            <TextField
                              id="booking-last-name"
                              label={b.details.lname}
                              value={lastName}
                              onChange={(value) => {
                                setLastName(value)
                                clearError('lastName')
                              }}
                              error={errors.lastName}
                              autoComplete="family-name"
                            />
                            <TextField
                              id="booking-phone"
                              label={b.details.phone}
                              value={phone}
                              onChange={(value) => {
                                setPhone(value)
                                clearError('phone')
                              }}
                              error={errors.phone}
                              placeholder={b.details.phonePh}
                              type="tel"
                              inputMode="tel"
                              autoComplete="tel"
                              dir="ltr"
                              className="sm:col-span-2"
                            />
                            <TextField
                              id="booking-wilaya"
                              label={b.details.wilaya}
                              value={wilaya}
                              onChange={(value) => {
                                setWilaya(value)
                                clearError('wilaya')
                              }}
                              error={errors.wilaya}
                              placeholder={b.details.wilayaPh}
                              autoComplete="address-level1"
                            />
                            <TextField
                              id="booking-country"
                              label={b.details.country}
                              value={country}
                              onChange={setCountry}
                              optionalLabel={t.common.optional}
                              placeholder={b.details.countryPh}
                              autoComplete="country-name"
                            />
                          </div>
                        </div>
                      )}

                      {/* ── Step 4: Contact preferences ── */}
                      {step === 3 && (
                        <div>
                          <p className="eyebrow text-bronze">{b.steps.contact}</p>
                          <h2 className="mt-4 font-display text-[clamp(1.9rem,3.2vw,2.6rem)] font-medium leading-tight text-ink">
                            {c.title}
                          </h2>
                          <p className="mt-2 text-[0.9rem] text-ink/50">{c.help}</p>

                          <p className="mt-7 text-[0.64rem] font-bold uppercase tracking-[0.17em] text-ink/55">
                            {c.method}
                          </p>
                          <div role="radiogroup" aria-label={c.method} className="mt-3 grid gap-3 sm:grid-cols-2">
                            {methodOptions.map((option) => {
                              const selected = method === option.value
                              return (
                                <label key={option.value} className={optionCard(selected)}>
                                  <input
                                    type="radio"
                                    name="contact-method"
                                    value={option.value}
                                    checked={selected}
                                    onChange={() => setMethod(option.value)}
                                    className="sr-only"
                                  />
                                  <span className="flex items-start justify-between gap-3">
                                    <span className="flex items-center gap-3">
                                      <span
                                        aria-hidden="true"
                                        className={clsx(
                                          'flex h-10 w-10 shrink-0 items-center justify-center rounded-full border',
                                          option.value === 'whatsapp'
                                            ? 'border-[#1f9d63]/25 bg-[#eaf6ef] text-[#17824f]'
                                            : 'border-bronze/25 bg-cream text-bronze',
                                        )}
                                      >
                                        {option.value === 'whatsapp' ? (
                                          <WhatsAppIcon className="h-4 w-4" />
                                        ) : (
                                          <Phone className="h-4 w-4" aria-hidden="true" />
                                        )}
                                      </span>
                                      <span className="font-display text-[1.3rem] font-medium leading-snug text-ink">
                                        {option.title}
                                      </span>
                                    </span>
                                    {radioDot(selected)}
                                  </span>
                                  <span className="mt-2.5 text-[0.84rem] leading-relaxed text-ink/55">
                                    {option.desc}
                                  </span>
                                </label>
                              )
                            })}
                          </div>

                          <p id="booking-availability-label" className="mt-7 text-[0.64rem] font-bold uppercase tracking-[0.17em] text-ink/55">
                            {c.availability}
                          </p>
                          <div
                            role="radiogroup"
                            aria-labelledby="booking-availability-label"
                            className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4"
                          >
                            {availabilityOptions.map((option) => {
                              const selected = availability === option.value
                              return (
                                <label
                                  key={option.value}
                                  className={clsx(
                                    'relative flex cursor-pointer flex-col rounded-2xl border p-4 transition-all duration-300 has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-champagne/60 has-[:focus-visible]:ring-offset-2',
                                    selected
                                      ? 'border-ink bg-ink text-ivory'
                                      : 'border-ink/10 bg-white text-ink hover:border-bronze/40',
                                  )}
                                >
                                  <input
                                    type="radio"
                                    name="availability"
                                    value={option.value}
                                    checked={selected}
                                    onChange={() => setAvailability(option.value)}
                                    className="sr-only"
                                  />
                                  <span className="text-[0.84rem] font-bold">{option.label}</span>
                                  <span
                                    className={clsx(
                                      'mt-1 text-[0.68rem] leading-snug',
                                      selected ? 'text-ivory/60' : 'text-ink/45',
                                    )}
                                  >
                                    {option.time}
                                  </span>
                                  {selected && (
                                    <Check
                                      className="absolute end-3 top-3 h-3.5 w-3.5 text-champagne-light"
                                      strokeWidth={2.5}
                                      aria-hidden="true"
                                    />
                                  )}
                                </label>
                              )
                            })}
                          </div>

                          <div className="mt-7">
                            <label
                              htmlFor="booking-notes"
                              className="mb-2 flex items-baseline justify-between gap-2 text-[0.64rem] font-bold uppercase tracking-[0.17em] text-ink/55"
                            >
                              <span>{c.notes}</span>
                              <span className="text-[0.58rem] font-semibold normal-case tracking-normal text-ink/35">
                                {t.common.optional}
                              </span>
                            </label>
                            <textarea
                              id="booking-notes"
                              name="notes"
                              rows={4}
                              value={notes}
                              onChange={(event) => setNotes(event.target.value)}
                              placeholder={c.notesPh}
                              className={clsx(fieldBase, 'resize-y border-ink/12')}
                            />
                          </div>
                        </div>
                      )}

                      {/* ── Step 5: Review ── */}
                      {step === 4 && (
                        <div>
                          <p className="eyebrow text-bronze">{b.steps.review}</p>
                          <h2 className="mt-4 font-display text-[clamp(1.9rem,3.2vw,2.6rem)] font-medium leading-tight text-ink">
                            {b.review.title}
                          </h2>
                          <p className="mt-2 text-[0.9rem] text-ink/50">{b.review.help}</p>

                          <div className="mt-7 divide-y divide-ink/8 rounded-2xl border border-ink/10 bg-cream">
                            {reviewGroups.map((group) => (
                              <div
                                key={group.key}
                                className="flex items-start justify-between gap-4 p-5 sm:p-6"
                              >
                                <div className="min-w-0">
                                  <dt className="text-[0.6rem] font-bold uppercase tracking-[0.18em] text-bronze">
                                    {group.label}
                                  </dt>
                                  <dd className="mt-2 space-y-1">
                                    {group.lines.map((line, index) => (
                                      <p
                                        key={index}
                                        className={
                                          index === 0
                                            ? 'font-display text-[1.2rem] font-medium leading-snug text-ink'
                                            : 'text-[0.86rem] leading-relaxed text-ink/60'
                                        }
                                      >
                                        {line}
                                      </p>
                                    ))}
                                  </dd>
                                </div>
                                <button
                                  type="button"
                                  onClick={() => goToStep(group.stepIndex)}
                                  className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-ink/12 bg-white px-3 py-1.5 text-[0.58rem] font-bold uppercase tracking-[0.15em] text-ink/60 transition-colors duration-300 hover:border-ink hover:text-ink"
                                >
                                  <Pencil className="h-3 w-3" aria-hidden="true" />
                                  {b.review.edit}
                                </button>
                              </div>
                            ))}
                          </div>

                          <label className="mt-6 flex cursor-pointer items-start gap-3 rounded-2xl border border-ink/10 bg-white p-5 transition-colors duration-300 has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-champagne/60 has-[:focus-visible]:ring-offset-2">
                            <input
                              type="checkbox"
                              name="consent"
                              checked={consent}
                              onChange={(event) => {
                                setConsent(event.target.checked)
                                clearError('consent')
                              }}
                              className="sr-only"
                            />
                            <span
                              aria-hidden="true"
                              className={clsx(
                                'mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition-all duration-300',
                                consent ? 'border-ink bg-ink text-ivory' : 'border-ink/25 bg-white text-transparent',
                              )}
                            >
                              <Check className="h-3 w-3" strokeWidth={3} />
                            </span>
                            <span className="text-[0.86rem] leading-relaxed text-ink/70">{b.review.consent}</span>
                          </label>
                          {errors.consent && <ErrorNote text={errors.consent} />}

                          <div className="mt-6 rounded-2xl border border-bronze/20 bg-cream p-5 sm:p-6">
                            <p className="text-[0.62rem] font-bold uppercase tracking-[0.18em] text-bronze">
                              {b.review.demoTitle}
                            </p>
                            <p className="mt-2 text-[0.82rem] leading-relaxed text-ink/60">{b.review.demoText}</p>
                          </div>

                          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
                            <Button
                              type="submit"
                              variant="primary"
                              size="lg"
                              disabled={submitting}
                              icon={<Send className="h-4 w-4" aria-hidden="true" />}
                            >
                              {submitting ? b.review.submitting : b.review.submit}
                            </Button>
                            <Button
                              href={whatsappLink(whatsappMessage())}
                              variant="outline-ink"
                              size="lg"
                              icon={<WhatsAppIcon className="h-4 w-4 text-[#1f9d63]" />}
                            >
                              {b.review.whatsappSend}
                            </Button>
                          </div>
                          <p className="mt-3 text-[0.72rem] leading-relaxed text-ink/45">{b.review.whatsappNote}</p>
                        </div>
                      )}
                    </motion.div>
                  </AnimatePresence>

                  {/* Step navigation */}
                  {step < STEP_COUNT - 1 && (
                    <div className="mt-9 flex items-center justify-between gap-3 border-t border-ink/8 pt-7">
                      {step > 0 ? (
                        <Button
                          type="button"
                          variant="outline-ink"
                          onClick={prev}
                          icon={<ArrowLeft className="dir-flip h-4 w-4" aria-hidden="true" />}
                        >
                          {b.back}
                        </Button>
                      ) : (
                        <span />
                      )}
                      <Button
                        type="button"
                        variant="primary"
                        onClick={next}
                        icon={<ArrowRight className="dir-flip h-4 w-4" aria-hidden="true" />}
                      >
                        {b.continue}
                      </Button>
                    </div>
                  )}
                </form>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  )
}
