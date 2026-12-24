import { useId } from 'react'
import { Link } from 'react-router-dom'
import clsx from 'clsx'

/** Decorative brand mark: tooth and smile arc beneath five stars. Drawn in currentColor. */
export function LogoMark({ className }: { className?: string }) {
  const id = useId().replace(/:/g, '')
  return (
    <svg viewBox="0 0 120 120" fill="none" className={className} aria-hidden="true">
      <defs>
        <path
          id={`${id}-star`}
          d="M0 -10 L2.94 -3.24 L10 -2.24 L4.76 2.7 L6.18 9.72 L0 6.12 L-6.18 9.72 L-4.76 2.7 L-10 -2.24 L-2.94 -3.24 Z"
        />
      </defs>
      <g fill="currentColor">
        <use href={`#${id}-star`} transform="translate(60 24)" />
        <use href={`#${id}-star`} transform="translate(41 32) scale(0.82)" />
        <use href={`#${id}-star`} transform="translate(79 32) scale(0.82)" />
        <use href={`#${id}-star`} transform="translate(25 46) scale(0.62)" />
        <use href={`#${id}-star`} transform="translate(95 46) scale(0.62)" />
      </g>
      <path
        d="M60 49 C 55 44.5 46 45 42.5 52.5 C 39 60 43 67 45.5 74 C 47.5 80 48.5 90 52.5 90 C 56.5 90 55.5 81 58.5 77 C 59.4 75.8 60.6 75.8 61.5 77 C 64.5 81 63.5 90 67.5 90 C 71.5 90 72.5 80 74.5 74 C 77 67 81 60 77.5 52.5 C 74 45 65 44.5 60 49 Z"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M24 84 C 40 101.5 80 101.5 96 84"
        stroke="currentColor"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
    </svg>
  )
}

/** Single tooth outline used in seals and small ornaments. */
export function ToothGlyph({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 56" fill="none" className={className} aria-hidden="true">
      <path
        d="M24 7 C 19 2.5 10 3 6.5 10.5 C 3 18 7 25 9.5 32 C 11.5 38 12.5 48 16.5 48 C 20.5 48 19.5 39 22.5 35 C 23.4 33.8 24.6 33.8 25.5 35 C 28.5 39 27.5 48 31.5 48 C 35.5 48 36.5 38 38.5 32 C 41 25 45 18 41.5 10.5 C 38 3 29 2.5 24 7 Z"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function Logo({ className, onClick }: { className?: string; onClick?: () => void }) {
  return (
    <Link
      to="/"
      onClick={onClick}
      aria-label="Zekri Dental Clinic — Home"
      dir="ltr"
      className={clsx('group inline-flex shrink-0 items-center gap-3', className)}
    >
      <LogoMark className="h-10 w-10 shrink-0 text-champagne transition-transform duration-700 ease-lux group-hover:-rotate-6 sm:h-11 sm:w-11" />
      <span className="flex flex-col leading-none">
        <span className="font-display text-[1.42rem] font-semibold tracking-[0.16em] text-ivory sm:text-[1.6rem]">
          ZEKRI
        </span>
        <span className="mt-[5px] text-[0.5rem] font-bold uppercase tracking-[0.33em] text-champagne-light sm:text-[0.55rem]">
          Dental Clinic
        </span>
      </span>
    </Link>
  )
}
