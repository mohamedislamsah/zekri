import { useEffect, useMemo, useRef, useState } from 'react'
import { useInView, useReducedMotion } from 'framer-motion'
import { useI18n } from '../../i18n'
import type { Lang } from '../../data/types'

function localeFor(lang: Lang) {
  if (lang === 'fr') return 'fr-FR'
  if (lang === 'ar') return 'ar-DZ'
  return 'en-US'
}

export function formatStatValue(value: number, lang: Lang, decimals = 0, suffix = '') {
  const formatted = new Intl.NumberFormat(localeFor(lang), {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(value)
  return `${formatted}${suffix}`
}

interface AnimatedNumberProps {
  value: number
  decimals?: number
  suffix?: string
  className?: string
}

/** Counts up to a statistic the first time it scrolls into view. */
export function AnimatedNumber({ value, decimals = 0, suffix = '', className }: AnimatedNumberProps) {
  const { lang } = useI18n()
  const reduce = useReducedMotion()
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  const [current, setCurrent] = useState(0)

  const finalLabel = useMemo(
    () => formatStatValue(value, lang, decimals, suffix),
    [value, lang, decimals, suffix],
  )

  useEffect(() => {
    if (!inView) return
    if (reduce) {
      setCurrent(value)
      return
    }
    let raf = 0
    const started = performance.now()
    const duration = 1500
    const tick = (now: number) => {
      const progress = Math.min(1, (now - started) / duration)
      const eased = 1 - Math.pow(1 - progress, 3)
      setCurrent(value * eased)
      if (progress < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [inView, value, reduce])

  return (
    <span ref={ref} className={className}>
      <span aria-hidden="true">{formatStatValue(current, lang, decimals, suffix)}</span>
      <span className="sr-only">{finalLabel}</span>
    </span>
  )
}
