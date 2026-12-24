import { CalendarDays, Phone } from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'
import { useI18n } from '../../i18n'
import { clinic, whatsappLink } from '../../data/clinic'
import { WhatsAppIcon } from '../ui/SocialIcons'

/** Desktop floating WhatsApp button and mobile quick-action bar. */
export function FloatingActions() {
  const { t } = useI18n()
  const { pathname } = useLocation()

  if (pathname === '/appointment') return null

  const wa = whatsappLink(t.booking.confirmation.whatsappIntro)

  return (
    <>
      <a
        href={wa}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={t.common.whatsappUs}
        className="group fixed bottom-8 end-8 z-40 hidden h-14 w-14 items-center justify-center rounded-full bg-[#1f9d63] text-white shadow-[0_16px_40px_-12px_rgba(31,157,99,0.65)] transition-[background-color,transform] duration-300 hover:-translate-y-0.5 hover:bg-[#188452] lg:flex"
      >
        <WhatsAppIcon className="h-7 w-7" />
        <span className="pointer-events-none absolute end-full me-3 whitespace-nowrap rounded-full border border-ivory/10 bg-ink px-4 py-2 text-[0.62rem] font-bold uppercase tracking-[0.18em] text-ivory opacity-0 shadow-xl transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
          {t.nav.whatsapp}
        </span>
      </a>

      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-ivory/10 bg-ink/95 px-2.5 pb-[calc(0.5rem+env(safe-area-inset-bottom))] pt-2 backdrop-blur-xl lg:hidden">
        <div className="grid grid-cols-[1fr_1fr_1.45fr] gap-1.5">
          <a
            href={`tel:${clinic.phones[0].tel}`}
            className="flex h-11 items-center justify-center gap-1.5 rounded-full border border-ivory/15 px-2 text-[0.6rem] font-bold uppercase tracking-[0.1em] text-ivory transition-colors duration-300 hover:border-champagne"
          >
            <Phone className="h-3.5 w-3.5 shrink-0 text-champagne" aria-hidden="true" />
            <span className="truncate">{t.contact.info.phoneLabel}</span>
          </a>
          <a
            href={wa}
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-11 items-center justify-center gap-1.5 rounded-full border border-ivory/15 px-2 text-[0.6rem] font-bold uppercase tracking-[0.1em] text-ivory transition-colors duration-300 hover:border-champagne"
          >
            <WhatsAppIcon className="h-3.5 w-3.5 shrink-0 text-[#48c98a]" />
            <span className="truncate">{t.nav.whatsapp}</span>
          </a>
          <Link
            to="/appointment"
            className="flex h-11 items-center justify-center gap-1.5 rounded-full bg-champagne px-2 text-[0.6rem] font-bold uppercase tracking-[0.1em] text-ink transition-colors duration-300 hover:bg-champagne-light"
          >
            <CalendarDays className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span className="truncate">{t.nav.book}</span>
          </Link>
        </div>
      </div>
    </>
  )
}
