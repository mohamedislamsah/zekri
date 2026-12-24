import { useI18n } from '../i18n'
import { usePageMeta } from '../hooks/usePageMeta'
import { Hero } from '../components/home/Hero'
import { StatsBand, SpecialtyStrip } from '../components/home/StatsBand'
import { Legacy } from '../components/home/Legacy'
import { TreatmentsShowcase } from '../components/home/TreatmentsShowcase'
import { Difference } from '../components/home/Difference'
import { SpecialistsPreview } from '../components/home/SpecialistsPreview'
import { GalleryPreview } from '../components/home/GalleryPreview'
import { Journey } from '../components/home/Journey'
import { Reviews } from '../components/home/Reviews'
import { HomeCta } from '../components/home/HomeCta'

export function Home() {
  const { t } = useI18n()
  usePageMeta(t.meta.home.title, t.meta.home.desc)

  return (
    <>
      <Hero />
      <StatsBand />
      <SpecialtyStrip />
      <Legacy />
      <TreatmentsShowcase />
      <Difference />
      <SpecialistsPreview />
      <GalleryPreview />
      <Journey />
      <Reviews />
      <HomeCta />
    </>
  )
}
