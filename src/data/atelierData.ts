import type {
  BilingualText,
  PageId,
  PillarItem,
  PortfolioItem,
  ProcessStep,
  ServiceItem,
} from '../types';

export const IMAGES = {
  logo: '/assets/aistudio/613162866_17934310254118775_900828614228531067_n__1__32fb89b9.jpg',
  heroAtelier: '/src/assets/images/hero_atelier_workshop_1797509722558.jpg',
  aboutWorkshop: '/src/assets/images/about_atelier_interior_1797509723134.jpg',
  servicePattern: '/src/assets/images/service_pattern_making_1797509723847.jpg',
  serviceFabric: '/src/assets/images/service_fabric_selection_1797509723804.jpg',
  serviceSewing: '/src/assets/images/service_serial_sewing_1797509723614.jpg',
  serviceFinishing: '/src/assets/images/service_finishing_packaging_1797509723889.jpg',
} as const;

export const ATELIER_CONTACT = {
  brand: 'ATELIER COUTURE AMEL',
  phoneDisplay: '+213 794 05 28 42',
  phoneHref: 'tel:+213794052842',
  whatsappDisplay: '+213 558 55 35 08',
  whatsappNumber: '213558553508',
  whatsappHref: 'https://wa.me/213558553508',
  instagramHandle: '@atelier_couture_blida',
  instagramHref: 'https://www.instagram.com/atelier_couture_blida/',
  mapsHref: 'https://www.google.com/maps/search/?api=1&query=Ouled+Yaich+Blida+Algeria',
};

export const PAGE_TITLES: Record<PageId, BilingualText> = {
  home: {
    ar: 'Atelier Couture Amel — ورشة أمل للخياطة والإنتاج بالجملة',
    fr: 'Atelier Couture Amel — Confection & Production en Série',
  },
  services: {
    ar: 'خدماتنا — Atelier Couture Amel',
    fr: 'Nos Services — Atelier Couture Amel',
  },
  portfolio: {
    ar: 'أعمالنا — Atelier Couture Amel',
    fr: 'Nos Réalisations — Atelier Couture Amel',
  },
  process: {
    ar: 'كيف تتم عملية الطلب؟ — Atelier Couture Amel',
    fr: 'Comment ça marche ? — Atelier Couture Amel',
  },
  quote: {
    ar: 'طلب عرض سعر — Atelier Couture Amel',
    fr: 'Demander un devis — Atelier Couture Amel',
  },
  about: {
    ar: 'من نحن — Atelier Couture Amel',
    fr: 'À propos — Atelier Couture Amel',
  },
  contact: {
    ar: 'اتصل بنا — Atelier Couture Amel',
    fr: 'Contact — Atelier Couture Amel',
  },
};

export const NAV_LINKS: Array<{ id: PageId; label: BilingualText }> = [
  { id: 'home', label: { ar: 'الرئيسية', fr: 'Accueil' } },
  { id: 'services', label: { ar: 'خدماتنا', fr: 'Services' } },
  { id: 'portfolio', label: { ar: 'أعمالنا', fr: 'Réalisations' } },
  { id: 'process', label: { ar: 'كيف نعمل', fr: 'Processus' } },
  { id: 'about', label: { ar: 'من نحن', fr: 'À propos' } },
  { id: 'contact', label: { ar: 'اتصل بنا', fr: 'Contact' } },
];

export const ANNOUNCEMENT_TEXT = {
  left: {
    ar: 'إنتاج بالجملة للعلامات التجارية والمحلات — الحد الأدنى للطلب: 10 قطع',
    fr: 'Production en gros pour marques et boutiques — Minimum de commande : 10 pièces',
  },
  right: {
    ar: 'الاستقبال في الورشة بموعد مسبق فقط · أولاد يعيش، البليدة',
    fr: 'Réception sur rendez-vous uniquement · Ouled Yaich, Blida',
  },
};

export const SERVICES_LIST: ServiceItem[] = [
  {
    id: 'pattern',
    number: '01',
    icon: 'architecture',
    image: IMAGES.servicePattern,
    imageAlt: {
      ar: 'تحضير الباترون الأساسي والعينة الأولية في الورشة',
      fr: 'Conception et préparation du patronage et de l’échantillon',
    },
    title: {
      ar: 'إعداد وتحضير الموديل',
      fr: 'Conception et préparation du modèle',
    },
    description: {
      ar: 'دراسة الموديل المرجعي أو الصورة المرسلة، ضبط المقاسات وتحضير الباترون الأساسي والعينة الأولية.',
      fr: 'Étude du modèle de référence, mise au point du patronage et préparation de l’échantillon initial.',
    },
    specs: {
      ar: 'مراجعة القصات · تدريج المقاسات · عينة مرجعية قبل الإنتاج',
      fr: 'Étude des coupes · Gradation des tailles · Prototype avant série',
    },
  },
  {
    id: 'fabric',
    number: '02',
    icon: 'layers',
    image: IMAGES.serviceFabric,
    imageAlt: {
      ar: 'لفات الأقمشة وتقدير الاحتياج حسب الموديل',
      fr: 'Conseils sur les besoins en tissu et métrage',
    },
    title: {
      ar: 'استشارات حول احتياجات القماش',
      fr: 'Conseils sur les besoins en tissu',
    },
    description: {
      ar: 'توجيهك حول نوعية القماش الأنسب للموديل وتحديد الكمية التقريبية المطلوبة قبل شراء القماش وتوفيره.',
      fr: 'Estimation du métrage de tissu nécessaire et conseils sur le choix des matières adaptées au modèle.',
    },
    specs: {
      ar: 'تقدير الأمتار · ملاءمة القماش · تقليل الهدر في القص',
      fr: 'Calcul du métrage · Compatibilité matière · Optimisation de coupe',
    },
  },
  {
    id: 'sewing',
    number: '03',
    icon: 'cut',
    image: IMAGES.serviceSewing,
    imageAlt: {
      ar: 'التفصيل والخياطة بالجملة على ماكينات احترافية',
      fr: 'Confection et couture en série sur machines industrielles',
    },
    title: {
      ar: 'التفصيل والخياطة بالجملة',
      fr: 'Confection et couture',
    },
    description: {
      ar: 'تفصيل وخياطة السلسلة المطلوبة بدقة وانتظام في الغرز والمقاسات لجميع القطع المتفق عليها.',
      fr: 'Coupe et assemblage en série de vos vêtements avec régularité et respect strict des mesures.',
    },
    specs: {
      ar: 'ابتداءً من 10 قطع · ثبات المقاسات · خياطة صناعية متقنة',
      fr: 'À partir de 10 pièces · Régularité des tailles · Montage précis',
    },
  },
  {
    id: 'finishing',
    number: '04',
    icon: 'finishing',
    image: IMAGES.serviceFinishing,
    imageAlt: {
      ar: 'التشطيب والكي الاحترافي والتطريز حسب الطلب',
      fr: 'Finition soignée, repassage et broderie des vêtements',
    },
    title: {
      ar: 'التشطيب والتطريز',
      fr: 'Finition des vêtements',
    },
    description: {
      ar: 'تنظيف الخيوط، الكي الاحترافي، وإضافة التطريز أو التفاصيل الخاصة بالموديل عند الحاجة.',
      fr: 'Finitions soignées, repassage, broderie et détails décoratifs selon les exigences du modèle.',
    },
    specs: {
      ar: 'تنظيف الغرز · تطريز مخصص · كي بالبخار',
      fr: 'Épluchage fils · Broderie dédiée · Repassage vapeur',
    },
  },
  {
    id: 'quality',
    number: '05',
    icon: 'verified',
    image: IMAGES.aboutWorkshop,
    imageAlt: {
      ar: 'فحص الجودة الفردي لكل قطعة قبل التسليم',
      fr: 'Contrôle qualité pièce par pièce à l’atelier',
    },
    title: {
      ar: 'مراقبة الجودة',
      fr: 'Contrôle qualité',
    },
    description: {
      ar: 'فحص فردي لكل قطعة منتجة للتحقق من جودة الخياطة، التناظر، ومطابقة العينة المعتمدة.',
      fr: 'Inspection pièce par pièce pour vérifier la régularité des coutures et la conformité à l’échantillon.',
    },
    specs: {
      ar: 'فحص 100% من القطع · مطابقة العينة · مراجعة الحواف',
      fr: 'Inspection 100% · Conformité prototype · Vérification finitions',
    },
  },
  {
    id: 'packaging',
    number: '06',
    icon: 'packaging',
    image: IMAGES.heroAtelier,
    imageAlt: {
      ar: 'التغليف وتحضير الطلبيات وترتيبها حسب المقاسات',
      fr: 'Emballage, pliage et préparation des commandes en gros',
    },
    title: {
      ar: 'التغليف وتحضير الطلبيات',
      fr: 'Emballage et préparation des commandes',
    },
    description: {
      ar: 'طي وتغليف الملابس بعناية وترتيبها حسب المقاسات لتكون جاهزة للتسليم والعرض في محلك.',
      fr: 'Pliage, emballage protecteur et tri par taille pour une commande prête à être livrée.',
    },
    specs: {
      ar: 'فرز حسب المقاس · تغليف نظيف · جاهز للعرض في المحل',
      fr: 'Tri par taille · Protection individuelle · Prêt pour boutique',
    },
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    label: { ar: 'المرحلة 01', fr: 'Étape 01' },
    title: { ar: 'إرسال الموديل', fr: 'Envoi du modèle' },
    description: {
      ar: 'يقوم العميل بإرسال نموذج مرجعي أو تصميم أو صورة للموديل المطلوب إنتاجه إلى الورشة.',
      fr: 'Le client transmet un modèle de référence, un croquis ou une photographie à l’atelier.',
    },
    detail: {
      ar: 'يمكن الإرسال عبر نموذج عرض السعر أو مباشرة عبر واتساب الورشة.',
      fr: 'Transmission possible via le formulaire de devis ou directement sur WhatsApp.',
    },
  },
  {
    number: '02',
    label: { ar: 'المرحلة 02', fr: 'Étape 02' },
    title: { ar: 'تقدير كمية القماش', fr: 'Estimation du tissu' },
    description: {
      ar: 'تدرس الورشة الموديل وتُعلم العميل بالكمية التقريبية المطلوبة من القماش لتجهيز الطلب.',
      fr: 'L’atelier étudie le modèle et informe le client de la quantité approximative de tissu nécessaire.',
    },
    detail: {
      ar: 'توجيه حول عرض الثوب وطبيعة النسيج الأنسب للقصة المطلوبة.',
      fr: 'Conseil sur la laize et le tombé adaptés à la coupe demandée.',
    },
  },
  {
    number: '03',
    label: { ar: 'المرحلة 03', fr: 'Étape 03' },
    title: { ar: 'توفير القماش', fr: 'Fourniture du tissu' },
    description: {
      ar: 'يقوم العميل بتوفير القماش اللازم لتحضير العينة الأولية حسب المواصفات المتفق عليها.',
      fr: 'Le client fournit le tissu requis pour la confection du premier échantillon.',
    },
    detail: {
      ar: 'يتم استلام القماش في الورشة بأولاد يعيش بعد تحديد موعد مسبق.',
      fr: 'Réception des matières à l’atelier à Ouled Yaich sur rendez-vous.',
    },
  },
  {
    number: '04',
    label: { ar: 'المرحلة 04', fr: 'Étape 04' },
    title: { ar: 'تحضير العينة الأولية', fr: 'Préparation de l’échantillon' },
    description: {
      ar: 'تقوم الورشة بتفصيل وخياطة عينة أولية كاملة للموديل المطلوب للمراجعة والفحص.',
      fr: 'L’atelier réalise un échantillon initial complet du modèle demandé pour vérification.',
    },
    detail: {
      ar: 'ضبط الباترون والتفاصيل والتشطيبات على قطعة مرجعية واحدة.',
      fr: 'Mise au point du patronage, des surpiqûres et des finitions sur prototype.',
    },
  },
  {
    number: '05',
    label: { ar: 'المرحلة 05', fr: 'Étape 05' },
    title: { ar: 'اعتماد العينة وتحديد السعر', fr: 'Validation et devis' },
    description: {
      ar: 'بعد موافقة العميل على العينة، يتم تحديد السعر النهائي للقطعة بالجملة وفق الموديل والقماش والكمية.',
      fr: 'Après approbation de l’échantillon, le tarif final de gros est fixé selon le modèle, le tissu et la quantité.',
    },
    detail: {
      ar: 'تثبيت جدول المقاسات النهائي وموعد التسليم المتفق عليه.',
      fr: 'Confirmation de la grille de tailles et du délai de fabrication.',
    },
  },
  {
    number: '06',
    label: { ar: 'المرحلة 06', fr: 'Étape 06' },
    title: { ar: 'الإنتاج بالجملة', fr: 'Production en série' },
    description: {
      ar: 'تباشر الورشة إنتاج الكمية المتفق عليها (ابتداءً من 10 قطع) بدقة وانتظام.',
      fr: 'L’atelier lance la production de la quantité convenue (à partir de 10 pièces).',
    },
    detail: {
      ar: 'قص السلسلة وخياطتها وفق نفس معايير العينة المعتمدة.',
      fr: 'Coupe et confection de l’ensemble de la série selon l’échantillon validé.',
    },
  },
  {
    number: '07',
    label: { ar: 'المرحلة 07', fr: 'Étape 07' },
    title: { ar: 'مراقبة الجودة والتغليف', fr: 'Contrôle qualité et emballage' },
    description: {
      ar: 'تخضع الملابس المنجزة لفحص الجودة والكي والتغليف قبل اعتمادها للتسليم.',
      fr: 'Les vêtements confectionnés passent au contrôle qualité avant d’être soigneusement emballés.',
    },
    detail: {
      ar: 'مراجعة فردية للخياطة والأزرار والكي والترتيب حسب المقاس.',
      fr: 'Vérification individuelle des coutures, boutonnage, repassage et étiquetage.',
    },
  },
  {
    number: '08',
    label: { ar: 'المرحلة 08', fr: 'Étape 08' },
    title: { ar: 'تحضير الطلبية للتسليم', fr: 'Préparation de la livraison' },
    description: {
      ar: 'يتم تجهيز الطلبية وترتيبها للتسليم حسب الترتيبات والموعد المتفق عليه مع العميل.',
      fr: 'La commande est préparée pour la livraison selon les modalités convenues avec le client.',
    },
    detail: {
      ar: 'تسليم منظم بالورشة في الموعد المحدد لتوزيع مباشر في المحل.',
      fr: 'Remise organisée sur rendez-vous à l’atelier, prête pour la mise en rayon.',
    },
  },
];

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: 'tailleur-femme',
    code: 'ACA-01',
    category: 'dresses',
    variant: 'suit',
    categoryLabel: { ar: 'فساتين وأطقم', fr: 'Robes & Ensembles' },
    title: {
      ar: 'طقم نسائي كلاسيكي — إنتاج بالجملة',
      fr: 'Ensemble tailleur femme — Série',
    },
    description: {
      ar: 'عرض الموديل الكامل مع تناسق القصات والبطانة الداخلية.',
      fr: 'Vue d’ensemble du modèle, tombé du tissu et doublure intérieure.',
    },
    fabricNote: { ar: 'كريب ثقيل أو كتان مبطن', fr: 'Crêpe structuré ou lin doublé' },
    moqNote: { ar: 'الحد الأدنى: 10 أطقم', fr: 'Minimum : 10 ensembles' },
    finishNote: { ar: 'بطانة كاملة · أزرار مغلفة', fr: 'Doublure intégrale · Boutons recouverts' },
  },
  {
    id: 'manteau-hiver',
    code: 'ACA-02',
    category: 'outerwear',
    variant: 'coat',
    categoryLabel: { ar: 'سترات ومعاطف', fr: 'Vestes & Manteaux' },
    title: {
      ar: 'معطف شتوي مبطن — سلسلة كاملة',
      fr: 'Manteau d’hiver doublé — Production',
    },
    description: {
      ar: 'تفصيل الياقة والأزرار وتشطيب الأكمام بمقاسات متعددة.',
      fr: 'Montage du col, boutonnières et finitions des manches multi-tailles.',
    },
    fabricNote: { ar: 'كاشمير / جوخ شتوي ثقيل', fr: 'Drap de laine / Cachemire mélangé' },
    moqNote: { ar: 'الحد الأدنى: 10 معاطف', fr: 'Minimum : 10 manteaux' },
    finishNote: { ar: 'ياقة مفصلة · عراوى مقواة', fr: 'Col tailleur · Boutonnières passepoilées' },
  },
  {
    id: 'finitions-interieures',
    code: 'ACA-03',
    category: 'details',
    variant: 'stitch',
    categoryLabel: { ar: 'تفاصيل الخياطة والتطريز', fr: 'Détails & Finitions' },
    title: {
      ar: 'دقة الغرز والتشطيب الداخلي',
      fr: 'Précision des coutures & finitions',
    },
    description: {
      ar: 'لقطة مقربة توضح نظافة السورفيلاج وتثبيت الحواف.',
      fr: 'Gros plan illustrant la régularité des points et la propreté des surjets.',
    },
    fabricNote: { ar: 'تشطيب داخلي متوافق مع كل الأنسجة', fr: 'Finition adaptée à tout grammage' },
    moqNote: { ar: 'فحص قطعة بقطعة', fr: 'Contrôle pièce par pièce' },
    finishNote: { ar: 'غرز منتظمة · سورفيلاج نظيف', fr: 'Surpiqûre régulière · Surjet 4 fils' },
  },
  {
    id: 'tunique-coton',
    code: 'ACA-04',
    category: 'dresses',
    variant: 'tunic',
    categoryLabel: { ar: 'فساتين وأطقم', fr: 'Robes & Ensembles' },
    title: {
      ar: 'تونيك قطني أو كتان — طلبية محلات',
      fr: 'Tunique coton ou lin — Commande boutique',
    },
    description: {
      ar: 'منتج نهائي مكوي ومجهز للعرض التجاري.',
      fr: 'Produit fini repassé et prêt pour la mise en rayon.',
    },
    fabricNote: { ar: 'قطن طبيعي أو كتان صيفي', fr: 'Popeline de coton ou lin lavé' },
    moqNote: { ar: 'الحد الأدنى: 10 قطع', fr: 'Minimum : 10 pièces' },
    finishNote: { ar: 'كي بالبخار · فرز بالمقاسات', fr: 'Repassage vapeur · Tri par taille' },
  },
  {
    id: 'broderie-boutons',
    code: 'ACA-05',
    category: 'details',
    variant: 'embroidery',
    categoryLabel: { ar: 'تفاصيل الخياطة والتطريز', fr: 'Détails & Finitions' },
    title: {
      ar: 'تطريز وتفاصيل مخصصة حسب الموديل',
      fr: 'Broderie et détails sur modèle',
    },
    description: {
      ar: 'إبراز جودة التطريز وتناسق الخيوط مع لون القماش.',
      fr: 'Mise en valeur de la broderie et de l’harmonie des fils avec le tissu.',
    },
    fabricNote: { ar: 'خيوط عالية الثبات متناسقة اللون', fr: 'Fils grand teint assortis au tissu' },
    moqNote: { ar: 'حسب اعتماد العينة الأولية', fr: 'Selon validation d’échantillon' },
    finishNote: { ar: 'تطريز دقيق · تثبيت يدوي', fr: 'Broderie précise · Finition soignée' },
  },
  {
    id: 'serie-prete',
    code: 'ACA-06',
    category: 'outerwear',
    variant: 'series',
    categoryLabel: { ar: 'سترات ومعاطف', fr: 'Vestes & Manteaux' },
    title: {
      ar: 'سلسلة إنتاج جاهزة للتسليم',
      fr: 'Série de production prête à livrer',
    },
    description: {
      ar: 'عرض القطع بعد الفحص النهائي والتغليف.',
      fr: 'Présentation des pièces après contrôle qualité et emballage.',
    },
    fabricNote: { ar: 'تشكيلة موسمية كاملة متعددة المقاسات', fr: 'Série saisonnière multi-tailles' },
    moqNote: { ar: 'ابتداءً من 10 قطع للموديل', fr: 'À partir de 10 pièces par modèle' },
    finishNote: { ar: 'مراقبة شاملة · تغليف جاهز للبيع', fr: 'Contrôle final · Emballage boutique' },
  },
];

export const ABOUT_PILLARS: PillarItem[] = [
  {
    id: 'craft',
    icon: 'cut',
    title: {
      ar: 'خبرة في التفصيل والخياطة',
      fr: 'Expertise en coupe et couture',
    },
    description: {
      ar: 'نحول الموديلات المرجعية والصور إلى قطع متناسقة في القصات والمقاسات، مع مراعاة طبيعة كل قماش.',
      fr: 'Nous transformons vos modèles de référence en séries homogènes, en respectant les coupes, les tailles et la tenue de chaque tissu.',
    },
  },
  {
    id: 'methodology',
    icon: 'handshake',
    title: {
      ar: 'منهجية تصنيع واضحة',
      fr: 'Approche de fabrication structurée',
    },
    description: {
      ar: 'لا نبدأ الإنتاج الكامل إلا بعد تحضير العينة الأولية واعتمادها من طرف العميل لضمان تطابق النتيجة النهائية.',
      fr: 'Aucune production en série ne démarre sans la réalisation et la validation préalable d’un échantillon par le client.',
    },
  },
  {
    id: 'finishing',
    icon: 'finishing',
    title: {
      ar: 'عناية فائقة بالتشطيب',
      fr: 'Attention portée aux finitions',
    },
    description: {
      ar: 'نولي اهتماماً خاصاً بنظافة الغرز، الكي، التطريز والتفاصيل التي ترفع من قيمة المنتج عند عرضه للبيع.',
      fr: 'Une attention particulière est accordée à la propreté des coutures, au repassage, à la broderie et aux détails finaux.',
    },
  },
  {
    id: 'quality',
    icon: 'verified',
    title: {
      ar: 'مراقبة الجودة قبل التغليف',
      fr: 'Contrôle qualité avant emballage',
    },
    description: {
      ar: 'تُفحص كل قطعة قبل التغليف للتأكد من خلوها من العيوب وجاهزيتها للتسويق المباشر.',
      fr: 'Chaque vêtement est inspecté avant l’emballage afin de garantir une qualité constante sur toute la série.',
    },
  },
];
