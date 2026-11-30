import React, { useState } from 'react';
import { ShieldCheck, Award, FileCheck, CheckCircle2, ChevronDown, ChevronUp, ExternalLink, Building2 } from 'lucide-react';
import { Language } from '../types';
import { VERIFIED_SUPPLIERS } from '../data/suppliers';
import { TRANSLATIONS } from '../data/i18n';

interface SuppliersSectionProps {
  lang: Language;
}

export const SuppliersSection: React.FC<SuppliersSectionProps> = ({ lang }) => {
  const t = (key: string) => TRANSLATIONS[lang][key] || key;
  const [expandedSupplierId, setExpandedSupplierId] = useState<string | null>(VERIFIED_SUPPLIERS[0].id);

  const toggleExpand = (id: string) => {
    setExpandedSupplierId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="suppliers-section" className="py-14 lg:py-20 bg-slate-50/58 backdrop-blur-[5px] border-b border-slate-200/80 transition-colors duration-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Header */}
        <div className="max-w-2xl space-y-2">
          <h2 className="font-editorial text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight [text-wrap:balance]">
            {t('suppliers.title')}
          </h2>
          <p className="text-sm sm:text-base text-slate-600">
            {t('suppliers.subtitle')}
          </p>
        </div>

        {/* Verified Suppliers Directory */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
              <Building2 className="w-4 h-4 text-sky-600" />
              <span>{t('suppliers.audited')}</span>
            </h3>
            <span className="text-xs text-slate-500 font-mono">5</span>
          </div>

          <div className="space-y-3">
            {VERIFIED_SUPPLIERS.map((supplier) => {
              const isExpanded = expandedSupplierId === supplier.id;

              return (
                <div
                  key={supplier.id}
                  className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-xs transition-colors"
                >
                  {/* Summary Bar */}
                  <div
                    onClick={() => toggleExpand(supplier.id)}
                    className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 cursor-pointer hover:bg-slate-50/80 transition-colors"
                  >
                    <div className="flex items-start sm:items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-sky-50 text-sky-700 flex items-center justify-center shrink-0">
                        <FileCheck className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <h4 className="text-sm font-bold text-slate-900">
                            {supplier.name}
                          </h4>
                          <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                            Verificat
                          </span>
                        </div>
                        <div className="text-xs text-slate-500 mt-0.5 flex flex-wrap items-center gap-2">
                          <span>{supplier.region}</span>
                          <span aria-hidden="true">·</span>
                          <span className="font-mono">{supplier.countryName[lang]}</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between sm:justify-end gap-4 shrink-0">
                      <div className="text-left sm:text-right text-xs">
                        <span className="text-[10px] text-slate-400 block">Darrera auditoria</span>
                        <span className="font-mono text-slate-700 font-medium">
                          {supplier.verificationDate}
                        </span>
                      </div>
                      <div className="p-1 rounded text-slate-400 hover:text-slate-700">
                        {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                      </div>
                    </div>
                  </div>

                  {/* Expanded Audit Card Details */}
                  {isExpanded && (
                    <div className="px-5 pb-5 pt-2 border-t border-slate-100 bg-slate-50/50 space-y-4 text-xs animate-in fade-in duration-150">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                          <span className="font-bold text-slate-700 block">
                            Especialitat i Ofici:
                          </span>
                          <p className="text-slate-600 leading-relaxed">
                            {supplier.specialty[lang]}
                          </p>
                          <div className="pt-1 text-[11px] text-slate-500 font-mono">
                            Registre Oficial: {supplier.registrationNumber}
                          </div>
                          <div className="text-[11px] text-slate-500">
                            Responsable: <strong>{supplier.representative}</strong>
                          </div>
                        </div>

                        <div className="space-y-2">
                          <span className="font-bold text-slate-700 block">
                            Certificacions Homologades:
                          </span>
                          <div className="flex flex-wrap gap-1.5">
                            {supplier.certifications.map((cert, cIdx) => (
                              <span
                                key={cIdx}
                                className="px-2 py-1 rounded bg-white text-slate-800 border border-slate-200 text-[11px] flex items-center gap-1 shadow-2xs"
                              >
                                <Award className="w-3 h-3 text-amber-500" />
                                {cert}
                              </span>
                            ))}
                          </div>
                          <div className="pt-2 text-[11px] text-slate-500 italic leading-relaxed bg-white p-2.5 rounded border border-slate-200">
                            "{supplier.auditNotes[lang]}"
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
