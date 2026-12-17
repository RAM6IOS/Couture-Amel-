import {
  CheckCircle2,
  Compass,
  Layers,
  Package,
  Scissors,
  Sparkles,
} from 'lucide-react';
import { AtelierImage } from '../components/AtelierImage';
import { SERVICES_LIST } from '../data/atelierData';
import type { Language, PageId, ServiceItem } from '../types';

interface ServicesPageProps {
  lang: Language;
  onNavigate: (page: PageId, prefillCategory?: string) => void;
}

function ServiceIcon({ icon }: { icon: ServiceItem['icon'] }) {
  const cls = 'w-5 h-5 text-light-secondary';
  switch (icon) {
    case 'architecture':
      return <Compass className={cls} aria-hidden="true" />;
    case 'layers':
      return <Layers className={cls} aria-hidden="true" />;
    case 'cut':
      return <Scissors className={cls} aria-hidden="true" />;
    case 'finishing':
      return <Sparkles className={cls} aria-hidden="true" />;
    case 'verified':
      return <CheckCircle2 className={cls} aria-hidden="true" />;
    case 'packaging':
      return <Package className={cls} aria-hidden="true" />;
  }
}

export function ServicesPage({ lang, onNavigate }: ServicesPageProps) {
  return (
    <div>
      {/* Page Header */}
      <section className="bg-light-surface-container-low border-b border-light-outline-variant py-16 px-6">
        <div className="max-w-7xl mx-auto flex flex-col gap-4">
          <h1 className="font-headline text-4xl lg:text-[56px] lg:leading-[64px] font-semibold text-light-on-surface text-balance">
            {lang === 'ar'
              ? 'خدماتنا في التفصيل والإنتاج بالجملة'
              : 'Nos Services de Confection en Série'}
          </h1>
          <p className="font-body text-lg text-light-on-surface-variant max-w-prose leading-relaxed text-pretty">
            {lang === 'ar'
              ? 'نقدم خدمات خياطة وتصنيع ملابس متكاملة للمحلات وتجار الجملة والعلامات التجارية، ابتداءً من 10 قطع لكل موديل.'
              : 'Un accompagnement complet pour boutiques, grossistes et marques de prêt-à-porter, à partir de 10 pièces par modèle.'}
          </p>
        </div>
      </section>

      {/* 6 Services Grid */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
          {SERVICES_LIST.map((service) => (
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
              <div className="p-6 flex flex-col gap-3 flex-1">
                <div className="flex items-center gap-2 text-light-secondary">
                  <ServiceIcon icon={service.icon} />
                  <span
                    dir="ltr"
                    className="font-mono text-xs font-medium tabular-nums"
                  >
                    {service.number}
                  </span>
                </div>

                <h2 className="font-title text-xl font-bold text-light-on-surface">
                  {service.title[lang]}
                </h2>

                <p className="font-body text-base text-light-on-surface-variant leading-relaxed flex-1">
                  {service.description[lang]}
                </p>

                <p className="pt-3 border-t border-light-outline-variant/60 font-body text-xs text-light-secondary">
                  {service.specs[lang]}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="max-w-7xl mx-auto px-6 pb-16">
        <div className="bg-light-surface-container border border-light-outline-variant rounded-md p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex flex-col gap-1.5">
            <h2 className="font-headline text-2xl lg:text-3xl font-semibold text-light-on-surface">
              {lang === 'ar'
                ? 'هل لديك موديل جاهز للتصنيع؟'
                : 'Vous avez un modèle prêt pour la confection ?'}
            </h2>
            <p className="font-body text-base text-light-on-surface-variant">
              {lang === 'ar'
                ? 'الحد الأدنى للطلب 10 قطع. اطلب عرض سعر مخصص أو تصفح خطوات العمل.'
                : 'Minimum 10 pièces. Demandez un devis personnalisé ou consultez notre processus.'}
            </p>
          </div>

          <div className="flex flex-wrap gap-4">
            <button
              type="button"
              onClick={() => onNavigate('quote')}
              className="inline-flex items-center justify-center bg-light-primary text-light-on-primary font-label text-sm font-bold px-6 py-3.5 rounded-sm whitespace-nowrap shrink-0 hover:bg-light-primary-container transition-colors"
            >
              {lang === 'ar' ? 'اطلب عرض سعر' : 'Demander un devis'}
            </button>
            <button
              type="button"
              onClick={() => onNavigate('process')}
              className="inline-flex items-center justify-center border border-light-primary text-light-primary font-label text-sm font-bold px-6 py-3.5 rounded-sm whitespace-nowrap shrink-0 hover:bg-light-surface-container-high transition-colors"
            >
              {lang === 'ar' ? 'كيف تتم عملية الطلب؟' : 'Comment ça marche ?'}
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
