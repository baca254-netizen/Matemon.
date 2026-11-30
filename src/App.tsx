import React, { useState, useEffect } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'motion/react';
import { Currency, Language, OriginCountry, Product, CartItem, CartExtraSelection, ProductExtra } from './types';
import { PRODUCTS } from './data/products';
import { TopAnnouncement } from './components/TopAnnouncement';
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
import { Footer } from './components/Footer';
import TrackingPage from './app/tracking/page';

const COUNTRY_TINT_RGB: Record<string, string> = {
  DEFAULT: 'rgba(224, 242, 254, 0.34)',
  AR: 'rgba(116, 172, 223, 0.34)',
  UY: 'rgba(37, 99, 235, 0.28)',
  BR: 'rgba(22, 163, 74, 0.28)',
  PY: 'rgba(220, 38, 38, 0.24)',
};

export default function App() {
  const [lang, setLang] = useState<Language>('ca');
  const [currency, setCurrency] = useState<Currency>('EUR');
  const [currentPage, setCurrentPage] = useState<'store' | 'tracking'>(() =>
    typeof window !== 'undefined' && window.location.pathname === '/tracking' ? 'tracking' : 'store'
  );

  // Dynamic Page Flag Theme & Filters
  const [activeCountryTheme, setActiveCountryTheme] = useState<OriginCountry | null>(null);
  const [selectedCountryFilter, setSelectedCountryFilter] = useState<OriginCountry | null>(null);
  const [selectedArtisanFilter, setSelectedArtisanFilter] = useState<string | null>(null);
  const [catalogCategoryTab, setCatalogCategoryTab] = useState<'all' | 'mates' | 'yerba'>('mates');
  const [yerbaCountryFilter, setYerbaCountryFilter] = useState<OriginCountry | 'all'>('all');

  // Browser back/forward routing sync for /tracking
  useEffect(() => {
    const onPopState = () => {
      setCurrentPage(window.location.pathname === '/tracking' ? 'tracking' : 'store');
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  // Smooth spring-buffered scroll progress for silky page-wide motion
  const { scrollYProgress } = useScroll();
  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 70,
    damping: 22,
    restDelta: 0.001,
  });

  // Full-page background parallax movement
  const globalBgY = useTransform(smoothScroll, [0, 1], ['0%', '-26%']);
  const globalBgScale = useTransform(smoothScroll, [0, 1], [1.05, 1.18]);

  // Dedicated secondary floating Mate image gliding smoothly along with page scroll
  const floatingMateY = useTransform(smoothScroll, [0, 1], ['8vh', '72vh']);
  const floatingMateX = useTransform(smoothScroll, [0, 0.5, 1], ['2vw', '-8vw', '4vw']);
  const floatingMateRotate = useTransform(smoothScroll, [0, 1], [-8, 16]);
  const floatingMateScale = useTransform(smoothScroll, [0, 0.5, 1], [0.95, 1.08, 0.98]);

  // Floating AI Assistant open state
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

  const handleOpenTracking = () => {
    setCurrentPage('tracking');
    if (window.location.pathname !== '/tracking') {
      window.history.pushState({}, '', '/tracking');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigateSection = (sectionId: string) => {
    if (currentPage !== 'store') {
      setCurrentPage('store');
      if (window.location.pathname !== '/') {
        window.history.pushState({}, '', '/');
      }
      setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 60);
      return;
    }

    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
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
    handleNavigateSection('catalog');
  };

  const handleSelectCatalogCountry = (country: OriginCountry | null) => {
    setSelectedCountryFilter(country);
    setActiveCountryTheme(country);
  };

  const handleSelectYerbaCountry = (country: OriginCountry | 'all') => {
    setYerbaCountryFilter(country);
    setActiveCountryTheme(country === 'all' ? null : country);
  };

  const handleSelectFlagTheme = (country: OriginCountry | null) => {
    setActiveCountryTheme(country);
    setSelectedCountryFilter(country);
    setYerbaCountryFilter(country ?? 'all');
  };

  const handleFilterByCountry = (country: OriginCountry, category?: 'all' | 'mates' | 'yerba') => {
    setActiveCountryTheme(country);
    if (category === 'yerba') {
      setYerbaCountryFilter(country);
      handleNavigateSection('yerba-section');
      return;
    }
    setSelectedCountryFilter(country);
    setSelectedArtisanFilter(null);
    if (category) {
      setCatalogCategoryTab(category);
    }
    handleNavigateSection('catalog');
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

  return (
    <div
      data-country-theme={activeCountryTheme || undefined}
      className="country-theme-root min-h-screen relative flex flex-col font-sans selection:bg-sky-200 selection:text-sky-900 overflow-x-clip"
    >
      {/* Full-Page Fixed Parallax Background Landscape + Scroll-Gliding Companion Mate Image */}
      <div
        aria-hidden="true"
        className="fixed inset-0 z-0 pointer-events-none overflow-hidden"
      >
        <motion.img
          style={{ y: globalBgY, scale: globalBgScale }}
          src="/src/assets/images/hero_yerba_pampa_parallax_1794859343290.jpg"
          alt=""
          referrerPolicy="no-referrer"
          className="w-full h-[142vh] object-cover object-center will-change-transform"
        />

        {/* Dynamic Flag Gradient Scrim + Silky Framer Motion Color Wash */}
        <div className="absolute inset-0 flag-scrim-layer" />
        <motion.div
          animate={{ backgroundColor: ambientTint }}
          transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0"
        />

        {/* Dedicated Scroll-Synchronized Floating Mate Image */}
        <motion.div
          style={{
            y: floatingMateY,
            x: floatingMateX,
            rotate: floatingMateRotate,
            scale: floatingMateScale,
          }}
          className="absolute right-2 sm:right-8 lg:right-14 top-0 w-44 h-44 sm:w-64 sm:h-64 lg:w-80 lg:h-80 rounded-full overflow-hidden opacity-45 sm:opacity-55 shadow-2xl border-4 border-white/65 will-change-transform"
        >
          <img
            src="/src/assets/images/mate_imperial_alpaca_1793815552170.jpg"
            alt=""
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900/20 to-transparent" />
        </motion.div>
      </div>

      {/* Top Slim Announcement Banner (now shifts color smoothly per country flag!) */}
      <div className="relative z-40">
        <TopAnnouncement lang={lang} activeCountryTheme={activeCountryTheme} />
      </div>

      {/* Top Navigation Bar */}
      <Navbar
        lang={lang}
        onSelectLang={setLang}
        currency={currency}
        onSelectCurrency={setCurrency}
        cartCount={totalCartCount}
        onOpenCart={() => setIsCartOpen(true)}
        onNavigateSection={handleNavigateSection}
        onFilterCountry={handleFilterByCountry}
        onOpenAssistant={() => setIsAssistantOpen(true)}
        activeCountryTheme={activeCountryTheme}
        onSelectFlagTheme={handleSelectFlagTheme}
        onOpenTracking={handleOpenTracking}
      />

      {/* Main Content */}
      <main className="flex-1 relative z-10">
        {currentPage === 'tracking' ? (
          <TrackingPage onBackToStore={() => handleNavigateSection('hero')} />
        ) : (
          <>
            {/* Frosted Hero Section over Global Parallax Background */}
            <Hero
              lang={lang}
              onExploreMates={() => handleNavigateSection('catalog')}
              onOpenCustomizer={() => handleNavigateSection('custom-studio')}
            />

            {/* Custom 3D Chiseled Mate Atelier */}
            <CustomChiseledStudio
              lang={lang}
              currency={currency}
              onAddToCart={handleAddToCart}
            />

            {/* Mates Catalog */}
            <ProductsSection
              lang={lang}
              currency={currency}
              onOpenProductModal={handleOpenProductModal}
              selectedArtisanFilter={selectedArtisanFilter}
              onClearArtisanFilter={() => setSelectedArtisanFilter(null)}
              selectedCountryFilter={selectedCountryFilter}
              onSelectCountryFilter={handleSelectCatalogCountry}
              activeCategoryTab={catalogCategoryTab}
              onCategoryTabChange={setCatalogCategoryTab}
            />

            {/* Real Yerba Mate Department */}
            <YerbaMateSection
              lang={lang}
              currency={currency}
              onOpenProductModal={handleOpenProductModal}
              selectedCountry={yerbaCountryFilter}
              onSelectCountry={handleSelectYerbaCountry}
            />

            {/* Qui Som / About Us */}
            <AboutSection
              lang={lang}
              onNavigateSection={handleNavigateSection}
            />

            {/* Blog & Cultura Matera */}
            <BlogSection lang={lang} />

            {/* Verified Suppliers Directory */}
            <SuppliersSection lang={lang} />

            {/* Master Artisans Showcase */}
            <ArtisansSection
              lang={lang}
              onFilterByArtisan={handleFilterByArtisan}
            />

            {/* 0% Financing Simulator */}
            <FinancingExplainer lang={lang} currency={currency} />

            {/* Quick Mate Curing & Brewing Guide */}
            <MateCultureGuide lang={lang} />

            {/* Messages & Suggestions */}
            <SuggestionsSection lang={lang} />

            {/* Direct Contact & Quote Request Forms (Formspree) */}
            <ContactQuoteSection lang={lang} />
          </>
        )}
      </main>

      {/* Modals & Drawers */}
      <ProductDetailModal
        product={selectedProduct}
        isOpen={isProductModalOpen}
        onClose={() => setIsProductModalOpen(false)}
        lang={lang}
        currency={currency}
        onAddToCart={handleAddToCart}
        onSelectArtisan={handleFilterByArtisan}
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

      {/* Floating Side AI Assistant ("Com puc ajudar-te?") */}
      <MateAssistant
        lang={lang}
        isOpen={isAssistantOpen}
        onToggleOpen={setIsAssistantOpen}
      />

      {/* Footer with Contact Info & Educational Disclaimer */}
      <Footer
        lang={lang}
        onNavigateSection={handleNavigateSection}
        onOpenTracking={handleOpenTracking}
      />
    </div>
  );
}
