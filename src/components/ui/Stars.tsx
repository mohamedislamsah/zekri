import { Star } from 'lucide-react'
import clsx from 'clsx'

/** Read-only star rating with fractional fill (e.g. 4.9 renders 98% of five stars). */
export function Stars({
  value,
  starClass = 'h-4 w-4',
  className,
}: {
  value: number
  starClass?: string
  className?: string
}) {
  const percent = Math.max(0, Math.min(100, (value / 5) * 100))
  return (
    <span className={clsx('relative inline-flex', className)} role="img" aria-label={`${value} / 5`}>
      <span aria-hidden="true" className="flex gap-0.5 opacity-20">
        {[0, 1, 2, 3, 4].map((index) => (
          <Star key={index} className={clsx(starClass, 'shrink-0')} strokeWidth={0} fill="currentColor" />
        ))}
      </span>
      <span
        aria-hidden="true"
        className="absolute inset-y-0 start-0 overflow-hidden"
        style={{ width: `${percent}%` }}
      >
        <span className="flex w-max gap-0.5">
          {[0, 1, 2, 3, 4].map((index) => (
            <Star key={index} className={clsx(starClass, 'shrink-0')} strokeWidth={0} fill="currentColor" />
          ))}
        </span>
      </span>
    </span>
  )
}
