import { PROCESS_STEPS } from '../data/atelierData';
import type { Language, PageId } from '../types';

interface ProcessPageProps {
  lang: Language;
  onNavigate: (page: PageId) => void;
}

export function ProcessPage({ lang, onNavigate }: ProcessPageProps) {
  return (
    <div>
      {/* Page Header */}
      <section className="bg-light-surface-container-low border-b border-light-outline-variant py-16 px-6">
        <div className="max-w-7xl mx-auto flex flex-col gap-4">
          <h1 className="font-headline text-4xl lg:text-[56px] lg:leading-[64px] font-semibold text-light-on-surface text-balance">
            {lang === 'ar' ? 'كيف تتم عملية الطلب؟' : 'Comment ça marche ?'}
          </h1>
          <p className="font-body text-lg text-light-on-surface-variant max-w-prose leading-relaxed text-pretty">
            {lang === 'ar'
              ? 'نعمل وفق نظام واضح ومرتب من 8 خطوات، يبدأ بإرسال الموديل وينتهي بتجهيز طلبيتك للتسليم بأعلى جودة.'
              : 'Notre atelier suit une séquence claire en 8 étapes, de la réception de votre modèle jusqu’à la préparation de la livraison.'}
          </p>
        </div>
      </section>

      {/* 8-Step Sequence */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {PROCESS_STEPS.map((step) => (
            <article
              key={step.number}
              className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-6 flex items-start gap-4"
            >
              <div
                dir="ltr"
                className="w-12 h-12 shrink-0 rounded-sm bg-light-primary text-light-on-primary flex items-center justify-center font-mono text-sm font-medium tabular-nums"
              >
                {step.number}
              </div>

              <div className="flex flex-col gap-1.5">
                <span className="font-label text-xs font-medium text-light-secondary">
                  {step.label[lang]}
                </span>
                <h2 className="font-title text-xl font-bold text-light-on-surface">
                  {step.title[lang]}
                </h2>
                <p className="font-body text-base text-light-on-surface-variant leading-relaxed">
                  {step.description[lang]}
                </p>
                <p className="font-body text-xs text-light-secondary pt-1">
                  {step.detail[lang]}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-7xl mx-auto px-6 pb-16">
        <div className="bg-light-surface-container border border-light-outline-variant rounded-md p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex flex-col gap-1.5">
            <h2 className="font-headline text-2xl lg:text-3xl font-semibold text-light-on-surface">
              {lang === 'ar'
                ? 'ابدأ المرحلة الأولى الآن'
                : 'Commencez l’étape 01 dès maintenant'}
            </h2>
            <p className="font-body text-base text-light-on-surface-variant">
              {lang === 'ar'
                ? 'أرسل تفاصيل الموديل والكمية (الحد الأدنى 10 قطع) عبر نموذج طلب عرض السعر.'
                : 'Envoyez votre modèle et la quantité souhaitée (minimum 10 pièces) via notre formulaire de devis.'}
            </p>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('quote')}
            className="inline-flex items-center justify-center bg-light-primary text-light-on-primary font-label text-sm font-bold px-6 py-3.5 rounded-sm whitespace-nowrap shrink-0 hover:bg-light-primary-container transition-colors"
          >
            {lang === 'ar' ? 'إرسال طلب عرض سعر' : 'Demander un devis'}
          </button>
        </div>
      </section>
    </div>
  );
}
