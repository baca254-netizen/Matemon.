import React, { useState } from 'react';
import { X, Trash2, Plus, Minus, ShoppingBag, CreditCard, ShieldCheck, Sparkles, Truck, Check, ArrowRight, Sun } from 'lucide-react';
import { Currency, Language, CartItem, ProductExtra } from '../types';
import { PRODUCT_EXTRAS } from '../data/extras';
import { formatPrice, TRANSLATIONS } from '../data/i18n';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQuantity: (cartItemId: string, newQuantity: number) => void;
  onRemoveItem: (cartItemId: string) => void;
  onAddExtraToItem: (cartItemId: string, extra: ProductExtra) => void;
  lang: Language;
  currency: Currency;
  onCheckoutComplete: (orderData: {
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
  }) => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  items,
  onUpdateQuantity,
  onRemoveItem,
  onAddExtraToItem,
  lang,
  currency,
  onCheckoutComplete,
}) => {
  const [isCheckoutStep, setIsCheckoutStep] = useState(false);
  const [financingMonths, setFinancingMonths] = useState<number>(3); // 3 installments 0% TAE default

  // Customer form fields
  const [customerName, setCustomerName] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [customerAddress, setCustomerAddress] = useState('');
  const [customerCity, setCustomerCity] = useState('');
  const [customerPostal, setCustomerPostal] = useState('');
  const [customerCountry, setCustomerCountry] = useState('Catalunya / Espanya');
  const [formError, setFormError] = useState('');

  if (!isOpen) return null;

  const t = (key: string) => TRANSLATIONS[lang][key] || key;

  // Calculate totals
  const subtotalEur = items.reduce((sum, item) => {
    const extrasPrice = item.selectedExtras.reduce((eSum, ex) => eSum + ex.priceEur, 0);
    return sum + (item.product.priceEur + extrasPrice) * item.quantity;
  }, 0);

  // Free shipping threshold: 50 EUR
  const isFreeShipping = subtotalEur >= 50 || subtotalEur === 0;
  const shippingEur = isFreeShipping ? 0 : 5.9;
  const totalEur = subtotalEur + shippingEur;

  // Monthly financing calculation
  const calculateInstallmentQuota = (months: number) => {
    if (months === 1) return totalEur;
    if (months === 3) return totalEur / 3;
    if (months === 6) return (totalEur * 1.035) / 6;
    if (months === 12) return (totalEur * 1.065) / 12;
    return totalEur / months;
  };

  const handleProcessOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName || !customerEmail || !customerAddress || !customerCity) {
      setFormError('Si us plau, emplena totes les dades obligatòries per a l\'enviament.');
      return;
    }

    setFormError('');
    const randomNum = Math.floor(10000 + Math.random() * 90000);
    const orderId = `MATE-CAT-${randomNum}`;

    onCheckoutComplete({
      orderId,
      items,
      totalEur,
      financingMonths,
      customerData: {
        name: customerName,
        email: customerEmail,
        address: customerAddress,
        city: customerCity,
        country: customerCountry,
      },
    });

    setIsCheckoutStep(false);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-slate-950/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-white shadow-2xl flex flex-col justify-between border-l border-slate-200">
          {/* Drawer Header */}
          <div className="px-6 py-4 border-b border-slate-200 bg-slate-50/80 flex items-center justify-between shrink-0">
            <div className="flex items-center gap-2">
              <ShoppingBag className="w-4 h-4 text-sky-600" />
              <h3 className="font-editorial text-lg font-bold text-slate-900">
                {isCheckoutStep ? t('checkout.title') : t('cart.title')}
              </h3>
              <span className="text-xs text-slate-500 font-mono">({items.length})</span>
            </div>

            <button
              onClick={onClose}
              className="p-1.5 text-slate-400 hover:text-slate-700 hover:bg-slate-200/60 rounded-md transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Drawer Body */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            {items.length === 0 ? (
              <div className="text-center py-16 space-y-4">
                <div className="w-16 h-16 rounded-full bg-sky-50 text-sky-600 flex items-center justify-center mx-auto">
                  <ShoppingBag className="w-8 h-8" />
                </div>
                <div>
                  <h4 className="text-base font-bold text-slate-800">{t('cart.empty')}</h4>
                  <p className="text-xs text-slate-500 mt-1 max-w-xs mx-auto">
                    {t('cart.emptyDesc')}
                  </p>
                </div>
              </div>
            ) : !isCheckoutStep ? (
              /* Step 1: Itemized Cart View */
              <div className="space-y-6">
                {/* Shipping alert threshold */}
                <div className="p-3 bg-sky-50 rounded-xl border border-sky-100 flex items-center gap-2.5 text-xs text-sky-900">
                  <Truck className="w-4 h-4 text-sky-600 shrink-0" />
                  {isFreeShipping ? (
                    <span className="font-medium">
                      Enviament gratuït aplicat des de Barcelona!
                    </span>
                  ) : (
                    <span>
                      Afegeix {formatPrice(50 - subtotalEur, currency)} més per aconseguir <strong>enviament de franc</strong>.
                    </span>
                  )}
                </div>

                {/* Items List */}
                <div className="space-y-4 divide-y divide-slate-100">
                  {items.map((item) => {
                    const extrasSum = item.selectedExtras.reduce((s, e) => s + e.priceEur, 0);
                    const itemUnitTotal = item.product.priceEur + extrasSum;
                    const itemLineTotal = itemUnitTotal * item.quantity;

                    return (
                      <div key={item.id} className="pt-4 first:pt-0 space-y-3">
                        <div className="flex items-start gap-3">
                          <img
                            src={item.product.image}
                            alt={item.product.name[lang]}
                            referrerPolicy="no-referrer"
                            className="w-16 h-16 rounded-lg object-cover border border-slate-200 shrink-0"
                          />
                          <div className="flex-1 min-w-0">
                            <h4 className="text-xs font-bold text-slate-900 line-clamp-1">
                              {item.product.name[lang]}
                            </h4>
                            <span className="text-[11px] text-slate-500 block">
                              Base: {formatPrice(item.product.priceEur, currency)}
                            </span>

                            {/* Configured Extras Pill summary */}
                            {item.selectedExtras.length > 0 && (
                              <div className="mt-1 space-y-0.5">
                                <span className="text-[10px] text-sky-700 font-semibold block">
                                  {t('cart.includedExtras')}
                                </span>
                                {item.selectedExtras.map((ex, exIdx) => (
                                  <div
                                    key={exIdx}
                                    className="text-[11px] text-slate-600 flex items-center justify-between"
                                  >
                                    <span className="truncate">
                                      + {ex.name}
                                      {ex.engravingText && (
                                        <span className="italic text-slate-700 font-semibold ml-1">
                                          «{ex.engravingText}»
                                        </span>
                                      )}
                                    </span>
                                    <span className="font-mono text-[10px] shrink-0 ml-1">
                                      +{formatPrice(ex.priceEur, currency)}
                                    </span>
                                  </div>
                                ))}
                              </div>
                            )}

                            {/* Stepper & Line price */}
                            <div className="mt-3 flex items-center justify-between">
                              <div className="flex items-center border border-slate-200 rounded bg-white">
                                <button
                                  onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                                  className="p-1 text-slate-500 hover:text-slate-800"
                                >
                                  <Minus className="w-3 h-3" />
                                </button>
                                <span className="w-7 text-center font-mono text-xs font-semibold">
                                  {item.quantity}
                                </span>
                                <button
                                  onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                                  className="p-1 text-slate-500 hover:text-slate-800"
                                >
                                  <Plus className="w-3 h-3" />
                                </button>
                              </div>

                              <div className="flex items-center gap-2">
                                <span className="font-mono text-xs font-bold text-slate-900">
                                  {formatPrice(itemLineTotal, currency)}
                                </span>
                                <button
                                  onClick={() => onRemoveItem(item.id)}
                                  className="text-slate-400 hover:text-rose-500 transition-colors p-1"
                                  title={t('cart.remove')}
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* In-Cart Quick Extras Upsell Section */}
                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-slate-800">
                    <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                    <span>Recomanats abans de finalitzar:</span>
                  </div>
                  <div className="grid grid-cols-1 gap-2 pt-1">
                    {PRODUCT_EXTRAS.slice(1, 3).map((extra) => (
                      <div
                        key={extra.id}
                        className="flex items-center justify-between p-2 rounded-lg bg-white border border-slate-200 text-xs"
                      >
                        <div className="truncate mr-2">
                          <span className="font-semibold block truncate">
                            {extra.name[lang]}
                          </span>
                          <span className="text-[10px] text-slate-500 font-mono">
                            +{formatPrice(extra.priceEur, currency)}
                          </span>
                        </div>
                        <button
                          onClick={() => {
                            if (items.length > 0) {
                              onAddExtraToItem(items[0].id, extra);
                            }
                          }}
                          className="px-2.5 py-1 text-[11px] font-semibold text-sky-800 bg-sky-50 hover:bg-sky-100 rounded border border-sky-200 cursor-pointer shrink-0"
                        >
                          Afegir
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Financing selection in cart */}
                <div className="p-3.5 rounded-xl bg-sky-50/60 border border-sky-100 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-sky-900 flex items-center gap-1.5">
                      <CreditCard className="w-3.5 h-3.5 text-sky-600" />
                      Fracciona aquesta compra:
                    </span>
                    <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded">
                      0% TAE 3 quotes
                    </span>
                  </div>

                  <div className="grid grid-cols-3 gap-1.5 text-center">
                    {[
                      { m: 1, label: '1 pagament' },
                      { m: 3, label: '3 mesos (0%)' },
                      { m: 6, label: '6 mesos' },
                    ].map((opt) => (
                      <button
                        key={opt.m}
                        type="button"
                        onClick={() => setFinancingMonths(opt.m)}
                        className={`p-2 rounded border text-xs cursor-pointer transition-all ${
                          financingMonths === opt.m
                            ? 'bg-sky-600 text-white border-sky-700 font-bold shadow-xs'
                            : 'bg-white text-slate-700 border-slate-200 hover:border-sky-300'
                        }`}
                      >
                        <span className="block text-[10px] truncate">{opt.label}</span>
                        <span className="font-mono text-xs font-bold mt-0.5 block">
                          {formatPrice(calculateInstallmentQuota(opt.m), currency)}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              /* Step 2: Checkout Form */
              <form onSubmit={handleProcessOrder} className="space-y-4">
                <div className="p-3 bg-sky-50 rounded-lg text-xs text-sky-900 flex items-center justify-between">
                  <span>Enviament Express des de Barcelona</span>
                  <span className="font-mono font-bold">
                    {shippingEur === 0 ? 'GRATIS' : formatPrice(shippingEur, currency)}
                  </span>
                </div>

                {formError && (
                  <div className="p-2.5 rounded bg-rose-50 border border-rose-200 text-xs text-rose-700">
                    {formError}
                  </div>
                )}

                <div className="space-y-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      {t('checkout.name')} *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="p. ex. Jordi Rovira Gómez"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      className="w-full text-xs px-3 py-2 border border-slate-300 rounded-lg bg-white focus:outline-none focus:ring-1 focus:ring-sky-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      {t('checkout.email')} *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="nom@exemple.cat"
                      value={customerEmail}
                      onChange={(e) => setCustomerEmail(e.target.value)}
                      className="w-full text-xs px-3 py-2 border border-slate-300 rounded-lg bg-white focus:outline-none focus:ring-1 focus:ring-sky-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      {t('checkout.address')} *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Carrer Major, 12, 2n 1a"
                      value={customerAddress}
                      onChange={(e) => setCustomerAddress(e.target.value)}
                      className="w-full text-xs px-3 py-2 border border-slate-300 rounded-lg bg-white focus:outline-none focus:ring-1 focus:ring-sky-500"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        {t('checkout.city')} *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="Barcelona, Girona, etc."
                        value={customerCity}
                        onChange={(e) => setCustomerCity(e.target.value)}
                        className="w-full text-xs px-3 py-2 border border-slate-300 rounded-lg bg-white focus:outline-none focus:ring-1 focus:ring-sky-500"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        {t('checkout.postal')} *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="08001"
                        value={customerPostal}
                        onChange={(e) => setCustomerPostal(e.target.value)}
                        className="w-full text-xs px-3 py-2 border border-slate-300 rounded-lg bg-white focus:outline-none focus:ring-1 focus:ring-sky-500"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      {t('checkout.country')}
                    </label>
                    <select
                      value={customerCountry}
                      onChange={(e) => setCustomerCountry(e.target.value)}
                      className="w-full text-xs px-3 py-2 border border-slate-300 rounded-lg bg-white focus:outline-none focus:ring-1 focus:ring-sky-500"
                    >
                      <option value="Catalunya / Espanya">Catalunya / Espanya (Península)</option>
                      <option value="França">França (France)</option>
                      <option value="Alemanya">Alemanya (Germany)</option>
                      <option value="Itàlia">Itàlia (Italy)</option>
                      <option value="Regne Unit">Regne Unit (UK)</option>
                      <option value="Estats Units">Estats Units (USA)</option>
                      <option value="Altres països d'Europa">Altres països d'Europa</option>
                      <option value="Internacional">Resta del món (Internacional)</option>
                    </select>
                  </div>
                </div>

                {/* Selected payment plan preview in checkout */}
                <div className="p-3 bg-slate-50 rounded-lg border border-slate-200 text-xs space-y-1">
                  <span className="font-semibold text-slate-800 block">
                    Resum del Pagament:
                  </span>
                  <div className="flex justify-between text-slate-600">
                    <span>Modalitat triada:</span>
                    <span className="font-semibold text-sky-800">
                      {financingMonths === 1
                        ? '1 pagament complet'
                        : `${financingMonths} quotes de ${formatPrice(
                            calculateInstallmentQuota(financingMonths),
                            currency
                          )}/mes`}
                    </span>
                  </div>
                  {financingMonths === 3 && (
                    <span className="text-[10px] text-emerald-700 font-medium block">
                      Promoció 0% TAE sense interessos aplicada.
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setIsCheckoutStep(false)}
                    className="w-1/3 py-2.5 text-xs font-semibold text-slate-700 border border-slate-300 rounded-lg hover:bg-slate-100"
                  >
                    Tornar
                  </button>
                  <button
                    type="submit"
                    className="w-2/3 py-2.5 text-xs font-semibold text-white bg-slate-900 hover:bg-sky-700 active:scale-95 rounded-lg transition-all shadow-sm cursor-pointer whitespace-nowrap"
                  >
                    {t('checkout.payNow')}
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* Drawer Footer Actions (When on Step 1) */}
          {items.length > 0 && !isCheckoutStep && (
            <div className="p-6 border-t border-slate-200 bg-slate-50/80 space-y-4 shrink-0">
              <div className="space-y-1.5 text-xs">
                <div className="flex justify-between text-slate-600">
                  <span>{t('cart.subtotal')}</span>
                  <span className="font-mono font-semibold text-slate-800">
                    {formatPrice(subtotalEur, currency)}
                  </span>
                </div>
                <div className="flex justify-between text-slate-600">
                  <span>{t('cart.shipping')}</span>
                  <span className="font-mono font-semibold text-slate-800">
                    {shippingEur === 0 ? 'GRATIS' : formatPrice(shippingEur, currency)}
                  </span>
                </div>
                <div className="flex justify-between text-sm font-bold text-slate-900 pt-2 border-t border-slate-200">
                  <span>{t('cart.total')}</span>
                  <span className="font-mono text-lg text-slate-900">
                    {formatPrice(totalEur, currency)}
                  </span>
                </div>
                {financingMonths > 1 && (
                  <div className="text-right text-[11px] text-sky-700 font-semibold">
                    (o {financingMonths} pagaments de {formatPrice(calculateInstallmentQuota(financingMonths), currency)}/mes)
                  </div>
                )}
              </div>

              <button
                onClick={() => setIsCheckoutStep(true)}
                className="w-full py-3 px-4 text-xs font-semibold text-white bg-slate-900 hover:bg-sky-700 active:scale-95 rounded-lg transition-all shadow-sm flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>{t('cart.checkoutBtn')}</span>
                <ArrowRight className="w-4 h-4 text-sky-300" />
              </button>

              <div className="flex items-center justify-center gap-2 text-[11px] text-slate-400">
                <ShieldCheck className="w-3.5 h-3.5 text-slate-400" />
                <span>{t('checkout.secureNotice')}</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
