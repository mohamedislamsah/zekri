import { l, type Loc, type LocList } from './types'

export type ServiceCategory = 'implantology' | 'aesthetic' | 'orthodontics' | 'surgery' | 'preventive'

export interface ServiceStep {
  title: string
  text: string
}

export interface ServiceFaq {
  q: string
  a: string
}

export interface Service {
  slug: string
  index: string
  category: ServiceCategory
  name: Loc
  tagline: Loc
  short: Loc
  overview: LocList<string>
  indications: LocList<string>
  process: LocList<ServiceStep>
  faqs: LocList<ServiceFaq>
  related: string[]
  image: string
  imageAlt: Loc
  /** Doctor assigned only where the clinic's public material verifies the specialty. */
  doctorSlug?: string
  position?: string
  atGlance: {
    duration: Loc
    setting: Loc
  }
}

export const services: Service[] = [
  {
    slug: 'dental-implants',
    index: '01',
    category: 'implantology',
    name: l('Dental Implants', 'Implants dentaires', 'زراعة الأسنان'),
    tagline: l(
      'A permanent foundation for your smile.',
      'Une base permanente pour votre sourire.',
      'أساس دائم لابتسامتك.',
    ),
    short: l(
      'Titanium implants that replace missing teeth, restore comfortable function and support long-term oral health.',
      'Des implants en titane pour remplacer les dents manquantes, retrouver un confort fonctionnel et préserver la santé bucco-dentaire.',
      'غرسات تيتانيوم تعوّض الأسنان المفقودة وتعيد الوظيفة المريحة وتدعم صحة الفم على المدى الطويل.',
    ),
    overview: {
      en: [
        'A dental implant is a small titanium post placed in the jawbone to support a crown, bridge or full-arch restoration. Because it integrates with the bone, an implant can feel and function like a natural tooth root.',
        'At Zekri Dental Clinic, implant treatment is planned by our implantology team using detailed imaging and a personalised surgical plan. Every case is assessed on its own merits — from bone quality and gum health to your bite and medical history.',
      ],
      fr: [
        'Un implant dentaire est une petite vis en titane placée dans l’os de la mâchoire pour soutenir une couronne, un bridge ou une réhabilitation complète. En s’intégrant à l’os, il peut retrouver la fonction et la sensation d’une racine naturelle.',
        'À la Clinique Dentaire Zekri, le traitement implantaire est planifié par notre équipe d’implantologie à partir d’une imagerie détaillée et d’un plan chirurgical personnalisé. Chaque cas est évalué selon ses propres caractéristiques : qualité osseuse, santé des gencives, occlusion et antécédents médicaux.',
      ],
      ar: [
        'غرسة الأسنان دعامة صغيرة من التيتانيوم تُوضع في عظم الفك لتحمل تاجًا أو جسرًا أو ترميمًا كاملًا للفك. وباندماجها مع العظم، يمكنها أن تؤدي وظيفة جذر السن الطبيعي وإحساسه.',
        'في عيادة زكري لطب الأسنان، يُخطَّط لعلاج الزراعة من قبل فريق الزراعة لدينا استنادًا إلى تصوير دقيق وخطة جراحية شخصية. تُقيَّم كل حالة وفق خصائصها: جودة العظم، وصحة اللثة، والإطباق، والتاريخ الطبي.',
      ],
    },
    indications: {
      en: [
        'One or more missing teeth',
        'Teeth that are failing or need to be extracted',
        'Difficulty chewing or speaking with removable dentures',
        'A preference for a fixed alternative to a bridge',
        'Good general and oral health suitable for surgery',
      ],
      fr: [
        'Une ou plusieurs dents manquantes',
        'Des dents compromises ou nécessitant une extraction',
        'Des difficultés à mastiquer ou à parler avec une prothèse amovible',
        'Une préférence pour une solution fixe plutôt qu’un bridge',
        'Une santé générale et buccale compatible avec une chirurgie',
      ],
      ar: [
        'فقدان سن واحد أو أكثر',
        'أسنان متضررة أو تحتاج إلى خلع',
        'صعوبة في المضغ أو الكلام مع أطقم الأسنان المتحركة',
        'تفضيل حل ثابت بدلًا من الجسر',
        'صحة عامة وفموية مناسبة للجراحة',
      ],
    },
    process: {
      en: [
        { title: 'Consultation & imaging', text: 'A clinical examination and imaging assessment to understand your bone, gums and medical history.' },
        { title: 'Personalised plan', text: 'Your specialist explains suitable options, risks and the sequence of treatment in clear terms.' },
        { title: 'Implant placement', text: 'The implant is placed under local anaesthesia in a controlled, sterile surgical setting.' },
        { title: 'Healing & restoration', text: 'Once healing is complete, a custom crown or restoration is fitted, adjusted and reviewed.' },
      ],
      fr: [
        { title: 'Consultation et imagerie', text: 'Un examen clinique et un bilan d’imagerie pour comprendre votre os, vos gencives et vos antécédents médicaux.' },
        { title: 'Plan personnalisé', text: 'Votre spécialiste présente clairement les options adaptées, les risques et les étapes du traitement.' },
        { title: 'Pose de l’implant', text: 'L’implant est posé sous anesthésie locale, dans un cadre chirurgical contrôlé et stérile.' },
        { title: 'Cicatrisation et restauration', text: 'Une fois la guérison achevée, une couronne ou restauration sur mesure est posée, ajustée et contrôlée.' },
      ],
      ar: [
        { title: 'الاستشارة والتصوير', text: 'فحص سريري وتقييم بالتصوير لفهم حالة العظم واللثة والتاريخ الطبي.' },
        { title: 'خطة شخصية', text: 'يشرح لك أخصائيك الخيارات المناسبة والمخاطر ومراحل العلاج بوضوح.' },
        { title: 'وضع الغرسة', text: 'تُوضع الغرسة تحت التخدير الموضعي في بيئة جراحية معقّمة وخاضعة للرقابة.' },
        { title: 'الالتئام والترميم', text: 'بعد اكتمال الالتئام، يُركَّب تاج أو ترميم مخصص ويُضبط ويُراجع.' },
      ],
    },
    faqs: {
      en: [
        { q: 'Does implant placement hurt?', a: 'The procedure is performed under local anaesthesia, so you should not feel pain during it. Some soreness and swelling afterwards is common and is covered in your aftercare instructions.' },
        { q: 'How long does treatment take?', a: 'Timelines vary from person to person. They depend on healing, bone quality and whether additional procedures are needed. Your specialist will give you an individual estimate.' },
        { q: 'Am I a suitable candidate?', a: 'Only an in-person assessment can confirm this. Gum health, bone volume, medical history and lifestyle are reviewed during your consultation.' },
      ],
      fr: [
        { q: 'La pose d’un implant est-elle douloureuse ?', a: 'L’intervention se déroule sous anesthésie locale : vous ne devriez ressentir aucune douleur pendant la pose. Quelques courbatures et gonflements sont fréquents ensuite et sont détaillés dans vos consignes post-opératoires.' },
        { q: 'Combien de temps dure le traitement ?', a: 'Les délais varient d’une personne à l’autre. Ils dépendent de la cicatrisation, de la qualité osseuse et de la nécessité d’actes complémentaires. Votre spécialiste vous donnera une estimation individuelle.' },
        { q: 'Suis-je un bon candidat ?', a: 'Seul un examen en présentiel peut le confirmer. La santé des gencives, le volume osseux, les antécédents médicaux et le mode de vie sont étudiés lors de la consultation.' },
      ],
      ar: [
        { q: 'هل وضع الغرسة مؤلم؟', a: 'يُجرى الإجراء تحت التخدير الموضعي، لذا لا يُفترض أن تشعر بالألم أثناءه. بعض الألم الخفيف والتورّم بعده أمر شائع وتتضمنه تعليمات ما بعد العلاج.' },
        { q: 'كم يستغرق العلاج؟', a: 'تختلف المدة من شخص لآخر، حسب الالتئام وجودة العظم والحاجة إلى إجراءات إضافية. سيعطيك أخصائيك تقديرًا فرديًا.' },
        { q: 'هل أنا مرشح مناسب؟', a: 'الفحص الحضوري وحده هو ما يؤكد ذلك. تُراجع صحة اللثة وحجم العظم والتاريخ الطبي ونمط الحياة خلال الاستشارة.' },
      ],
    },
    related: ['zirconia', 'oral-surgery'],
    image: '/images/treatments/implants.webp',
    imageAlt: l(
      'Dental implant model showing a titanium post and crown',
      'Modèle d’implant dentaire montrant une vis en titane et une couronne',
      'نموذج لغرسة سنية يوضح الدعامة التيتانية والتاج',
    ),
    doctorSlug: 'zekri-abdennacer',
    atGlance: {
      duration: l('Multi-stage, planned individually', 'Plusieurs étapes, planifiées individuellement', 'مراحل متعددة، تُخطَّط فرديًا'),
      setting: l('Implantology team', 'Équipe d’implantologie', 'فريق زراعة الأسنان'),
    },
  },
  {
    slug: 'zirconia',
    index: '02',
    category: 'aesthetic',
    name: l('Zirconia Restorations', 'Restaurations en zircone', 'ترميمات الزيركون'),
    tagline: l(
      'Strength and translucency, shaped by hand.',
      'Résistance et translucidité, façonnées avec soin.',
      'قوة وشفافية، تُصاغان بعناية.',
    ),
    short: l(
      'Biocompatible zirconia crowns, bridges and veneers designed to restore strength and blend naturally with your smile.',
      'Des couronnes, bridges et facettes en zircone biocompatibles, conçus pour restaurer la solidité et s’intégrer naturellement à votre sourire.',
      'تيجان وجسور وقشور زيركون متوافقة حيويًا، مصممة لاستعادة القوة والانسجام الطبيعي مع ابتسامتك.',
    ),
    overview: {
      en: [
        'Zirconia is a strong ceramic used for crowns, bridges and implant-supported restorations. Its translucency allows it to imitate natural enamel while offering durability for daily function.',
        'Restorations are planned with attention to your bite, gum line and facial proportions. The goal is a restoration that looks harmonious and feels comfortable — never one-size-fits-all.',
      ],
      fr: [
        'La zircone est une céramique résistante utilisée pour les couronnes, les bridges et les restaurations sur implants. Sa translucidité lui permet d’imiter l’émail naturel tout en offrant une bonne durabilité au quotidien.',
        'Les restaurations sont planifiées en tenant compte de votre occlusion, de votre ligne gingivale et de vos proportions faciales. L’objectif : une restauration harmonieuse et confortable, jamais standardisée.',
      ],
      ar: [
        'الزيركون مادة خزفية قوية تُستخدم في التيجان والجسور والترميمات المدعومة بالغرسات. تسمح شفافيتها بمحاكاة مينا الأسنان الطبيعية مع توفير متانة للوظيفة اليومية.',
        'يُخطَّط للترميمات مع مراعاة الإطباق وخط اللثة وتناسق الوجه. الهدف ترميم متناغم ومريح — لا نموذج واحد يناسب الجميع.',
      ],
    },
    indications: {
      en: [
        'Teeth weakened by decay, cracks or large old fillings',
        'Protection after root canal treatment',
        'Replacement of missing teeth with a bridge',
        'Aesthetic improvement of shape, colour or alignment',
        'Implant-supported crowns and bridges',
      ],
      fr: [
        'Dents fragilisées par une carie, une fissure ou d’anciennes obturations volumineuses',
        'Protection après un traitement de canal',
        'Remplacement de dents manquantes par un bridge',
        'Amélioration esthétique de la forme, de la couleur ou de l’alignement',
        'Couronnes et bridges sur implants',
      ],
      ar: [
        'أسنان أضعفتها التسوّسات أو التشققات أو الحشوات القديمة الكبيرة',
        'الحماية بعد علاج العصب',
        'تعويض الأسنان المفقودة بجسر',
        'تحسين جمالي للشكل أو اللون أو الاصطفاف',
        'تيجان وجسور مدعومة بالغرسات',
      ],
    },
    process: {
      en: [
        { title: 'Assessment & smile analysis', text: 'We examine the teeth, gums and bite, and discuss the outcome you hope to achieve.' },
        { title: 'Preparation & records', text: 'The tooth is prepared conservatively, and colour, shape and bite records are taken.' },
        { title: 'Craft & try-in', text: 'Your restoration is made to individual specifications and checked for fit, shade and comfort.' },
        { title: 'Fit & review', text: 'The final restoration is fitted, adjusted and reviewed with clear aftercare guidance.' },
      ],
      fr: [
        { title: 'Bilan et analyse du sourire', text: 'Nous examinons les dents, les gencives et l’occlusion, puis discutons du résultat souhaité.' },
        { title: 'Préparation et empreintes', text: 'La dent est préparée de façon conservatrice ; la teinte, la forme et l’occlusion sont enregistrées.' },
        { title: 'Fabrication et essayage', text: 'Votre restauration est réalisée sur mesure puis contrôlée pour l’ajustement, la teinte et le confort.' },
        { title: 'Pose et contrôle', text: 'La restauration finale est posée, ajustée et contrôlée, avec des consignes d’entretien claires.' },
      ],
      ar: [
        { title: 'التقييم وتحليل الابتسامة', text: 'نفحص الأسنان واللثة والإطباق، ونناقش النتيجة التي تطمح إليها.' },
        { title: 'التحضير والتسجيلات', text: 'يُحضَّر السن بطريقة محافظة، وتُسجَّل اللون والشكل والإطباق.' },
        { title: 'التصنيع والتجربة', text: 'يُصنع الترميم وفق مواصفات فردية ويُفحص من حيث الملاءمة واللون والراحة.' },
        { title: 'التركيب والمراجعة', text: 'يُركَّب الترميم النهائي ويُضبط ويُراجع مع إرشادات واضحة للعناية.' },
      ],
    },
    faqs: {
      en: [
        { q: 'Will the restoration look natural?', a: 'Zirconia is chosen for its ability to mimic natural tooth colour and translucency. Your dentist will match shade and shape to your surrounding teeth.' },
        { q: 'How long do zirconia restorations last?', a: 'With good oral hygiene and regular check-ups, zirconia restorations can last many years. Longevity depends on individual factors such as bite and care.' },
        { q: 'Is zirconia safe for the gums?', a: 'Zirconia is widely used in dentistry and is generally well tolerated. Your dentist will discuss materials and any sensitivities during your consultation.' },
      ],
      fr: [
        { q: 'La restauration aura-t-elle un aspect naturel ?', a: 'La zircone est choisie pour sa capacité à imiter la couleur et la translucidité de la dent naturelle. Votre dentiste accordera la teinte et la forme aux dents voisines.' },
        { q: 'Combien de temps durent les restaurations en zircone ?', a: 'Avec une bonne hygiène bucco-dentaire et des contrôles réguliers, elles peuvent durer de nombreuses années. La longévité dépend de facteurs individuels comme l’occlusion et l’entretien.' },
        { q: 'La zircone est-elle sûre pour les gencives ?', a: 'La zircone est largement utilisée en dentisterie et généralement bien tolérée. Votre dentiste discutera des matériaux et des éventuelles sensibilités lors de la consultation.' },
      ],
      ar: [
        { q: 'هل سيبدو الترميم طبيعيًا؟', a: 'يُختار الزيركون لقدرته على محاكاة لون السن الطبيعي وشفافيته. سيطابق طبيب الأسنان اللون والشكل مع الأسنان المجاورة.' },
        { q: 'كم تدوم ترميمات الزيركون؟', a: 'مع نظافة فموية جيدة وفحوصات منتظمة، يمكن أن تدوم ترميمات الزيركون سنوات عديدة. تعتمد المدة على عوامل فردية مثل الإطباق والعناية.' },
        { q: 'هل الزيركون آمن للثة؟', a: 'يُستخدم الزيركون على نطاق واسع في طب الأسنان ويُتحمَّل جيدًا عمومًا. سيناقش طبيبك المواد وأي حساسية محتملة خلال الاستشارة.' },
      ],
    },
    related: ['dental-implants', 'teeth-whitening'],
    image: '/images/treatments/zirconia-lab.webp',
    imageAlt: l(
      'Dental technician crafting a ceramic restoration in the laboratory',
      'Technicien dentaire façonnant une restauration céramique au laboratoire',
      'فني أسنان يصنع ترميمًا خزفيًا في المختبر',
    ),
    position: 'center',
    atGlance: {
      duration: l('Typically two to three visits', 'Généralement deux à trois rendez-vous', 'عادةً من زيارتين إلى ثلاث'),
      setting: l('Restorative dentistry', 'Dentisterie restauratrice', 'طب الأسنان الترميمي'),
    },
  },
  {
    slug: 'teeth-whitening',
    index: '03',
    category: 'aesthetic',
    name: l('Teeth Whitening', 'Blanchiment dentaire', 'تبييض الأسنان'),
    tagline: l(
      'A brighter smile, without the guesswork.',
      'Un sourire plus lumineux, sans approximation.',
      'ابتسامة أكثر إشراقًا، دون تخمين.',
    ),
    short: l(
      'Professional whitening supervised by a dentist — assessed, protected and tailored to your enamel and goals.',
      'Un blanchiment professionnel encadré par un dentiste — évalué, protégé et adapté à votre émail et à vos objectifs.',
      'تبييض احترافي بإشراف طبيب أسنان — يُقيَّم ويُحمى ويُكيَّف وفق مينا أسنانك وأهدافك.',
    ),
    overview: {
      en: [
        'Professional whitening uses a carefully controlled whitening agent to lighten tooth colour while protecting the gums and surrounding tissues.',
        'Because results depend on your starting shade and the cause of discolouration, we begin with an assessment. Not every discolouration responds to whitening, and your dentist will explain what is realistic for you.',
      ],
      fr: [
        'Le blanchiment professionnel utilise un agent éclaircissant dosé avec précision pour éclaircir la teinte des dents tout en protégeant les gencives et les tissus environnants.',
        'Les résultats dépendant de la teinte de départ et de la cause de la coloration, nous commençons par un bilan. Toutes les colorations ne répondent pas au blanchiment ; votre dentiste vous expliquera ce qui est réaliste dans votre cas.',
      ],
      ar: [
        'يستخدم التبييض الاحترافي مادة مبيّضة تُتحكَّم بجرعتها بدقة لتفتيح لون الأسنان مع حماية اللثة والأنسجة المحيطة.',
        'لأن النتائج تعتمد على اللون الأولي وسبب التصبّغ، نبدأ بتقييم. ليست كل التصبّغات تستجيب للتبييض، وسيوضح لك طبيبك ما هو واقعي في حالتك.',
      ],
    },
    indications: {
      en: [
        'Everyday staining from coffee, tea, tobacco or food',
        'A naturally dull or yellowish shade',
        'A special occasion or a confidence boost',
        'Healthy teeth with no untreated decay',
        'As part of a wider aesthetic plan',
      ],
      fr: [
        'Colorations du quotidien (café, thé, tabac, aliments)',
        'Une teinte naturellement terne ou jaunâtre',
        'Une occasion particulière ou un regain de confiance',
        'Des dents saines, sans carie non traitée',
        'Dans le cadre d’un projet esthétique plus large',
      ],
      ar: [
        'تصبّغات يومية بسبب القهوة أو الشاي أو التبغ أو الطعام',
        'لون باهت أو مائل إلى الاصفرار بطبيعته',
        'مناسبة خاصة أو تعزيز للثقة',
        'أسنان سليمة دون تسوّس غير معالج',
        'كجزء من خطة تجميلية أوسع',
      ],
    },
    process: {
      en: [
        { title: 'Dental check & shade assessment', text: 'We examine your teeth and gums, record your current shade and check that whitening is appropriate.' },
        { title: 'Protection & preparation', text: 'The gums are protected and the whitening agent is applied with care.' },
        { title: 'Supervised whitening', text: 'The product is activated for controlled intervals and progress is checked as we go.' },
        { title: 'Aftercare & review', text: 'You receive guidance on aftercare and practical advice for maintaining your result.' },
      ],
      fr: [
        { title: 'Contrôle dentaire et teinte', text: 'Nous examinons dents et gencives, enregistrons votre teinte actuelle et vérifions que le blanchiment est adapté.' },
        { title: 'Protection et préparation', text: 'Les gencives sont protégées et l’agent blanchissant est appliqué avec soin.' },
        { title: 'Blanchiment encadré', text: 'Le produit est activé par intervalles contrôlés et la progression est vérifiée au fil de la séance.' },
        { title: 'Conseils et suivi', text: 'Vous recevez des conseils d’entretien et des recommandations pratiques pour préserver le résultat.' },
      ],
      ar: [
        { title: 'الفحص وتقييم اللون', text: 'نفحص الأسنان واللثة ونسجّل اللون الحالي ونتحقق من ملاءمة التبييض.' },
        { title: 'الحماية والتحضير', text: 'تُحمى اللثة وتُطبَّق مادة التبييض بعناية.' },
        { title: 'التبييض تحت الإشراف', text: 'تُفعَّل المادة على فترات محسوبة وتُتابَع النتائج أولًا بأول.' },
        { title: 'العناية والمراجعة', text: 'تحصل على إرشادات للعناية ونصائح عملية للحفاظ على النتيجة.' },
      ],
    },
    faqs: {
      en: [
        { q: 'Will whitening damage my enamel?', a: 'When supervised by a dentist and used as directed, professional whitening is considered safe for enamel. Temporary sensitivity can occur and is discussed with you beforehand.' },
        { q: 'How white will my teeth become?', a: 'Results vary. Your starting shade, tooth structure and lifestyle all play a role. Your dentist will discuss a realistic expectation during consultation.' },
        { q: 'Does whitening work on crowns or fillings?', a: 'Whitening agents do not change the colour of existing restorations. If you have crowns, veneers or fillings in your smile zone, your dentist may discuss alternatives.' },
      ],
      fr: [
        { q: 'Le blanchiment abîme-t-il l’émail ?', a: 'Réalisé sous contrôle d’un dentiste et selon les recommandations, le blanchiment professionnel est considéré comme sûr pour l’émail. Une sensibilité temporaire est possible et vous est expliquée au préalable.' },
        { q: 'Jusqu’à quel point mes dents vont-elles s’éclaircir ?', a: 'Les résultats varient selon la teinte de départ, la structure dentaire et le mode de vie. Votre dentiste vous donnera une attente réaliste lors de la consultation.' },
        { q: 'Le blanchiment agit-il sur les couronnes ou les obturations ?', a: 'Les agents blanchissants ne modifient pas la couleur des restaurations existantes. Si vous avez des couronnes, facettes ou obturations dans votre zone sourire, votre dentiste discutera d’autres options.' },
      ],
      ar: [
        { q: 'هل يُلحق التبييض ضررًا بالمينا؟', a: 'عند إجرائه بإشراف طبيب أسنان وبالطريقة الموصى بها، يُعد التبييض الاحترافي آمنًا للمينا. قد تظهر حساسية مؤقتة وتُناقش معك مسبقًا.' },
        { q: 'إلى أي درجة ستفتح أسناني؟', a: 'تختلف النتائج حسب اللون الأولي وبنية السن ونمط الحياة. سيناقش طبيبك توقعات واقعية خلال الاستشارة.' },
        { q: 'هل يؤثر التبييض على التيجان أو الحشوات؟', a: 'لا تغيّر مواد التبييض لون الترميمات الموجودة. إذا كانت لديك تيجان أو قشور أو حشوات في منطقة الابتسامة، فقد يناقش طبيبك بدائل أخرى.' },
      ],
    },
    related: ['zirconia', 'preventive-care'],
    image: '/images/treatments/whitening.webp',
    imageAlt: l(
      'Gloved hands holding a dental shade guide',
      'Mains gantées tenant un teintier dentaire',
      'يدان بقفازتين تحملان دليل ألوان الأسنان',
    ),
    position: 'center',
    atGlance: {
      duration: l('One supervised session', 'Une séance encadrée', 'جلسة واحدة تحت الإشراف'),
      setting: l('Aesthetic dentistry', 'Dentisterie esthétique', 'طب الأسنان التجميلي'),
    },
  },
  {
    slug: 'orthodontics',
    index: '04',
    category: 'orthodontics',
    name: l('Orthodontics', 'Orthodontie', 'تقويم الأسنان'),
    tagline: l(
      'Alignment, planned around your face.',
      'Un alignement pensé autour de votre visage.',
      'اصطفاف يُخطَّط وفق ملامح وجهك.',
    ),
    short: l(
      'Braces and clear aligner systems to guide teeth into balanced alignment for function, comfort and confidence.',
      'Bagues et gouttières transparentes pour guider les dents vers un alignement équilibré, au service de la fonction, du confort et de la confiance.',
      'تقويم ثابت وأجهزة شفافة لتوجيه الأسنان نحو اصطفاف متوازن يخدم الوظيفة والراحة والثقة.',
    ),
    overview: {
      en: [
        'Orthodontic treatment corrects the position of teeth and the way they meet, improving bite function, cleaning access and smile appearance.',
        'Our orthodontic team evaluates growth, jaw relationship and dental alignment before recommending a system — fixed braces, clear aligners or a combined approach — that fits your case.',
      ],
      fr: [
        'Le traitement orthodontique corrige la position des dents et leur façon de s’engrener, améliorant la fonction de l’occlusion, l’accès au brossage et l’apparence du sourire.',
        'Notre équipe d’orthodontie évalue la croissance, la relation des mâchoires et l’alignement dentaire avant de recommander une solution — bagues fixes, gouttières transparentes ou approche combinée — adaptée à votre cas.',
      ],
      ar: [
        'يعالج تقويم الأسنان مواضع الأسنان وطريقة إطباقها، ما يحسّن وظيفة الإطباق وسهولة التنظيف ومظهر الابتسامة.',
        'يقيّم فريق التقويم لدينا النمو وعلاقة الفكين واصطفاف الأسنان قبل التوصية بجهاز مناسب لحالتك — تقويم ثابت أو أجهزة شفافة أو مقاربة مشتركة.',
      ],
    },
    indications: {
      en: [
        'Crowded, overlapping or crooked teeth',
        'Gaps between teeth',
        'Overbite, underbite, crossbite or open bite',
        'Difficulty cleaning teeth due to crowding',
        'Jaw or bite discomfort related to malocclusion',
      ],
      fr: [
        'Dents encombrées, qui se chevauchent ou sont mal alignées',
        'Espaces entre les dents',
        'Supraclusion, sous-occlusion, occlusion croisée ou béance',
        'Difficulté à nettoyer les dents en raison de l’encombrement',
        'Gêne de la mâchoire ou de l’occlusion liée à un trouble de l’engrènement',
      ],
      ar: [
        'أسنان مزدحمة أو متراكبة أو غير مستقيمة',
        'فراغات بين الأسنان',
        'إطباق عميق أو معكوس أو متصالب أو مفتوح',
        'صعوبة تنظيف الأسنان بسبب الازدحام',
        'انزعاج في الفك أو الإطباق مرتبط بسوء الإطباق',
      ],
    },
    process: {
      en: [
        { title: 'Orthodontic consultation & records', text: 'Photographs, scans or impressions help us understand your bite and plan treatment.' },
        { title: 'Personalised treatment plan', text: 'We explain appliance options, estimated duration and the commitment involved.' },
        { title: 'Active treatment', text: 'Braces or aligners are placed and adjusted as your teeth move in carefully planned stages.' },
        { title: 'Retention & follow-up', text: 'After alignment, retainers protect your result and progress is reviewed at agreed intervals.' },
      ],
      fr: [
        { title: 'Consultation et bilans', text: 'Photographies, scans ou empreintes nous permettent de comprendre votre occlusion et de planifier le traitement.' },
        { title: 'Plan de traitement personnalisé', text: 'Nous expliquons les solutions possibles, la durée estimée et l’investissement nécessaire.' },
        { title: 'Traitement actif', text: 'Bagues ou gouttières sont posées et ajustées au rythme des déplacements dentaires planifiés.' },
        { title: 'Contention et suivi', text: 'Une fois l’alignement obtenu, des contentions protègent le résultat et la progression est contrôlée à intervalles convenus.' },
      ],
      ar: [
        { title: 'استشارة التقويم والتسجيلات', text: 'تساعدنا الصور والمسوحات أو الطبعات على فهم إطباقك وتخطيط العلاج.' },
        { title: 'خطة علاجية شخصية', text: 'نشرح خيارات الأجهزة والمدة المتوقعة والالتزام المطلوب.' },
        { title: 'العلاج الفعّال', text: 'تُركَّب الأجهزة ويُعدَّل ضبطها مع تحرك الأسنان وفق مراحل مدروسة.' },
        { title: 'التثبيت والمتابعة', text: 'بعد الاصطفاف، تحمي مثبتات النتيجة وتُراجع الحالة على فترات متفق عليها.' },
      ],
    },
    faqs: {
      en: [
        { q: 'Clear aligners or braces — which is better?', a: 'Both can be effective for the right case. Your orthodontist will compare options based on your bite, lifestyle and the movements required.' },
        { q: 'At what age can treatment start?', a: 'Orthodontic treatment can take place in childhood, adolescence or adulthood. The right timing depends on the individual case and is assessed in consultation.' },
        { q: 'How long will treatment take?', a: 'Duration varies with case complexity and your commitment to treatment. An estimate is given after the initial assessment.' },
      ],
      fr: [
        { q: 'Gouttières transparentes ou bagues : que choisir ?', a: 'Les deux peuvent être efficaces pour un cas adapté. Votre orthodontiste comparera les options selon votre occlusion, votre mode de vie et les déplacements nécessaires.' },
        { q: 'À quel âge peut-on commencer ?', a: 'Le traitement orthodontique peut se dérouler pendant l’enfance, l’adolescence ou à l’âge adulte. Le bon moment dépend de chaque cas et s’évalue en consultation.' },
        { q: 'Combien de temps dure le traitement ?', a: 'La durée varie selon la complexité du cas et votre implication dans le traitement. Une estimation est donnée après le bilan initial.' },
      ],
      ar: [
        { q: 'الأجهزة الشفافة أم التقويم الثابت: أيهما أفضل؟', a: 'يمكن لكل منهما أن يكون فعّالًا في الحالة المناسبة. سيقارن أخصائي التقويم الخيارات وفق إطباقك ونمط حياتك والحركات المطلوبة.' },
        { q: 'في أي عمر يمكن بدء العلاج؟', a: 'يمكن إجراء علاج التقويم في الطفولة أو المراهقة أو البلوغ. يعتمد التوقيت المناسب على الحالة الفردية ويُقيَّم في الاستشارة.' },
        { q: 'كم يستغرق العلاج؟', a: 'تختلف المدة حسب تعقيد الحالة والتزامك بالعلاج. يُقدَّم تقدير بعد التقييم الأولي.' },
      ],
    },
    related: ['preventive-care', 'zirconia'],
    image: '/images/treatments/orthodontics.webp',
    imageAlt: l(
      'Woman holding a clear orthodontic aligner',
      'Une femme tenant une gouttière orthodontique transparente',
      'امرأة تحمل جهاز تقويم شفاف',
    ),
    position: 'center 30%',
    atGlance: {
      duration: l('Months, planned in stages', 'Plusieurs mois, planifiés par étapes', 'أشهر، تُخطَّط على مراحل'),
      setting: l('Orthodontic team', 'Équipe d’orthodontie', 'فريق تقويم الأسنان'),
    },
  },
  {
    slug: 'oral-surgery',
    index: '05',
    category: 'surgery',
    name: l('Oral Surgery', 'Chirurgie orale', 'جراحة الفم'),
    tagline: l(
      'Surgical care with a calm hand.',
      'Une chirurgie maîtrisée, en toute sérénité.',
      'رعاية جراحية بيد هادئة.',
    ),
    short: l(
      'From complex extractions to bone grafting and surgical planning, delivered with strict sterility and careful aftercare.',
      'Des extractions complexes à la greffe osseuse et à la planification chirurgicale, avec une stérilité stricte et un suivi post-opératoire attentif.',
      'من الخلع المعقد إلى ترقيع العظم والتخطيط الجراحي، بصرامة في التعقيم وعناية دقيقة بعد العملية.',
    ),
    overview: {
      en: [
        'Oral surgery covers procedures that require a surgical approach — including difficult extractions, wisdom teeth, bone grafting and guided implant surgery.',
        'Each procedure is planned with imaging and performed under appropriate anaesthesia in a controlled sterile environment. Your recovery and aftercare are planned before treatment begins.',
      ],
      fr: [
        'La chirurgie orale regroupe les actes nécessitant une approche chirurgicale : extractions difficiles, dents de sagesse, greffes osseuses et chirurgie implantaire guidée.',
        'Chaque intervention est planifiée à l’aide d’une imagerie et réalisée sous anesthésie adaptée, dans un environnement stérile et contrôlé. La récupération et les soins post-opératoires sont anticipés avant le traitement.',
      ],
      ar: [
        'تشمل جراحة الفم الإجراءات التي تتطلب مقاربة جراحية — منها الخلع الصعب وأضراس العقل وترقيع العظم وجراحة الزراعة الموجّهة.',
        'يُخطَّط لكل إجراء بالتصوير ويُنفَّذ تحت تخدير مناسب في بيئة معقّمة وخاضعة للرقابة. ويُخطَّط للتعافي والرعاية اللاحقة قبل بدء العلاج.',
      ],
    },
    indications: {
      en: [
        'Impacted or problematic wisdom teeth',
        'Complex or surgical tooth extractions',
        'Bone grafting before implant placement',
        'Teeth that cannot be restored conservatively',
        'Surgical exposure and other oral surgery procedures',
      ],
      fr: [
        'Dents de sagesse incluses ou problématiques',
        'Extractions dentaires complexes ou chirurgicales',
        'Greffe osseuse avant la pose d’un implant',
        'Dents ne pouvant pas être restaurées de façon conservatrice',
        'Dégagement chirurgical et autres actes de chirurgie orale',
      ],
      ar: [
        'أضراس عقل منحصرة أو مسببة للمشاكل',
        'خلع أسنان معقد أو جراحي',
        'ترقيع العظم قبل وضع الغرسة',
        'أسنان لا يمكن ترميمها بطريقة محافظة',
        'الكشف الجراحي وإجراءات أخرى في جراحة الفم',
      ],
    },
    process: {
      en: [
        { title: 'Pre-operative assessment', text: 'We review your medical history, imaging and goals to decide the safest approach.' },
        { title: 'Surgical planning & consent', text: 'The procedure, anaesthesia options, risks and aftercare are explained clearly.' },
        { title: 'Procedure', text: 'Surgery is performed in a sterile setting by a qualified specialist under appropriate anaesthesia.' },
        { title: 'Recovery & follow-up', text: 'You receive written aftercare instructions and a review appointment to monitor healing.' },
      ],
      fr: [
        { title: 'Bilan préopératoire', text: 'Nous étudions vos antécédents, votre imagerie et vos objectifs afin de choisir l’approche la plus sûre.' },
        { title: 'Planification et consentement', text: 'L’intervention, les options d’anesthésie, les risques et les suites sont expliqués clairement.' },
        { title: 'Intervention', text: 'La chirurgie est réalisée en milieu stérile par un spécialiste qualifié, sous anesthésie adaptée.' },
        { title: 'Récupération et suivi', text: 'Vous recevez des consignes post-opératoires écrites et un rendez-vous de contrôle pour suivre la cicatrisation.' },
      ],
      ar: [
        { title: 'التقييم قبل الجراحة', text: 'نراجع تاريخك الطبي والتصوير وأهدافك لتحديد الأسلم نهجًا.' },
        { title: 'التخطيط الجراحي والموافقة', text: 'تُشرح العملية وخيارات التخدير والمخاطر والرعاية اللاحقة بوضوح.' },
        { title: 'الإجراء', text: 'تُجرى الجراحة في بيئة معقّمة على يد أخصائي مؤهل وتحت تخدير مناسب.' },
        { title: 'التعافي والمتابعة', text: 'تحصل على تعليمات مكتوبة للرعاية اللاحقة وموعد مراجعة لمتابعة الالتئام.' },
      ],
    },
    faqs: {
      en: [
        { q: 'Will surgery be painful?', a: 'Local anaesthesia — and sedation where appropriate — is used to keep you comfortable during the procedure. Postoperative pain is usually managed with prescribed medication and aftercare.' },
        { q: 'How long is recovery?', a: 'Recovery depends on the procedure and the individual. Your surgeon will give you a realistic estimate and clear instructions for the first days.' },
        { q: 'Do I need to fast before surgery?', a: 'Fasting requirements depend on the type of anaesthesia. The clinic will tell you exactly what to do before your appointment.' },
      ],
      fr: [
        { q: 'L’intervention sera-t-elle douloureuse ?', a: 'Une anesthésie locale — et une sédation si nécessaire — permet de rester confortable pendant l’acte. Les douleurs post-opératoires sont généralement gérées par les médicaments prescrits et les consignes de soin.' },
        { q: 'Combien de temps dure la récupération ?', a: 'Elle dépend de l’intervention et de chaque personne. Votre chirurgien vous donnera une estimation réaliste et des consignes claires pour les premiers jours.' },
        { q: 'Dois-je être à jeun avant la chirurgie ?', a: 'Les règles de jeûne dépendent du type d’anesthésie. La clinique vous indiquera précisément quoi faire avant votre rendez-vous.' },
      ],
      ar: [
        { q: 'هل ستكون الجراحة مؤلمة؟', a: 'يُستخدم التخدير الموضعي — والتخدير المهدئ عند الاقتضاء — لإبقائك مرتاحًا أثناء الإجراء. وعادةً يُدار ألم ما بعد الجراحة بالأدوية الموصوفة وتعليمات الرعاية.' },
        { q: 'كم يستغرق التعافي؟', a: 'يعتمد التعافي على نوع الإجراء وطبيعة الشخص. سيعطيك الجراح تقديرًا واقعيًا وتعليمات واضحة للأيام الأولى.' },
        { q: 'هل يجب الصيام قبل الجراحة؟', a: 'تعتمد متطلبات الصيام على نوع التخدير. ستخبرك العيادة بدقة بما يجب فعله قبل موعدك.' },
      ],
    },
    related: ['dental-implants', 'zirconia'],
    image: '/images/treatments/oral-surgery.webp',
    imageAlt: l(
      'Close-up of a surgical dental procedure in blue light',
      'Gros plan sur un acte chirurgical dentaire dans une lumière bleue',
      'لقطة مقرّبة لإجراء جراحي سني في ضوء أزرق',
    ),
    position: 'center',
    atGlance: {
      duration: l('Varies by procedure', 'Variable selon l’intervention', 'يختلف حسب الإجراء'),
      setting: l('Oral surgery team', 'Équipe de chirurgie orale', 'فريق جراحة الفم'),
    },
  },
  {
    slug: 'preventive-care',
    index: '06',
    category: 'preventive',
    name: l('Preventive Dentistry', 'Dentisterie préventive', 'طب الأسنان الوقائي'),
    tagline: l(
      'Small habits. Lasting health.',
      'De bonnes habitudes. Une santé durable.',
      'عادات صغيرة. صحة تدوم.',
    ),
    short: l(
      'Examinations, professional cleaning, sealants and tailored advice to keep your mouth healthy and catch problems early.',
      'Examens, détartrage professionnel, scellements et conseils personnalisés pour garder une bouche saine et détecter les problèmes tôt.',
      'فحوصات وتنظيف احترافي وحشوات وقائية ونصائح مخصصة للحفاظ على صحة الفم واكتشاف المشكلات مبكرًا.',
    ),
    overview: {
      en: [
        'Preventive dentistry focuses on keeping teeth and gums healthy and spotting changes early, when treatment is simpler and more conservative.',
        'Visits include a dental examination, gum assessment and professional cleaning, plus practical guidance on brushing, flossing and diet tailored to your needs.',
      ],
      fr: [
        'La dentisterie préventive vise à garder dents et gencives saines et à repérer les changements tôt, lorsque le traitement est plus simple et plus conservateur.',
        'Les visites comprennent un examen dentaire, une évaluation des gencives et un détartrage professionnel, ainsi que des conseils pratiques sur le brossage, le fil dentaire et l’alimentation, adaptés à vos besoins.',
      ],
      ar: [
        'يركّز طب الأسنان الوقائي على الحفاظ على صحة الأسنان واللثة واكتشاف التغيّرات مبكرًا، حين يكون العلاج أبسط وأكثر محافظة.',
        'تشمل الزيارات فحص الأسنان وتقييم اللثة والتنظيف الاحترافي، إضافة إلى إرشادات عملية حول التفريش واستخدام الخيط والتغذية بما يناسب احتياجاتك.',
      ],
    },
    indications: {
      en: [
        'Routine check-ups and professional cleaning',
        'Bleeding, swollen or tender gums',
        'Plaque or tartar build-up',
        'Bad breath or dry mouth concerns',
        'Children’s first visits and ongoing monitoring',
      ],
      fr: [
        'Contrôles réguliers et détartrage professionnel',
        'Gencives qui saignent, gonflent ou sont sensibles',
        'Accumulation de plaque ou de tartre',
        'Mauvaise haleine ou sensation de bouche sèche',
        'Premières visites des enfants et suivi régulier',
      ],
      ar: [
        'فحوصات دورية وتنظيف احترافي',
        'لثة تنزف أو متورّمة أو مؤلمة',
        'تراكم البلاك أو الجير',
        'رائحة فم كريهة أو جفاف الفم',
        'الزيارات الأولى للأطفال والمتابعة المستمرة',
      ],
    },
    process: {
      en: [
        { title: 'Examination', text: 'We examine teeth, gums and soft tissues and take X-rays where clinically indicated.' },
        { title: 'Professional cleaning', text: 'Plaque and tartar are removed above and below the gum line with gentle, thorough technique.' },
        { title: 'Personalised prevention advice', text: 'Receive practical guidance on home care, diet and habits that affect oral health.' },
        { title: 'Recall & monitoring', text: 'A review interval is agreed based on your risk profile and needs.' },
      ],
      fr: [
        { title: 'Examen', text: 'Nous examinons dents, gencives et tissus mous et réalisons des radiographies lorsqu’elles sont cliniquement indiquées.' },
        { title: 'Détartrage professionnel', text: 'La plaque et le tartre sont retirés au-dessus et sous la ligne gingivale avec une technique douce et minutieuse.' },
        { title: 'Conseils de prévention personnalisés', text: 'Recevez des conseils pratiques sur l’hygiène à la maison, l’alimentation et les habitudes qui influencent la santé buccale.' },
        { title: 'Contrôle et suivi', text: 'Un intervalle de rappel est convenu selon votre profil de risque et vos besoins.' },
      ],
      ar: [
        { title: 'الفحص', text: 'نفحص الأسنان واللثة والأنسجة الرخوة ونأخذ الأشعة عند وجود داعٍ سريري.' },
        { title: 'التنظيف الاحترافي', text: 'يُزال البلاك والجير فوق خط اللثة وتحته بتقنية لطيفة ودقيقة.' },
        { title: 'نصائح وقائية شخصية', text: 'احصل على إرشادات عملية حول العناية المنزلية والتغذية والعادات المؤثرة في صحة الفم.' },
        { title: 'المتابعة والمراقبة', text: 'يُتفق على فترة مراجعة وفق مستوى الخطورة لديك واحتياجاتك.' },
      ],
    },
    faqs: {
      en: [
        { q: 'How often should I have a check-up?', a: 'Most adults benefit from regular check-ups, but the right interval varies with your oral health. Your dentist will recommend a recall period for you.' },
        { q: 'Does a cleaning hurt?', a: 'Professional cleaning is usually comfortable. Sensitive areas or deeper cleaning may feel tender briefly; tell your dentist if you are uncomfortable.' },
        { q: 'Are X-rays necessary?', a: 'Dentists use X-rays when they need to see conditions that are not visible during an examination. Your dentist will explain why they are indicated and discuss safety.' },
      ],
      fr: [
        { q: 'À quelle fréquence faut-il faire un contrôle ?', a: 'La plupart des adultes bénéficient de contrôles réguliers, mais le bon intervalle dépend de votre santé buccale. Votre dentiste vous recommandera une fréquence de rappel.' },
        { q: 'Le détartrage est-il douloureux ?', a: 'Le nettoyage professionnel est généralement confortable. Les zones sensibles ou un détartrage plus profond peuvent être légèrement sensibles un moment ; signalez-le à votre dentiste.' },
        { q: 'Les radiographies sont-elles nécessaires ?', a: 'Le dentiste y recourt lorsqu’il doit visualiser des situations invisibles à l’examen clinique. Il vous expliquera pourquoi elles sont indiquées et répondra à vos questions sur leur sécurité.' },
      ],
      ar: [
        { q: 'كم مرة يجب إجراء الفحص؟', a: 'يستفيد معظم البالغين من الفحوصات المنتظمة، لكن الفترة المناسبة تختلف حسب صحة فمك. سيوصي طبيبك بفترة مراجعة مناسبة لك.' },
        { q: 'هل التنظيف مؤلم؟', a: 'التنظيف الاحترافي مريح عادةً. قد تشعر بحساسية خفيفة مؤقتة في المناطق الحساسة أو عند التنظيف الأعمق؛ أخبر طبيبك إن شعرت بعدم الراحة.' },
        { q: 'هل الأشعة ضرورية؟', a: 'يستخدم طبيب الأسنان الأشعة عندما يحتاج إلى رؤية حالات لا تظهر في الفحص السريري. سيشرح لك سبب الحاجة إليها ويناقش سلامتها.' },
      ],
    },
    related: ['teeth-whitening', 'orthodontics'],
    image: '/images/treatments/preventive.webp',
    imageAlt: l(
      'Sterile dental instruments arranged on a metal tray',
      'Instruments dentaires stériles disposés sur un plateau métallique',
      'أدوات أسنان معقّمة مرتبة على صينية معدنية',
    ),
    position: 'center',
    atGlance: {
      duration: l('Usually one visit', 'Généralement une séance', 'عادةً زيارة واحدة'),
      setting: l('Preventive care', 'Soins préventifs', 'الرعاية الوقائية'),
    },
  },
]

export const getService = (slug: string | undefined) => services.find((s) => s.slug === slug)
