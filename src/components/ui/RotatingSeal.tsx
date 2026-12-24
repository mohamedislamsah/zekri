import { useId, type ReactNode } from 'react'
import clsx from 'clsx'
import { useI18n } from '../../i18n'

interface RotatingSealProps {
  text: string
  children?: ReactNode
  className?: string
}

/** Circular rotating text medallion, used as a decorative brand seal on dark sections. */
export function RotatingSeal({ text, children, className }: RotatingSealProps) {
  const id = useId().replace(/:/g, '')
  const { lang } = useI18n()
  return (
    <div className={clsx('relative select-none', className)} aria-hidden="true">
      <svg viewBox="0 0 200 200" className="h-full w-full animate-[seal_32s_linear_infinite] text-champagne-light">
        <defs>
          <path id={`${id}-ring`} d="M100,100 m-76,0 a76,76 0 1,1 152,0 a76,76 0 1,1 -152,0" fill="none" />
        </defs>
        <circle cx="100" cy="100" r="94" fill="none" stroke="currentColor" strokeOpacity="0.22" strokeWidth="0.8" />
        <circle cx="100" cy="100" r="58" fill="none" stroke="currentColor" strokeOpacity="0.22" strokeWidth="0.8" />
        <text
          className="font-sans"
          fill="currentColor"
          style={{
            fontSize: lang === 'ar' ? '11.5px' : '10px',
            fontWeight: 700,
            letterSpacing: lang === 'ar' ? '0px' : '0.24em',
            textTransform: 'uppercase',
          }}
        >
          <textPath href={`#${id}-ring`} startOffset="0" textLength={lang === 'ar' ? 474 : 472} lengthAdjust="spacing">
            {text}
          </textPath>
        </text>
      </svg>
      {children && (
        <div className="absolute inset-0 flex items-center justify-center text-champagne-light">
          {children}
        </div>
      )}
    </div>
  )
}
