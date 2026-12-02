import React, { useState, useMemo } from 'react';
import { X, Check, ShieldCheck, Sparkles, Plus, Minus, CreditCard, ChevronRight, MapPin, Feather, Box } from 'lucide-react';
import { Currency, Language, Product, CartExtraSelection } from '../types';
import { ARTISANS } from '../data/artisans';
import { PRODUCT_EXTRAS } from '../data/extras';
import { formatPrice, TRANSLATIONS } from '../data/i18n';
import { CountryFlag } from './CountryFlag';

interface ProductDetailModalProps {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
  lang: Language;
  currency: Currency;
  onAddToCart: (product: Product, quantity: number, extras: CartExtraSelection[]) => void;
  onSelectArtisan: (artisanId: string) => void;
  onOpenStudio?: () => void;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  product,
  isOpen,
  onClose,
  lang,
  currency,
  onAddToCart,
  onSelectArtisan,
  onOpenStudio,
}) => {
  if (!isOpen || !product) return null;

  const t = (key: string) => TRANSLATIONS[lang][key] || key;

  const artisan = ARTISANS.find((a) => a.id === product.artisanId);
  const [quantity, setQuantity] = useState(1);
  const [selectedExtraIds, setSelectedExtraIds] = useState<string[]>([]);
  const [engravingText, setEngravingText] = useState('');
  const [selectedInstallments, setSelectedInstallments] = useState<number>(3); // default 3 installments 0% TAE

  // Calculate current total for this product + selected extras
  const extrasTotalEur = useMemo(() => {
    return selectedExtraIds.reduce((sum, extraId) => {
      const extra = PRODUCT_EXTRAS.find((e) => e.id === extraId);
      return sum + (extra ? extra.priceEur : 0);
    }, 0);
  }, [selectedExtraIds]);

  const unitTotalEur = product.priceEur + extrasTotalEur;
  const grandTotalEur = unitTotalEur * quantity;

  // Financing calculations
  const calculateQuota = (installments: number) => {
    if (installments === 1) return grandTotalEur;
    if (installments === 3) return grandTotalEur / 3;
    if (installments === 6) return (grandTotalEur * 1.035) / 6;
    if (installments === 12) return (grandTotalEur * 1.065) / 12;
    return grandTotalEur / installments;
  };

  const handleToggleExtra = (extraId: string) => {
    setSelectedExtraIds((prev) =>
      prev.includes(extraId) ? prev.filter((id) => id !== extraId) : [...prev, extraId]
    );
  };

  const handleAddAndProceed = () => {
    const configuredExtras: CartExtraSelection[] = selectedExtraIds.map((id) => {
      const extra = PRODUCT_EXTRAS.find((e) => e.id === id)!;
      return {
        extraId: id,
        name: extra.name[lang],
        priceEur: extra.priceEur,
        engravingText: extra.isEngraving ? engravingText.trim() : undefined,
      };
    });

    onAddToCart(product, quantity, configuredExtras);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto bg-slate-950/70 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="relative w-full max-w-4xl bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden my-auto max-h-[92vh] flex flex-col">
        {/* Modal Top Bar */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200 bg-slate-50/70 shrink-0">
          <div className="flex items-center gap-2">
            <CountryFlag country={product.originCountry} className="w-5 h-3.5 rounded-[2px] shrink-0" />
            <span className="text-xs uppercase tracking-wider font-semibold flag-accent-text">
              {product.category === 'mate' ? 'Mate d\'Autor' : product.category === 'accessory' ? 'Accessori Orfebre' : 'Yerba Mate'}
            </span>
            <span aria-hidden="true" className="text-slate-300">·</span>
            <span className="text-xs text-slate-500 font-mono">
              {product.originBadge[lang]}
            </span>
          </div>

          <button
            onClick={onClose}
            aria-label="Tancar finestra"
            className="p-1.5 text-slate-400 hover:text-slate-800 hover:bg-slate-200/60 rounded-lg transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body - Scrollable */}
        <div className="p-6 overflow-y-auto space-y-8 flex-1">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
            {/* Gallery Column */}
            <div className="md:col-span-5 space-y-4">
              <div className="relative rounded-xl overflow-hidden bg-slate-100 border border-slate-200 aspect-4/3">
                <img
                  src={product.image}
                  alt={product.name[lang]}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-xs px-2.5 py-1 rounded text-[11px] font-semibold text-slate-800 border border-slate-200 shadow-xs">
                  {product.originBadge[lang]}
                </div>
              </div>

              {/* Artisan provenance box */}
              {artisan && (
                <div className="p-4 rounded-xl bg-sky-50/60 border border-sky-100 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] uppercase tracking-wider font-semibold text-sky-800">
                      {t('modal.originTitle')}
                    </span>
                    <button
                      onClick={() => {
                        onClose();
                        onSelectArtisan(artisan.id);
                      }}
                      className="text-xs font-semibold text-sky-700 hover:text-sky-900 underline cursor-pointer"
                    >
                      Veure taller
                    </button>
                  </div>
                  <h4 className="text-sm font-bold text-slate-900">{artisan.name}</h4>
                  <p className="text-xs text-slate-600 line-clamp-3 leading-relaxed">
                    {artisan.story[lang]}
                  </p>
                  <div className="text-[11px] text-slate-500 pt-1 flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-sky-600" />
                    <span>{artisan.location}, {artisan.province} ({artisan.country})</span>
                  </div>
                </div>
              )}
            </div>

            {/* Product Details & Selection Column */}
            <div className="md:col-span-7 space-y-5">
              <div>
                <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
                  {product.name[lang]}
                </h2>
                <div className="mt-2 flex items-baseline gap-3">
                  <span className="font-mono text-2xl font-bold text-slate-900">
                    {formatPrice(unitTotalEur, currency)}
                  </span>
                  {extrasTotalEur > 0 && (
                    <span className="text-xs text-slate-500">
                      (Base {formatPrice(product.priceEur, currency)} + extres {formatPrice(extrasTotalEur, currency)})
                    </span>
                  )}
                </div>
              </div>

              <p className="text-sm text-slate-600 leading-relaxed">
                {product.fullDescription[lang]}
              </p>

              {/* Materials or Tasting notes */}
              {product.materials && (
                <div className="space-y-1.5 pt-1">
                  <span className="text-xs font-semibold text-slate-700 block">
                    {t('modal.materialsList')}:
                  </span>
                  <div className="flex flex-wrap gap-1.5 text-xs text-slate-600">
                    {product.materials[lang].map((mat, i) => (
                      <span key={i} className="inline-flex items-center gap-1 bg-slate-100 px-2 py-0.5 rounded text-[11px]">
                        <Check className="w-3 h-3 text-sky-600" />
                        {mat}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Yerba Tasting Notes if applicable */}
              {product.tastingNotes && (
                <div className="p-3.5 rounded-lg bg-amber-50/50 border border-amber-200/60 space-y-2">
                  <span className="text-xs font-semibold text-amber-900 block">
                    {t('modal.tastingNotes')}
                  </span>
                  <div className="grid grid-cols-3 gap-2 text-center text-xs">
                    <div className="p-1.5 bg-white rounded border border-amber-100">
                      <span className="block text-[10px] text-slate-500">{t('modal.intensity')}</span>
                      <span className="font-mono font-bold text-slate-800">{product.tastingNotes.intensity}/5</span>
                    </div>
                    <div className="p-1.5 bg-white rounded border border-amber-100">
                      <span className="block text-[10px] text-slate-500">{t('modal.bitterness')}</span>
                      <span className="font-mono font-bold text-slate-800">{product.tastingNotes.bitterness}/5</span>
                    </div>
                    <div className="p-1.5 bg-white rounded border border-amber-100">
                      <span className="block text-[10px] text-slate-500">{t('modal.aging')}</span>
                      <span className="font-mono font-bold text-slate-800">{product.tastingNotes.agingMonths}m</span>
                    </div>
                  </div>
                  <div className="text-[11px] text-slate-600 pt-1">
                    <strong>{t('modal.cut')}:</strong> {product.tastingNotes.cutType[lang]}
                  </div>
                </div>
              )}

              {/* Quantity stepper */}
              <div className="flex items-center gap-4 pt-2">
                <span className="text-xs font-semibold text-slate-700">Quantitat:</span>
                <div className="flex items-center border border-slate-300 rounded-lg overflow-hidden bg-white">
                  <button
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    disabled={quantity <= 1}
                    className="p-1.5 text-slate-600 hover:bg-slate-100 disabled:opacity-40 transition-colors"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="w-10 text-center font-mono text-sm font-semibold text-slate-800">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity((q) => q + 1)}
                    className="p-1.5 text-slate-600 hover:bg-slate-100 transition-colors"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Section: Configurable Extras / Addons Before Checkout */}
          <div className="pt-6 border-t border-slate-200">
            <div className="flex items-center justify-between gap-4 mb-2">
              <div>
                <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-amber-500" />
                  {t('extras.title')}
                </h3>
                <p className="text-xs text-slate-500">
                  {t('extras.subtitle')}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-4">
              {PRODUCT_EXTRAS.map((extra) => {
                const isSelected = selectedExtraIds.includes(extra.id);
                return (
                  <div
                    key={extra.id}
                    onClick={() => handleToggleExtra(extra.id)}
                    className={`p-3 rounded-xl border text-left cursor-pointer transition-all duration-150 flex flex-col justify-between ${
                      isSelected
                        ? 'border-sky-500 bg-sky-50/50 ring-1 ring-sky-500'
                        : 'border-slate-200 hover:border-slate-300 bg-white'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-start gap-2.5">
                        <div
                          className={`w-5 h-5 rounded flex items-center justify-center shrink-0 mt-0.5 ${
                            isSelected ? 'bg-sky-600 text-white' : 'border border-slate-300 bg-slate-50'
                          }`}
                        >
                          {isSelected && <Check className="w-3.5 h-3.5" />}
                        </div>
                        <div>
                          <div className="text-xs font-bold text-slate-900">
                            {extra.name[lang]}
                          </div>
                          <p className="text-[11px] text-slate-500 mt-0.5 leading-snug">
                            {extra.description[lang]}
                          </p>
                        </div>
                      </div>
                      <span className="font-mono text-xs font-bold text-slate-900 shrink-0">
                        +{formatPrice(extra.priceEur, currency)}
                      </span>
                    </div>

                    {/* Laser Engraving Text Input if this extra is selected */}
                    {extra.isEngraving && isSelected && (
                      <div
                        onClick={(e) => e.stopPropagation()}
                        className="mt-3 pt-2.5 border-t border-sky-200 space-y-2 animate-in fade-in"
                      >
                        <label className="block text-[11px] font-semibold text-sky-900">
                          {t('extras.engravingPlaceholder')}
                        </label>
                        <input
                          type="text"
                          maxLength={32}
                          value={engravingText}
                          onChange={(e) => setEngravingText(e.target.value)}
                          placeholder="Nom, data o inicials a gravar..."
                          className="w-full text-xs px-3 py-1.5 rounded border border-sky-300 bg-white focus:outline-none focus:ring-1 focus:ring-sky-500 font-mono"
                        />
                        {engravingText.trim() && (
                          <div className="p-2 bg-slate-100 rounded border border-slate-300 text-center">
                            <span className="text-[10px] text-slate-500 block">
                              {t('extras.engravingLive')}
                            </span>
                            <span className="font-editorial text-sm italic font-bold tracking-widest text-slate-800">
                              « {engravingText.trim()} »
                            </span>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* 3D Visualizer shortcut for mate cups */}
          {product.category === 'mate' && (
            <div className="p-3.5 rounded-xl bg-gradient-to-r from-slate-900 to-slate-800 text-white flex items-center justify-between gap-3 shadow-md">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-amber-400 text-slate-950 flex items-center justify-center shrink-0">
                  <Box className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-xs font-bold text-amber-300 block">
                    {lang === 'ca' && 'Visor 3D Interactiu 360°'}
                    {lang === 'es' && 'Visor 3D Interactivo 360°'}
                    {lang === 'pt' && 'Visualizador 3D Interativo 360°'}
                    {lang === 'en' && '360° Interactive 3D Viewer'}
                    {lang === 'fr' && 'Visionneuse 3D 360° Interactive'}
                  </span>
                  <span className="text-[11px] text-slate-300 block">
                    {lang === 'ca' && 'Personalitza i cincela les teves pròpies paraules en directe.'}
                    {lang === 'es' && 'Personaliza y cincela tus propias palabras en directo.'}
                    {lang === 'pt' && 'Personalize e cinzele suas próprias palavras em tempo real.'}
                    {lang === 'en' && 'Customize and chisel your words in real time.'}
                    {lang === 'fr' && 'Personnalisez et ciselez vos propres mots en direct.'}
                  </span>
                </div>
              </div>

              <button
                onClick={() => {
                  onClose();
                  if (onOpenStudio) {
                    onOpenStudio();
                  } else {
                    const el = document.getElementById('custom-studio');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }
                }}
                className="px-3 py-1.5 text-xs font-semibold text-[#2D2821] bg-[#AFD5AA] hover:bg-[#FFFCF7] rounded-lg cursor-pointer shrink-0 transition-colors"
              >
                {lang === 'ca' && 'Obrir en 3D'}
                {lang === 'es' && 'Abrir en 3D'}
                {lang === 'pt' && 'Abrir em 3D'}
                {lang === 'en' && 'Open in 3D'}
                {lang === 'fr' && 'Ouvrir en 3D'}
              </button>
            </div>
          )}

          {/* Section: Financing Simulator Widget */}
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <CreditCard className="w-4 h-4 text-sky-600" />
                <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wide">
                  {t('financing.calculatorTitle')}
                </h4>
              </div>
              <span className="text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                {t('financing.badge0')}
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {[
                { months: 1, label: '1 pagament' },
                { months: 3, label: '3 terminis (0% TAE)' },
                { months: 6, label: '6 terminis' },
                { months: 12, label: '12 terminis' },
              ].map((opt) => {
                const quota = calculateQuota(opt.months);
                const isCurrent = selectedInstallments === opt.months;
                return (
                  <button
                    key={opt.months}
                    onClick={() => setSelectedInstallments(opt.months)}
                    className={`p-2.5 rounded-lg border text-left transition-all ${
                      isCurrent
                        ? 'bg-sky-500 text-white border-sky-600 shadow-xs'
                        : 'bg-white text-slate-700 border-slate-200 hover:border-sky-300'
                    }`}
                  >
                    <span className="block text-[10px] font-medium opacity-90 truncate">
                      {opt.label}
                    </span>
                    <span className="font-mono text-sm font-bold block mt-0.5">
                      {formatPrice(quota, currency)}
                      {opt.months > 1 && <span className="text-[10px] font-normal">/mes</span>}
                    </span>
                  </button>
                );
              })}
            </div>

            <p className="text-[11px] text-slate-500 text-center">
              {t('financing.instant')} · {t('financing.zeroCost')}
            </p>
          </div>
        </div>

        {/* Modal Sticky Bottom Action Bar */}
        <div className="p-4 sm:p-6 border-t border-slate-200 bg-white flex flex-col sm:flex-row items-center justify-between gap-4 shrink-0">
          <div>
            <div className="text-xs text-slate-500">
              Total comanda ({quantity} {quantity === 1 ? 'unitat' : 'unitats'}):
            </div>
            <div className="flex items-baseline gap-2">
              <span className="font-mono text-2xl font-bold text-slate-900">
                {formatPrice(grandTotalEur, currency)}
              </span>
              {selectedInstallments > 1 && (
                <span className="text-xs font-semibold text-sky-700">
                  (o {formatPrice(calculateQuota(selectedInstallments), currency)}/mes en {selectedInstallments} quotes)
                </span>
              )}
            </div>
          </div>

          <div className="flex items-center gap-3 w-full sm:w-auto">
            <button
              onClick={onClose}
              className="w-1/2 sm:w-auto px-4 py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 rounded-lg transition-colors border border-slate-300"
            >
              {t('cart.continueShopping')}
            </button>
            <button
              onClick={handleAddAndProceed}
              className="w-1/2 sm:w-auto px-6 py-2.5 text-xs font-semibold text-white bg-slate-900 hover:bg-sky-700 active:scale-[0.985] rounded-lg transition-all duration-200 ease-out shadow-sm cursor-pointer whitespace-nowrap"
            >
              {t('card.quickAdd')}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
