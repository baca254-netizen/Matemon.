import React from 'react';
import { CheckCircle2, Package, Truck, Download, ArrowRight, Sun, MapPin } from 'lucide-react';
import { Currency, Language, CartItem } from '../types';
import { formatPrice, TRANSLATIONS } from '../data/i18n';

interface OrderSuccessModalProps {
  isOpen: boolean;
  onClose: () => void;
  orderId: string;
  items: CartItem[];
  totalEur: number;
  financingMonths: number;
  customerData: {
    name: string;
    email: string;
    address: string;
    city: string;
    country: string;
  };
  currency: Currency;
  lang: Language;
}

export const OrderSuccessModal: React.FC<OrderSuccessModalProps> = ({
  isOpen,
  onClose,
  orderId,
  items,
  totalEur,
  financingMonths,
  customerData,
  currency,
  lang,
}) => {
  if (!isOpen) return null;

  const t = (key: string) => TRANSLATIONS[lang][key] || key;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto bg-slate-950/75 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="relative w-full max-w-xl bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden my-auto max-h-[92vh] flex flex-col">
        {/* Celebration Header */}
        <div className="bg-gradient-to-r from-sky-600 via-sky-500 to-sky-700 text-white p-6 text-center space-y-2 relative">
          <div className="w-14 h-14 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center mx-auto border border-white/20">
            <CheckCircle2 className="w-8 h-8 text-white" />
          </div>
          <h3 className="font-editorial text-2xl font-bold tracking-tight">
            {t('success.title')}
          </h3>
          <p className="text-xs text-sky-100 max-w-md mx-auto">
            {t('success.subtitle')}
          </p>
        </div>

        {/* Receipt & Details */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1 text-sm text-slate-700">
          {/* Order reference banner */}
          <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 flex items-center justify-between">
            <div>
              <span className="text-[11px] text-slate-500 block">{t('success.orderId')}</span>
              <span className="font-mono text-base font-bold text-slate-900">{orderId}</span>
            </div>
            <div className="text-right">
              <span className="text-[11px] text-slate-500 block">Estat:</span>
              <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                Pagament acceptat
              </span>
            </div>
          </div>

          {/* Delivery & Logistics info */}
          <div className="p-4 rounded-xl bg-sky-50/60 border border-sky-100 space-y-2">
            <div className="flex items-center gap-2 text-xs font-bold text-sky-900">
              <Truck className="w-4 h-4 text-sky-600" />
              <span>Despatx des del Hub Logístic de Barcelona (.cat)</span>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              Enviament a: <strong>{customerData.name}</strong>, {customerData.address}, {customerData.city} ({customerData.country}).
            </p>
            <p className="text-[11px] text-slate-500">
              {t('success.shippingNotice')} Hem enviat el justificant complet a <strong>{customerData.email}</strong>.
            </p>
          </div>

          {/* Summary of items */}
          <div className="space-y-3">
            <span className="text-xs font-bold text-slate-800 uppercase tracking-wider block">
              Resum de Peces Artesanals:
            </span>
            <div className="divide-y divide-slate-100 max-h-48 overflow-y-auto">
              {items.map((item, idx) => (
                <div key={idx} className="py-2.5 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <img
                      src={item.product.image}
                      alt={item.product.name[lang]}
                      referrerPolicy="no-referrer"
                      className="w-10 h-10 rounded object-cover border border-slate-200"
                    />
                    <div>
                      <h5 className="text-xs font-bold text-slate-900 line-clamp-1">
                        {item.quantity}x {item.product.name[lang]}
                      </h5>
                      {item.selectedExtras.length > 0 && (
                        <span className="text-[10px] text-slate-500 block">
                          +{item.selectedExtras.length} extres (inclou bombilla/gravat)
                        </span>
                      )}
                    </div>
                  </div>
                  <span className="font-mono text-xs font-bold text-slate-800">
                    {formatPrice(
                      (item.product.priceEur +
                        item.selectedExtras.reduce((s, e) => s + e.priceEur, 0)) *
                        item.quantity,
                      currency
                    )}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Financing plan note */}
          <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 flex items-center justify-between">
            <span className="text-xs text-slate-600">
              Modalitat de pagament:
            </span>
            <span className="text-xs font-bold text-slate-900">
              {financingMonths === 1
                ? 'Pagament Únic Complet'
                : `${financingMonths} quotes de ${formatPrice(
                    financingMonths === 3 ? totalEur / 3 : (totalEur * 1.035) / financingMonths,
                    currency
                  )}/mes`}
            </span>
          </div>
        </div>

        {/* Modal Action Footer */}
        <div className="p-4 border-t border-slate-200 bg-slate-50 flex items-center justify-between gap-4 shrink-0">
          <div className="flex items-center gap-1.5 text-xs text-slate-500">
            <Sun className="w-3.5 h-3.5 text-amber-500" />
            <span>Matemon.cat</span>
          </div>

          <button
            onClick={onClose}
            className="px-5 py-2.5 text-xs font-semibold text-white bg-slate-900 hover:bg-sky-700 active:scale-95 rounded-lg transition-all shadow-sm cursor-pointer whitespace-nowrap"
          >
            {t('success.backHome')}
          </button>
        </div>
      </div>
    </div>
  );
};
