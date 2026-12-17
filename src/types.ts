export type Language = 'ar' | 'fr';

export type PageId =
  | 'home'
  | 'services'
  | 'portfolio'
  | 'process'
  | 'quote'
  | 'about'
  | 'contact';

export type PortfolioCategory = 'all' | 'dresses' | 'outerwear' | 'details';

export interface BilingualText {
  ar: string;
  fr: string;
}

export interface ServiceItem {
  id: string;
  number: string;
  icon: 'architecture' | 'layers' | 'cut' | 'finishing' | 'verified' | 'packaging';
  image: string;
  imageAlt: BilingualText;
  title: BilingualText;
  description: BilingualText;
  specs: BilingualText;
}

export interface ProcessStep {
  number: string;
  label: BilingualText;
  title: BilingualText;
  description: BilingualText;
  detail: BilingualText;
}

export interface PortfolioItem {
  id: string;
  code: string;
  category: Exclude<PortfolioCategory, 'all'>;
  variant: 'suit' | 'coat' | 'stitch' | 'tunic' | 'embroidery' | 'series';
  categoryLabel: BilingualText;
  title: BilingualText;
  description: BilingualText;
  fabricNote: BilingualText;
  moqNote: BilingualText;
  finishNote: BilingualText;
}

export interface PillarItem {
  id: string;
  icon: 'cut' | 'handshake' | 'finishing' | 'verified';
  title: BilingualText;
  description: BilingualText;
}

export interface QuoteSubmission {
  id: string;
  submittedAt: string;
  companyName: string;
  contactName: string;
  phone: string;
  whatsapp: string;
  category: string;
  quantity: number;
  fabricInfo: string;
  deliveryDate: string;
  description: string;
  fileName: string | null;
}

export interface ContactSubmission {
  id: string;
  submittedAt: string;
  fullName: string;
  phone: string;
  subject: string;
  message: string;
}
