import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Send, X, Sparkles, Loader2, MessageSquare } from 'lucide-react';
import { Language } from '../types';
import { TRANSLATIONS } from '../data/i18n';

interface MateAssistantProps {
  lang: Language;
  isOpen: boolean;
  onToggleOpen: (open: boolean) => void;
}

interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}

export const MateAssistant: React.FC<MateAssistantProps> = ({
  lang,
  isOpen,
  onToggleOpen,
}) => {
  const t = (key: string) => TRANSLATIONS[lang][key] || key;

  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const scrollEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollEndRef.current) {
      scrollEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isLoading, isOpen]);

  const sendMessage = async (textToSend?: string) => {
    const query = (textToSend ?? input).trim();
    if (!query || isLoading) return;

    setErrorMsg(null);
    const updatedHistory: ChatMessage[] = [...messages, { role: 'user', text: query }];
    setMessages(updatedHistory);
    if (!textToSend) setInput('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: query,
          history: messages,
          lang,
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || `Error ${response.status}`);
      }

      setMessages((prev) => [...prev, { role: 'model', text: data.reply }]);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Error de connexió amb la IA.';
      setErrorMsg(msg);
    } finally {
      setIsLoading(false);
    }
  };

  const quickPrompts = [
    t('assistant.q1'),
    t('assistant.q2'),
    t('assistant.q3'),
    t('assistant.q4'),
  ];

  return (
    <div className="fixed bottom-3 right-3 sm:bottom-5 sm:right-5 z-45 flex flex-col items-end max-w-[calc(100vw-1.5rem)]">
      {/* Expanded Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="mb-3 w-[calc(100vw-1.5rem)] sm:w-[390px] h-[440px] sm:h-[480px] max-h-[75vh] bg-white rounded-2xl shadow-2xl border border-slate-200 flex flex-col overflow-hidden"
          >
            {/* Assistant Header */}
            <div className="px-4 py-3 bg-slate-900 text-white flex items-center justify-between shrink-0 border-b-2 flag-accent-border">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-full bg-white p-0.5 flex items-center justify-center shrink-0 shadow-xs">
                  <img
                    src="/assets/aistudio/Tierra_Mate_con_Flecha_Ascendente_014f4ffe.png"
                    alt="Matemon IA"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-contain"
                  />
                </div>
                <div>
                  <h3 className="text-xs font-bold tracking-wide flex items-center gap-1">
                    <span>{t('assistant.title')}</span>
                    <Sparkles className="w-3 h-3 text-amber-300" />
                  </h3>
                  <span className="text-[11px] text-sky-100 block">
                    {t('assistant.subtitle')}
                  </span>
                </div>
              </div>

              <button
                onClick={() => onToggleOpen(false)}
                aria-label="Close assistant"
                className="p-1.5 text-sky-100 hover:text-white hover:bg-white/10 rounded-lg transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Messages Area */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-slate-50/70 text-xs">
              {/* Welcome Message */}
              <div className="flex items-start gap-2">
                <div className="w-7 h-7 rounded-full bg-white border border-slate-200 p-0.5 shrink-0">
                  <img
                    src="/assets/aistudio/Tierra_Mate_con_Flecha_Ascendente_014f4ffe.png"
                    alt=""
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-contain"
                  />
                </div>
                <div className="bg-white border border-slate-200 text-slate-700 rounded-2xl rounded-tl-xs px-3.5 py-2.5 shadow-2xs leading-relaxed">
                  {t('assistant.welcome')}
                </div>
              </div>

              {/* Quick Suggestions when chat starts */}
              {messages.length === 0 && (
                <div className="pt-1 flex flex-wrap gap-1.5 pl-9">
                  {quickPrompts.map((q, idx) => (
                    <button
                      key={idx}
                      onClick={() => sendMessage(q)}
                      className="text-left px-2.5 py-1.5 rounded-lg bg-sky-50 hover:bg-sky-100 text-sky-900 border border-sky-200 text-[11px] font-medium transition-colors cursor-pointer"
                    >
                      {q}
                    </button>
                  ))}
                </div>
              )}

              {/* Conversation History */}
              {messages.map((msg, idx) => (
                <div
                  key={idx}
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'items-start gap-2'}`}
                >
                  {msg.role === 'model' && (
                    <div className="w-7 h-7 rounded-full bg-white border border-slate-200 p-0.5 shrink-0">
                      <img
                        src="/assets/aistudio/Tierra_Mate_con_Flecha_Ascendente_014f4ffe.png"
                        alt=""
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-contain"
                      />
                    </div>
                  )}
                  <div
                    className={`max-w-[82%] px-3.5 py-2.5 rounded-2xl leading-relaxed whitespace-pre-line ${
                      msg.role === 'user'
                        ? 'bg-slate-900 text-white rounded-tr-xs'
                        : 'bg-white border border-slate-200 text-slate-700 rounded-tl-xs shadow-2xs'
                    }`}
                  >
                    {msg.text}
                  </div>
                </div>
              ))}

              {/* Loading Indicator */}
              {isLoading && (
                <div className="flex items-center gap-2 text-slate-500 pl-9">
                  <Loader2 className="w-3.5 h-3.5 animate-spin text-sky-600" />
                  <span>{t('assistant.thinking')}</span>
                </div>
              )}

              {/* Error State */}
              {errorMsg && (
                <div className="p-2.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-[11px]">
                  {errorMsg}
                </div>
              )}

              <div ref={scrollEndRef} />
            </div>

            {/* Input Form */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                sendMessage();
              }}
              className="p-3 bg-white border-t border-slate-200 flex items-center gap-2 shrink-0"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={t('assistant.placeholder')}
                className="flex-1 px-3 py-2 text-xs rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-sky-500 bg-slate-50 text-slate-900"
              />
              <button
                type="submit"
                disabled={!input.trim() || isLoading}
                aria-label={t('assistant.send')}
                className="p-2 rounded-xl flag-accent-btn disabled:opacity-40 cursor-pointer shrink-0"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Side Floating Launcher ("Com puc ajudar-te?" localized) */}
      <motion.button
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.96 }}
        transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
        onClick={() => onToggleOpen(!isOpen)}
        className="group flex items-center gap-2 pl-3 pr-1.5 sm:pl-3.5 sm:pr-2 py-1.5 sm:py-2 rounded-full bg-white/95 backdrop-blur-md hover:bg-white border border-slate-200 shadow-xl cursor-pointer max-w-[calc(100vw-1.5rem)]"
      >
        <div className="flex items-center gap-1.5 text-xs font-bold text-slate-800 whitespace-nowrap">
          <MessageSquare className="w-3.5 h-3.5 flag-accent-text shrink-0" />
          <span className="truncate max-w-[190px] sm:max-w-none">{t('assistant.bubble')}</span>
        </div>

        <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-gradient-to-br from-sky-100 to-amber-50 border border-sky-200 p-0.5 flex items-center justify-center shrink-0 shadow-xs">
          <img
            src="/assets/aistudio/Tierra_Mate_con_Flecha_Ascendente_014f4ffe.png"
            alt="Matemon IA"
            referrerPolicy="no-referrer"
            className="w-full h-full object-contain group-hover:scale-105 transition-transform"
          />
        </div>
      </motion.button>
    </div>
  );
};
