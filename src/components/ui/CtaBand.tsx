import { DisplayText } from './DisplayText'
import { Button } from './Button'
import { RotatingSeal } from './RotatingSeal'
import { ToothGlyph } from './Logo'
import { useI18n } from '../../i18n'

export interface CtaAction {
  label: string
  to?: string
  href?: string
}

interface CtaBandProps {
  eyebrow: string
  title: string
  text: string
  primary: CtaAction
  secondary?: CtaAction
  image?: string
}

/** Closing call-to-action band shared by all inner pages. */
export function CtaBand({ eyebrow, title, text, primary, secondary, image }: CtaBandProps) {
  const { t } = useI18n()
  return (
    <section className="grain relative isolate overflow-hidden bg-ink text-ivory">
      {image && (
        <img
          src={image}
          alt=""
          aria-hidden="true"
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover opacity-15"
        />
      )}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(85%_120%_at_50%_125%,rgba(185,154,106,0.3),transparent_62%)]"
      />
      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-b from-ink/70 via-ink/80 to-ink" />

      <div className="wrap relative z-10 py-24 md:py-32">
        <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
          <p className="eyebrow text-champagne-light">{eyebrow}</p>
          <h2 className="display mt-6 text-[clamp(2.45rem,5.5vw,4.8rem)] text-ivory">
            <DisplayText text={title} tone="dark" />
          </h2>
          <p className="mt-6 max-w-xl text-[1rem] leading-relaxed text-ivory/65">{text}</p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
            {primary.to ? (
              <Button to={primary.to} variant="primary" size="lg">
                {primary.label}
              </Button>
            ) : (
              <Button href={primary.href ?? '#'} variant="primary" size="lg">
                {primary.label}
              </Button>
            )}
            {secondary &&
              (secondary.to ? (
                <Button to={secondary.to} variant="outline-light" size="lg">
                  {secondary.label}
                </Button>
              ) : (
                <Button href={secondary.href ?? '#'} variant="outline-light" size="lg">
                  {secondary.label}
                </Button>
              ))}
          </div>
        </div>
      </div>

      <RotatingSeal
        text={t.home.hero.seal}
        className="pointer-events-none absolute end-[1.5%] top-1/2 hidden h-44 w-44 -translate-y-1/2 opacity-70 xl:block 2xl:end-[6%]"
      >
        <ToothGlyph className="h-11 w-11" />
      </RotatingSeal>
    </section>
  )
}
