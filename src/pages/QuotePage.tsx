import { useEffect, useState } from 'react';
import {
  Check,
  CheckCircle2,
  FileUp,
  Info,
  MessageCircle,
  X,
} from 'lucide-react';
import { ATELIER_CONTACT } from '../data/atelierData';
import type { Language, QuoteSubmission } from '../types';

interface QuotePageProps {
  lang: Language;
  prefillCategory?: string;
}

const QUOTES_STORAGE_KEY = 'atelier_quote_submissions';

function isValidPhone(value: string): boolean {
  const digits = value.replace(/[^\d+]/g, '');
  return digits.length >= 9;
}

export function QuotePage({ lang, prefillCategory = '' }: QuotePageProps) {
  const [companyName, setCompanyName] = useState('');
  const [contactName, setContactName] = useState('');
  const [phone, setPhone] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [category, setCategory] = useState(prefillCategory);
  const [quantity, setQuantity] = useState(10);
  const [fabricInfo, setFabricInfo] = useState('');
  const [deliveryDate, setDeliveryDate] = useState('');
  const [description, setDescription] = useState('');
  const [fileName, setFileName] = useState<string | null>(null);
  const [filePreviewUrl, setFilePreviewUrl] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submittedQuote, setSubmittedQuote] = useState<QuoteSubmission | null>(null);

  useEffect(() => {
    if (prefillCategory) {
      setCategory(prefillCategory);
    }
  }, [prefillCategory]);

  useEffect(() => {
    return () => {
      if (filePreviewUrl) {
        URL.revokeObjectURL(filePreviewUrl);
      }
    };
  }, [filePreviewUrl]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (filePreviewUrl) {
      URL.revokeObjectURL(filePreviewUrl);
      setFilePreviewUrl(null);
    }
    if (!file) {
      setFileName(null);
      return;
    }
    setFileName(file.name);
    if (file.type.startsWith('image/')) {
      setFilePreviewUrl(URL.createObjectURL(file));
    }
  };

  const clearFile = () => {
    if (filePreviewUrl) {
      URL.revokeObjectURL(filePreviewUrl);
      setFilePreviewUrl(null);
    }
    setFileName(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (!isValidPhone(phone) || !isValidPhone(whatsapp)) {
      setErrorMsg(
        lang === 'ar'
          ? 'يرجى إدخال رقم هاتف ورقم واتساب صحيحين (9 أرقام على الأقل).'
          : 'Veuillez saisir un numéro de téléphone et WhatsApp valides (au moins 9 chiffres).',
      );
      return;
    }

    if (quantity < 10) {
      setErrorMsg(
        lang === 'ar'
          ? 'الحد الأدنى للطلب في الورشة هو 10 قطع لكل موديل.'
          : 'Le minimum de commande à l’atelier est de 10 pièces par modèle.',
      );
      return;
    }

    const record: QuoteSubmission = {
      id: `DEV-${Date.now().toString().slice(-6)}`,
      submittedAt: new Date().toISOString(),
      companyName: companyName.trim(),
      contactName: contactName.trim(),
      phone: phone.trim(),
      whatsapp: whatsapp.trim(),
      category: category.trim(),
      quantity,
      fabricInfo: fabricInfo.trim(),
      deliveryDate,
      description: description.trim(),
      fileName,
    };

    try {
      const existingRaw = localStorage.getItem(QUOTES_STORAGE_KEY);
      const existing: QuoteSubmission[] = existingRaw ? JSON.parse(existingRaw) : [];
      localStorage.setItem(
        QUOTES_STORAGE_KEY,
        JSON.stringify([record, ...existing].slice(0, 10)),
      );
    } catch {
      // Ignore storage errors in restricted environments
    }

    setSubmittedQuote(record);
  };

  const buildWhatsappQuoteUrl = (quote: QuoteSubmission) => {
    const lines =
      lang === 'ar'
        ? [
            `السلام عليكم ورشة أمل (${quote.id})`,
            `العميل / المحل: ${quote.companyName}`,
            `المسؤول: ${quote.contactName}`,
            `الهاتف: ${quote.phone}`,
            `الموديل: ${quote.category}`,
            `الكمية: ${quote.quantity} قطعة`,
            quote.fabricInfo ? `القماش: ${quote.fabricInfo}` : '',
            quote.deliveryDate ? `التاريخ المتوقع: ${quote.deliveryDate}` : '',
            quote.description ? `التفاصيل: ${quote.description}` : '',
          ]
        : [
            `Bonjour Atelier Couture Amel (${quote.id})`,
            `Client / Boutique : ${quote.companyName}`,
            `Contact : ${quote.contactName}`,
            `Téléphone : ${quote.phone}`,
            `Modèle / Catégorie : ${quote.category}`,
            `Quantité : ${quote.quantity} pièces`,
            quote.fabricInfo ? `Tissu : ${quote.fabricInfo}` : '',
            quote.deliveryDate ? `Livraison souhaitée : ${quote.deliveryDate}` : '',
            quote.description ? `Détails : ${quote.description}` : '',
          ];
    const message = encodeURIComponent(lines.filter(Boolean).join('\n'));
    return `https://wa.me/${ATELIER_CONTACT.whatsappNumber}?text=${message}`;
  };

  const inputClass =
    'w-full bg-light-surface-container-lowest border border-light-outline-variant rounded-sm px-4 py-2.5 font-body text-base text-light-on-surface placeholder:text-light-on-surface-variant/70 focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none';

  return (
    <div>
      {/* Page Header */}
      <section className="bg-light-surface-container-low border-b border-light-outline-variant py-16 px-6">
        <div className="max-w-7xl mx-auto flex flex-col gap-4">
          <h1 className="font-headline text-4xl lg:text-[56px] lg:leading-[64px] font-semibold text-light-on-surface text-balance">
            {lang === 'ar'
              ? 'طلب عرض سعر للإنتاج بالجملة'
              : 'Demander un devis de production'}
          </h1>
          <p className="font-body text-lg text-light-on-surface-variant max-w-prose leading-relaxed text-pretty">
            {lang === 'ar'
              ? 'هذا النموذج مخصص لتسجيل طلب استفسار أولي. لا يُعتبر الطلب مؤكداً إلا بعد مراجعة الموديل واعتماد العينة.'
              : 'Ce formulaire permet d’envoyer une demande de devis. Il ne constitue pas une commande confirmée automatiquement.'}
          </p>
        </div>
      </section>

      {/* Form & Sidebar Grid */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Main Form */}
          <div className="lg:col-span-8 bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-6 sm:p-8">
            <form onSubmit={handleSubmit} className="flex flex-col gap-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* 1. Customer or business name */}
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-sm font-bold text-light-on-surface">
                    {lang === 'ar'
                      ? 'اسم العميل أو المحل / العلامة التجارية'
                      : 'Nom du client ou de l’entreprise'}
                  </span>
                  <input
                    type="text"
                    required
                    value={companyName}
                    onChange={(e) => setCompanyName(e.target.value)}
                    placeholder={
                      lang === 'ar'
                        ? 'مثال: دار الأناقة للبليدة'
                        : 'Ex: Maison El Bahia'
                    }
                    className={inputClass}
                  />
                </label>

                {/* 2. Contact person */}
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-sm font-bold text-light-on-surface">
                    {lang === 'ar'
                      ? 'اسم الشخص المسؤول عن التواصل'
                      : 'Personne de contact'}
                  </span>
                  <input
                    type="text"
                    required
                    value={contactName}
                    onChange={(e) => setContactName(e.target.value)}
                    placeholder={lang === 'ar' ? 'الاسم الكامل' : 'Nom et prénom'}
                    className={inputClass}
                  />
                </label>

                {/* 3. Phone number */}
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-sm font-bold text-light-on-surface">
                    {lang === 'ar' ? 'رقم الهاتف' : 'Numéro de téléphone'}
                  </span>
                  <input
                    type="tel"
                    dir="ltr"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+213 7XX XX XX XX"
                    className={inputClass}
                  />
                </label>

                {/* 4. WhatsApp number */}
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-sm font-bold text-light-on-surface">
                    {lang === 'ar' ? 'رقم الواتساب' : 'Numéro WhatsApp'}
                  </span>
                  <input
                    type="tel"
                    dir="ltr"
                    required
                    value={whatsapp}
                    onChange={(e) => setWhatsapp(e.target.value)}
                    placeholder="+213 5XX XX XX XX"
                    className={inputClass}
                  />
                </label>

                {/* 5. Garment model or category */}
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-sm font-bold text-light-on-surface">
                    {lang === 'ar'
                      ? 'فئة الملابس أو نوع الموديل'
                      : 'Catégorie ou modèle de vêtement'}
                  </span>
                  <input
                    type="text"
                    required
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    placeholder={
                      lang === 'ar'
                        ? 'مثال: فستان، معطف، طقم نسائي، قميص...'
                        : 'Ex: Robe, manteau, ensemble, chemise...'
                    }
                    className={inputClass}
                  />
                </label>

                {/* 6. Requested quantity */}
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-sm font-bold text-light-on-surface">
                    {lang === 'ar'
                      ? 'الكمية المطلوبة (الحد الأدنى 10 قطع)'
                      : 'Quantité souhaitée (minimum 10 pièces)'}
                  </span>
                  <input
                    type="number"
                    min={10}
                    required
                    value={quantity}
                    onChange={(e) =>
                      setQuantity(Math.max(1, Number(e.target.value) || 10))
                    }
                    className={`${inputClass} tabular-nums`}
                  />
                </label>

                {/* 7. Fabric information */}
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-sm font-bold text-light-on-surface">
                    {lang === 'ar' ? 'معلومات القماش' : 'Informations sur le tissu'}
                  </span>
                  <input
                    type="text"
                    value={fabricInfo}
                    onChange={(e) => setFabricInfo(e.target.value)}
                    placeholder={
                      lang === 'ar'
                        ? 'نوع القماش أو هل تحتاجون لتقدير الكمية'
                        : 'Type de tissu ou besoin d’estimation de métrage'
                    }
                    className={inputClass}
                  />
                </label>

                {/* 9. Expected delivery date */}
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-sm font-bold text-light-on-surface">
                    {lang === 'ar'
                      ? 'تاريخ التسليم المتوقع'
                      : 'Date de livraison souhaitée'}
                  </span>
                  <input
                    type="date"
                    value={deliveryDate}
                    onChange={(e) => setDeliveryDate(e.target.value)}
                    className={inputClass}
                  />
                </label>
              </div>

              {/* 8. Design description */}
              <label className="flex flex-col gap-1.5">
                <span className="font-label text-sm font-bold text-light-on-surface">
                  {lang === 'ar'
                    ? 'وصف التصميم والتفاصيل المطلوبة'
                    : 'Description du modèle et détails souhaités'}
                </span>
                <textarea
                  rows={4}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder={
                    lang === 'ar'
                      ? 'اذكر المقاسات المطلوبة، التطريز، الأزرار، أو أي تفاصيل إضافية...'
                      : 'Précisez les tailles, broderies, boutons ou finitions particulières...'
                  }
                  className={inputClass}
                />
              </label>

              {/* 10. Reference image upload */}
              <div className="flex flex-col gap-1.5">
                <span className="font-label text-sm font-bold text-light-on-surface">
                  {lang === 'ar'
                    ? 'إرفاق صورة مرجعية للموديل'
                    : 'Joindre une photo ou croquis de référence'}
                </span>
                <label className="border border-dashed border-light-outline-variant bg-light-surface-container-low rounded-sm p-6 flex flex-col sm:flex-row items-center justify-between gap-4 cursor-pointer hover:border-light-secondary transition-colors">
                  <div className="flex items-center gap-3 text-light-on-surface-variant">
                    <FileUp className="w-6 h-6 shrink-0" aria-hidden="true" />
                    <span className="font-body text-sm">
                      {fileName
                        ? fileName
                        : lang === 'ar'
                          ? 'PNG, JPG أو PDF — صورة الموديل أو الباترون'
                          : 'PNG, JPG ou PDF — Photo du modèle ou croquis'}
                    </span>
                  </div>
                  <input
                    type="file"
                    accept="image/*,.pdf"
                    onChange={handleFileChange}
                    className="sr-only"
                  />
                  <span className="font-label text-xs font-bold px-3.5 py-2 rounded-sm border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface whitespace-nowrap shrink-0">
                    {lang === 'ar' ? 'اختيار ملف' : 'Choisir un fichier'}
                  </span>
                </label>

                {fileName && (
                  <div className="flex items-center justify-between gap-3 bg-light-surface-container border border-light-outline-variant rounded-sm p-3">
                    <div className="flex items-center gap-3 min-w-0">
                      {filePreviewUrl && (
                        <img
                          src={filePreviewUrl}
                          alt={fileName}
                          className="w-12 h-12 object-cover rounded-xs border border-light-outline-variant shrink-0"
                        />
                      )}
                      <span className="font-body text-sm text-light-on-surface truncate">
                        {fileName}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={clearFile}
                      aria-label={lang === 'ar' ? 'إزالة الملف' : 'Retirer le fichier'}
                      className="p-1.5 text-light-on-surface-variant hover:text-light-error transition-colors"
                    >
                      <X className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                )}
              </div>

              {errorMsg && (
                <div
                  role="alert"
                  className="bg-light-error-container border border-light-error/30 rounded-sm p-4 text-sm font-body text-light-on-error-container"
                >
                  {errorMsg}
                </div>
              )}

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  type="submit"
                  className="inline-flex items-center justify-center bg-light-primary text-light-on-primary font-label text-sm font-bold px-8 py-3.5 rounded-sm whitespace-nowrap shrink-0 hover:bg-light-primary-container transition-colors"
                >
                  {lang === 'ar'
                    ? 'إرسال طلب الاستفسار'
                    : 'Envoyer la demande de devis'}
                </button>
              </div>

              {/* Confirmation Box */}
              {submittedQuote && (
                <div
                  role="status"
                  className="bg-light-surface-container border border-light-outline-variant rounded-sm p-5 flex flex-col gap-4"
                >
                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      className="w-5 h-5 text-light-secondary shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div className="flex flex-col gap-1">
                      <p className="font-title text-base font-bold text-light-on-surface">
                        {lang === 'ar'
                          ? `تم تسجيل طلب الاستفسار بنجاح (${submittedQuote.id})`
                          : `Demande enregistrée avec succès (${submittedQuote.id})`}
                      </p>
                      <p className="font-body text-sm text-light-on-surface-variant leading-relaxed">
                        {lang === 'ar'
                          ? 'سيتواصل معك فريق الورشة لمراجعة الموديل وتقدير القماش وتحديد الخطوات التالية.'
                          : 'Notre équipe vous contactera pour étudier le modèle, estimer le métrage et planifier l’échantillon.'}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      href={buildWhatsappQuoteUrl(submittedQuote)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 bg-light-primary text-light-on-primary font-label text-xs font-bold px-4 py-2.5 rounded-sm hover:bg-light-primary-container transition-colors"
                    >
                      <MessageCircle className="w-4 h-4" aria-hidden="true" />
                      <span>
                        {lang === 'ar'
                          ? 'إرسال نسخة فورية عبر واتساب'
                          : 'Transmettre aussi sur WhatsApp'}
                      </span>
                    </a>
                  </div>
                </div>
              )}
            </form>
          </div>

          {/* Right Sidebar */}
          <aside className="lg:col-span-4 flex flex-col gap-6">
            <div className="bg-light-surface-container border border-light-outline-variant rounded-md p-6 flex flex-col gap-4">
              <div className="flex items-center gap-2 text-light-primary">
                <Info className="w-5 h-5 text-light-secondary" aria-hidden="true" />
                <h2 className="font-title text-lg font-bold text-light-on-surface">
                  {lang === 'ar'
                    ? 'شروط الإنتاج والتسعير'
                    : 'Conditions de production'}
                </h2>
              </div>

              <ul className="flex flex-col gap-3.5 font-body text-sm text-light-on-surface-variant leading-relaxed">
                <li className="flex items-start gap-2.5">
                  <Check
                    className="w-4 h-4 text-light-secondary shrink-0 mt-1"
                    aria-hidden="true"
                  />
                  <span>
                    {lang === 'ar'
                      ? 'الحد الأدنى للطلب: 10 قطع لكل موديل.'
                      : 'Minimum de commande : 10 pièces par modèle.'}
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check
                    className="w-4 h-4 text-light-secondary shrink-0 mt-1"
                    aria-hidden="true"
                  />
                  <span>
                    {lang === 'ar'
                      ? 'يتم تحديد الأسعار بشكل فردي حسب الموديل، نوع القماش، والكمية المطلوبة.'
                      : 'Les prix sont déterminés selon le modèle, le tissu et la quantité commandée.'}
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check
                    className="w-4 h-4 text-light-secondary shrink-0 mt-1"
                    aria-hidden="true"
                  />
                  <span>
                    {lang === 'ar'
                      ? 'تأكيد الطلب يتم بعد تحضير العينة الأولية والموافقة عليها.'
                      : 'La commande est confirmée uniquement après validation de l’échantillon.'}
                  </span>
                </li>
              </ul>
            </div>

            <div className="bg-light-primary text-light-on-primary rounded-md p-6 flex flex-col gap-4">
              <h2 className="font-title text-lg font-bold text-light-on-primary">
                {lang === 'ar'
                  ? 'تواصل مباشر عبر واتساب'
                  : 'Contact direct sur WhatsApp'}
              </h2>
              <p className="font-body text-sm text-light-on-primary-container leading-relaxed">
                {lang === 'ar'
                  ? 'يمكنك إرسال صور الموديل مباشرة عبر واتساب لتسريع تقدير القماش.'
                  : 'Envoyez directement les photos de votre modèle sur WhatsApp pour une première estimation.'}
              </p>
              <a
                href={ATELIER_CONTACT.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-light-surface text-light-on-surface font-label text-sm font-bold px-4 py-2.5 rounded-sm hover:bg-light-surface-container transition-colors"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span dir="ltr" className="tabular-nums">
                  {ATELIER_CONTACT.whatsappDisplay}
                </span>
              </a>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
