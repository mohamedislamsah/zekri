import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { MapPin, Menu, Phone, X } from 'lucide-react'
import clsx from 'clsx'
import { Logo } from '../ui/Logo'
import { LanguageSelector } from '../ui/LanguageSelector'
import { Button } from '../ui/Button'
import { WhatsAppIcon } from '../ui/SocialIcons'
import { useI18n } from '../../i18n'
import { useLockBodyScroll } from '../../hooks/useLockBodyScroll'
import { clinic, whatsappLink } from '../../data/clinic'

const ease = [0.22, 1, 0.36, 1] as const

export function Navbar() {
  const { t } = useI18n()
  const { pathname } = useLocation()
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMenuOpen(false)
  }, [pathname])

  useLockBodyScroll(menuOpen)

  useEffect(() => {
    if (!menuOpen) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [menuOpen])

  const isHome = pathname === '/'
  const solid = scrolled || !isHome || menuOpen

  const links = [
    { to: '/about', label: t.nav.about, n: '01' },
    { to: '/services', label: t.nav.treatments, n: '02' },
    { to: '/specialists', label: t.nav.specialists, n: '03' },
    { to: '/gallery', label: t.nav.gallery, n: '04' },
    { to: '/contact', label: t.nav.contact, n: '05' },
  ]

  return (
    <>
      <header
        className={clsx(
          'fixed inset-x-0 top-0 z-[70] transition-[background-color,border-color,box-shadow] duration-500 ease-lux',
          solid
            ? 'border-b border-ivory/10 bg-ink/90 shadow-[0_12px_40px_-24px_rgba(0,0,0,0.8)] backdrop-blur-xl'
            : 'border-b border-transparent bg-transparent',
        )}
      >
        <div className="wrap flex h-[72px] items-center justify-between gap-4 lg:h-[86px]">
          <Logo onClick={() => setMenuOpen(false)} />

          <nav aria-label={t.nav.menu} className="hidden lg:block">
            <ul className="flex items-center gap-8 xl:gap-9">
              {links.map((link) => (
                <li key={link.to}>
                  <NavLink
                    to={link.to}
                    className={({ isActive }) =>
                      clsx(
                        'relative inline-block py-2 text-[0.7rem] font-semibold uppercase tracking-[0.18em] transition-colors duration-300',
                        isActive ? 'text-ivory' : 'text-ivory/65 hover:text-ivory',
                      )
                    }
                  >
                    {({ isActive }) => (
                      <>
                        {link.label}
                        <span
                          aria-hidden="true"
                          className={clsx(
                            'absolute -bottom-0.5 left-1/2 h-[3px] w-[3px] -translate-x-1/2 rounded-full bg-champagne transition-opacity duration-300',
                            isActive ? 'opacity-100' : 'opacity-0',
                          )}
                        />
                      </>
                    )}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2.5 sm:gap-3">
            <LanguageSelector className="hidden sm:block" />
            <Button to="/appointment" size="sm" icon={false} className="hidden lg:inline-flex">
              {t.nav.book}
            </Button>
            <button
              type="button"
              onClick={() => setMenuOpen((value) => !value)}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              aria-label={menuOpen ? t.nav.closeMenu : t.nav.openMenu}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-ivory/20 text-ivory transition-colors duration-300 hover:border-champagne hover:text-champagne-light lg:hidden"
            >
              {menuOpen ? (
                <X className="h-5 w-5" strokeWidth={1.8} aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" strokeWidth={1.8} aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      {createPortal(
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              id="mobile-menu"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.28 }}
              className="fixed inset-0 z-[60] flex flex-col overflow-y-auto bg-ink pb-10 pt-[92px] text-ivory lg:hidden"
            >
              <div aria-hidden="true" className="page-scrim pointer-events-none absolute inset-0" />
              <div className="wrap relative z-10 flex flex-1 flex-col">
                <motion.nav
                  aria-label={t.nav.menu}
                  initial="hidden"
                  animate="show"
                  variants={{ hidden: {}, show: { transition: { staggerChildren: 0.055, delayChildren: 0.08 } } }}
                >
                  <ul className="flex flex-col">
                    {[...links, { to: '/faq', label: t.nav.faq, n: '06' }].map((link) => (
                      <motion.li
                        key={link.to}
                        variants={{
                          hidden: { opacity: 0, y: 18 },
                          show: { opacity: 1, y: 0, transition: { duration: 0.5, ease } },
                        }}
                        className="border-b border-ivory/10"
                      >
                        <NavLink
                          to={link.to}
                          onClick={() => setMenuOpen(false)}
                          className="group flex items-baseline gap-4 py-4"
                        >
                          <span className="text-[0.62rem] font-bold tracking-[0.2em] text-champagne/80">
                            {link.n}
                          </span>
                          <span
                            className={clsx(
                              'font-display text-[2rem] font-light leading-tight transition-colors duration-300 group-hover:text-champagne-light',
                              link.to === '/contact' && 'text-ivory',
                            )}
                          >
                            {link.label}
                          </span>
                        </NavLink>
                      </motion.li>
                    ))}
                  </ul>
                </motion.nav>

                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.42, duration: 0.5, ease }}
                  className="mt-8 flex flex-col gap-5"
                >
                  <div className="flex flex-wrap items-center gap-3">
                    <Button to="/appointment" onClick={() => setMenuOpen(false)} className="flex-1">
                      {t.nav.book}
                    </Button>
                    <LanguageSelector align="start" />
                  </div>

                  <div className="flex flex-wrap gap-x-6 gap-y-3 text-sm text-ivory/70">
                    <a
                      href={whatsappLink()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 transition-colors hover:text-champagne-light"
                    >
                      <WhatsAppIcon className="h-4 w-4 text-champagne" />
                      {t.nav.whatsapp}
                    </a>
                    <a
                      href={`tel:${clinic.phones[0].tel}`}
                      dir="ltr"
                      className="inline-flex items-center gap-2 transition-colors hover:text-champagne-light"
                    >
                      <Phone className="h-4 w-4 text-champagne" aria-hidden="true" />
                      {clinic.phones[0].display}
                    </a>
                  </div>

                  <p className="flex items-start gap-2 text-xs leading-relaxed text-ivory/45">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-champagne/80" aria-hidden="true" />
                    {clinic.address.full}
                  </p>

                  <Link
                    to="/privacy"
                    onClick={() => setMenuOpen(false)}
                    className="text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-ivory/40 transition-colors hover:text-champagne-light"
                  >
                    {t.footer.privacy}
                  </Link>
                </motion.div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>,
        document.body,
      )}
    </>
  )
}
