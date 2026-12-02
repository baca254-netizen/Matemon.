import React, { useState, useEffect } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  Sparkles,
  Leaf,
  Phone,
  Truck,
  BookOpen,
  ShoppingBag,
} from 'lucide-react';
import {
  AppView,
  Currency,
  Language,
  OriginCountry,
  Product,
  CartItem,
  CartExtraSelection,
  ProductExtra,
} from './types';
import { PRODUCTS } from './data/products';
import { BLOG_POSTS } from './data/blog';
import { formatPrice, TRANSLATIONS } from './data/i18n';
import { TopAnnouncement } from './components/TopAnnouncement';
import { SidebarRail } from './components/SidebarRail';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { CustomChiseledStudio } from './components/CustomChiseledStudio';
import { ProductsSection } from './components/ProductsSection';
import { YerbaMateSection } from './components/YerbaMateSection';
import { AboutSection } from './components/AboutSection';
import { BlogSection } from './components/BlogSection';
import { SuppliersSection } from './components/SuppliersSection';
import { ArtisansSection } from './components/ArtisansSection';
import { FinancingExplainer } from './components/FinancingExplainer';
import { MateCultureGuide } from './components/MateCultureGuide';
import { SuggestionsSection } from './components/SuggestionsSection';
import { ContactQuoteSection } from './components/ContactQuoteSection';
import { ProductDetailModal } from './components/ProductDetailModal';
import { CartDrawer } from './components/CartDrawer';
import { OrderSuccessModal } from './components/OrderSuccessModal';
import { MateAssistant } from './components/MateAssistant';
import { CountryFlag } from './components/CountryFlag';
import { Footer } from './components/Footer';
import TrackingPage from './app/tracking/page';

const COUNTRY_TINT_RGB: Record<string, string> = {
  DEFAULT: 'rgba(35, 32, 27, 0.24)',
  AR: 'rgba(116, 172, 223, 0.34)',
  UY: 'rgba(37, 99, 235, 0.28)',
  BR: 'rgba(22, 163, 74, 0.28)',
  PY: 'rgba(220, 38, 38, 0.24)',
};

export default function App() {
  const [lang, setLang] = useState<Language>('ca');
  const [currency, setCurrency] = useState<Currency>('EUR');
  const [activeView, setActiveView] = useState<AppView>(() =>
    typeof window !== 'undefined' && window.location.pathname === '/tracking' ? 'tracking' : 'home'
  );

  // Dynamic Page Flag Theme & Filters
  const [activeCountryTheme, setActiveCountryTheme] = useState<OriginCountry | null>(null);
  const [selectedCountryFilter, setSelectedCountryFilter] = useState<OriginCountry | null>(null);
  const [selectedArtisanFilter, setSelectedArtisanFilter] = useState<string | null>(null);
  const [catalogCategoryTab, setCatalogCategoryTab] = useState<'all' | 'mates' | 'yerba' | 'accessories'>('all');
  const [yerbaCountryFilter, setYerbaCountryFilter] = useState<OriginCountry | 'all'>('all');

  const t = (key: string) => TRANSLATIONS[lang][key] || key;

  // Browser back/forward routing sync for /tracking
  useEffect(() => {
    const onPopState = () => {
      setActiveView(window.location.pathname === '/tracking' ? 'tracking' : 'home');
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  // Smooth spring-buffered scroll progress for Argentine Patagonia background
  const { scrollYProgress } = useScroll();
  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 70,
    damping: 22,
    restDelta: 0.001,
  });

  const globalBgY = useTransform(smoothScroll, [0, 1], ['0%', '-16%']);
  const globalBgScale = useTransform(smoothScroll, [0, 1], [1.02, 1.12]);

  // Assistant drawer open state
  const [isAssistantOpen, setIsAssistantOpen] = useState(false);

  // Cart state
  const [cartItems, setCartItems] = useState<CartItem[]>([
    {
      id: 'initial-sample-item',
      product: PRODUCTS[0],
      quantity: 1,
      selectedExtras: [
        {
          extraId: 'extra-engraving',
          name: 'Gravat Làser a la Virola',
          priceEur: 9.0,
          engravingText: 'Matemon · BCN 2026',
        },
      ],
    },
  ]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  // Product modal state
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isProductModalOpen, setIsProductModalOpen] = useState(false);

  // Automatically change page flag colors ONLY when entering products or sections related to a country
  useEffect(() => {
    if (isProductModalOpen && selectedProduct) {
      setActiveCountryTheme(selectedProduct.originCountry);
      return;
    }
    if (activeView === 'catalog') {
      setActiveCountryTheme(selectedCountryFilter);
      return;
    }
    if (activeView === 'yerba') {
      setActiveCountryTheme(yerbaCountryFilter === 'all' ? null : yerbaCountryFilter);
      return;
    }
    setActiveCountryTheme(null);
  }, [activeView, selectedCountryFilter, yerbaCountryFilter, isProductModalOpen, selectedProduct]);

  // Order Success modal state
  const [isSuccessModalOpen, setIsSuccessModalOpen] = useState(false);
  const [completedOrder, setCompletedOrder] = useState<{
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
  } | null>(null);

  const handleSelectView = (view: AppView, sectionAnchor?: string) => {
    setActiveView(view);
    const targetPath = view === 'tracking' ? '/tracking' : '/';
    if (window.location.pathname !== targetPath) {
      window.history.pushState({}, '', targetPath);
    }

    if (sectionAnchor) {
      setTimeout(() => {
        const el = document.getElementById(sectionAnchor);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleAboutNavigateSection = (sectionId: string) => {
    if (sectionId === 'artisans-section') {
      const el = document.getElementById('artisans-section');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
      return;
    }
    handleSelectView('catalog');
  };

  const handleOpenProductModal = (product: Product) => {
    setSelectedProduct(product);
    setIsProductModalOpen(true);
  };

  const handleAddToCart = (product: Product, quantity: number, extras: CartExtraSelection[]) => {
    const newItem: CartItem = {
      id: `cart-${product.id}-${Date.now()}`,
      product,
      quantity,
      selectedExtras: extras,
    };

    setCartItems((prev) => [newItem, ...prev]);
    setIsCartOpen(true);
  };

  const handleUpdateQuantity = (cartItemId: string, newQuantity: number) => {
    if (newQuantity <= 0) {
      handleRemoveItem(cartItemId);
      return;
    }
    setCartItems((prev) =>
      prev.map((item) => (item.id === cartItemId ? { ...item, quantity: newQuantity } : item))
    );
  };

  const handleRemoveItem = (cartItemId: string) => {
    setCartItems((prev) => prev.filter((item) => item.id !== cartItemId));
  };

  const handleAddExtraToItem = (cartItemId: string, extra: ProductExtra) => {
    setCartItems((prev) =>
      prev.map((item) => {
        if (item.id !== cartItemId) return item;
        const alreadyHas = item.selectedExtras.some((e) => e.extraId === extra.id);
        if (alreadyHas) return item;
        return {
          ...item,
          selectedExtras: [
            ...item.selectedExtras,
            {
              extraId: extra.id,
              name: extra.name[lang],
              priceEur: extra.priceEur,
            },
          ],
        };
      })
    );
  };

  const handleFilterByArtisan = (artisanId: string) => {
    setSelectedArtisanFilter(artisanId);
    setSelectedCountryFilter(null);
    setCatalogCategoryTab('mates');
    handleSelectView('catalog');
  };

  const handleSelectCatalogCountry = (country: OriginCountry | null) => {
    setSelectedCountryFilter(country);
  };

  const handleSelectYerbaCountry = (country: OriginCountry | 'all') => {
    setYerbaCountryFilter(country);
  };

  const handleFilterByCountry = (country: OriginCountry, category?: 'all' | 'mates' | 'yerba') => {
    if (category === 'yerba') {
      setYerbaCountryFilter(country);
      handleSelectView('yerba');
      return;
    }
    setSelectedCountryFilter(country);
    setSelectedArtisanFilter(null);
    if (category) {
      setCatalogCategoryTab(category);
    }
    handleSelectView('catalog');
  };

  const handleCheckoutComplete = (orderData: {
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
  }) => {
    setCompletedOrder(orderData);
    setIsCartOpen(false);
    setIsSuccessModalOpen(true);
    setCartItems([]);
  };

  const totalCartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const ambientTint = COUNTRY_TINT_RGB[activeCountryTheme || 'DEFAULT'];

  const viewTitles: Record<AppView, string> = {
    home: t('nav.all'),
    catalog: t('nav.all'),
    studio: t('nav.customizer'),
    yerba: `${t('nav.yerba')} & ${t('nav.guide')}`,
    about: `${t('nav.about')} & ${t('nav.artisans')}`,
    blog: t('nav.blog'),
    suppliers: t('nav.suppliers'),
    financing: t('nav.financing'),
    contact: `${t('nav.contactQuote')} & ${t('nav.suggestions')}`,
    tracking: t('nav.tracking'),
  };

  // Pick 4 diverse products across Mate, Thermos, Bombilla & Yerba for the Home Spotlight
  const spotlightIds = [
    'mate-imperial-gran-capitan',
    'termo-matero-acero-precision',
    'bombilla-pico-loro-cincelada',
    'yerba-compuesta-serrana-argentina',
  ];
  const featuredCatalogItems = spotlightIds
    .map((id) => PRODUCTS.find((p) => p.id === id))
    .filter((p): p is Product => Boolean(p));
  const showcaseProducts = featuredCatalogItems.length >= 4 ? featuredCatalogItems : PRODUCTS.slice(0, 4);

  // Pick 3 spotlight blog articles for Home Magazine panel
  const featuredBlogPosts = BLOG_POSTS.slice(0, 3);

  const quickActionTiles: {
    view: AppView;
    title: string;
    subtitle: string;
    icon: React.ComponentType<{ className?: string }>;
  }[] = [
    {
      view: 'studio',
      title: t('nav.customizer'),
      subtitle: 'Modela el mate en 3D i grava la teva virola.',
      icon: Sparkles,
    },
    {
      view: 'yerba',
      title: `${t('nav.yerba')} & ${t('nav.guide')}`,
      subtitle: 'Varietats PU1, Chimarrão, Tereré i guia dels 78°C.',
      icon: Leaf,
    },
    {
      view: 'tracking',
      title: t('nav.tracking'),
      subtitle: 'Consulta la ubicació exacta del teu paquet.',
      icon: Truck,
    },
    {
      view: 'contact',
      title: t('nav.contactQuote'),
      subtitle: 'Pressupostos a mida, tallers i suggeriments.',
      icon: Phone,
    },
  ];

  return (
    <div
      data-country-theme={activeCountryTheme || undefined}
      className="country-theme-root min-h-screen relative flex flex-col font-sans bg-[#23201B] text-[#2D2821] selection:bg-[#AFD5AA] selection:text-[#2D2821] overflow-x-clip"
    >
      {/* Full-Bleed Argentine Patagonia Landscape Background (Fixed Parallax Canvas) */}
      <div aria-hidden="true" className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
        <motion.img
          style={{ y: globalBgY, scale: globalBgScale }}
          src="/src/assets/images/argentina_landscape_backdrop_1796235264948.jpg"
          alt=""
          referrerPolicy="no-referrer"
          className="w-full h-[126vh] object-cover object-center will-change-transform opacity-90"
        />

        {/* Subtle Atmospheric Scrim + Smooth Country Flag Tint */}
        <div className="absolute inset-0 flag-scrim-layer" />
        <motion.div
          animate={{ backgroundColor: ambientTint }}
          transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0"
        />
      </div>

      {/* Asymmetric Studio Layout: Sticky Left Rail on Desktop + Open Panoramic Canvas Right */}
      <div className="relative z-10 flex flex-col lg:flex-row flex-1 min-h-screen">
        {/* Desktop Vertical Navigation Rail */}
        <SidebarRail
          lang={lang}
          onSelectLang={setLang}
          currency={currency}
          onSelectCurrency={setCurrency}
          cartCount={totalCartCount}
          onOpenCart={() => setIsCartOpen(true)}
          activeView={activeView}
          onSelectView={handleSelectView}
        />

        {/* Right Main Content Column */}
        <div className="flex-1 min-w-0 flex flex-col">
          {/* Top Announcement Strip */}
          <div className="relative z-40">
            <TopAnnouncement lang={lang} activeCountryTheme={activeCountryTheme} />
          </div>

          {/* Mobile / Tablet Compact Top Navbar (< lg) */}
          <Navbar
            lang={lang}
            onSelectLang={setLang}
            currency={currency}
            onSelectCurrency={setCurrency}
            cartCount={totalCartCount}
            onOpenCart={() => setIsCartOpen(true)}
            activeView={activeView}
            onSelectView={handleSelectView}
            onFilterCountry={handleFilterByCountry}
            onOpenAssistant={() => setIsAssistantOpen(true)}
          />

          <main className="flex-1 relative z-10">
            {activeView === 'home' ? (
              <>
                <Hero
                  lang={lang}
                  onExploreMates={() => handleSelectView('catalog')}
                  onOpenCustomizer={() => handleSelectView('studio')}
                />

                {/* Asymmetric Two-Column Showcase: Catalog Preview (7 cols) + Editorial Blog (5 cols) */}
                <section className="py-10 lg:py-14">
                  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
                    <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 lg:gap-8 items-stretch">
                      {/* Left 7 Cols: Curated Catalog Spotlight -> Dedicated Catalog Section */}
                      <div className="xl:col-span-7 bg-[#FFFCF7]/90 backdrop-blur-md border border-[#FFFCF7]/40 rounded-2xl p-5 sm:p-7 shadow-2xl flex flex-col justify-between gap-6">
                        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 border-b border-[#5C5346]/15 pb-4">
                          <div>
                            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#2D2821] tracking-tight">
                              {t('catalog.title')}
                            </h2>
                            <p className="text-xs sm:text-sm text-[#5C5346] mt-1">
                              {t('catalog.subtitle')}
                            </p>
                          </div>
                          <button
                            onClick={() => handleSelectView('catalog')}
                            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg flag-accent-btn text-xs font-semibold cursor-pointer whitespace-nowrap self-start sm:self-auto"
                          >
                            <ShoppingBag className="w-3.5 h-3.5" />
                            <span>Veure els {PRODUCTS.length} productes</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          {showcaseProducts.map((product) => (
                            <div
                              key={product.id}
                              onClick={() => handleOpenProductModal(product)}
                              className="group bg-white/95 rounded-xl border border-[#5C5346]/15 overflow-hidden shadow-xs hover:shadow-md transition-all cursor-pointer flex flex-col"
                            >
                              <div className="relative h-40 overflow-hidden bg-[#5C5346]/10">
                                <img
                                  src={product.image}
                                  alt={product.name[lang]}
                                  referrerPolicy="no-referrer"
                                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                />
                                <div className="absolute top-2.5 left-2.5 px-2 py-1 rounded-md bg-[#23201B]/80 backdrop-blur-sm text-[#FFFCF7] text-[10px] font-semibold flex items-center gap-1.5">
                                  <CountryFlag
                                    country={product.originCountry}
                                    className="w-3.5 h-2.5 rounded-[2px]"
                                  />
                                  <span>{product.originCountry}</span>
                                </div>
                              </div>

                              <div className="p-3.5 flex-1 flex flex-col justify-between gap-2">
                                <div>
                                  <h3 className="font-display text-sm font-bold text-[#2D2821] line-clamp-1">
                                    {product.name[lang]}
                                  </h3>
                                  <p className="text-[11px] text-[#5C5346] line-clamp-2 mt-0.5">
                                    {product.shortDescription[lang]}
                                  </p>
                                </div>
                                <div className="flex items-center justify-between pt-2 border-t border-[#5C5346]/10">
                                  <span className="font-mono text-sm font-bold text-[#2D2821] tabular-nums">
                                    {formatPrice(product.priceEur, currency)}
                                  </span>
                                  <span className="text-[11px] font-semibold flag-accent-text flex items-center gap-1">
                                    <span>{t('card.viewDetail')}</span>
                                    <ArrowRight className="w-3 h-3" />
                                  </span>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Right 5 Cols: Editorial Blog Spotlight -> Dedicated Blog Section */}
                      <div className="xl:col-span-5 bg-[#23201B]/86 backdrop-blur-md border border-[#FFFCF7]/20 rounded-2xl p-5 sm:p-7 shadow-2xl text-[#FFFCF7] flex flex-col justify-between gap-5">
                        <div className="flex items-center justify-between gap-3 border-b border-[#FFFCF7]/15 pb-4">
                          <div>
                            <span className="text-[11px] font-semibold text-[#AFD5AA] block">
                              Revista Matera · {BLOG_POSTS.length} articles
                            </span>
                            <h2 className="font-display text-2xl font-bold text-[#FFFCF7] tracking-tight mt-0.5">
                              {t('nav.blog')}
                            </h2>
                          </div>
                          <button
                            onClick={() => handleSelectView('blog')}
                            className="p-2 rounded-lg bg-[#AFD5AA] text-[#2D2821] hover:bg-[#FFFCF7] transition-colors cursor-pointer"
                            title={t('nav.blog')}
                          >
                            <BookOpen className="w-4 h-4" />
                          </button>
                        </div>

                        <div className="space-y-3.5 flex-1">
                          {featuredBlogPosts.map((post) => (
                            <button
                              key={post.id}
                              onClick={() => handleSelectView('blog')}
                              className="w-full text-left group p-3 rounded-xl bg-[#FFFCF7]/10 hover:bg-[#FFFCF7]/16 border border-[#FFFCF7]/12 transition-colors flex items-center gap-3.5 cursor-pointer"
                            >
                              <img
                                src={post.image}
                                alt={post.title[lang]}
                                referrerPolicy="no-referrer"
                                className="w-20 h-20 rounded-lg object-cover shrink-0 border border-[#FFFCF7]/15"
                              />
                              <div className="min-w-0 flex-1 space-y-1">
                                <div className="flex items-center gap-2 text-[10px] text-[#AFD5AA] font-semibold">
                                  <span>{post.category[lang]}</span>
                                  <span>·</span>
                                  <span>{post.readTime[lang]}</span>
                                </div>
                                <h3 className="font-display text-sm font-bold text-[#FFFCF7] line-clamp-2 group-hover:text-[#AFD5AA] transition-colors">
                                  {post.title[lang]}
                                </h3>
                                <p className="text-[11px] text-[#FFFCF7]/75 line-clamp-1">
                                  {post.excerpt[lang]}
                                </p>
                              </div>
                            </button>
                          ))}
                        </div>

                        <button
                          onClick={() => handleSelectView('blog')}
                          className="w-full py-2.5 px-4 rounded-xl bg-[#AFD5AA] hover:bg-[#FFFCF7] text-[#2D2821] text-xs font-bold flex items-center justify-center gap-2 cursor-pointer transition-colors"
                        >
                          <span>Obrir Secció Blog completa ({BLOG_POSTS.length} articles)</span>
                          <ArrowRight className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    {/* Compact 4-Tile Studio Access Strip */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
                      {quickActionTiles.map((tile) => {
                        const Icon = tile.icon;
                        return (
                          <button
                            key={tile.view}
                            onClick={() => handleSelectView(tile.view)}
                            className="group text-left p-4 rounded-xl bg-[#FFFCF7]/90 hover:bg-[#FFFCF7] backdrop-blur-md border border-[#FFFCF7]/40 shadow-lg flex items-center justify-between gap-3 cursor-pointer transition-all"
                          >
                            <div className="flex items-center gap-3 min-w-0">
                              <div className="w-10 h-10 rounded-xl bg-[#AFD5AA]/50 text-[#2D2821] flex items-center justify-center shrink-0">
                                <Icon className="w-5 h-5" />
                              </div>
                              <div className="min-w-0">
                                <h3 className="font-display text-sm font-bold text-[#2D2821] truncate">
                                  {tile.title}
                                </h3>
                                <p className="text-[11px] text-[#5C5346] line-clamp-1 mt-0.5">
                                  {tile.subtitle}
                                </p>
                              </div>
                            </div>
                            <ArrowRight className="w-4 h-4 text-[#5C5346] group-hover:translate-x-0.5 transition-transform shrink-0" />
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </section>
              </>
            ) : (
              <div>
                {/* Focused Sub-view Return Bar */}
                {activeView !== 'tracking' && (
                  <div className="bg-[#FFFCF7]/90 backdrop-blur-md border-b border-[#5C5346]/15">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between gap-4">
                      <button
                        onClick={() => handleSelectView('home')}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#5C5346] hover:text-[#2D2821] cursor-pointer"
                      >
                        <ArrowLeft className="w-4 h-4" />
                        <span>Tornar a la Portada</span>
                      </button>
                      <span className="font-display text-xs font-bold text-[#2D2821] truncate">
                        {viewTitles[activeView]}
                      </span>
                    </div>
                  </div>
                )}

                {activeView === 'catalog' && (
                  <ProductsSection
                    lang={lang}
                    currency={currency}
                    onOpenProductModal={handleOpenProductModal}
                    onOpenStudio={() => handleSelectView('studio')}
                    selectedArtisanFilter={selectedArtisanFilter}
                    onClearArtisanFilter={() => setSelectedArtisanFilter(null)}
                    selectedCountryFilter={selectedCountryFilter}
                    onSelectCountryFilter={handleSelectCatalogCountry}
                    activeCategoryTab={catalogCategoryTab}
                    onCategoryTabChange={setCatalogCategoryTab}
                  />
                )}

                {activeView === 'studio' && (
                  <CustomChiseledStudio
                    lang={lang}
                    currency={currency}
                    onAddToCart={handleAddToCart}
                  />
                )}

                {activeView === 'yerba' && (
                  <>
                    <YerbaMateSection
                      lang={lang}
                      currency={currency}
                      onOpenProductModal={handleOpenProductModal}
                      selectedCountry={yerbaCountryFilter}
                      onSelectCountry={handleSelectYerbaCountry}
                    />
                    <MateCultureGuide lang={lang} />
                  </>
                )}

                {activeView === 'about' && (
                  <>
                    <AboutSection
                      lang={lang}
                      onNavigateSection={handleAboutNavigateSection}
                    />
                    <ArtisansSection
                      lang={lang}
                      onFilterByArtisan={handleFilterByArtisan}
                    />
                  </>
                )}

                {activeView === 'blog' && <BlogSection lang={lang} />}

                {activeView === 'suppliers' && <SuppliersSection lang={lang} />}

                {activeView === 'financing' && (
                  <FinancingExplainer lang={lang} currency={currency} />
                )}

                {activeView === 'contact' && (
                  <>
                    <ContactQuoteSection lang={lang} />
                    <SuggestionsSection lang={lang} />
                  </>
                )}

                {activeView === 'tracking' && (
                  <TrackingPage onBackToStore={() => handleSelectView('home', 'hero')} />
                )}
              </div>
            )}
          </main>

          {/* Footer with Enlarged Logo, Slogan, Contact Info, Educational Disclaimer & Version Date */}
          <Footer lang={lang} onSelectView={handleSelectView} />
        </div>
      </div>

      {/* Modals & Drawers */}
      <ProductDetailModal
        product={selectedProduct}
        isOpen={isProductModalOpen}
        onClose={() => setIsProductModalOpen(false)}
        lang={lang}
        currency={currency}
        onAddToCart={handleAddToCart}
        onSelectArtisan={handleFilterByArtisan}
        onOpenStudio={() => handleSelectView('studio')}
      />

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onAddExtraToItem={handleAddExtraToItem}
        lang={lang}
        currency={currency}
        onCheckoutComplete={handleCheckoutComplete}
      />

      {completedOrder && (
        <OrderSuccessModal
          isOpen={isSuccessModalOpen}
          onClose={() => setIsSuccessModalOpen(false)}
          orderId={completedOrder.orderId}
          items={completedOrder.items}
          totalEur={completedOrder.totalEur}
          financingMonths={completedOrder.financingMonths}
          customerData={completedOrder.customerData}
          currency={currency}
          lang={lang}
        />
      )}

      {/* Floating Side Closed Guided Options Assistant */}
      <MateAssistant
        lang={lang}
        isOpen={isAssistantOpen}
        onToggleOpen={setIsAssistantOpen}
        onSelectView={handleSelectView}
      />
    </div>
  );
}
