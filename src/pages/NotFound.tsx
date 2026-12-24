import { useI18n } from '../i18n'
import { usePageMeta } from '../hooks/usePageMeta'
import { DisplayText } from '../components/ui/DisplayText'
import { Button } from '../components/ui/Button'

export function NotFound() {
  const { t } = useI18n()
  usePageMeta(t.meta.notFound.title, t.meta.notFound.desc)
  const n = t.notFound

  return (
    <section className="grain relative isolate flex min-h-[92svh] items-center overflow-hidden bg-ink pb-24 pt-36 text-ivory md:pt-44">
      <div aria-hidden="true" className="page-scrim absolute inset-0" />
      <div
        aria-hidden="true"
        className="ring-pattern absolute -end-40 top-1/2 h-[38rem] w-[38rem] -translate-y-1/2 rounded-full opacity-40 [mask-image:radial-gradient(circle,black,transparent_70%)]"
      />
      <p
        aria-hidden="true"
        dir="ltr"
        className="pointer-events-none absolute -top-8 end-[-1rem] select-none font-display text-[34vw] font-semibold leading-none text-ivory/[0.045] lg:text-[24rem]"
      >
        404
      </p>

      <div className="wrap relative z-10">
        <div className="max-w-2xl">
          <p className="eyebrow text-champagne-light">{n.eyebrow}</p>
          <h1 className="display mt-6 text-[clamp(2.8rem,6.4vw,5.6rem)] text-ivory">
            <DisplayText text={n.title} tone="dark" />
          </h1>
          <p className="mt-6 max-w-lg text-[1rem] leading-relaxed text-ivory/65">{n.text}</p>
          <div className="mt-9 flex flex-wrap gap-3 sm:gap-4">
            <Button to="/" variant="primary" size="lg">
              {n.cta}
            </Button>
            <Button to="/services" variant="outline-light" size="lg">
              {n.secondary}
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
