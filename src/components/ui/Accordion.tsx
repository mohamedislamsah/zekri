import { useId, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Plus } from 'lucide-react'
import clsx from 'clsx'

export interface AccordionItem {
  id: string
  q: string
  a: string
}

interface AccordionProps {
  items: AccordionItem[]
  /** Tone of the background the accordion sits on. */
  tone?: 'light' | 'dark'
  defaultOpenId?: string | null
  allowMultiple?: boolean
  className?: string
}

export function Accordion({
  items,
  tone = 'light',
  defaultOpenId = null,
  allowMultiple = false,
  className,
}: AccordionProps) {
  const uid = useId().replace(/:/g, '')
  const [open, setOpen] = useState<string[]>(defaultOpenId ? [defaultOpenId] : [])
  const dark = tone === 'dark'

  const toggle = (id: string) => {
    setOpen((previous) => {
      if (previous.includes(id)) return previous.filter((entry) => entry !== id)
      return allowMultiple ? [...previous, id] : [id]
    })
  }

  return (
    <div className={clsx('border-t', dark ? 'border-ivory/12' : 'border-ink/10', className)}>
      {items.map((item) => {
        const isOpen = open.includes(item.id)
        const panelId = `${uid}-panel-${item.id}`
        const buttonId = `${uid}-button-${item.id}`
        return (
          <div key={item.id} className={clsx('border-b', dark ? 'border-ivory/12' : 'border-ink/10')}>
            <h3>
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggle(item.id)}
                className={clsx(
                  'group flex w-full items-start justify-between gap-6 py-6 text-start transition-colors duration-300',
                  dark ? 'text-ivory hover:text-champagne-light' : 'text-ink hover:text-bronze',
                )}
              >
                <span className="font-display text-[1.28rem] font-medium leading-snug sm:text-[1.45rem]">
                  {item.q}
                </span>
                <span
                  aria-hidden="true"
                  className={clsx(
                    'mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-all duration-500 ease-lux',
                    isOpen
                      ? 'rotate-45 border-champagne bg-champagne text-ink'
                      : dark
                        ? 'border-ivory/25 text-ivory/80 group-hover:border-champagne'
                        : 'border-ink/20 text-ink/70 group-hover:border-ink',
                  )}
                >
                  <Plus className="h-4 w-4" strokeWidth={1.8} />
                </span>
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  key="content"
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <p
                    className={clsx(
                      'max-w-3xl pb-7 pe-10 text-[0.95rem] leading-relaxed',
                      dark ? 'text-ivory/65' : 'text-ink/65',
                    )}
                  >
                    {item.a}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )
      })}
    </div>
  )
}
