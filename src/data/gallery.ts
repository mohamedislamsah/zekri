import { l, type Loc } from './types'

export type GalleryFilter =
  | 'all'
  | 'transformations'
  | 'implants'
  | 'zirconia'
  | 'orthodontics'
  | 'clinic'
  | 'team'
  | 'behind'

export type GalleryKind = 'case' | 'team' | 'editorial' | 'clinic'

export interface GalleryItem {
  id: string
  kind: GalleryKind
  categories: Exclude<GalleryFilter, 'all'>[]
  title: Loc
  caption: Loc
  alt: Loc
  image: string
  /** Official clinic case film (streamed from the clinic's public website). */
  video?: string
  span?: 'tall' | 'wide' | 'normal'
  position?: string
}

const CASE_BASE = 'https://www.zekridental.com/videos'

export const galleryItems: GalleryItem[] = [
  // ── Official patient case films (posters local, films streamed from zekridental.com) ──
  {
    id: 'case-1',
    kind: 'case',
    categories: ['transformations'],
    title: l('Full Smile Makeover', 'Transformation complète du sourire', 'تحويل كامل للابتسامة'),
    caption: l('Veneers + Whitening · Official case film', 'Facettes + blanchiment · Film officiel', 'قشور + تبييض · فيلم رسمي للحالة'),
    alt: l('Patient case film poster — full smile makeover', 'Affiche du film patient — transformation complète du sourire', 'ملصق فيلم حالة مريض — تحويل كامل للابتسامة'),
    image: '/images/cases/case-1.webp',
    video: `${CASE_BASE}/case1.mp4`,
    span: 'tall',
  },
  {
    id: 'case-2',
    kind: 'case',
    categories: ['transformations', 'implants'],
    title: l('Implant Restoration', 'Restauration implantaire', 'ترميم بالزراعة'),
    caption: l('Dental Implants · Official case film', 'Implants dentaires · Film officiel', 'زراعة الأسنان · فيلم رسمي للحالة'),
    alt: l('Patient case film poster — implant restoration', 'Affiche du film patient — restauration implantaire', 'ملصق فيلم حالة مريض — ترميم بالزراعة'),
    image: '/images/cases/case-2.webp',
    video: `${CASE_BASE}/case2.mp4`,
  },
  {
    id: 'case-3',
    kind: 'case',
    categories: ['transformations', 'orthodontics'],
    title: l('Orthodontic Result', 'Résultat orthodontique', 'نتيجة تقويم الأسنان'),
    caption: l('Invisalign · Official case film', 'Invisalign · Film officiel', 'إنفزلاين · فيلم رسمي للحالة'),
    alt: l('Patient case film poster — orthodontic result', 'Affiche du film patient — résultat orthodontique', 'ملصق فيلم حالة مريض — نتيجة تقويم الأسنان'),
    image: '/images/cases/case-3.webp',
    video: `${CASE_BASE}/case3.mp4`,
  },
  {
    id: 'case-4',
    kind: 'case',
    categories: ['transformations'],
    title: l('Porcelain Veneers', 'Facettes en porcelaine', 'قشور البورسلين'),
    caption: l('Cosmetic Veneers · Official case film', 'Facettes esthétiques · Film officiel', 'قشور تجميلية · فيلم رسمي للحالة'),
    alt: l('Patient case film poster — porcelain veneers', 'Affiche du film patient — facettes en porcelaine', 'ملصق فيلم حالة مريض — قشور البورسلين'),
    image: '/images/cases/case-4.webp',
    video: `${CASE_BASE}/case4.mp4`,
  },
  {
    id: 'case-5',
    kind: 'case',
    categories: ['transformations'],
    title: l('Whitening Treatment', 'Traitement de blanchiment', 'علاج التبييض'),
    caption: l('Zoom Whitening · Official case film', 'Zoom Whitening · Film officiel', 'زووم للتبييض · فيلم رسمي للحالة'),
    alt: l('Patient case film poster — whitening treatment', 'Affiche du film patient — traitement de blanchiment', 'ملصق فيلم حالة مريض — علاج التبييض'),
    image: '/images/cases/case-5.webp',
    video: `${CASE_BASE}/case5.mp4`,
  },
  {
    id: 'case-6',
    kind: 'case',
    categories: ['transformations'],
    title: l('Gentle Pediatric Care', 'Soins pédiatriques tout en douceur', 'رعاية لطيفة للأطفال'),
    caption: l('Child’s First Visit · Official case film', 'Première visite de l’enfant · Film officiel', 'أول زيارة للطفل · فيلم رسمي للحالة'),
    alt: l('Patient case film poster — pediatric care', 'Affiche du film patient — soins pédiatriques', 'ملصق فيلم حالة مريض — رعاية الأطفال'),
    image: '/images/cases/case-6.webp',
    video: `${CASE_BASE}/case6.mp4`,
  },

  // ── Authentic team portraits (official clinic website) ──
  {
    id: 'team-zekri',
    kind: 'team',
    categories: ['team'],
    title: l('Dr. Zekri Abdennacer', 'Dr Zekri Abdennacer', 'د. زكري عبد الناصر'),
    caption: l('Founder, Chief Implantologist & Medical Director', 'Fondateur, implantologue en chef et directeur médical', 'المؤسس، أخصائي الزراعة الرئيسي والمدير الطبي'),
    alt: l('Portrait of Dr. Zekri Abdennacer', 'Portrait du Dr Zekri Abdennacer', 'صورة د. زكري عبد الناصر'),
    image: '/images/team/dr-zekri-abdennacer.webp',
    position: 'center 20%',
  },
  {
    id: 'team-charaf',
    kind: 'team',
    categories: ['team'],
    title: l('Dr. Charaf El Din', 'Dr Charaf El Din', 'د. شرف الدين'),
    caption: l('Dentist · Medical team', 'Dentiste · Équipe médicale', 'طبيب أسنان · الفريق الطبي'),
    alt: l('Portrait of Dr. Charaf El Din', 'Portrait du Dr Charaf El Din', 'صورة د. شرف الدين'),
    image: '/images/team/dr-charaf-el-din.webp',
  },
  {
    id: 'team-cherif',
    kind: 'team',
    categories: ['team'],
    title: l('Dr. Cherif', 'Dr Cherif', 'د. شريف'),
    caption: l('Dentist · Medical team', 'Dentiste · Équipe médicale', 'طبيب أسنان · الفريق الطبي'),
    alt: l('Portrait of Dr. Cherif', 'Portrait du Dr Cherif', 'صورة د. شريف'),
    image: '/images/team/dr-cherif.webp',
  },
  {
    id: 'team-oussama',
    kind: 'team',
    categories: ['team'],
    title: l('Dr. Oussama', 'Dr Oussama', 'د. أسامة'),
    caption: l('Dentist · Medical team', 'Dentiste · Équipe médicale', 'طبيب أسنان · الفريق الطبي'),
    alt: l('Portrait of Dr. Oussama', 'Portrait du Dr Oussama', 'صورة د. أسامة'),
    image: '/images/team/dr-oussama.webp',
  },
  {
    id: 'team-souhil',
    kind: 'team',
    categories: ['team'],
    title: l('Dr. Souhil', 'Dr Souhil', 'د. سهيل'),
    caption: l('Dentist · Medical team', 'Dentiste · Équipe médicale', 'طبيب أسنان · الفريق الطبي'),
    alt: l('Portrait of Dr. Souhil', 'Portrait du Dr Souhil', 'صورة د. سهيل'),
    image: '/images/team/dr-souhil.webp',
  },

  // ── Editorial visuals (Pexels) — clearly labelled, not the real clinic ──
  {
    id: 'ed-corridor',
    kind: 'editorial',
    categories: ['clinic', 'behind'],
    title: l('Modern clinical corridor', 'Couloir clinique contemporain', 'ممر عيادي عصري'),
    caption: l('Editorial visual — not the Zekri facility', 'Visuel éditorial — ne représente pas les locaux Zekri', 'صورة تحريرية — لا تمثل مقر عيادة زكري'),
    alt: l('Minimal modern clinic corridor with wood panelling', 'Couloir de clinique moderne et minimal en bois', 'ممر عيادة عصري وبسيط بكسوة خشبية'),
    image: '/images/clinic/corridor.webp',
    span: 'tall',
    position: 'center 55%',
  },
  {
    id: 'ed-lounge',
    kind: 'editorial',
    categories: ['clinic'],
    title: l('Reception lounge', 'Salon d’accueil', 'صالة الاستقبال'),
    caption: l('Editorial visual — hospitality-inspired interiors', 'Visuel éditorial — intérieurs d’inspiration hôtelière', 'صورة تحريرية — ديكور مستوحى من الضيافة'),
    alt: l('Bright modern reception lounge with marble desk', 'Salon d’accueil lumineux avec comptoir en marbre', 'صالة استقبال حديثة ومشرقة بمكتب رخامي'),
    image: '/images/clinic/lounge.webp',
    position: 'center 40%',
  },
  {
    id: 'ed-hall',
    kind: 'editorial',
    categories: ['clinic'],
    title: l('Clinic hall with greenery', 'Hall de clinique et verdure', 'بهو العيادة مع النباتات'),
    caption: l('Editorial visual — not the Zekri facility', 'Visuel éditorial — ne représente pas les locaux Zekri', 'صورة تحريرية — لا تمثل مقر عيادة زكري'),
    alt: l('Modern clinic hall with plants and glass partitions', 'Hall de clinique moderne avec plantes et cloisons vitrées', 'بهو عيادة عصري بنباتات وقواطع زجاجية'),
    image: '/images/clinic/hall.webp',
  },
  {
    id: 'ed-waiting',
    kind: 'editorial',
    categories: ['clinic'],
    title: l('Waiting area in natural light', 'Salle d’attente en lumière naturelle', 'قاعة انتظار بضوء طبيعي'),
    caption: l('Editorial visual — calm, light-filled spaces', 'Visuel éditorial — des espaces calmes et lumineux', 'صورة تحريرية — مساحات هادئة مليئة بالضوء'),
    alt: l('Calm waiting room with teal light and large window', 'Salle d’attente paisible avec lumière bleu-vert et grande fenêtre', 'قاعة انتظار هادئة بضوء أخضر مزرق ونافذة كبيرة'),
    image: '/images/clinic/waiting-light.webp',
    position: 'center 60%',
  },
  {
    id: 'ed-operatory',
    kind: 'editorial',
    categories: ['clinic', 'behind'],
    title: l('Dental treatment suite', 'Salle de soins dentaires', 'غرفة علاج الأسنان'),
    caption: l('Editorial visual — not the Zekri facility', 'Visuel éditorial — ne représente pas les locaux Zekri', 'صورة تحريرية — لا تمثل مقر عيادة زكري'),
    alt: l('Modern dental treatment room with teal chairs and equipment', 'Salle de soins dentaires moderne avec fauteuils bleu-vert et équipements', 'غرفة علاج أسنان حديثة بكراسي وتجهيزات باللون الأخضر المزرق'),
    image: '/images/clinic/operatory.webp',
    position: 'center 35%',
  },
  {
    id: 'ed-unit',
    kind: 'editorial',
    categories: ['behind'],
    title: l('Dental unit detail', 'Détail de l’unité dentaire', 'تفصيل وحدة الأسنان'),
    caption: l('Editorial visual — technology & precision', 'Visuel éditorial — technologie et précision', 'صورة تحريرية — تقنية ودقة'),
    alt: l('Close-up of a modern dental unit and instrument console', 'Gros plan sur une unité dentaire moderne et son tableau d’instruments', 'لقطة مقرّبة لوحدة أسنان حديثة ولوحة أدواتها'),
    image: '/images/clinic/unit-detail.webp',
    span: 'wide',
  },
  {
    id: 'ed-sterile-tray',
    kind: 'editorial',
    categories: ['behind'],
    title: l('Sterile instrument tray', 'Plateau d’instruments stériles', 'صينية أدوات معقّمة'),
    caption: l('Editorial visual — hygiene & preparation', 'Visuel éditorial — hygiène et préparation', 'صورة تحريرية — النظافة والتحضير'),
    alt: l('Dental instruments on a sterile stainless steel tray', 'Instruments dentaires sur un plateau stérile en acier inoxydable', 'أدوات أسنان على صينية ستانلس ستيل معقّمة'),
    image: '/images/clinic/sterile-tray.webp',
  },
  {
    id: 'ed-sterilization',
    kind: 'editorial',
    categories: ['behind'],
    title: l('Sterilization cabinet', 'Armoire de stérilisation', 'خزانة التعقيم'),
    caption: l('Editorial visual — sterilization protocols', 'Visuel éditorial — protocoles de stérilisation', 'صورة تحريرية — بروتوكولات التعقيم'),
    alt: l('Sterilization cabinet with sealed instrument containers', 'Armoire de stérilisation avec conteneurs d’instruments scellés', 'خزانة تعقيم بحاويات أدوات محكمة الإغلاق'),
    image: '/images/clinic/sterilization.webp',
    position: 'center 40%',
  },
  {
    id: 'ed-endo',
    kind: 'editorial',
    categories: ['behind'],
    title: l('Endodontic instruments', 'Instruments d’endodontie', 'أدوات علاج الجذور'),
    caption: l('Editorial visual — colour-coded precision', 'Visuel éditorial — une précision codée par couleur', 'صورة تحريرية — دقة مرمّزة بالألوان'),
    alt: l('Colourful endodontic files arranged in a tray', 'Limes endodontiques colorées disposées dans un plateau', 'مبارد جذور ملوّنة مرتبة في صينية'),
    image: '/images/clinic/endo-tray.webp',
  },
  {
    id: 'ed-zirconia',
    kind: 'editorial',
    categories: ['zirconia', 'behind'],
    title: l('Ceramic restoration in the laboratory', 'Restauration céramique au laboratoire', 'ترميم خزفي في المختبر'),
    caption: l('Editorial visual — not a patient case', 'Visuel éditorial — ne représente pas un cas patient', 'صورة تحريرية — لا تمثل حالة مريض'),
    alt: l('Dental technician crafting a ceramic restoration', 'Technicien dentaire façonnant une restauration céramique', 'فني أسنان يصنع ترميمًا خزفيًا'),
    image: '/images/treatments/zirconia-lab.webp',
    span: 'wide',
  },
  {
    id: 'ed-implant',
    kind: 'editorial',
    categories: ['implants'],
    title: l('Implant model', 'Modèle d’implant', 'نموذج غرسة'),
    caption: l('Editorial visual — not a patient case', 'Visuel éditorial — ne représente pas un cas patient', 'صورة تحريرية — لا تمثل حالة مريض'),
    alt: l('Dental implant model with titanium post and crown', 'Modèle d’implant dentaire avec vis en titane et couronne', 'نموذج غرسة سنية بدعامة تيتانيوم وتاج'),
    image: '/images/treatments/implant-model.webp',
  },
  {
    id: 'ed-implant-detail',
    kind: 'editorial',
    categories: ['implants', 'behind'],
    title: l('Implant system detail', 'Détail d’un système implantaire', 'تفصيل نظام الزراعة'),
    caption: l('Editorial visual — not a patient case', 'Visuel éditorial — ne représente pas un cas patient', 'صورة تحريرية — لا تمثل حالة مريض'),
    alt: l('Transparent implant model showing posts and crowns', 'Modèle transparent d’implants montrant piliers et couronnes', 'نموذج شفاف للغرسات يوضح الدعامات والتيجان'),
    image: '/images/treatments/implant-detail.webp',
  },
  {
    id: 'ed-ortho-mold',
    kind: 'editorial',
    categories: ['orthodontics'],
    title: l('Aligner and dental mould', 'Gouttière et moule dentaire', 'جهاز شفاف وطبع سني'),
    caption: l('Editorial visual — orthodontic planning', 'Visuel éditorial — planification orthodontique', 'صورة تحريرية — تخطيط تقويم الأسنان'),
    alt: l('Hands holding a dental mould and a clear aligner', 'Mains tenant un moule dentaire et une gouttière transparente', 'يدان تحملان طبعًا سنيًا وجهازًا شفافًا'),
    image: '/images/treatments/ortho-mold.webp',
    position: 'center 40%',
  },
  {
    id: 'ed-consult',
    kind: 'editorial',
    categories: ['clinic', 'behind'],
    title: l('Consultation room', 'Salle de consultation', 'غرفة الاستشارة'),
    caption: l('Editorial visual — not the Zekri facility', 'Visuel éditorial — ne représente pas les locaux Zekri', 'صورة تحريرية — لا تمثل مقر عيادة زكري'),
    alt: l('Dentist showing a dental model to a patient during consultation', 'Dentiste montrant un modèle dentaire à une patiente en consultation', 'طبيب أسنان يعرض نموذجًا سنيًا على مريضة خلال الاستشارة'),
    image: '/images/clinic/consultation.webp',
    span: 'wide',
  },
]

export const galleryFilters: GalleryFilter[] = [
  'all',
  'transformations',
  'implants',
  'zirconia',
  'orthodontics',
  'clinic',
  'team',
  'behind',
]
