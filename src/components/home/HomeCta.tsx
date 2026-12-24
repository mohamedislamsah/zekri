import { useI18n } from '../../i18n'
import { CtaBand } from '../ui/CtaBand'

export function HomeCta() {
  const { t } = useI18n()
  const c = t.home.finalCta
  return (
    <CtaBand
      eyebrow={c.eyebrow}
      title={c.title}
      text={c.text}
      primary={{ label: c.primary, to: '/appointment' }}
      secondary={{ label: c.secondary, to: '/contact' }}
      image="/images/clinic/treatment-room.webp"
    />
  )
}
