import clsx from 'clsx'
import { ToothGlyph } from './Logo'

interface MarqueeProps {
  items: string[]
  className?: string
  tone?: 'light' | 'dark'
}

/**
 * Infinite editorial word strip. Duplicated for a seamless loop and tilted
 * slightly on large screens so it reads as a design accent, not content.
 */
export function Marquee({ items, className, tone = 'dark' }: MarqueeProps) {
  const row = [...items, ...items]
  return (
    <div className={clsx('marquee-wrap relative overflow-hidden', className)}>
      <span className="sr-only">{items.join(' · ')}</span>
      <div className="marquee" dir="ltr" aria-hidden="true">
        {row.map((item, index) => (
          <span key={index} className="flex shrink-0 items-center">
            <span
              className={clsx(
                'display whitespace-nowrap px-6 text-[1.85rem] italic sm:text-[2.3rem] lg:text-[2.55rem]',
                tone === 'dark' ? 'text-ivory/85' : 'text-ink/80',
              )}
            >
              {item}
            </span>
            <ToothGlyph
              className={clsx('h-6 w-6 shrink-0 sm:h-7 sm:w-7', tone === 'dark' ? 'text-champagne' : 'text-bronze')}
            />
          </span>
        ))}
      </div>
    </div>
  )
}
