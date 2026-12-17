import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import {
  ANNOUNCEMENT_TEXT,
  ATELIER_CONTACT,
  IMAGES,
  NAV_LINKS,
} from '../data/atelierData';
import type { Language, PageId } from '../types';

interface LayoutProps {
  lang: Language;
  onChangeLang: (lang: Language) => void;
  currentPage: PageId;
  onNavigate: (page: PageId) => void;
  children: React.ReactNode;
}

export function Layout({
  lang,
  onChangeLang,
  currentPage,
  onNavigate,
  children,
}: LayoutProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNav = (page: PageId) => {
    setMobileMenuOpen(false);
    onNavigate(page);
  };

  return (
    <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface">
      {/* Top Announcement Bar */}
      <div className="bg-light-primary text-light-on-primary py-2 px-6">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm">
          <p className="font-body text-light-on-primary">
            {ANNOUNCEMENT_TEXT.left[lang]}
          </p>
          <p className="font-body text-light-on-primary-container">
            {ANNOUNCEMENT_TEXT.right[lang]}
          </p>
        </div>
      </div>

      {/* Header (3-Zone Top Bar Contract) */}
      <header className="sticky top-0 z-40 bg-light-surface/95 backdrop-blur-sm border-b border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between gap-8">
          {/* Zone 1: Brand Logo & Single-line Wordmark */}
          <a
            href="#/"
            onClick={(e) => {
              e.preventDefault();
              handleNav('home');
            }}
            className="inline-flex items-center gap-3 font-headline text-xl font-semibold tracking-tight text-light-on-surface whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded-sm"
          >
            <img
              src={IMAGES.logo}
              alt={ATELIER_CONTACT.brand}
              className="w-10 h-10 rounded-sm object-cover bg-black border border-light-outline-variant shrink-0"
            />
            <span>{ATELIER_CONTACT.brand}</span>
          </a>

          {/* Zone 2: Clean Single-line Nav Links */}
          <nav
            aria-label={lang === 'ar' ? 'التنقل الرئيسي' : 'Navigation principale'}
            className="hidden lg:flex items-center gap-6"
          >
            {NAV_LINKS.map((link) => {
              const isActive = currentPage === link.id;
              return (
                <a
                  key={link.id}
                  href={`#/${link.id === 'home' ? '' : link.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNav(link.id);
                  }}
                  aria-current={isActive ? 'page' : undefined}
                  className={`font-label text-sm font-bold whitespace-nowrap shrink-0 pb-1 border-b-2 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded-xs ${
                    isActive
                      ? 'text-light-primary border-light-primary'
                      : 'text-light-on-surface-variant border-transparent hover:text-light-primary hover:border-light-outline-variant'
                  }`}
                >
                  {link.label[lang]}
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Language Switcher + Primary CTA + Mobile Toggle */}
          <div className="flex items-center gap-3 shrink-0">
            <div
              className="inline-flex items-center rounded-sm border border-light-outline-variant bg-light-surface-container-low p-0.5"
              role="group"
              aria-label={lang === 'ar' ? 'تبديل اللغة' : 'Choix de langue'}
            >
              <button
                type="button"
                onClick={() => onChangeLang('ar')}
                aria-pressed={lang === 'ar'}
                className={`px-2.5 py-1.5 rounded-xs font-label text-xs font-bold whitespace-nowrap shrink-0 transition-colors duration-150 ${
                  lang === 'ar'
                    ? 'bg-light-primary text-light-on-primary'
                    : 'text-light-on-surface-variant hover:text-light-on-surface'
                }`}
              >
                العربية
              </button>
              <button
                type="button"
                onClick={() => onChangeLang('fr')}
                aria-pressed={lang === 'fr'}
                className={`px-2.5 py-1.5 rounded-xs font-label text-xs font-bold whitespace-nowrap shrink-0 transition-colors duration-150 ${
                  lang === 'fr'
                    ? 'bg-light-primary text-light-on-primary'
                    : 'text-light-on-surface-variant hover:text-light-on-surface'
                }`}
              >
                FR
              </button>
            </div>

            <button
              type="button"
              onClick={() => handleNav('quote')}
              className="hidden sm:inline-flex items-center justify-center bg-light-primary text-light-on-primary font-label text-sm font-bold px-4 py-2 rounded-sm whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-light-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-light-primary"
            >
              {lang === 'ar' ? 'اطلب عرض سعر' : 'Demander un devis'}
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={lang === 'ar' ? 'القائمة' : 'Menu'}
              aria-expanded={mobileMenuOpen}
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-sm border border-light-outline-variant text-light-on-surface hover:bg-light-surface-container-low transition-colors"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" aria-hidden="true" />
              ) : (
                <Menu className="w-5 h-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-light-outline-variant bg-light-surface px-6 py-4 flex flex-col gap-2">
            {NAV_LINKS.map((link) => {
              const isActive = currentPage === link.id;
              return (
                <a
                  key={link.id}
                  href={`#/${link.id === 'home' ? '' : link.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNav(link.id);
                  }}
                  className={`font-label text-base font-bold py-2.5 border-b border-light-outline-variant/50 last:border-b-0 ${
                    isActive
                      ? 'text-light-primary'
                      : 'text-light-on-surface-variant hover:text-light-primary'
                  }`}
                >
                  {link.label[lang]}
                </a>
              );
            })}
            <button
              type="button"
              onClick={() => handleNav('quote')}
              className="mt-2 inline-flex items-center justify-center bg-light-primary text-light-on-primary font-label text-sm font-bold px-4 py-3 rounded-sm hover:bg-light-primary-container transition-colors"
            >
              {lang === 'ar' ? 'اطلب عرض سعر' : 'Demander un devis'}
            </button>
          </div>
        )}
      </header>

      {/* Main View */}
      <main className="flex-1">{children}</main>

      {/* Quiet 3-Column Footer */}
      <footer className="bg-light-surface-container-low border-t border-light-outline-variant py-16 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-3">
              <img
                src={IMAGES.logo}
                alt={ATELIER_CONTACT.brand}
                className="w-14 h-14 rounded-sm object-cover bg-black border border-light-outline-variant shrink-0"
              />
              <span className="font-headline text-xl font-semibold text-light-on-surface">
                {ATELIER_CONTACT.brand}
              </span>
            </div>
            <p className="font-body text-sm text-light-on-surface-variant leading-relaxed max-w-sm">
              {lang === 'ar'
                ? 'ورشة متخصصة في الخياطة وتفصيل وإنتاج الملابس بالجملة للمحلات والعلامات التجارية.'
                : 'Atelier de confection et de production de vêtements en gros pour marques et détaillants.'}
            </p>
            <p className="font-body text-xs text-light-secondary mt-1">
              {lang === 'ar'
                ? 'الحد الأدنى للطلب: 10 قطع لكل موديل'
                : 'Minimum de commande : 10 pièces par modèle'}
            </p>
          </div>

          <div className="flex flex-col gap-2">
            <h3 className="font-title text-base font-bold text-light-on-surface mb-1">
              {lang === 'ar' ? 'روابط سريعة' : 'Navigation'}
            </h3>
            {(['services', 'portfolio', 'process', 'quote', 'about', 'contact'] as PageId[]).map(
              (pageId) => {
                const labelMap: Record<Exclude<PageId, 'home'>, { ar: string; fr: string }> = {
                  services: { ar: 'خدماتنا', fr: 'Nos Services' },
                  portfolio: { ar: 'أعمالنا', fr: 'Nos Réalisations' },
                  process: { ar: 'كيف تتم عملية الطلب؟', fr: 'Comment ça marche ?' },
                  quote: { ar: 'طلب عرض سعر', fr: 'Demander un devis' },
                  about: { ar: 'من نحن', fr: 'À propos' },
                  contact: { ar: 'اتصل بنا', fr: 'Contact' },
                };
                if (pageId === 'home') return null;
                return (
                  <a
                    key={pageId}
                    href={`#/${pageId}`}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNav(pageId);
                    }}
                    className="font-body text-sm text-light-on-surface-variant hover:text-light-primary transition-colors w-fit"
                  >
                    {labelMap[pageId][lang]}
                  </a>
                );
              },
            )}
          </div>

          <div className="flex flex-col gap-2">
            <h3 className="font-title text-base font-bold text-light-on-surface mb-1">
              {lang === 'ar' ? 'معلومات الاتصال' : 'Contact'}
            </h3>
            <p className="font-body text-sm text-light-on-surface-variant">
              {lang === 'ar'
                ? 'أولاد يعيش، البليدة، الجزائر (بموعد مسبق فقط)'
                : 'Ouled Yaich, Blida, Algérie (Sur rendez-vous)'}
            </p>
            <a
              href={ATELIER_CONTACT.phoneHref}
              dir="ltr"
              className="font-body text-sm text-light-on-surface-variant hover:text-light-primary transition-colors w-fit tabular-nums"
            >
              {ATELIER_CONTACT.phoneDisplay}
            </a>
            <a
              href={ATELIER_CONTACT.whatsappHref}
              dir="ltr"
              target="_blank"
              rel="noopener noreferrer"
              className="font-body text-sm text-light-on-surface-variant hover:text-light-primary transition-colors w-fit tabular-nums"
            >
              WhatsApp: {ATELIER_CONTACT.whatsappDisplay}
            </a>
            <a
              href={ATELIER_CONTACT.instagramHref}
              target="_blank"
              rel="noopener noreferrer"
              className="font-body text-sm text-light-secondary hover:text-light-primary transition-colors w-fit"
            >
              {ATELIER_CONTACT.instagramHandle}
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
