import React, { useState, useEffect } from 'react';
import { MessageSquarePlus, Send, CheckCircle2, MessageCircle, AlertCircle } from 'lucide-react';
import { Language } from '../types';
import { TRANSLATIONS } from '../data/i18n';
import { FORMSPREE_ENDPOINT } from '../version';

interface SuggestionsSectionProps {
  lang: Language;
}

interface SuggestionItem {
  id: string;
  name: string;
  topic: string;
  message: string;
  createdAt: string;
}

export const SuggestionsSection: React.FC<SuggestionsSectionProps> = ({ lang }) => {
  const t = (key: string) => TRANSLATIONS[lang][key] || key;

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('suggestion');
  const [message, setMessage] = useState('');

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [recentList, setRecentList] = useState<SuggestionItem[]>([]);

  useEffect(() => {
    fetch('/api/suggestions')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data?.suggestions && Array.isArray(data.suggestions)) {
          setRecentList(data.suggestions);
        }
      })
      .catch(() => {
        // Silent graceful fallback
      });
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !message.trim() || isSubmitting) return;

    setIsSubmitting(true);
    setSubmitStatus('idle');

    const payload = {
      name: name.trim(),
      email: email.trim(),
      topic,
      message: message.trim(),
    };

    try {
      const formspreeRes = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          _subject: `[Matemon.cat · Suggeriment] ${payload.name}`,
          form_type: 'suggestion',
          ...payload,
          language: lang,
        }),
      });

      if (!formspreeRes.ok) {
        throw new Error(`Formspree HTTP ${formspreeRes.status}`);
      }

      // Also persist to local demo community wall on a best-effort basis
      try {
        const localRes = await fetch('/api/suggestions', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });
        const localData = await localRes.json();
        if (localRes.ok && localData.suggestion) {
          setRecentList((prev) => [localData.suggestion, ...prev].slice(0, 6));
        }
      } catch {
        setRecentList((prev) => [
          {
            id: `sug-${Date.now()}`,
            name: payload.name,
            topic: payload.topic,
            message: payload.message,
            createdAt: new Date().toISOString(),
          },
          ...prev,
        ].slice(0, 6));
      }

      setName('');
      setEmail('');
      setMessage('');
      setSubmitStatus('success');
    } catch {
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="suggestions-section"
      className="py-14 lg:py-22 bg-white/58 backdrop-blur-[5px] border-b border-slate-200/80 transition-colors duration-700"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left: Form */}
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-2.5">
              <div className="text-xs font-semibold uppercase tracking-wider flex items-center gap-1.5 flag-accent-text">
                <MessageSquarePlus className="w-4 h-4 shrink-0" />
                <span>{t('suggestions.badge')}</span>
              </div>
              <h2 className="font-editorial text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight [text-wrap:balance]">
                {t('suggestions.title')}
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                {t('suggestions.subtitle')}
              </p>
            </div>

            <form
              action={FORMSPREE_ENDPOINT}
              method="POST"
              onSubmit={handleSubmit}
              className="p-5 sm:p-7 rounded-2xl bg-white/95 border border-slate-200 shadow-sm space-y-4"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    {t('suggestions.nameLabel')} *
                  </label>
                  <input
                    type="text"
                    required
                    maxLength={60}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={t('suggestions.namePlaceholder')}
                    className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-300 bg-slate-50/70 text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    {t('suggestions.emailLabel')}
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={t('suggestions.emailPlaceholder')}
                    className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-300 bg-slate-50/70 text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  {t('suggestions.topicLabel')}
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {[
                    { id: 'suggestion', label: t('suggestions.topic.suggestion') },
                    { id: 'product', label: t('suggestions.topic.product') },
                    { id: 'country', label: t('suggestions.topic.country') },
                    { id: 'praise', label: t('suggestions.topic.praise') },
                  ].map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setTopic(item.id)}
                      className={`px-3 py-2 text-xs rounded-lg border text-left sm:text-center font-medium cursor-pointer ${
                        topic === item.id
                          ? 'flag-accent-btn border-transparent shadow-xs font-semibold'
                          : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  {t('suggestions.messageLabel')} *
                </label>
                <textarea
                  required
                  rows={4}
                  maxLength={600}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={t('suggestions.messagePlaceholder')}
                  className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-300 bg-slate-50/70 text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500 resize-y"
                />
              </div>

              {submitStatus === 'success' && (
                <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>{t('suggestions.successMsg')}</span>
                </div>
              )}

              {submitStatus === 'error' && (
                <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
                  <span>{t('suggestions.errorMsg')}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={isSubmitting || !name.trim() || !message.trim()}
                className="w-full sm:w-auto px-6 py-3 text-xs font-semibold rounded-xl flag-accent-btn disabled:opacity-50 inline-flex items-center justify-center gap-2 shadow-sm cursor-pointer"
              >
                <Send className="w-4 h-4" />
                <span>{isSubmitting ? t('suggestions.sendingBtn') : t('suggestions.submitBtn')}</span>
              </button>
            </form>
          </div>

          {/* Right: Recent Community Suggestions Wall */}
          <div className="lg:col-span-5 space-y-4">
            <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
              <MessageCircle className="w-4 h-4 flag-accent-text shrink-0" />
              <span>{t('suggestions.recentTitle')}</span>
            </h3>

            <div className="space-y-3">
              {recentList.length === 0 ? (
                <div className="p-5 rounded-xl bg-white/85 border border-slate-200 text-xs text-slate-500">
                  {t('suggestions.emptyRecent')}
                </div>
              ) : (
                recentList.map((item) => (
                  <div
                    key={item.id}
                    className="p-4 rounded-xl bg-white/92 border border-slate-200/90 shadow-2xs space-y-1.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold text-slate-900">{item.name}</span>
                      <span className="text-[11px] font-medium flag-accent-text">
                        {t(`suggestions.topic.${item.topic}`) || item.topic}
                      </span>
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed">{item.message}</p>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
