import React, { useState } from 'react';
import {
  Mail,
  FileText,
  Send,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Phone,
  Building2,
} from 'lucide-react';
import { Language } from '../types';
import { TRANSLATIONS } from '../data/i18n';
import { FORMSPREE_ENDPOINT } from '../version';

interface ContactQuoteSectionProps {
  lang: Language;
}

export const ContactQuoteSection: React.FC<ContactQuoteSectionProps> = ({ lang }) => {
  const t = (key: string) => TRANSLATIONS[lang][key] || key;

  // Contact Form State
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactPhone, setContactPhone] = useState('');
  const [contactSubject, setContactSubject] = useState('');
  const [contactMessage, setContactMessage] = useState('');
  const [contactSubmitting, setContactSubmitting] = useState(false);
  const [contactStatus, setContactStatus] = useState<'idle' | 'success' | 'error'>('idle');

  // Quote Request Form State
  const [quoteName, setQuoteName] = useState('');
  const [quoteEmail, setQuoteEmail] = useState('');
  const [quoteType, setQuoteType] = useState('custom3d');
  const [quoteQty, setQuoteQty] = useState('10');
  const [quoteCountry, setQuoteCountry] = useState('AR');
  const [quoteDetails, setQuoteDetails] = useState('');
  const [quoteSubmitting, setQuoteSubmitting] = useState(false);
  const [quoteStatus, setQuoteStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactName.trim() || !contactEmail.trim() || !contactMessage.trim() || contactSubmitting) {
      return;
    }

    setContactSubmitting(true);
    setContactStatus('idle');

    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          _subject: `[Matemon.cat · Contacte] ${contactSubject.trim() || contactName.trim()}`,
          form_type: 'contact',
          name: contactName.trim(),
          email: contactEmail.trim(),
          phone: contactPhone.trim() || 'No indicat',
          subject: contactSubject.trim() || 'Consulta general',
          message: contactMessage.trim(),
          language: lang,
        }),
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      setContactName('');
      setContactEmail('');
      setContactPhone('');
      setContactSubject('');
      setContactMessage('');
      setContactStatus('success');
    } catch {
      setContactStatus('error');
    } finally {
      setContactSubmitting(false);
    }
  };

  const handleQuoteSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!quoteName.trim() || !quoteEmail.trim() || !quoteDetails.trim() || quoteSubmitting) {
      return;
    }

    setQuoteSubmitting(true);
    setQuoteStatus('idle');

    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          _subject: `[Matemon.cat · Pressupost] ${quoteName.trim()} (${quoteQty} u.)`,
          form_type: 'quote_request',
          name_or_company: quoteName.trim(),
          email: quoteEmail.trim(),
          quote_type: t(`quote.type.${quoteType}`),
          estimated_quantity: quoteQty,
          preferred_origin: quoteCountry,
          details: quoteDetails.trim(),
          language: lang,
        }),
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      setQuoteName('');
      setQuoteEmail('');
      setQuoteQty('10');
      setQuoteDetails('');
      setQuoteStatus('success');
    } catch {
      setQuoteStatus('error');
    } finally {
      setQuoteSubmitting(false);
    }
  };

  return (
    <section
      id="contact-quote-section"
      className="py-14 lg:py-22 bg-white/64 backdrop-blur-[5px] border-b border-slate-200/80 transition-colors duration-700"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Section Header */}
        <div className="max-w-3xl space-y-2.5">
          <div className="text-xs font-semibold uppercase tracking-wider flex items-center gap-1.5 flag-accent-text">
            <Mail className="w-4 h-4 shrink-0" />
            <span>{t('cq.badge')}</span>
          </div>
          <h2 className="font-editorial text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight [text-wrap:balance]">
            {t('cq.title')}
          </h2>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            {t('cq.subtitle')}
          </p>
        </div>

        {/* Two Side-by-Side Formspree Forms */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          {/* Card 1: Direct Contact Form */}
          <form
            id="contact-section"
            action={FORMSPREE_ENDPOINT}
            method="POST"
            onSubmit={handleContactSubmit}
            className="p-6 sm:p-8 rounded-2xl bg-white/95 border border-slate-200 shadow-sm flex flex-col justify-between space-y-5"
          >
            <div className="space-y-4">
              <div className="flex items-start gap-3 pb-4 border-b border-slate-100">
                <div className="w-10 h-10 rounded-xl flag-accent-btn flex items-center justify-center shrink-0 shadow-xs">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-900">{t('contact.cardTitle')}</h3>
                  <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">
                    {t('contact.cardDesc')}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    {t('contact.nameLabel')} *
                  </label>
                  <input
                    type="text"
                    name="name"
                    required
                    maxLength={80}
                    value={contactName}
                    onChange={(e) => setContactName(e.target.value)}
                    placeholder={t('contact.namePlaceholder')}
                    className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-300 bg-slate-50/70 text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    {t('contact.emailLabel')} *
                  </label>
                  <input
                    type="email"
                    name="email"
                    required
                    value={contactEmail}
                    onChange={(e) => setContactEmail(e.target.value)}
                    placeholder={t('contact.emailPlaceholder')}
                    className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-300 bg-slate-50/70 text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5 flex items-center gap-1">
                    <Phone className="w-3 h-3 text-slate-400" />
                    <span>{t('contact.phoneLabel')}</span>
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    maxLength={30}
                    value={contactPhone}
                    onChange={(e) => setContactPhone(e.target.value)}
                    placeholder={t('contact.phonePlaceholder')}
                    className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-300 bg-slate-50/70 text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    {t('contact.subjectLabel')}
                  </label>
                  <input
                    type="text"
                    name="subject"
                    maxLength={100}
                    value={contactSubject}
                    onChange={(e) => setContactSubject(e.target.value)}
                    placeholder={t('contact.subjectPlaceholder')}
                    className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-300 bg-slate-50/70 text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  {t('contact.messageLabel')} *
                </label>
                <textarea
                  name="message"
                  required
                  rows={4}
                  maxLength={1200}
                  value={contactMessage}
                  onChange={(e) => setContactMessage(e.target.value)}
                  placeholder={t('contact.messagePlaceholder')}
                  className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-300 bg-slate-50/70 text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500 resize-y"
                />
              </div>

              {contactStatus === 'success' && (
                <div
                  role="status"
                  className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-medium flex items-center gap-2"
                >
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>{t('contact.successMsg')}</span>
                </div>
              )}

              {contactStatus === 'error' && (
                <div
                  role="alert"
                  className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs font-medium flex items-center gap-2"
                >
                  <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
                  <span>{t('contact.errorMsg')}</span>
                </div>
              )}
            </div>

            <button
              type="submit"
              disabled={
                contactSubmitting ||
                !contactName.trim() ||
                !contactEmail.trim() ||
                !contactMessage.trim()
              }
              className="w-full px-6 py-3 text-xs font-semibold rounded-xl flag-accent-btn disabled:opacity-50 inline-flex items-center justify-center gap-2 shadow-sm cursor-pointer"
            >
              {contactSubmitting ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Send className="w-4 h-4" />
              )}
              <span>{contactSubmitting ? t('contact.sendingBtn') : t('contact.submitBtn')}</span>
            </button>
          </form>

          {/* Card 2: Quote Request Form (Sol·licitud de Pressupost) */}
          <form
            id="quote-section"
            action={FORMSPREE_ENDPOINT}
            method="POST"
            onSubmit={handleQuoteSubmit}
            className="p-6 sm:p-8 rounded-2xl bg-white/95 border border-slate-200 shadow-sm flex flex-col justify-between space-y-5"
          >
            <div className="space-y-4">
              <div className="flex items-start gap-3 pb-4 border-b border-slate-100">
                <div className="w-10 h-10 rounded-xl bg-amber-500 text-slate-950 flex items-center justify-center shrink-0 shadow-xs">
                  <FileText className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-900">{t('quote.cardTitle')}</h3>
                  <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">
                    {t('quote.cardDesc')}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5 flex items-center gap-1">
                    <Building2 className="w-3 h-3 text-slate-400" />
                    <span>{t('quote.nameLabel')} *</span>
                  </label>
                  <input
                    type="text"
                    name="name_or_company"
                    required
                    maxLength={80}
                    value={quoteName}
                    onChange={(e) => setQuoteName(e.target.value)}
                    placeholder={t('quote.namePlaceholder')}
                    className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-300 bg-slate-50/70 text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    {t('quote.emailLabel')} *
                  </label>
                  <input
                    type="email"
                    name="email"
                    required
                    value={quoteEmail}
                    onChange={(e) => setQuoteEmail(e.target.value)}
                    placeholder={t('quote.emailPlaceholder')}
                    className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-300 bg-slate-50/70 text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  {t('quote.typeLabel')}
                </label>
                <select
                  name="quote_type"
                  value={quoteType}
                  onChange={(e) => setQuoteType(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-300 bg-slate-50/70 text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500"
                >
                  <option value="custom3d">{t('quote.type.custom3d')}</option>
                  <option value="wholesale">{t('quote.type.wholesale')}</option>
                  <option value="corporate">{t('quote.type.corporate')}</option>
                  <option value="financing">{t('quote.type.financing')}</option>
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    {t('quote.qtyLabel')}
                  </label>
                  <input
                    type="number"
                    name="estimated_quantity"
                    min={1}
                    max={10000}
                    value={quoteQty}
                    onChange={(e) => setQuoteQty(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-300 bg-slate-50/70 text-slate-900 font-mono focus:outline-none focus:ring-2 focus:ring-sky-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    {t('quote.countryLabel')}
                  </label>
                  <select
                    name="preferred_origin"
                    value={quoteCountry}
                    onChange={(e) => setQuoteCountry(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-300 bg-slate-50/70 text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500"
                  >
                    <option value="AR">Argentina</option>
                    <option value="UY">Uruguay</option>
                    <option value="BR">Brasil</option>
                    <option value="PY">Paraguay</option>
                    <option value="MIX">{t('quote.country.mix')}</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  {t('quote.detailsLabel')} *
                </label>
                <textarea
                  name="details"
                  required
                  rows={3}
                  maxLength={1200}
                  value={quoteDetails}
                  onChange={(e) => setQuoteDetails(e.target.value)}
                  placeholder={t('quote.detailsPlaceholder')}
                  className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-300 bg-slate-50/70 text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500 resize-y"
                />
              </div>

              {quoteStatus === 'success' && (
                <div
                  role="status"
                  className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-medium flex items-center gap-2"
                >
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>{t('quote.successMsg')}</span>
                </div>
              )}

              {quoteStatus === 'error' && (
                <div
                  role="alert"
                  className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs font-medium flex items-center gap-2"
                >
                  <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
                  <span>{t('quote.errorMsg')}</span>
                </div>
              )}
            </div>

            <button
              type="submit"
              disabled={
                quoteSubmitting ||
                !quoteName.trim() ||
                !quoteEmail.trim() ||
                !quoteDetails.trim()
              }
              className="w-full px-6 py-3 text-xs font-semibold rounded-xl bg-slate-900 hover:bg-slate-800 text-white disabled:opacity-50 inline-flex items-center justify-center gap-2 shadow-sm cursor-pointer transition-colors"
            >
              {quoteSubmitting ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <FileText className="w-4 h-4 text-amber-400" />
              )}
              <span>{quoteSubmitting ? t('quote.sendingBtn') : t('quote.submitBtn')}</span>
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};
