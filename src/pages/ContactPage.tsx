import { useState } from 'react';
import {
  CalendarClock,
  Camera,
  CheckCircle2,
  ExternalLink,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { ATELIER_CONTACT } from '../data/atelierData';
import type { ContactSubmission, Language } from '../types';

interface ContactPageProps {
  lang: Language;
}

const CONTACT_STORAGE_KEY = 'atelier_contact_submissions';

export function ContactPage({ lang }: ContactPageProps) {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState<ContactSubmission | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (phone.replace(/[^\d+]/g, '').length < 9) {
      setErrorMsg(
        lang === 'ar'
          ? 'يرجى إدخال رقم هاتف صحيح (9 أرقام على الأقل).'
          : 'Veuillez saisir un numéro de téléphone valide (au moins 9 chiffres).',
      );
      return;
    }

    const record: ContactSubmission = {
      id: `MSG-${Date.now().toString().slice(-6)}`,
      submittedAt: new Date().toISOString(),
      fullName: fullName.trim(),
      phone: phone.trim(),
      subject: subject.trim(),
      message: message.trim(),
    };

    try {
      const raw = localStorage.getItem(CONTACT_STORAGE_KEY);
      const list: ContactSubmission[] = raw ? JSON.parse(raw) : [];
      localStorage.setItem(
        CONTACT_STORAGE_KEY,
        JSON.stringify([record, ...list].slice(0, 10)),
      );
    } catch {
      // Ignore storage errors
    }

    setSubmitted(record);
  };

  const inputClass =
    'w-full bg-light-surface-container-lowest border border-light-outline-variant rounded-sm px-4 py-2.5 font-body text-base text-light-on-surface placeholder:text-light-on-surface-variant/70 focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none';

  return (
    <div>
      {/* Page Header + Appointment Only Banner */}
      <section className="bg-light-surface-container-low border-b border-light-outline-variant py-16 px-6">
        <div className="max-w-7xl mx-auto flex flex-col gap-6">
          <h1 className="font-headline text-4xl lg:text-[56px] lg:leading-[64px] font-semibold text-light-on-surface text-balance">
            {lang === 'ar'
              ? 'اتصل بنا — ورشة أمل (Atelier Couture Amel)'
              : 'Contact — Atelier Couture Amel'}
          </h1>

          <div className="bg-light-primary text-light-on-primary rounded-md p-6 flex items-start gap-4 max-w-3xl">
            <CalendarClock className="w-6 h-6 shrink-0 mt-0.5" aria-hidden="true" />
            <div className="flex flex-col gap-1">
              <h2 className="font-title text-base font-bold text-light-on-primary">
                {lang === 'ar'
                  ? 'الاستقبال والزيارة بموعد مسبق فقط'
                  : 'Visites et réception sur rendez-vous préalable uniquement'}
              </h2>
              <p className="font-body text-sm text-light-on-primary-container leading-relaxed">
                {lang === 'ar'
                  ? 'لضمان حسن استقبالكم ومناقشة نماذجكم، يرجى تحديد موعد مسبق عبر الهاتف أو واتساب قبل القدوم إلى الورشة.'
                  : 'Afin de vous accueillir dans les meilleures conditions, merci de prendre rendez-vous par téléphone ou WhatsApp avant votre visite.'}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Details & Form */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Direct Channels & Ouled Yaich Location Card */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-6 flex flex-col gap-5">
              <h2 className="font-title text-xl font-bold text-light-on-surface">
                {lang === 'ar'
                  ? 'قنوات التواصل المباشر'
                  : 'Coordonnées de l’atelier'}
              </h2>

              <div className="flex flex-col gap-4">
                <div className="flex items-start gap-3">
                  <MapPin
                    className="w-5 h-5 text-light-secondary shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-label text-sm font-bold text-light-on-surface">
                      {lang === 'ar' ? 'العنوان' : 'Adresse'}
                    </p>
                    <p className="font-body text-base text-light-on-surface-variant">
                      {lang === 'ar'
                        ? 'أولاد يعيش، البليدة، الجزائر'
                        : 'Ouled Yaich, Blida, Algérie'}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone
                    className="w-5 h-5 text-light-secondary shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-label text-sm font-bold text-light-on-surface">
                      {lang === 'ar' ? 'الهاتف' : 'Téléphone'}
                    </p>
                    <a
                      href={ATELIER_CONTACT.phoneHref}
                      dir="ltr"
                      className="font-body text-base text-light-primary hover:underline tabular-nums"
                    >
                      {ATELIER_CONTACT.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MessageCircle
                    className="w-5 h-5 text-light-secondary shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-label text-sm font-bold text-light-on-surface">
                      {lang === 'ar' ? 'واتساب' : 'WhatsApp'}
                    </p>
                    <a
                      href={ATELIER_CONTACT.whatsappHref}
                      dir="ltr"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-body text-base text-light-primary hover:underline tabular-nums"
                    >
                      {ATELIER_CONTACT.whatsappDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Camera
                    className="w-5 h-5 text-light-secondary shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-label text-sm font-bold text-light-on-surface">
                      {lang === 'ar' ? 'إنستغرام' : 'Instagram'}
                    </p>
                    <a
                      href={ATELIER_CONTACT.instagramHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-body text-base text-light-primary hover:underline"
                    >
                      {ATELIER_CONTACT.instagramHandle}
                    </a>
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <a
                  href={ATELIER_CONTACT.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 bg-light-primary text-light-on-primary font-label text-sm font-bold px-4 py-2.5 rounded-sm hover:bg-light-primary-container transition-colors"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>{lang === 'ar' ? 'مراسلة واتساب' : 'WhatsApp'}</span>
                </a>
                <a
                  href={ATELIER_CONTACT.phoneHref}
                  className="flex-1 inline-flex items-center justify-center gap-2 border border-light-primary text-light-primary font-label text-sm font-bold px-4 py-2.5 rounded-sm hover:bg-light-surface-container transition-colors"
                >
                  <Phone className="w-4 h-4" aria-hidden="true" />
                  <span>{lang === 'ar' ? 'اتصال مباشر' : 'Appeler'}</span>
                </a>
              </div>
            </div>

            {/* Interactive Ouled Yaich Location Card */}
            <div className="bg-light-surface-container border border-light-outline-variant rounded-md overflow-hidden">
              <div className="relative h-44 bg-light-surface-container-low border-b border-light-outline-variant flex items-center justify-center p-6">
                <svg
                  className="absolute inset-0 w-full h-full text-light-outline-variant/50 pointer-events-none"
                  viewBox="0 0 400 180"
                  fill="none"
                  aria-hidden="true"
                >
                  <path d="M0 50 Q 120 35, 210 75 T 400 60" stroke="currentColor" strokeWidth="1.2" />
                  <path d="M0 120 Q 150 140, 260 100 T 400 130" stroke="currentColor" strokeWidth="1.2" />
                  <path d="M90 0 L 130 180 M 280 0 L 245 180" stroke="currentColor" strokeWidth="1" strokeDasharray="4 4" />
                  <circle cx="200" cy="88" r="28" stroke="#89744E" strokeWidth="1" strokeDasharray="3 3" />
                </svg>
                <div className="relative z-10 flex flex-col items-center gap-2 text-center">
                  <div className="w-10 h-10 rounded-sm bg-light-primary text-light-on-primary flex items-center justify-center">
                    <MapPin className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <span className="font-title text-sm font-bold text-light-on-surface">
                    {lang === 'ar'
                      ? 'أولاد يعيش · البليدة'
                      : 'Ouled Yaich · Blida'}
                  </span>
                </div>
              </div>

              <div className="p-5 flex flex-col gap-3">
                <p className="font-body text-sm text-light-on-surface-variant leading-relaxed">
                  {lang === 'ar'
                    ? 'أولاد يعيش، البليدة، الجزائر — يتم إرسال الموقع الدقيق عند تأكيد الموعد.'
                    : 'Ouled Yaich, Blida, Algérie — Position exacte envoyée lors de la prise de rendez-vous.'}
                </p>
                <a
                  href={ATELIER_CONTACT.mapsHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 font-label text-sm font-bold text-light-primary hover:text-light-secondary transition-colors w-fit"
                >
                  <span>
                    {lang === 'ar'
                      ? 'عرض المنطقة على خرائط غوغل'
                      : 'Ouvrir le secteur sur Google Maps'}
                  </span>
                  <ExternalLink className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Appointment & Contact Form */}
          <div className="lg:col-span-7 bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-6 sm:p-8">
            <h2 className="font-headline text-2xl lg:text-3xl font-semibold text-light-on-surface mb-1">
              {lang === 'ar'
                ? 'طلب موعد أو إرسال رسالة'
                : 'Demander un rendez-vous ou envoyer un message'}
            </h2>
            <p className="font-body text-sm text-light-on-surface-variant mb-6">
              {lang === 'ar'
                ? 'يرجى تحديد الغرض من الزيارة أو الاستفسار وسنرد عليك لتأكيد الموعد.'
                : 'Précisez l’objet de votre visite ou demande et nous vous confirmerons le créneau.'}
            </p>

            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-sm font-bold text-light-on-surface">
                    {lang === 'ar' ? 'الاسم الكامل' : 'Nom complet'}
                  </span>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className={inputClass}
                  />
                </label>

                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-sm font-bold text-light-on-surface">
                    {lang === 'ar' ? 'رقم الهاتف / واتساب' : 'Téléphone / WhatsApp'}
                  </span>
                  <input
                    type="tel"
                    dir="ltr"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+213"
                    className={inputClass}
                  />
                </label>
              </div>

              <label className="flex flex-col gap-1.5">
                <span className="font-label text-sm font-bold text-light-on-surface">
                  {lang === 'ar'
                    ? 'موضوع الرسالة / طلب الموعد'
                    : 'Objet du message / rendez-vous'}
                </span>
                <input
                  type="text"
                  required
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder={
                    lang === 'ar'
                      ? 'مثال: طلب موعد لعرض موديل جديد (20 قطعة)'
                      : 'Ex: Demande de rendez-vous pour nouveau modèle (20 pièces)'
                  }
                  className={inputClass}
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="font-label text-sm font-bold text-light-on-surface">
                  {lang === 'ar' ? 'الرسالة' : 'Message'}
                </span>
                <textarea
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className={inputClass}
                />
              </label>

              {errorMsg && (
                <div
                  role="alert"
                  className="bg-light-error-container border border-light-error/30 rounded-sm p-4 text-sm font-body text-light-on-error-container"
                >
                  {errorMsg}
                </div>
              )}

              <button
                type="submit"
                className="self-start inline-flex items-center justify-center bg-light-primary text-light-on-primary font-label text-sm font-bold px-8 py-3.5 rounded-sm hover:bg-light-primary-container transition-colors"
              >
                {lang === 'ar' ? 'إرسال الرسالة' : 'Envoyer le message'}
              </button>

              {submitted && (
                <div
                  role="status"
                  className="bg-light-surface-container border border-light-outline-variant rounded-sm p-4 flex items-start gap-3"
                >
                  <CheckCircle2
                    className="w-5 h-5 text-light-secondary shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div className="flex flex-col gap-1">
                    <p className="font-body text-base text-light-on-surface">
                      {lang === 'ar'
                        ? 'شكراً لتواصلك معنا. سنقوم بالرد عليك لتأكيد الموعد في أقرب وقت.'
                        : 'Merci pour votre message. Nous vous contacterons prochainement pour confirmer votre rendez-vous.'}
                    </p>
                    <p className="font-mono text-xs text-light-secondary">
                      {submitted.id}
                    </p>
                  </div>
                </div>
              )}
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
