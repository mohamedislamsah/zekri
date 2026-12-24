import { Fragment, type ReactNode } from 'react'
import clsx from 'clsx'

/**
 * Renders translated display copy: `\n` becomes a line break and `*word*`
 * becomes an emphasised (italic champagne) phrase. Arabic typography rules
 * disable the italic in CSS via `html[lang="ar"] .display em`.
 */
export function DisplayText({
  text,
  tone = 'dark',
}: {
  text: string
  tone?: 'light' | 'dark'
}) {
  const emphasis = tone === 'dark' ? 'text-champagne-light' : 'text-bronze'
  return (
    <>
      {text.split('\n').map((line, lineIndex) => (
        <Fragment key={lineIndex}>
          {lineIndex > 0 && <br />}
          {line.split(/(\*[^*]+\*)/g).map((part, partIndex) => {
            if (part.length > 2 && part.startsWith('*') && part.endsWith('*')) {
              return (
                <em key={partIndex} className={clsx('font-normal italic', emphasis)}>
                  {part.slice(1, -1)}
                </em>
              )
            }
            return <Fragment key={partIndex}>{part}</Fragment>
          })}
        </Fragment>
      ))}
    </>
  )
}

interface SectionIntroProps {
  eyebrow: string
  title: string
  intro?: string
  /** Tone of the background the heading sits on. */
  tone?: 'light' | 'dark'
  align?: 'start' | 'center'
  className?: string
  children?: ReactNode
}

export function SectionIntro({
  eyebrow,
  title,
  intro,
  tone = 'light',
  align = 'start',
  className,
  children,
}: SectionIntroProps) {
  const dark = tone === 'dark'
  return (
    <div className={clsx('max-w-3xl', align === 'center' && 'mx-auto text-center', className)}>
      <p className={clsx('eyebrow', dark ? 'text-champagne-light' : 'text-bronze')}>{eyebrow}</p>
      <h2
        className={clsx(
          'display mt-5 text-[clamp(2.35rem,5vw,4.35rem)]',
          dark ? 'text-ivory' : 'text-ink',
        )}
      >
        <DisplayText text={title} tone={tone} />
      </h2>
      {intro && (
        <p
          className={clsx(
            'mt-6 max-w-2xl text-[0.98rem] leading-relaxed',
            dark ? 'text-ivory/65' : 'text-ink/65',
            align === 'center' && 'mx-auto',
          )}
        >
          {intro}
        </p>
      )}
      {children}
    </div>
  )
}
