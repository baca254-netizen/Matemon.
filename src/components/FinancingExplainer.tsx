import React, { useState } from 'react';
import { CreditCard, CheckCircle2, ShieldCheck, Zap, HelpCircle } from 'lucide-react';
import { Currency, Language } from '../types';
import { formatPrice, TRANSLATIONS } from '../data/i18n';

interface FinancingExplainerProps {
  lang: Language;
  currency: Currency;
}

export const FinancingExplainer: React.FC<FinancingExplainerProps> = ({ lang, currency }) => {
  const [testAmount, setTestAmount] = useState<number>(120);
  const t = (key: string) => TRANSLATIONS[lang][key] || key;

  const quota3 = testAmount / 3;
  const quota6 = (testAmount * 1.035) / 6;
  const quota12 = (testAmount * 1.065) / 12;

  const steps = [
    {
      num: '01',
      title: 'Afegeix els teus mates i extres',
      desc: 'Tria qualsevol peça artesanal, grava el teu nom a la virola o afegeix bombilles de taller.',
    },
    {
      num: '02',
      title: 'Selecciona pagar a terminis',
      desc: 'A la cistella de compra, tria "Pagar en 3 terminis sense interessos" o pla a 6/12 mesos.',
    },
    {
      num: '03',
      title: 'Aprovació immediata',
      desc: 'Només necessites el teu DNI/NIE o passaport i la targeta habitual. Respostes en 3 segons.',
    },
    {
      num: '04',
      title: 'Recepció a domicili',
      desc: 'T\'enviem el paquet des de Barcelona amb número de seguiment mentre tu pagues mes a mes.',
    },
  ];

  return (
    <section id="financing-section" className="py-14 lg:py-22 bg-white/58 backdrop-blur-[5px] border-b border-slate-200/80 transition-colors duration-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Title */}
        <div className="max-w-3xl space-y-3">
          <div className="text-xs font-semibold uppercase tracking-wider flex items-center gap-1.5 flag-accent-text">
            <CreditCard className="w-4 h-4 shrink-0" />
            <span>{t('nav.financing')}</span>
          </div>
          <h2 className="font-editorial text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight [text-wrap:balance]">
            {t('financing.sectionTitle')}
          </h2>
          <p className="text-base text-slate-600">
            {t('financing.sectionSubtitle')}
          </p>
        </div>

        {/* Interactive Financing Sandbox Simulator */}
        <div className="p-6 sm:p-8 rounded-2xl bg-slate-50 border border-slate-200/90 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 space-y-6">
            <div>
              <span className="text-xs uppercase tracking-wider font-semibold text-sky-800">
                Simulador Interactiu de Quotes
              </span>
              <h3 className="text-xl font-bold text-slate-900 mt-1">
                Calcula la teva quota mensual
              </h3>
              <p className="text-xs text-slate-500 mt-1">
                Ajusta l'import de la compra i comprova l'estalvi en 3 terminis sense comissions:
              </p>
            </div>

            {/* Range slider */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-700">Import de prova:</span>
                <span className="font-mono text-xl font-bold text-sky-800">
                  {formatPrice(testAmount, currency)}
                </span>
              </div>
              <input
                type="range"
                min="40"
                max="300"
                step="5"
                value={testAmount}
                onChange={(e) => setTestAmount(Number(e.target.value))}
                className="w-full accent-sky-600 h-2 bg-slate-200 rounded-lg cursor-pointer"
              />
              <div className="flex justify-between text-[11px] text-slate-400 font-mono">
                <span>40 €</span>
                <span>150 €</span>
                <span>300 €</span>
              </div>
            </div>

            <div className="p-3 bg-white rounded-xl border border-slate-200/80 flex items-center gap-3">
              <Zap className="w-5 h-5 text-amber-500 shrink-0" />
              <div className="text-xs text-slate-600">
                <strong>Pla 3 terminis (0% TAE):</strong> Sense interessos, sense comissions d'obertura ni costos d'estudi. Pagament 100% transparent.
              </div>
            </div>
          </div>

          {/* Results grid */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-3 gap-3">
            {/* 3 installments - 0% */}
            <div className="p-5 rounded-xl bg-white border-2 flag-accent-border shadow-sm relative space-y-3">
              <div className="absolute -top-3 left-4 flag-accent-btn text-[10px] font-bold px-2 py-0.5 rounded shadow-xs uppercase tracking-wider">
                Més Popular
              </div>
              <div>
                <span className="text-xs font-semibold text-slate-500 block">3 Terminis</span>
                <span className="font-mono text-2xl font-bold text-slate-900 block mt-1">
                  {formatPrice(quota3, currency)}
                </span>
                <span className="text-[10px] font-medium text-emerald-600">0% TAE · Sense interessos</span>
              </div>
              <div className="text-[11px] text-slate-500 pt-2 border-t border-slate-100">
                1r pagament avui, 2n en 30 dies, 3r en 60 dies.
              </div>
            </div>

            {/* 6 installments */}
            <div className="p-5 rounded-xl bg-white border border-slate-200 space-y-3">
              <div>
                <span className="text-xs font-semibold text-slate-500 block">6 Terminis</span>
                <span className="font-mono text-xl font-bold text-slate-800 block mt-1">
                  {formatPrice(quota6, currency)}
                </span>
                <span className="text-[10px] text-slate-500">Quotes molt reduïdes</span>
              </div>
              <div className="text-[11px] text-slate-500 pt-2 border-t border-slate-100">
                Flexibilitat durant mig any sense impactar el teu pressupost.
              </div>
            </div>

            {/* 12 installments */}
            <div className="p-5 rounded-xl bg-white border border-slate-200 space-y-3">
              <div>
                <span className="text-xs font-semibold text-slate-500 block">12 Terminis</span>
                <span className="font-mono text-xl font-bold text-slate-800 block mt-1 tabular-nums">
                  {formatPrice(quota12, currency)}
                </span>
                <span className="text-[10px] text-slate-500">Quotes mensuals còmodes</span>
              </div>
              <div className="text-[11px] text-slate-500 pt-2 border-t border-slate-100">
                12 mesos flexibles sense tràmits complexos.
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
