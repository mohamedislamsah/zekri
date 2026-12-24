import { l, type Loc } from './types'

export type Department = 'implantology' | 'dentistry'

export interface Doctor {
  slug: string
  name: Loc
  role: Loc
  department: Department
  departmentLabel: Loc
  verified: boolean
  image: string
  imageAlt: Loc
  initials: string
  order: number
}

/**
 * Publicly listed team members from the clinic's official website.
 * Only Dr. Zekri Abdennacer has a publicly verified specialty (Founder,
 * Chief Implantologist & Medical Director). The other doctors are listed
 * publicly as "Dentist"; their individual specialties are intentionally
 * left unclaimed and marked as pending confirmation.
 */
export const doctors: Doctor[] = [
  {
    slug: 'zekri-abdennacer',
    name: l('Dr. Zekri Abdennacer', 'Dr Zekri Abdennacer', 'د. زكري عبد الناصر'),
    role: l(
      'Founder, Chief Implantologist & Medical Director',
      'Fondateur, implantologue en chef et directeur médical',
      'المؤسس، أخصائي الزراعة الرئيسي والمدير الطبي',
    ),
    department: 'implantology',
    departmentLabel: l('Implantology & Surgery', 'Implantologie et chirurgie', 'الزراعة والجراحة'),
    verified: true,
    image: '/images/team/dr-zekri-abdennacer.webp',
    imageAlt: l(
      'Portrait of Dr. Zekri Abdennacer',
      'Portrait du Dr Zekri Abdennacer',
      'صورة د. زكري عبد الناصر',
    ),
    initials: 'ZA',
    order: 1,
  },
  {
    slug: 'charaf-el-din',
    name: l('Dr. Charaf El Din', 'Dr Charaf El Din', 'د. شرف الدين'),
    role: l('Dentist', 'Dentiste', 'طبيب أسنان'),
    department: 'dentistry',
    departmentLabel: l('Dentistry', 'Médecine dentaire', 'طب الأسنان'),
    verified: false,
    image: '/images/team/dr-charaf-el-din.webp',
    imageAlt: l('Portrait of Dr. Charaf El Din', 'Portrait du Dr Charaf El Din', 'صورة د. شرف الدين'),
    initials: 'CD',
    order: 2,
  },
  {
    slug: 'cherif',
    name: l('Dr. Cherif', 'Dr Cherif', 'د. شريف'),
    role: l('Dentist', 'Dentiste', 'طبيب أسنان'),
    department: 'dentistry',
    departmentLabel: l('Dentistry', 'Médecine dentaire', 'طب الأسنان'),
    verified: false,
    image: '/images/team/dr-cherif.webp',
    imageAlt: l('Portrait of Dr. Cherif', 'Portrait du Dr Cherif', 'صورة د. شريف'),
    initials: 'CH',
    order: 3,
  },
  {
    slug: 'oussama',
    name: l('Dr. Oussama', 'Dr Oussama', 'د. أسامة'),
    role: l('Dentist', 'Dentiste', 'طبيب أسنان'),
    department: 'dentistry',
    departmentLabel: l('Dentistry', 'Médecine dentaire', 'طب الأسنان'),
    verified: false,
    image: '/images/team/dr-oussama.webp',
    imageAlt: l('Portrait of Dr. Oussama', 'Portrait du Dr Oussama', 'صورة د. أسامة'),
    initials: 'OU',
    order: 4,
  },
  {
    slug: 'souhil',
    name: l('Dr. Souhil', 'Dr Souhil', 'د. سهيل'),
    role: l('Dentist', 'Dentiste', 'طبيب أسنان'),
    department: 'dentistry',
    departmentLabel: l('Dentistry', 'Médecine dentaire', 'طب الأسنان'),
    verified: false,
    image: '/images/team/dr-souhil.webp',
    imageAlt: l('Portrait of Dr. Souhil', 'Portrait du Dr Souhil', 'صورة د. سهيل'),
    initials: 'SO',
    order: 5,
  },
]

export const founder = doctors[0]

export const getDoctor = (slug: string | undefined) => doctors.find((d) => d.slug === slug)
