import type { ReactNode } from 'react'
import clsx from 'clsx'
import { DisplayText } from './DisplayText'

export interface HeroVisual {
  src: string
  alt: string
  position?: string
  badge?: string
  caption?: string
}

interface PageHeroProps {
  eyebrow: string
  title: string
  intro?: string
  visual?: HeroVisual
  children?: ReactNode
  size?: 'default' | 'compact'
  className?: string
}

/** Shared dark editorial masthead used at the top of every inner page. */
export function PageHero({ eyebrow, title, intro, visual, children, size = 'default', className }: PageHeroProps) {
  return (
    <header className={clsx('grain relative isolate overflow-hidden bg-ink text-ivory', className)}>
      <div aria-hidden="true" className="page-scrim absolute inset-0" />
      <div
        aria-hidden="true"
        className="ring-pattern absolute -top-48 -end-48 h-[36rem] w-[36rem] rounded-full opacity-50 [mask-image:radial-gradient(circle,black,transparent_72%)]"
      />

      <div className={clsx('wrap relative z-10', size === 'compact' ? 'pb-14 pt-32 md:pb-20 md:pt-40' : 'pb-16 pt-36 md:pb-24 md:pt-48')}>
        <div className={clsx('grid items-center gap-12 lg:gap-16', visual && 'lg:grid-cols-12')}>
          <div className={clsx(visual ? 'lg:col-span-7' : 'max-w-4xl')}>
            <p className="eyebrow text-champagne-light">{eyebrow}</p>
            <h1
              className={clsx(
                'display mt-6 text-ivory',
                size === 'compact'
                  ? 'text-[clamp(2.6rem,5.2vw,4.7rem)]'
                  : 'text-[clamp(2.9rem,6.3vw,5.8rem)]',
              )}
            >
              <DisplayText text={title} tone="dark" />
            </h1>
            {intro && (
              <p
                className={clsx(
                  'mt-7 text-[1.02rem] leading-relaxed text-ivory/68',
                  size === 'compact' ? 'max-w-xl' : 'max-w-xl',
                )}
              >
                {intro}
              </p>
            )}
            {children && <div className="mt-9">{children}</div>}
          </div>

          {visual && (
            <div className="lg:col-span-5">
              <div className="relative mx-auto w-60 sm:w-80 lg:ms-auto lg:mx-0 lg:w-full lg:max-w-[22.5rem]">
                <div aria-hidden="true" className="arch absolute -inset-3 border border-champagne/25" />
                <div className="arch relative overflow-hidden bg-ink-soft shadow-[0_40px_80px_-40px_rgba(0,0,0,0.7)]">
                  <img
                    src={visual.src}
                    alt={visual.alt}
                    style={{ objectPosition: visual.position }}
                    loading="eager"
                    decoding="async"
                    className="aspect-[4/5] h-full w-full object-cover"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-ink/65 via-transparent to-transparent"
                  />
                </div>
                {visual.badge && (
                  <span className="absolute bottom-5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-white/15 bg-ink/70 px-4 py-1.5 text-[0.6rem] font-bold uppercase tracking-[0.2em] text-ivory/85 backdrop-blur-md">
                    {visual.badge}
                  </span>
                )}
              </div>
              {visual.caption && (
                <p className="mx-auto mt-7 max-w-[22.5rem] text-center text-[0.7rem] leading-relaxed text-ivory/45 lg:ms-auto lg:text-end">
                  {visual.caption}
                </p>
              )}
            </div>
          )}
        </div>
      </div>
    </header>
  )
}
