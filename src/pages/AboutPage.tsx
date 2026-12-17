import { CheckCircle2, Handshake, Scissors, Sparkles } from 'lucide-react';
import { AtelierImage } from '../components/AtelierImage';
import { ABOUT_PILLARS, ATELIER_CONTACT, IMAGES } from '../data/atelierData';
import type { Language, PageId, PillarItem } from '../types';

interface AboutPageProps {
  lang: Language;
  onNavigate: (page: PageId) => void;
}

function PillarIcon({ icon }: { icon: PillarItem['icon'] }) {
  const cls = 'w-6 h-6 text-light-secondary';
  switch (icon) {
    case 'cut':
      return <Scissors className={cls} aria-hidden="true" />;
    case 'handshake':
      return <Handshake className={cls} aria-hidden="true" />;
    case 'finishing':
      return <Sparkles className={cls} aria-hidden="true" />;
    case 'verified':
      return <CheckCircle2 className={cls} aria-hidden="true" />;
  }
}

export function AboutPage({ lang, onNavigate }: AboutPageProps) {
  return (
    <div>
      {/* Intro & Workshop Photo */}
      <section className="max-w-7xl mx-auto px-6 py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center gap-5">
            <h1 className="font-headline text-4xl lg:text-[56px] lg:leading-[64px] font-semibold text-light-on-surface text-balance">
              {lang === 'ar'
                ? 'من نحن — ورشة أمل للخياطة والإنتاج بالجملة'
                : 'À propos d’Atelier Couture Amel'}
            </h1>

            <p className="font-body text-lg text-light-on-surface-variant leading-relaxed text-pretty">
              {lang === 'ar'
                ? 'ورشة خياطة وتصنيع ملابس احترافية مقرها أولاد يعيش، البليدة، متخصصة في الإنتاج المخصص والطلبات بالجملة لأصحاب المحلات والعلامات التجارية.'
                : 'Atelier professionnel de confection et de couture basé à Ouled Yaich, Blida, dédié à la production sur mesure et aux commandes en gros pour boutiques et marques.'}
            </p>

            <p className="font-body text-base text-light-on-surface-variant leading-relaxed text-pretty">
              {lang === 'ar'
                ? 'يجمع فريقنا بين مهارة التفصيل التقليدي ودقة التصنيع التسلسلي، لنوفر لأصحاب المشاريع والعلامات المحلية شريكاً موثوقاً يضمن ثبات المقاسات، جودة التشطيب، والالتزام بمواعيد التسليم ابتداءً من 10 قطع لكل موديل.'
                : 'Notre équipe allie maîtrise du patronage et rigueur de la confection en série afin d’offrir aux créateurs et boutiques un partenaire fiable, garantissant la constance des tailles, la qualité des finitions et le respect des délais dès 10 pièces par modèle.'}
            </p>

            <div className="pt-2">
              <button
                type="button"
                onClick={() => onNavigate('quote')}
                className="inline-flex items-center justify-center bg-light-primary text-light-on-primary font-label text-sm font-bold px-6 py-3.5 rounded-sm whitespace-nowrap shrink-0 hover:bg-light-primary-container transition-colors"
              >
                {lang === 'ar' ? 'اطلب عرض سعر' : 'Demander un devis'}
              </button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="h-full rounded-md overflow-hidden border border-light-outline-variant bg-light-surface-container">
              <AtelierImage
                src={IMAGES.aboutWorkshop}
                alt={
                  lang === 'ar'
                    ? 'داخل ورشة أمل للخياطة في أولاد يعيش البليدة'
                    : 'Intérieur de l’atelier Atelier Couture Amel à Ouled Yaich, Blida'
                }
                fallbackTitle={ATELIER_CONTACT.brand}
                className="w-full aspect-[16/10] lg:h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Craftsmanship Pillars */}
      <section className="bg-light-surface-container-low border-y border-light-outline-variant py-16 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
          {ABOUT_PILLARS.map((pillar) => (
            <article
              key={pillar.id}
              className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-8 flex flex-col gap-3"
            >
              <PillarIcon icon={pillar.icon} />
              <h2 className="font-title text-xl font-bold text-light-on-surface">
                {pillar.title[lang]}
              </h2>
              <p className="font-body text-base text-light-on-surface-variant leading-relaxed">
                {pillar.description[lang]}
              </p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
