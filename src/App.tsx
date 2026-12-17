import { useCallback, useEffect, useState } from 'react';
import { Layout } from './components/Layout';
import { PAGE_TITLES } from './data/atelierData';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';
import { PortfolioPage } from './pages/PortfolioPage';
import { ProcessPage } from './pages/ProcessPage';
import { QuotePage } from './pages/QuotePage';
import { ServicesPage } from './pages/ServicesPage';
import type { Language, PageId } from './types';

const LANG_STORAGE_KEY = 'atelier_lang';

function parseHashToPage(hash: string): PageId {
  const cleaned = hash.replace(/^#\/?/, '').toLowerCase();
  switch (cleaned) {
    case 'services':
      return 'services';
    case 'portfolio':
      return 'portfolio';
    case 'process':
      return 'process';
    case 'quote':
      return 'quote';
    case 'about':
      return 'about';
    case 'contact':
      return 'contact';
    default:
      return 'home';
  }
}

function getInitialLang(): Language {
  try {
    const saved = localStorage.getItem(LANG_STORAGE_KEY);
    if (saved === 'fr' || saved === 'ar') return saved;
  } catch {
    // Ignore storage access errors
  }
  return 'ar';
}

export default function App() {
  const [lang, setLang] = useState<Language>(getInitialLang);
  const [currentPage, setCurrentPage] = useState<PageId>(() =>
    parseHashToPage(window.location.hash),
  );
  const [prefillCategory, setPrefillCategory] = useState('');

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.title = PAGE_TITLES[currentPage][lang];
    try {
      localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      // Ignore storage access errors
    }
  }, [lang, currentPage]);

  useEffect(() => {
    const handleHashChange = () => {
      setCurrentPage(parseHashToPage(window.location.hash));
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigate = useCallback((page: PageId, nextPrefill?: string) => {
    if (typeof nextPrefill === 'string') {
      setPrefillCategory(nextPrefill);
    } else if (page !== 'quote') {
      setPrefillCategory('');
    }
    const targetHash = page === 'home' ? '#/' : `#/${page}`;
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    }
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <Layout
      lang={lang}
      onChangeLang={setLang}
      currentPage={currentPage}
      onNavigate={(page) => navigate(page)}
    >
      {currentPage === 'home' && <HomePage lang={lang} onNavigate={navigate} />}
      {currentPage === 'services' && (
        <ServicesPage lang={lang} onNavigate={navigate} />
      )}
      {currentPage === 'portfolio' && (
        <PortfolioPage lang={lang} onNavigate={navigate} />
      )}
      {currentPage === 'process' && (
        <ProcessPage lang={lang} onNavigate={navigate} />
      )}
      {currentPage === 'quote' && (
        <QuotePage lang={lang} prefillCategory={prefillCategory} />
      )}
      {currentPage === 'about' && (
        <AboutPage lang={lang} onNavigate={navigate} />
      )}
      {currentPage === 'contact' && <ContactPage lang={lang} />}
    </Layout>
  );
}
