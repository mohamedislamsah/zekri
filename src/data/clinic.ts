/**
 * Central clinic facts, sourced from the clinic's official public website
 * (https://www.zekridental.com/) and kept editable for verification with the clinic.
 *
 * VERIFY BEFORE PUBLICATION
 * - Opening hours: the official site shows both 8:00–20:00 and 8:00–00:00 in
 *   different places. This prototype uses 08:00–20:00, Saturday–Thursday, and
 *   labels the hours as "published by the clinic, confirm by phone".
 * - Phones / WhatsApp / address / social links: copied from the official site.
 * - "2,000 m²" facility size and equipment claims are clinic-reported.
 */
export const clinic = {
  name: 'Zekri Dental Clinic',
  brand: 'ZEKRI',
  descriptor: 'DENTAL CLINIC',
  founded: 2017,
  address: {
    locality: 'Ouled Yaïch',
    wilaya: 'Blida',
    country: 'Algeria',
    full: 'Ouled Yaïch, Blida, Algeria',
  },
  phones: [
    { display: '020 50 91 62', tel: '020509162' },
    { display: '020 50 91 56', tel: '020509156' },
    { display: '020 50 94 42', tel: '020509442' },
    { display: '020 50 95 76', tel: '020509576' },
  ],
  whatsapp: {
    display: '0563 02 95 86',
    intl: '213563029586',
  },
  social: {
    facebook: 'https://www.facebook.com/cabinetdentairezekri/',
    instagram: 'https://www.instagram.com/zekri_dental_clinic/',
  },
  google: {
    reviews: 'https://share.google/34iK57y8YLto9mi32',
    rating: 4.9,
  },
  hours: [
    { days: 'Saturday – Thursday', time: '08:00 – 20:00', verified: false },
    { days: 'Friday', time: 'Closed', verified: true },
  ],
  /** Google Maps embed using the clinic query published on the official site. */
  maps: {
    embed:
      'https://maps.google.com/maps?q=%D8%B9%D9%8A%D8%A7%D8%AF%D8%A9%20%D8%B2%D9%83%D8%B1%D9%8A%20%D9%84%D8%B7%D8%A8%20%D8%A7%D9%84%D8%A7%D8%B3%D9%86%D8%A7%D9%86%20%D8%A3%D9%88%D9%84%D8%A7%D8%AF%20%D9%8A%D8%B9%D9%8A%D8%B4%20%D8%A7%D9%84%D8%A8%D9%84%D9%8A%D8%AF%D8%A9&output=embed&z=15',
    link: 'https://www.google.com/maps/search/?api=1&query=Zekri+Dental+Clinic+Ouled+Yaich+Blida+Algeria',
  },
} as const

export type StatKey = 'founded' | 'smiles' | 'specialists' | 'rating'

export const stats: {
  key: StatKey
  value: number
  decimals?: number
  suffix?: string
  labelKey: 'foundedLabel' | 'smilesLabel' | 'specialistsLabel' | 'ratingLabel'
}[] = [
  { key: 'founded', value: 2017, labelKey: 'foundedLabel' },
  { key: 'smiles', value: 30000, suffix: '+', labelKey: 'smilesLabel' },
  { key: 'specialists', value: 30, suffix: '+', labelKey: 'specialistsLabel' },
  { key: 'rating', value: 4.9, decimals: 1, labelKey: 'ratingLabel' },
]

export const whatsappLink = (text?: string) => {
  const base = `https://wa.me/${clinic.whatsapp.intl}`
  return text ? `${base}?text=${encodeURIComponent(text)}` : base
}
