import { useEffect } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import { AnimatePresence, MotionConfig, motion } from 'framer-motion'
import { Navbar } from './components/layout/Navbar'
import { Footer } from './components/layout/Footer'
import { FloatingActions } from './components/layout/FloatingActions'
import { useI18n } from './i18n'
import { Home } from './pages/Home'
import { About } from './pages/About'
import { Services } from './pages/Services'
import { ServiceDetail } from './pages/ServiceDetail'
import { Specialists } from './pages/Specialists'
import { DoctorDetail } from './pages/DoctorDetail'
import { Gallery as GalleryPage } from './pages/Gallery'
import { Appointment } from './pages/Appointment'
import { Contact } from './pages/Contact'
import { Faq } from './pages/Faq'
import { Privacy } from './pages/Privacy'
import { NotFound } from './pages/NotFound'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}

function AnimatedRoutes() {
  const location = useLocation()
  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      >
        <Routes location={location}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/services/:slug" element={<ServiceDetail />} />
          <Route path="/specialists" element={<Specialists />} />
          <Route path="/specialists/:slug" element={<DoctorDetail />} />
          <Route path="/gallery" element={<GalleryPage />} />
          <Route path="/appointment" element={<Appointment />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/faq" element={<Faq />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </motion.div>
    </AnimatePresence>
  )
}

export default function App() {
  const { t } = useI18n()
  return (
    <MotionConfig reducedMotion="user">
      <ScrollToTop />
      <a
        href="#main-content"
        className="sr-only z-[200] rounded-full bg-champagne px-5 py-3 text-xs font-bold uppercase tracking-[0.16em] text-ink focus:not-sr-only focus:fixed focus:start-4 focus:top-4"
      >
        {t.nav.skip}
      </a>
      <Navbar />
      <main id="main-content">
        <AnimatedRoutes />
      </main>
      <Footer />
      <FloatingActions />
    </MotionConfig>
  )
}
