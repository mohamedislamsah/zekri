import { l, type Loc } from './types'

export type FaqCategory = 'appointments' | 'treatments' | 'visiting'

export interface FaqItem {
  id: string
  category: FaqCategory
  q: Loc
  a: Loc
}

export const faqItems: FaqItem[] = [
  // ── Appointments ──
  {
    id: 'book',
    category: 'appointments',
    q: l('How do I book an appointment?', 'Comment prendre rendez-vous ?', 'كيف أحجز موعدًا؟'),
    a: l(
      'You can send a request through our appointment form, message us on WhatsApp, or call the clinic directly. Our team will contact you to confirm the date and time. A submitted form is a request only — your appointment is confirmed once we reach you.',
      'Vous pouvez envoyer une demande via notre formulaire de rendez-vous, nous écrire sur WhatsApp ou appeler directement la clinique. Notre équipe vous contactera pour confirmer la date et l’heure. Un formulaire envoyé reste une demande : votre rendez-vous n’est confirmé qu’une fois que nous vous avons contacté.',
      'يمكنك إرسال طلب عبر نموذج الحجز أو مراسلتنا على واتساب أو الاتصال بالعيادة مباشرة. سيتواصل معك فريقنا لتأكيد التاريخ والوقت. الطلب المُرسل يبقى مجرد طلب، ويُؤكَّد الموعد فقط بعد تواصلنا معك.',
    ),
  },
  {
    id: 'confirmed',
    category: 'appointments',
    q: l(
      'Is my appointment confirmed once I submit the form?',
      'Mon rendez-vous est-il confirmé dès l’envoi du formulaire ?',
      'هل يُؤكَّد موعدي فور إرسال النموذج؟',
    ),
    a: l(
      'No. The online form prepares a request; it does not reserve a slot. Our coordinators contact you to agree on a time that suits both you and the specialist. Please do not travel to the clinic until your appointment has been confirmed with us.',
      'Non. Le formulaire en ligne prépare une demande ; il ne réserve pas de créneau. Nos coordinateurs vous contactent pour convenir d’un horaire adapté à vous et au spécialiste. Ne vous déplacez pas à la clinique avant d’avoir obtenu une confirmation.',
      'لا. النموذج الإلكتروني يُعدّ طلبًا فقط ولا يحجز موعدًا. يتواصل معك منسّقونا للاتفاق على وقت يناسبك ويناسب الأخصائي. يُرجى عدم التوجه إلى العيادة قبل تأكيد الموعد معنا.',
    ),
  },
  {
    id: 'choose-doctor',
    category: 'appointments',
    q: l(
      'Can I request a specific doctor?',
      'Puis-je demander un médecin en particulier ?',
      'هل يمكنني طلب طبيب معيّن؟',
    ),
    a: l(
      'Yes — you can indicate a preferred doctor in your request. We will do our best to accommodate your choice according to the doctor’s availability and your clinical needs. If your case calls for another specialist, our team will explain and guide you.',
      'Oui — vous pouvez indiquer un médecin de préférence dans votre demande. Nous ferons notre possible pour respecter votre choix selon les disponibilités du médecin et vos besoins cliniques. Si votre cas nécessite un autre spécialiste, notre équipe vous l’expliquera et vous orientera.',
      'نعم — يمكنك تحديد طبيب مفضّل في طلبك. سنبذل جهدنا لتلبية اختيارك وفق توفر الطبيب واحتياجاتك السريرية. وإذا استدعى الأمر أخصائيًا آخر، فسيشرح لك فريقنا ذلك ويرشدك.',
    ),
  },
  {
    id: 'first-visit',
    category: 'appointments',
    q: l('What should I bring to my first visit?', 'Que dois-je apporter lors de ma première visite ?', 'ماذا أحضر في زيارتي الأولى؟'),
    a: l(
      'Bring a valid ID, a list of any medications you take, and any recent dental imaging or treatment records you have. If you have questions about coverage or payment, mention them when our team contacts you. Arriving a few minutes early helps us keep the visit calm.',
      'Apportez une pièce d’identité valide, la liste de vos médicaments éventuels, ainsi que vos imageries dentaires ou comptes rendus de traitement récents. Pour toute question sur la prise en charge ou le paiement, signalez-la lorsque notre équipe vous contacte. Arriver quelques minutes en avance nous aide à garder une visite sereine.',
      'أحضر بطاقة هوية سارية، وقائمة بالأدوية التي تتناولها، وأي صور شعاعية أو تقارير علاج أسنان حديثة بحوزتك. إذا كانت لديك أسئلة حول التغطية أو الدفع فاذكرها عند تواصل فريقنا معك. الحضور قبل الموعد ببضع دقائق يساعدنا على إبقاء الزيارة هادئة.',
    ),
  },
  {
    id: 'reschedule',
    category: 'appointments',
    q: l('How do I reschedule or cancel?', 'Comment reporter ou annuler ?', 'كيف أعيد الجدولة أو ألغي الموعد؟'),
    a: l(
      'Please contact the clinic by phone or WhatsApp as early as possible so the slot can be offered to another patient. If you have already received an appointment confirmation, let us know your name and the date so we can update it quickly.',
      'Merci de contacter la clinique par téléphone ou WhatsApp le plus tôt possible afin que le créneau puisse profiter à un autre patient. Si vous avez déjà reçu une confirmation, indiquez-nous votre nom et la date pour une mise à jour rapide.',
      'يُرجى التواصل مع العيادة هاتفيًا أو عبر واتساب في أقرب وقت ممكن حتى يُتاح الموعد لمريض آخر. إذا كنت قد تلقيت تأكيد الموعد مسبقًا فاذكر لنا اسمك وتاريخه لنحدّثه بسرعة.',
    ),
  },

  // ── Treatments ──
  {
    id: 'which-treatments',
    category: 'treatments',
    q: l('Which treatments does the clinic offer?', 'Quels traitements la clinique propose-t-elle ?', 'ما العلاجات التي تقدّمها العيادة؟'),
    a: l(
      'Zekri Dental Clinic offers dental implants, zirconia crowns, bridges and veneers, professional teeth whitening, orthodontics including clear aligners, oral surgery, and preventive and general dental care. Start with a consultation if you are not sure which treatment fits your situation.',
      'La Clinique Dentaire Zekri propose des implants dentaires, des couronnes, bridges et facettes en zircone, le blanchiment dentaire professionnel, l’orthodontie (y compris les gouttières transparentes), la chirurgie buccale ainsi que les soins préventifs et généraux. En cas de doute, commencez par une consultation.',
      'تقدّم عيادة زكري لطب الأسنان زراعة الأسنان، والتيجان والجسور والقشور الزيركونية، وتبييض الأسنان الاحترافي، وتقويم الأسنان بما فيه التقويم الشفاف، وجراحة الفم، وكذلك الرعاية الوقائية والعامة للأسنان. إن لم تكن متأكدًا من العلاج المناسب فابدأ باستشارة.',
    ),
  },
  {
    id: 'pain',
    category: 'treatments',
    q: l('Will my treatment hurt?', 'Mon traitement sera-t-il douloureux ?', 'هل سيكون العلاج مؤلمًا؟'),
    a: l(
      'Most dental procedures are carried out under local anaesthesia, and your comfort is monitored throughout. Some sensitivity or soreness afterwards is normal and usually settles within a short time. Tell your dentist about any anxiety or previous difficult experiences — it helps us adapt the approach to you.',
      'La plupart des actes dentaires sont réalisés sous anesthésie locale et votre confort est surveillé tout au long. Une sensibilité ou des courbatures après le soin sont normales et disparaissent généralement rapidement. Signalez toute appréhension ou expérience difficile passée : cela nous aide à adapter la prise en charge.',
      'تُجرى معظم إجراءات الأسنان تحت التخدير الموضعي مع مراقبة راحتك طوال الوقت. من الطبيعي الشعور ببعض الحساسية أو الألم الخفيف بعد العلاج، وعادةً ما يزول سريعًا. أخبر طبيبك بأي قلق أو تجربة سابقة صعبة، فهذا يساعدنا على تكييف طريقة العلاج معك.',
    ),
  },
  {
    id: 'cost',
    category: 'treatments',
    q: l('How much does treatment cost?', 'Combien coûte un traitement ?', 'كم تبلغ تكلفة العلاج؟'),
    a: l(
      'Costs depend on your individual diagnosis, the materials chosen and the number of visits required, which is why we do not publish fixed prices. After your examination, your specialist explains the proposed plan and its cost clearly so you can decide without pressure.',
      'Le coût dépend de votre diagnostic, des matériaux choisis et du nombre de séances nécessaires ; c’est pourquoi nous n’affichons pas de tarifs fixes. Après l’examen, votre spécialiste vous explique clairement le plan proposé et son coût, afin que vous décidiez sans pression.',
      'تعتمد التكلفة على تشخيص حالتك والمواد المختارة وعدد الجلسات اللازمة، ولهذا لا ننشر أسعارًا ثابتة. بعد الفحص، يشرح لك أخصائيك الخطة المقترحة وتكلفتها بوضوح لتقرر دون أي ضغط.',
    ),
  },
  {
    id: 'guarantee',
    category: 'treatments',
    q: l('Are results guaranteed?', 'Les résultats sont-ils garantis ?', 'هل النتائج مضمونة؟'),
    a: l(
      'No dental treatment can be guaranteed, as outcomes depend on individual anatomy, healing, oral hygiene and follow-up. What we can promise is a careful assessment, an honest explanation of realistic expectations, and the same standard of precision for every patient.',
      'Aucun traitement dentaire ne peut être garanti : les résultats dépendent de l’anatomie de chacun, de la cicatrisation, de l’hygiène buccale et du suivi. Ce que nous pouvons promettre, c’est une évaluation attentive, une explication honnête des attentes réalistes et la même exigence de précision pour chaque patient.',
      'لا يمكن ضمان أي علاج أسنان، لأن النتائج تعتمد على التشريح الفردي والالتئام ونظافة الفم والمتابعة. ما يمكننا وعده هو تقييم دقيق وشرح صادق لتوقعات واقعية والمعيار نفسه من الدقة لكل مريض.',
    ),
  },
  {
    id: 'children',
    category: 'treatments',
    q: l('Do you welcome children?', 'Accueillez-vous les enfants ?', 'هل تستقبلون الأطفال؟'),
    a: l(
      'Yes. Pediatric and family care is part of the clinic’s multidisciplinary offer. Children are welcomed gently, with explanations adapted to their age, and preventive care is emphasised so that early visits build confidence rather than fear.',
      'Oui. La prise en charge pédiatrique et familiale fait partie de l’offre multidisciplinaire de la clinique. Les enfants sont accueillis avec douceur, avec des explications adaptées à leur âge, et une place importante est donnée à la prévention pour que les premières visites installent la confiance plutôt que la crainte.',
      'نعم. رعاية الأطفال والعائلة جزء من الخدمات متعددة التخصصات في العيادة. نستقبل الأطفال بلطف مع شرح يناسب أعمارهم، ونولي أهمية للوقاية ليكون أول لقاء مصدر ثقة لا خوف.',
    ),
  },
  {
    id: 'consultation-duration',
    category: 'treatments',
    q: l('How long does a consultation take?', 'Combien de temps dure une consultation ?', 'كم تستغرق الاستشارة؟'),
    a: l(
      'It varies with the complexity of your case: a straightforward check-up is quicker than a full implant or smile assessment, which may include imaging, photographs and discussion of several options. Our team will give you an idea of the time to plan for when confirming your visit.',
      'La durée varie selon la complexité du cas : un contrôle simple est plus rapide qu’un bilan implantaire ou esthétique complet, qui peut inclure imagerie, photographies et discussion de plusieurs options. Notre équipe vous donnera une idée du temps à prévoir lors de la confirmation de votre visite.',
      'تختلف المدة حسب تعقيد الحالة: الفحص البسيط أسرع من تقييم شامل للزراعة أو تجميل الابتسامة قد يتضمن تصويرًا وفوتوغرافيا ومناقشة عدة خيارات. سيخبرك فريقنا بالوقت المتوقع عند تأكيد الزيارة.',
    ),
  },

  // ── Visiting ──
  {
    id: 'location',
    category: 'visiting',
    q: l('Where is the clinic located?', 'Où se situe la clinique ?', 'أين تقع العيادة؟'),
    a: l(
      'Zekri Dental Clinic is in Ouled Yaïch, Blida, Algeria. You will find a Google Map and directions on our Contact page. If you are travelling from another wilaya, call ahead and our team can help you plan your visit.',
      'La Clinique Dentaire Zekri se situe à Ouled Yaïch, Blida, en Algérie. Vous trouverez une carte Google et l’itinéraire sur notre page Contact. Si vous venez d’une autre wilaya, appelez-nous à l’avance et notre équipe vous aidera à organiser votre visite.',
      'تقع عيادة زكري لطب الأسنان في أولاد يعيش بولاية البليدة، الجزائر. ستجد خريطة Google واتجاهات الوصول في صفحة الاتصال. إذا كنت قادمًا من ولاية أخرى فاتصل بنا مسبقًا وسيساعدك فريقنا على تنظيم زيارتك.',
    ),
  },
  {
    id: 'hours',
    category: 'visiting',
    q: l('What are the opening hours?', 'Quels sont les horaires d’ouverture ?', 'ما هي ساعات العمل؟'),
    a: l(
      'As published by the clinic, the doors are open Saturday to Thursday from 08:00 to 20:00, and closed on Friday. Opening hours can change on public holidays, so please confirm by phone before travelling, especially for a first visit.',
      'Selon les informations publiées par la clinique, elle est ouverte du samedi au jeudi de 08h00 à 20h00, et fermée le vendredi. Les horaires peuvent changer lors des jours fériés : merci de confirmer par téléphone avant de vous déplacer, surtout pour une première visite.',
      'بحسب ما نشرته العيادة، الأبواب مفتوحة من السبت إلى الخميس من الساعة 08:00 إلى 20:00، والعيادة مغلقة يوم الجمعة. قد تتغير ساعات العمل في العطل الرسمية، لذا يُرجى التأكد هاتفيًا قبل الحضور، خصوصًا في الزيارة الأولى.',
    ),
  },
  {
    id: 'amenities',
    category: 'visiting',
    q: l('What facilities can I expect on site?', 'Quels équipements trouverai-je sur place ?', 'ما المرافق المتوفرة في العيادة؟'),
    a: l(
      'The clinic’s published features include a comfortable waiting lounge, free Wi-Fi, a refreshments corner, private parking and a confidentiality policy. Facilities are described as published by the clinic — if a specific amenity matters to your visit, please confirm with our team when booking.',
      'Parmi les équipements publiés par la clinique figurent une salle d’attente confortable, le Wi-Fi gratuit, un coin rafraîchissements, un parking privé et une politique de confidentialité. Ces éléments sont ceux annoncés par la clinique — si un équipement précis compte pour votre visite, confirmez-le auprès de notre équipe au moment de la réservation.',
      'تشمل المرافق المعلنة من العيادة قاعة انتظار مريحة، وواي فاي مجاني، وزاوية للمشروبات، وموقف سيارات خاص، وسياسة سرية. هذه المرافق كما نشرتها العيادة — وإذا كان مرفق معيّن مهمًا لزيارتك فيُرجى التأكد منه مع فريقنا عند الحجز.',
    ),
  },
]

export const faqCategories: FaqCategory[] = ['appointments', 'treatments', 'visiting']
