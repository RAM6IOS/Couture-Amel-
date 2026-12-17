import { useState } from 'react';
import { X } from 'lucide-react';
import { PortfolioIllustration } from '../components/PortfolioIllustration';
import { PORTFOLIO_ITEMS } from '../data/atelierData';
import type { Language, PageId, PortfolioCategory, PortfolioItem } from '../types';

interface PortfolioPageProps {
  lang: Language;
  onNavigate: (page: PageId, prefillCategory?: string) => void;
}

const FILTER_TABS: Array<{ id: PortfolioCategory; label: { ar: string; fr: string } }> = [
  { id: 'all', label: { ar: 'الكل', fr: 'Tout voir' } },
  { id: 'dresses', label: { ar: 'فساتين وأطقم', fr: 'Robes & Ensembles' } },
  { id: 'outerwear', label: { ar: 'سترات ومعاطف', fr: 'Vestes & Manteaux' } },
  { id: 'details', label: { ar: 'تفاصيل الخياطة والتطريز', fr: 'Détails & Finitions' } },
];

export function PortfolioPage({ lang, onNavigate }: PortfolioPageProps) {
  const [activeCategory, setActiveCategory] = useState<PortfolioCategory>('all');
  const [selectedItem, setSelectedItem] = useState<PortfolioItem | null>(null);

  const visibleItems =
    activeCategory === 'all'
      ? PORTFOLIO_ITEMS
      : PORTFOLIO_ITEMS.filter((item) => item.category === activeCategory);

  return (
    <div>
      {/* Header & Category Filters */}
      <section className="bg-light-surface-container-low border-b border-light-outline-variant py-16 px-6">
        <div className="max-w-7xl mx-auto flex flex-col gap-4">
          <h1 className="font-headline text-4xl lg:text-[56px] lg:leading-[64px] font-semibold text-light-on-surface text-balance">
            {lang === 'ar'
              ? 'أعمالنا وإنجازات الورشة'
              : 'Nos Réalisations & Savoir-Faire'}
          </h1>
          <p className="font-body text-lg text-light-on-surface-variant max-w-prose leading-relaxed text-pretty">
            {lang === 'ar'
              ? 'نماذج ومخططات تفصيلية للموديلات المنجزة في الورشة، جودة الأقمشة، ودقة الخياطة والتشطيب النهائي.'
              : 'Galerie dédiée aux modèles confectionnés à l’atelier, aux détails de tissus et à la qualité des finitions.'}
          </p>

          <div
            className="flex flex-wrap items-center gap-2 pt-2"
            role="tablist"
            aria-label={lang === 'ar' ? 'تصنيفات الملابس' : 'Catégories de vêtements'}
          >
            {FILTER_TABS.map((tab) => {
              const isSelected = activeCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveCategory(tab.id)}
                  className={`px-4 py-2 rounded-sm font-label text-sm font-bold whitespace-nowrap shrink-0 transition-colors duration-150 ${
                    isSelected
                      ? 'bg-light-primary text-light-on-primary'
                      : 'bg-light-surface-container text-light-on-surface-variant border border-light-outline-variant hover:text-light-on-surface'
                  }`}
                >
                  {tab.label[lang]}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Portfolio Grid */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleItems.map((item) => (
            <article
              key={item.id}
              className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md overflow-hidden flex flex-col transition-colors duration-150 hover:border-light-secondary"
            >
              <button
                type="button"
                onClick={() => setSelectedItem(item)}
                className="text-start flex flex-col h-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-light-primary"
              >
                <PortfolioIllustration variant={item.variant} code={item.code} />

                <div className="p-6 flex flex-col gap-2 flex-1 w-full">
                  <p className="font-body text-xs text-light-secondary">
                    {item.categoryLabel[lang]} · {item.moqNote[lang]}
                  </p>
                  <h2 className="font-title text-xl font-bold text-light-on-surface">
                    {item.title[lang]}
                  </h2>
                  <p className="font-body text-sm text-light-on-surface-variant leading-relaxed">
                    {item.description[lang]}
                  </p>
                  <p className="pt-3 mt-auto border-t border-light-outline-variant/60 font-body text-xs text-light-secondary">
                    {item.fabricNote[lang]} · {item.finishNote[lang]}
                  </p>
                </div>
              </button>
            </article>
          ))}
        </div>
      </section>

      {/* Specification Detail Modal */}
      {selectedItem && (
        <div
          className="fixed inset-0 z-50 bg-light-primary/60 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="portfolio-modal-title"
          onClick={() => setSelectedItem(null)}
        >
          <div
            className="bg-light-surface border border-light-outline-variant rounded-md max-w-2xl w-full overflow-hidden shadow-lg"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-light-outline-variant bg-light-surface-container-low">
              <div className="flex items-center gap-3">
                <span dir="ltr" className="font-mono text-xs text-light-secondary">
                  {selectedItem.code}
                </span>
                <span className="font-body text-xs text-light-on-surface-variant">
                  {selectedItem.categoryLabel[lang]}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setSelectedItem(null)}
                aria-label={lang === 'ar' ? 'إغلاق' : 'Fermer'}
                className="w-9 h-9 rounded-sm border border-light-outline-variant flex items-center justify-center text-light-on-surface hover:bg-light-surface-container"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2">
              <PortfolioIllustration
                variant={selectedItem.variant}
                code={selectedItem.code}
              />

              <div className="p-6 flex flex-col justify-between gap-6">
                <div className="flex flex-col gap-3">
                  <h2
                    id="portfolio-modal-title"
                    className="font-headline text-2xl font-semibold text-light-on-surface"
                  >
                    {selectedItem.title[lang]}
                  </h2>
                  <p className="font-body text-sm text-light-on-surface-variant leading-relaxed">
                    {selectedItem.description[lang]}
                  </p>

                  <dl className="mt-2 flex flex-col gap-2.5 pt-3 border-t border-light-outline-variant text-sm">
                    <div>
                      <dt className="font-label text-xs font-bold text-light-secondary">
                        {lang === 'ar' ? 'الأقمشة المناسبة' : 'Tissus recommandés'}
                      </dt>
                      <dd className="font-body text-light-on-surface">
                        {selectedItem.fabricNote[lang]}
                      </dd>
                    </div>
                    <div>
                      <dt className="font-label text-xs font-bold text-light-secondary">
                        {lang === 'ar' ? 'الكمية الدنيا' : 'Quantité minimale'}
                      </dt>
                      <dd className="font-body text-light-on-surface">
                        {selectedItem.moqNote[lang]}
                      </dd>
                    </div>
                    <div>
                      <dt className="font-label text-xs font-bold text-light-secondary">
                        {lang === 'ar' ? 'التشطيبات' : 'Finitions'}
                      </dt>
                      <dd className="font-body text-light-on-surface">
                        {selectedItem.finishNote[lang]}
                      </dd>
                    </div>
                  </dl>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    const cat = selectedItem.title[lang];
                    setSelectedItem(null);
                    onNavigate('quote', cat);
                  }}
                  className="w-full inline-flex items-center justify-center bg-light-primary text-light-on-primary font-label text-sm font-bold px-5 py-3 rounded-sm hover:bg-light-primary-container transition-colors"
                >
                  {lang === 'ar'
                    ? 'اطلب عرض سعر لموديل مماثل'
                    : 'Demander un devis pour ce modèle'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
