import {
  ArrowLeft,
  ArrowRight,
  CalendarCheck,
  MessageCircle,
  PackageCheck,
  ReceiptText,
} from 'lucide-react';
import { AtelierImage } from '../components/AtelierImage';
import { ATELIER_CONTACT, IMAGES, SERVICES_LIST } from '../data/atelierData';
import type { Language, PageId } from '../types';

interface HomePageProps {
  lang: Language;
  onNavigate: (page: PageId) => void;
}

export function HomePage({ lang, onNavigate }: HomePageProps) {
  const DirectionArrow = lang === 'ar' ? ArrowLeft : ArrowRight;
  const featuredServices = [SERVICES_LIST[0], SERVICES_LIST[2], SERVICES_LIST[5]];

  const groupedSteps = [
    {
      range: '01 — 02',
      title: {
        ar: 'إرسال الموديل وتقدير القماش',
        fr: 'Modèle & estimation tissu',
      },
      description: {
        ar: 'ترسل لنا صورة أو تصميم الموديل ونخبرك بالكمية التقريبية للقماش المطلوب.',
        fr: 'Vous envoyez le modèle et nous estimons la quantité de tissu nécessaire.',
      },
    },
    {
      range: '03 — 04',
      title: {
        ar: 'توفير القماش وتحضير العينة',
        fr: 'Tissu & échantillon',
      },
      description: {
        ar: 'توفر القماش اللازم ونقوم بتفصيل وخياطة عينة أولية للمراجعة.',
        fr: 'Vous fournissez le tissu et l’atelier réalise le premier échantillon.',
      },
    },
    {
      range: '05 — 06',
      title: {
        ar: 'اعتماد السعر وبدء الإنتاج',
        fr: 'Validation & production',
      },
      description: {
        ar: 'بعد الموافقة على العينة، نحدد السعر النهائي ونبدأ تصنيع الكمية المتفق عليها.',
        fr: 'Après validation de l’échantillon, le tarif est fixé et la série est lancée.',
      },
    },
    {
      range: '07 — 08',
      title: {
        ar: 'مراقبة الجودة والتسليم',
        fr: 'Contrôle & livraison',
      },
      description: {
        ar: 'تخضع كل القطع للفحص والتغليف وتجهيزها للتسليم حسب الاتفاق.',
        fr: 'Chaque pièce est inspectée, emballée et préparée pour la livraison.',
      },
    },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center gap-6">
            <p className="font-label text-xs sm:text-sm font-medium tracking-wider text-light-secondary">
              {lang === 'ar'
                ? 'إنتاج بالجملة · الحد الأدنى للطلب 10 قطع'
                : 'Production en gros · Minimum 10 pièces'}
            </p>

            <h1 className="font-headline text-4xl sm:text-5xl lg:text-[56px] lg:leading-[64px] font-semibold tracking-tight text-light-on-surface text-balance">
              {lang === 'ar'
                ? 'من فكرتك إلى منتج جاهز للبيع.'
                : 'De votre modèle à un produit prêt à être commercialisé.'}
            </h1>

            <p className="font-body text-lg text-light-on-surface-variant max-w-prose leading-relaxed text-pretty">
              {lang === 'ar'
                ? 'ورشة أمل للخياطة والإنتاج بالجملة، نرافق طلبك من اختيار الموديل وتحديد القماش إلى الخياطة ومراقبة الجودة والتغليف.'
                : 'Atelier spécialisé dans la confection et la production de vêtements en série, selon vos modèles et vos besoins.'}
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                type="button"
                onClick={() => onNavigate('quote')}
                className="inline-flex items-center justify-center bg-light-primary text-light-on-primary font-label text-sm font-bold px-6 py-3.5 rounded-sm whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-light-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-light-primary"
              >
                {lang === 'ar' ? 'اطلب عرض سعر' : 'Demander un devis'}
              </button>

              <button
                type="button"
                onClick={() => onNavigate('portfolio')}
                className="inline-flex items-center justify-center bg-transparent border border-light-primary text-light-primary font-label text-sm font-bold px-6 py-3.5 rounded-sm whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-light-surface-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-light-primary"
              >
                {lang === 'ar' ? 'اكتشف أعمالنا' : 'Découvrir nos réalisations'}
              </button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="h-full rounded-md overflow-hidden border border-light-outline-variant bg-light-surface-container">
              <AtelierImage
                src={IMAGES.heroAtelier}
                alt={
                  lang === 'ar'
                    ? 'ورشة أمل للخياطة وتصنيع الملابس بالجملة'
                    : 'Atelier Couture Amel — atelier de confection en série'
                }
                fallbackTitle={ATELIER_CONTACT.brand}
                className="w-full aspect-[16/10] lg:h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* MOQ & Positioning Strip */}
      <section className="bg-light-surface-container-low border-y border-light-outline-variant py-8 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          <div className="flex items-start gap-4">
            <PackageCheck
              className="w-6 h-6 text-light-secondary shrink-0 mt-0.5"
              aria-hidden="true"
            />
            <div className="flex flex-col gap-1">
              <h2 className="font-title text-base font-bold text-light-on-surface">
                {lang === 'ar'
                  ? 'الحد الأدنى للطلب: 10 قطع'
                  : 'Minimum de commande : 10 pièces'}
              </h2>
              <p className="font-body text-sm text-light-on-surface-variant leading-relaxed">
                {lang === 'ar'
                  ? 'ورشة مخصصة للإنتاج بالجملة لأصحاب المحلات والعلامات التجارية، وليست للبيع بالتجزئة.'
                  : 'Atelier dédié à la production en série pour boutiques et marques, sans vente au détail.'}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <ReceiptText
              className="w-6 h-6 text-light-secondary shrink-0 mt-0.5"
              aria-hidden="true"
            />
            <div className="flex flex-col gap-1">
              <h2 className="font-title text-base font-bold text-light-on-surface">
                {lang === 'ar'
                  ? 'تسعير مخصص لكل طلبية'
                  : 'Tarification sur devis personnalisé'}
              </h2>
              <p className="font-body text-sm text-light-on-surface-variant leading-relaxed">
                {lang === 'ar'
                  ? 'يُحدد السعر حسب الموديل، نوع القماش، الكمية المطلوبة، ومتطلبات الإنتاج بعد اعتماد العينة.'
                  : 'Le tarif est établi selon le modèle, le tissu, la quantité et les exigences après validation d’échantillon.'}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <CalendarCheck
              className="w-6 h-6 text-light-secondary shrink-0 mt-0.5"
              aria-hidden="true"
            />
            <div className="flex flex-col gap-1">
              <h2 className="font-title text-base font-bold text-light-on-surface">
                {lang === 'ar'
                  ? 'الزيارة بموعد مسبق فقط'
                  : 'Visites sur rendez-vous uniquement'}
              </h2>
              <p className="font-body text-sm text-light-on-surface-variant leading-relaxed">
                {lang === 'ar'
                  ? 'نستقبل عملاءنا في أولاد يعيش، البليدة بعد تحديد موعد مسبق عبر الهاتف أو واتساب.'
                  : 'Nous recevons nos clients à Ouled Yaich, Blida, uniquement sur rendez-vous préalable.'}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div className="flex flex-col gap-1.5">
            <h2 className="font-headline text-3xl lg:text-[40px] lg:leading-[48px] font-semibold text-light-on-surface">
              {lang === 'ar'
                ? 'خدماتنا في الإنتاج بالجملة'
                : 'Nos services de confection en série'}
            </h2>
            <p className="font-body text-base text-light-on-surface-variant max-w-prose">
              {lang === 'ar'
                ? 'مرافقة متكاملة من تحضير الباترون حتى تغليف القطع الجاهزة للتسويق.'
                : 'Un accompagnement complet de la préparation du modèle jusqu’à l’emballage final.'}
            </p>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('services')}
            className="inline-flex items-center gap-2 font-label text-sm font-bold text-light-primary hover:text-light-secondary transition-colors whitespace-nowrap shrink-0 self-start md:self-auto"
          >
            <span>
              {lang === 'ar' ? 'عرض جميع الخدمات' : 'Voir tous les services'}
            </span>
            <DirectionArrow className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {featuredServices.map((service) => (
            <article
              key={service.id}
              className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md overflow-hidden flex flex-col h-full"
            >
              <AtelierImage
                src={service.image}
                alt={service.imageAlt[lang]}
                fallbackTitle={service.title[lang]}
                className="w-full aspect-[4/3] object-cover"
              />
              <div className="p-6 flex flex-col gap-2 flex-1">
                <h3 className="font-title text-xl font-bold text-light-on-surface">
                  {service.title[lang]}
                </h3>
                <p className="font-body text-base text-light-on-surface-variant leading-relaxed">
                  {service.description[lang]}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Production Process Overview */}
      <section className="bg-light-surface-container border-y border-light-outline-variant py-16 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div className="flex flex-col gap-1.5">
              <h2 className="font-headline text-3xl lg:text-[40px] lg:leading-[48px] font-semibold text-light-on-surface">
                {lang === 'ar'
                  ? 'كيف تتم عملية الطلب؟'
                  : 'Comment ça marche ?'}
              </h2>
              <p className="font-body text-base text-light-on-surface-variant max-w-prose">
                {lang === 'ar'
                  ? 'مسار واضح من 8 مراحل يضمن مطابقة الإنتاج النهائي لتوقعات علامتك التجارية.'
                  : 'Un processus transparent en 8 étapes garantissant la conformité de votre production.'}
              </p>
            </div>

            <button
              type="button"
              onClick={() => onNavigate('process')}
              className="inline-flex items-center gap-2 font-label text-sm font-bold text-light-primary hover:text-light-secondary transition-colors whitespace-nowrap shrink-0 self-start md:self-auto"
            >
              <span>
                {lang === 'ar'
                  ? 'تفاصيل المراحل الثمانية'
                  : 'Découvrir les 8 étapes'}
              </span>
              <DirectionArrow className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {groupedSteps.map((step) => (
              <div
                key={step.range}
                className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-6 flex flex-col gap-2"
              >
                <span
                  dir="ltr"
                  className="font-mono text-xs font-medium text-light-secondary tabular-nums w-fit"
                >
                  {step.range}
                </span>
                <h3 className="font-title text-base font-bold text-light-on-surface">
                  {step.title[lang]}
                </h3>
                <p className="font-body text-sm text-light-on-surface-variant leading-relaxed">
                  {step.description[lang]}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quality Control & CTA Section */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="bg-light-primary text-light-on-primary rounded-md p-8 lg:p-16 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 max-w-2xl">
            <img
              src={IMAGES.logo}
              alt={ATELIER_CONTACT.brand}
              className="w-20 h-20 sm:w-24 sm:h-24 rounded-md object-cover bg-black border border-accent/40 shrink-0"
            />
            <div className="flex flex-col gap-3">
              <h2 className="font-headline text-3xl lg:text-[40px] lg:leading-[48px] font-semibold text-light-on-primary text-balance">
                {lang === 'ar'
                  ? 'هل تبحث عن ورشة موثوقة لإنتاج تشكيلتك القادمة؟'
                  : 'Prêt à lancer votre prochaine production en série ?'}
              </h2>
              <p className="font-body text-base text-light-on-primary-container leading-relaxed">
                {lang === 'ar'
                  ? 'أرسل لنا تفاصيل الموديل والكمية المطلوبة (ابتداءً من 10 قطع) للحصول على استشارة وتقدير أولي.'
                  : 'Transmettez-nous votre modèle et la quantité souhaitée (minimum 10 pièces) pour obtenir une étude personnalisée.'}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => onNavigate('quote')}
              className="inline-flex items-center justify-center bg-light-surface text-light-on-surface font-label text-sm font-bold px-6 py-3.5 rounded-sm whitespace-nowrap shrink-0 hover:bg-light-surface-container transition-colors"
            >
              {lang === 'ar' ? 'اطلب عرض سعر' : 'Demander un devis'}
            </button>

            <a
              href={ATELIER_CONTACT.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 border border-light-outline-variant text-light-on-primary font-label text-sm font-bold px-6 py-3.5 rounded-sm whitespace-nowrap shrink-0 hover:bg-light-primary-container transition-colors"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>{lang === 'ar' ? 'واتساب الورشة' : 'WhatsApp Atelier'}</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
