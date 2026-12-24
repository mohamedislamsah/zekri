import { Link } from 'react-router-dom'
import { MapPin, Phone } from 'lucide-react'
import { Logo } from '../ui/Logo'
import { FacebookIcon, InstagramIcon, WhatsAppIcon } from '../ui/SocialIcons'
import { useI18n } from '../../i18n'
import { clinic, whatsappLink } from '../../data/clinic'
import { services } from '../../data/services'

const headingClass = 'mb-5 text-[0.62rem] font-bold uppercase tracking-[0.24em] text-champagne-light'
const linkClass = 'text-sm text-ivory/65 transition-colors duration-300 hover:text-champagne-light'

export function Footer() {
  const { t, pick } = useI18n()
  const year = new Date().getFullYear()

  const explore = [
    { to: '/about', label: t.nav.about },
    { to: '/services', label: t.nav.treatments },
    { to: '/specialists', label: t.nav.specialists },
    { to: '/gallery', label: t.nav.gallery },
    { to: '/faq', label: t.nav.faq },
    { to: '/contact', label: t.nav.contact },
  ]

  return (
    <footer className="grain relative isolate overflow-hidden bg-ink-deep text-ivory">
      <div aria-hidden="true" className="page-scrim absolute inset-0 opacity-70" />

      <div className="wrap relative z-10 pt-20 lg:pt-24">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <Logo />
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-ivory/55">{t.footer.tagline}</p>

            <div className="mt-8 flex items-center gap-3">
              <a
                href={clinic.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-ivory/15 text-ivory/75 transition-colors duration-300 hover:border-champagne hover:text-champagne-light"
              >
                <FacebookIcon className="h-[17px] w-[17px]" />
              </a>
              <a
                href={clinic.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-ivory/15 text-ivory/75 transition-colors duration-300 hover:border-champagne hover:text-champagne-light"
              >
                <InstagramIcon className="h-[17px] w-[17px]" />
              </a>
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={t.footer.whatsapp}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-ivory/15 text-ivory/75 transition-colors duration-300 hover:border-champagne hover:text-champagne-light"
              >
                <WhatsAppIcon className="h-[17px] w-[17px]" />
              </a>
            </div>
          </div>

          <div className="grid gap-10 sm:grid-cols-2 lg:col-span-8 lg:grid-cols-3 lg:gap-8">
            <div>
              <h2 className={headingClass}>{t.footer.explore}</h2>
              <ul className="flex flex-col gap-3">
                {explore.map((item) => (
                  <li key={item.to}>
                    <Link to={item.to} className={linkClass}>
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className={headingClass}>{t.footer.treatments}</h2>
              <ul className="flex flex-col gap-3">
                {services.map((service) => (
                  <li key={service.slug}>
                    <Link to={`/services/${service.slug}`} className={linkClass}>
                      {pick(service.name)}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className={headingClass}>{t.footer.visit}</h2>
              <ul className="flex flex-col gap-4 text-sm text-ivory/65">
                <li className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-champagne" aria-hidden="true" />
                  <span>{clinic.address.full}</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-champagne" aria-hidden="true" />
                  <span className="flex flex-col gap-1.5">
                    {clinic.phones.map((phone) => (
                      <a
                        key={phone.tel}
                        href={`tel:${phone.tel}`}
                        dir="ltr"
                        className="w-fit transition-colors duration-300 hover:text-champagne-light"
                      >
                        {phone.display}
                      </a>
                    ))}
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <WhatsAppIcon className="mt-0.5 h-4 w-4 shrink-0 text-champagne" />
                  <a
                    href={whatsappLink()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-fit transition-colors duration-300 hover:text-champagne-light"
                  >
                    {t.footer.whatsapp} · <span dir="ltr">{clinic.whatsapp.display}</span>
                  </a>
                </li>
              </ul>

              <div className="mt-6 rounded-2xl border border-ivory/10 bg-ivory/[0.03] p-4">
                <p className={headingClass}>{t.footer.hoursLabel}</p>
                <p className="text-sm text-ivory/80">{t.footer.hoursValue}</p>
                <p className="mt-1 text-sm text-ivory/50">{t.footer.hoursClosed}</p>
                <p className="mt-2 text-[0.68rem] leading-relaxed text-ivory/40">{t.footer.hoursNote}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-ivory/10 pt-6 text-[0.7rem] leading-relaxed text-ivory/45 lg:flex-row lg:items-center lg:justify-between">
          <p>
            © {year} {t.footer.rights}
          </p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <span>{t.footer.credits}</span>
            <Link
              to="/privacy"
              className="text-ivory/70 underline decoration-ivory/25 underline-offset-4 transition-colors hover:text-champagne-light"
            >
              {t.footer.privacy}
            </Link>
          </div>
        </div>
        <p className="mt-4 max-w-4xl text-[0.68rem] leading-relaxed text-ivory/35">{t.footer.concept}</p>

        <div
          aria-hidden="true"
          className="relative mt-10 h-[11vw] max-h-[9.5rem] overflow-hidden select-none"
        >
          <p
            dir="ltr"
            className="pointer-events-none absolute inset-x-0 bottom-[-2vw] text-center font-display text-[20vw] font-semibold leading-none tracking-[0.14em] text-transparent [-webkit-text-stroke:1px_rgba(244,241,234,0.08)]"
          >
            ZEKRI
          </p>
        </div>
      </div>

      <div aria-hidden="true" className="h-16 lg:hidden" />
    </footer>
  )
}
