import React, { useState, useMemo } from 'react';
import { Hammer, Sparkles, Sun, ShieldCheck, ArrowRight, Eye, Box, Maximize2 } from 'lucide-react';
import { Currency, Language, Product, CartExtraSelection } from '../types';
import { formatPrice, TRANSLATIONS } from '../data/i18n';
import { Mate3DViewer } from './Mate3DViewer';

interface CustomChiseledStudioProps {
  lang: Language;
  currency: Currency;
  onAddToCart: (product: Product, quantity: number, extras: CartExtraSelection[]) => void;
}

export const CustomChiseledStudio: React.FC<CustomChiseledStudioProps> = ({
  lang,
  currency,
  onAddToCart,
}) => {
  const t = (key: string) => TRANSLATIONS[lang][key] || key;

  // Configuration state
  const [model, setModel] = useState<'imperial' | 'camionero' | 'torpedo' | 'cuia'>('imperial');
  const [virolaStyle, setVirolaStyle] = useState<'flores' | 'pampa' | 'sol' | 'lisa'>('flores');
  const [leatherColor, setLeatherColor] = useState<'negro' | 'tabaco' | 'suela' | 'crudo'>('tabaco');
  const [engravingText, setEngravingText] = useState('M. G. V.');
  const [fontStyle, setFontStyle] = useState<'cursiva' | 'clasica' | 'gotica'>('cursiva');
  const [motif, setMotif] = useState<'sol' | 'flor' | 'laurel' | 'pampa'>('sol');

  // 3D View mode toggle ('2d' or '3d')
  const [viewMode, setViewMode] = useState<'2d' | '3d'>('3d');
  const [is3DModalOpen, setIs3DModalOpen] = useState(false);

  // Base pricing
  const basePrices = {
    imperial: 79,
    camionero: 59,
    torpedo: 65,
    cuia: 69,
  };

  const virolaAddons = {
    flores: 12,
    pampa: 10,
    sol: 16,
    lisa: 0,
  };

  const leatherAddons = {
    negro: 0,
    tabaco: 0,
    suela: 0,
    crudo: 8,
  };

  const engravingPrice = 9;

  const totalCalculatedEur = useMemo(() => {
    return basePrices[model] + virolaAddons[virolaStyle] + leatherAddons[leatherColor] + engravingPrice;
  }, [model, virolaStyle, leatherColor]);

  const installment3Eur = totalCalculatedEur / 3;

  const handleCommissionMate = () => {
    const customProduct: Product = {
      id: `custom-mate-${Date.now()}`,
      slug: `custom-mate-${model}-${Date.now()}`,
      category: 'mate',
      subCategory: model === 'cuia' ? 'cuia' : model,
      originCountry: model === 'cuia' ? 'BR' : model === 'torpedo' ? 'UY' : 'AR',
      name: {
        ca: `Mate Cincelat a Mida Personalitzat (${model.toUpperCase()})`,
        es: `Mate Cincelado a Medida Personalizado (${model.toUpperCase()})`,
        en: `Bespoke Hand-Chiseled Mate (${model.toUpperCase()})`,
        fr: `Maté Ciselé sur Mesure (${model.toUpperCase()})`,
        pt: `Cuia Cinzelada Sob Medida Personalizada (${model.toUpperCase()})`,
      },
      shortDescription: {
        ca: `Virola: ${virolaStyle} · Cuir: ${leatherColor} · Gravat: "${engravingText}"`,
        es: `Virola: ${virolaStyle} · Cuero: ${leatherColor} · Grabado: "${engravingText}"`,
        en: `Rim: ${virolaStyle} · Leather: ${leatherColor} · Engraved: "${engravingText}"`,
        fr: `Virole : ${virolaStyle} · Cuir : ${leatherColor} · Gravure : "${engravingText}"`,
        pt: `Bocal: ${virolaStyle} · Couro: ${leatherColor} · Gravação: "${engravingText}"`,
      },
      fullDescription: {
        ca: `Peça única comissionada a mida al nostre Taller d'Orfebreria. Model ${model} amb virola d'alpaca d'1,2 mm massissa forjada a mà i gravat làser exclusiu: "${engravingText}".`,
        es: `Pieza única comisionada a medida en nuestro Taller de Orfebrería. Modelo ${model} con virola de alpaca de 1,2 mm maciza forjada a mano y grabado láser exclusivo: "${engravingText}".`,
        en: `One-of-a-kind bespoke piece commissioned from our silversmith atelier. ${model} model with 1.2mm solid hand-chiseled alpaca rim and custom inscription: "${engravingText}".`,
        fr: `Pièce unique réalisée sur mesure par nos orfèvres. Modèle ${model} en maillechort massif ciselé et gravure exclusive : "${engravingText}".`,
        pt: `Peça exclusiva feita sob encomenda em nossa oficina. Modelo ${model} com virola em alpaca maciça e gravação: "${engravingText}".`,
      },
      priceEur: totalCalculatedEur,
      featured: true,
      image: '/src/assets/images/mate_cincelado_taller_1793816551292.jpg',
      artisanId: 'esteban-gomez',
      materials: {
        ca: ['Alpaca massissa 1a llei', 'Carabassa de monte seleccionada', 'Cuir natural adob vegetal', 'Gravat làser d\'alta precisió'],
        es: ['Alpaca maciza 1ª ley', 'Calabaza de monte seleccionada', 'Cuero natural curtido vegetal', 'Grabado láser de alta precisión'],
        en: ['Solid first-grade alpaca', 'Selected thick-walled wild gourd', 'Natural vegetable-tanned leather', 'Precision laser engraving'],
        fr: ['Maillechort massif 1er titre', 'Calebasse épaisse', 'Cuir tannage végétal', 'Gravure laser de précision'],
        pt: ['Alpaca maciça 1ª lei', 'Porongo ou cabaça selecionada', 'Couro bovino vegetal', 'Gravação a laser de precisão'],
      },
      capacity: '220 - 260 ml',
      weightGrams: 350,
      originBadge: {
        ca: 'Taller d\'Orfebreria Areco · Matemon Atelier',
        es: 'Taller de Orfebrería Areco · Matemon Atelier',
        en: 'Areco Silversmith Atelier · Matemon',
        fr: 'Atelier d\'Orfèvrerie Areco · Matemon',
        pt: 'Oficina de Ourivesaria Areco · Matemon',
      },
      inStock: true,
      stockCount: 5,
    };

    onAddToCart(customProduct, 1, [
      {
        extraId: 'custom-chiseled-specs',
        name: `Cincelat: ${virolaStyle} | Cuir: ${leatherColor}`,
        priceEur: 0,
        engravingText: `${engravingText} (${fontStyle})`,
      },
    ]);
  };

  return (
    <section
      id="custom-studio"
      className="py-10 lg:py-16 bg-[#FFFCF7]/86 backdrop-blur-md text-[#2D2821] relative overflow-hidden border-b border-[#5C5346]/15 transition-colors duration-500"
    >
      {/* Subtle organic page-palette ambient accents */}
      <div className="absolute top-0 right-10 w-80 h-80 bg-[#AFD5AA]/25 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-10 w-72 h-72 bg-[#5C5346]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 relative z-10">
        {/* Header with 2D / 3D Mode Switcher */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[#5C5346]/15 pb-6">
          <div className="max-w-3xl space-y-2.5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-[#AFD5AA]/40 border border-[#5C5346]/20 text-[#2D2821] text-xs font-semibold">
              <Hammer className="w-3.5 h-3.5 text-[#5C5346]" />
              <span>Matemon Atelier Orfebre</span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#2D2821] [text-wrap:balance]">
              {t('custom.title')}
            </h2>
            <p className="text-sm sm:text-base text-[#5C5346]">
              {t('custom.subtitle')}
            </p>
          </div>

          {/* 2D / 3D View Switcher Button */}
          <div className="flex flex-wrap items-center gap-1.5 p-1 bg-[#AFD5AA]/25 rounded-xl border border-[#5C5346]/20 self-start md:self-auto shrink-0">
            <button
              onClick={() => setViewMode('2d')}
              className={`px-3.5 py-2 text-xs font-semibold rounded-lg cursor-pointer flex items-center gap-1.5 ${
                viewMode === '2d'
                  ? 'bg-[#5C5346] text-[#FFFCF7] shadow-sm'
                  : 'text-[#5C5346] hover:text-[#2D2821]'
              }`}
            >
              <Eye className="w-3.5 h-3.5" />
              <span>Vista 2D</span>
            </button>
            <button
              onClick={() => setViewMode('3d')}
              className={`px-3.5 py-2 text-xs font-semibold rounded-lg cursor-pointer flex items-center gap-1.5 ${
                viewMode === '3d'
                  ? 'bg-[#AFD5AA] text-[#2D2821] font-bold shadow-sm border border-[#5C5346]/25'
                  : 'text-[#5C5346] hover:text-[#2D2821]'
              }`}
            >
              <Box className="w-3.5 h-3.5" />
              <span>Vista 3D 360°</span>
            </button>
          </div>
        </div>

        {/* Builder Studio Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Column: Live 3D / 2D Visualizer + Price Summary */}
          <div className="lg:col-span-6 space-y-4">
            {viewMode === '3d' ? (
              <div className="space-y-3">
                <Mate3DViewer
                  model={model}
                  virolaStyle={virolaStyle}
                  leatherColor={leatherColor}
                  engravingText={engravingText}
                  fontStyle={fontStyle}
                  motif={motif}
                  currency={currency}
                  totalPriceEur={totalCalculatedEur}
                />
                <div className="flex items-center justify-between text-xs text-[#5C5346] px-1">
                  <span>Mantén premut i mou el cursor per girar en 3D 360°.</span>
                  <button
                    onClick={() => setIs3DModalOpen(true)}
                    className="font-semibold text-[#5C5346] hover:text-[#2D2821] underline flex items-center gap-1 cursor-pointer"
                  >
                    <Maximize2 className="w-3 h-3" />
                    <span>Pantalla Completa</span>
                  </button>
                </div>
              </div>
            ) : (
              <div className="p-4 rounded-2xl bg-[#FFFCF7] border border-[#5C5346]/20 space-y-4 shadow-md">
                <div className="relative rounded-xl overflow-hidden bg-[#2D2821] aspect-4/3 border border-[#5C5346]/25 group">
                  <img
                    src="/src/assets/images/mate_cincelado_taller_1793816551292.jpg"
                    alt="Mate Cincelat Personalitzat a la Virola"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-102"
                  />

                  {/* Overlaid Live Engraving Metal Plate Visualizer */}
                  <div className="absolute inset-x-6 top-1/3 transform -translate-y-1/2 p-3 bg-[#FFFCF7]/95 text-[#2D2821] rounded-lg border border-[#5C5346]/30 shadow-xl flex items-center justify-between gap-3 backdrop-blur-xs">
                    <div className="text-[10px] uppercase tracking-widest text-[#5C5346] font-mono">
                      {virolaStyle === 'flores' && 'CINCELAT FLORAL'}
                      {virolaStyle === 'pampa' && 'GUARDA PAMPA'}
                      {virolaStyle === 'sol' && 'SOL DE MAYO'}
                      {virolaStyle === 'lisa' && 'POLIT MIRALL'}
                    </div>

                    <div
                      className={`text-base sm:text-lg font-bold tracking-widest text-[#2D2821] text-center flex-1 ${
                        fontStyle === 'cursiva' ? 'italic font-display' : fontStyle === 'gotica' ? 'uppercase font-display' : 'font-mono uppercase'
                      }`}
                    >
                      « {engravingText.trim() || 'EL TEU GRAVAT'} »
                    </div>

                    <div className="text-[#5C5346]">
                      {motif === 'sol' && <Sun className="w-4 h-4 fill-[#AFD5AA] text-[#5C5346]" />}
                      {motif === 'flor' && <Sparkles className="w-4 h-4 text-[#5C5346]" />}
                      {motif === 'laurel' && <span className="text-xs font-bold">🌿</span>}
                      {motif === 'pampa' && <span className="text-xs font-mono font-bold">◈</span>}
                    </div>
                  </div>

                  <div className="absolute bottom-3 left-3 bg-[#2D2821]/88 backdrop-blur-md px-3 py-1.5 rounded-lg border border-[#FFFCF7]/20 text-xs text-[#FFFCF7] flex items-center gap-2">
                    <div
                      className={`w-3.5 h-3.5 rounded-full border border-[#FFFCF7]/50 ${
                        leatherColor === 'negro'
                          ? 'bg-[#1D1C1A]'
                          : leatherColor === 'tabaco'
                          ? 'bg-[#4B2C1B]'
                          : leatherColor === 'suela'
                          ? 'bg-[#8D4E23]'
                          : 'bg-[#D8BA8E]'
                      }`}
                    />
                    <span className="capitalize">
                      Cuir {leatherColor} · Model {model}
                    </span>
                  </div>
                </div>
              </div>
            )}

            {/* Price summary box styled with #FFFCF7 / #5C5346 / #AFD5AA */}
            <div className="p-5 rounded-xl bg-[#FFFCF7] border border-[#5C5346]/20 shadow-sm space-y-4">
              <div className="flex items-baseline justify-between gap-4">
                <div>
                  <span className="text-xs text-[#5C5346] block">Preu total comissió:</span>
                  <span className="font-mono text-3xl font-bold text-[#2D2821] tabular-nums">
                    {formatPrice(totalCalculatedEur, currency)}
                  </span>
                </div>
                <div className="text-right space-y-1">
                  <span className="text-[11px] text-[#5C5346] block">O finança en 3 quotes de:</span>
                  <span className="font-mono text-base font-bold text-[#5C5346] block tabular-nums">
                    {formatPrice(installment3Eur, currency)}/mes
                  </span>
                  <span className="inline-block text-[10px] bg-[#AFD5AA]/50 text-[#2D2821] px-2 py-0.5 rounded font-semibold">
                    0% TAE · Sense interessos
                  </span>
                </div>
              </div>

              <button
                onClick={handleCommissionMate}
                className="w-full py-3.5 px-6 rounded-xl font-semibold text-xs text-[#FFFCF7] bg-[#5C5346] hover:bg-[#2D2821] active:scale-[0.985] transition-all duration-200 shadow-md flex items-center justify-center gap-2 cursor-pointer uppercase tracking-wider"
              >
                <span>{t('custom.addToCart')}</span>
                <ArrowRight className="w-4 h-4 text-[#AFD5AA]" />
              </button>

              <div className="flex items-center justify-center gap-2 text-[11px] text-[#5C5346] pt-1">
                <ShieldCheck className="w-3.5 h-3.5 text-[#5C5346]" />
                <span>Fabricació artesanal personalitzada en 48-72h des de taller</span>
              </div>
            </div>
          </div>

          {/* Right Column: Customization Controls */}
          <div className="lg:col-span-6 space-y-4">
            {/* Step 1: Base Model */}
            <div className="p-5 rounded-xl bg-[#FFFCF7] border border-[#5C5346]/20 shadow-xs space-y-3">
              <span className="text-xs font-bold uppercase tracking-wider text-[#5C5346] block">
                {t('custom.step1')}
              </span>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {[
                  { id: 'imperial', name: 'Imperial Crioll', desc: 'Boca clàssica' },
                  { id: 'camionero', name: 'Camionero', desc: 'Boca extra ampla' },
                  { id: 'torpedo', name: 'Torpedo Charrúa', desc: 'Cònic uruguaià' },
                  { id: 'cuia', name: 'Cuia Gaúcha', desc: 'Porongo brasuca' },
                ].map((item) => (
                  <button
                    key={item.id}
                    onClick={() => setModel(item.id as 'imperial' | 'camionero' | 'torpedo' | 'cuia')}
                    className={`p-3 rounded-lg border text-left transition-all cursor-pointer ${
                      model === item.id
                        ? 'border-[#5C5346] bg-[#AFD5AA]/40 text-[#2D2821] ring-1 ring-[#5C5346] shadow-xs'
                        : 'border-[#5C5346]/20 hover:border-[#5C5346]/45 bg-[#FFFCF7] text-[#5C5346]'
                    }`}
                  >
                    <span className="font-bold text-xs block text-[#2D2821]">{item.name}</span>
                    <span className="text-[11px] text-[#5C5346] block mt-0.5">{item.desc}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Step 2: Virola Style */}
            <div className="p-5 rounded-xl bg-[#FFFCF7] border border-[#5C5346]/20 shadow-xs space-y-3">
              <span className="text-xs font-bold uppercase tracking-wider text-[#5C5346] block">
                {t('custom.step2')}
              </span>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {[
                  { id: 'flores', name: 'Cincelat Floral', price: '+12€', desc: 'Relleu crioll Areco' },
                  { id: 'pampa', name: 'Guarda Pampa', price: '+10€', desc: 'Greca gautxa pura' },
                  { id: 'sol', name: 'Sol de Mayo', price: '+16€', desc: 'Bronze daurat en relleu' },
                  { id: 'lisa', name: 'Alpaca Lisa', price: 'Inclòs', desc: 'Polit mirall nítid' },
                ].map((v) => (
                  <button
                    key={v.id}
                    onClick={() => setVirolaStyle(v.id as 'flores' | 'pampa' | 'sol' | 'lisa')}
                    className={`p-3 rounded-lg border text-left transition-all cursor-pointer ${
                      virolaStyle === v.id
                        ? 'border-[#5C5346] bg-[#AFD5AA]/40 text-[#2D2821] ring-1 ring-[#5C5346] shadow-xs'
                        : 'border-[#5C5346]/20 hover:border-[#5C5346]/45 bg-[#FFFCF7] text-[#5C5346]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-1">
                      <span className="font-bold text-xs text-[#2D2821]">{v.name}</span>
                      <span className="font-mono text-[10px] font-bold text-[#5C5346] bg-[#AFD5AA]/45 px-1.5 py-0.5 rounded">
                        {v.price}
                      </span>
                    </div>
                    <span className="text-[11px] text-[#5C5346] block mt-0.5">{v.desc}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Step 3: Leather Finish */}
            <div className="p-5 rounded-xl bg-[#FFFCF7] border border-[#5C5346]/20 shadow-xs space-y-3">
              <span className="text-xs font-bold uppercase tracking-wider text-[#5C5346] block">
                {t('custom.step3')}
              </span>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {[
                  { id: 'tabaco', name: 'Marró Tabac', color: 'bg-[#4B2C1B]', desc: 'Assaonat amb nous' },
                  { id: 'negro', name: 'Negre Atzabeja', color: 'bg-[#1D1C1A]', desc: 'Gra profund' },
                  { id: 'suela', name: 'Suela Natural', color: 'bg-[#8D4E23]', desc: 'Adobat vegetal pur' },
                  { id: 'crudo', name: 'Crudo Tientos', color: 'bg-[#D8BA8E]', desc: 'Cosit a mà (+8€)' },
                ].map((l) => (
                  <button
                    key={l.id}
                    onClick={() => setLeatherColor(l.id as 'negro' | 'tabaco' | 'suela' | 'crudo')}
                    className={`p-3 rounded-lg border text-left transition-all cursor-pointer ${
                      leatherColor === l.id
                        ? 'border-[#5C5346] bg-[#AFD5AA]/40 text-[#2D2821] ring-1 ring-[#5C5346] shadow-xs'
                        : 'border-[#5C5346]/20 hover:border-[#5C5346]/45 bg-[#FFFCF7] text-[#5C5346]'
                    }`}
                  >
                    <div className="flex items-center gap-1.5 mb-1">
                      <div className={`w-3.5 h-3.5 rounded-full border border-[#5C5346]/40 shrink-0 ${l.color}`} />
                      <span className="font-bold text-xs text-[#2D2821]">{l.name}</span>
                    </div>
                    <span className="text-[11px] text-[#5C5346] block">{l.desc}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Step 4: Live Laser Inscription */}
            <div className="p-5 rounded-xl bg-[#FFFCF7] border border-[#5C5346]/20 shadow-xs space-y-4">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold uppercase tracking-wider text-[#5C5346] block">
                  {t('custom.step4')}
                </span>
                <span className="text-xs text-[#2D2821] bg-[#AFD5AA]/45 px-2 py-0.5 rounded font-mono font-semibold">
                  +9,00 € (Inscripció Cincelada)
                </span>
              </div>

              <div className="space-y-3">
                <input
                  type="text"
                  maxLength={24}
                  value={engravingText}
                  onChange={(e) => setEngravingText(e.target.value)}
                  placeholder="Escriu les teves paraules a cincelar (ex: 'M.G.V.', 'Jordi 2026', 'Sol de Mayo')..."
                  className="w-full px-4 py-2.5 rounded-lg border border-[#5C5346]/30 bg-white text-[#2D2821] text-sm focus:outline-none focus:ring-2 focus:ring-[#5C5346] font-mono"
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                  <div>
                    <label className="block text-[11px] font-medium text-[#5C5346] mb-1">
                      Tipografia de l'orfebreria:
                    </label>
                    <div className="flex gap-1.5">
                      {[
                        { id: 'cursiva', label: 'Cursiva' },
                        { id: 'clasica', label: 'Clàssica' },
                        { id: 'gotica', label: 'Pampa' },
                      ].map((f) => (
                        <button
                          key={f.id}
                          type="button"
                          onClick={() => setFontStyle(f.id as 'cursiva' | 'clasica' | 'gotica')}
                          className={`flex-1 py-1.5 text-xs rounded-md border transition-colors cursor-pointer ${
                            fontStyle === f.id
                              ? 'bg-[#5C5346] text-[#FFFCF7] font-bold border-[#5C5346]'
                              : 'bg-[#FFFCF7] text-[#5C5346] border-[#5C5346]/25 hover:bg-[#AFD5AA]/30'
                          }`}
                        >
                          {f.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-medium text-[#5C5346] mb-1">
                      Motiu orfebre als laterals:
                    </label>
                    <div className="flex gap-1.5">
                      {[
                        { id: 'sol', label: 'Sol' },
                        { id: 'flor', label: 'Flor Lis' },
                        { id: 'laurel', label: 'Llorer' },
                        { id: 'pampa', label: 'Greca' },
                      ].map((m) => (
                        <button
                          key={m.id}
                          type="button"
                          onClick={() => setMotif(m.id as 'sol' | 'flor' | 'laurel' | 'pampa')}
                          className={`flex-1 py-1.5 text-xs rounded-md border transition-colors cursor-pointer ${
                            motif === m.id
                              ? 'bg-[#5C5346] text-[#FFFCF7] font-bold border-[#5C5346]'
                              : 'bg-[#FFFCF7] text-[#5C5346] border-[#5C5346]/25 hover:bg-[#AFD5AA]/30'
                          }`}
                        >
                          {m.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Fullscreen 3D Modal */}
      {is3DModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#2D2821]/85 backdrop-blur-md animate-in fade-in duration-200">
          <div className="relative w-full max-w-4xl h-[85vh] bg-[#2D2821] rounded-2xl border border-[#5C5346]/50 overflow-hidden shadow-2xl flex flex-col">
            <div className="p-4 bg-[#5C5346] border-b border-[#FFFCF7]/15 flex items-center justify-between shrink-0">
              <div className="flex items-center gap-2">
                <Box className="w-4 h-4 text-[#AFD5AA]" />
                <h3 className="font-display text-sm font-bold text-[#FFFCF7] uppercase tracking-wider">
                  Inspecció 3D 360° en Detall
                </h3>
              </div>
              <button
                onClick={() => setIs3DModalOpen(false)}
                className="p-1.5 rounded-lg text-[#FFFCF7] hover:bg-[#2D2821]/50 cursor-pointer"
              >
                ✕
              </button>
            </div>
            <div className="flex-1 relative">
              <Mate3DViewer
                model={model}
                virolaStyle={virolaStyle}
                leatherColor={leatherColor}
                engravingText={engravingText}
                fontStyle={fontStyle}
                motif={motif}
                currency={currency}
                totalPriceEur={totalCalculatedEur}
                onClose={() => setIs3DModalOpen(false)}
                isModal={true}
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
