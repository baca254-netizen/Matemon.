export type Language = 'ca' | 'es' | 'en' | 'fr' | 'pt';

export type Currency = 'EUR' | 'USD' | 'ARS' | 'GBP';

export type OriginCountry = 'AR' | 'UY' | 'BR' | 'PY';

export type AppView =
  | 'home'
  | 'catalog'
  | 'studio'
  | 'yerba'
  | 'about'
  | 'suppliers'
  | 'blog'
  | 'financing'
  | 'contact'
  | 'tracking';

export interface CustomMateConfig {
  baseModel: 'imperial' | 'camionero' | 'torpedo' | 'cuia_brasilera';
  virolaStyle: 'alpaca_flores' | 'alpaca_guarda_pampa' | 'alpaca_sol_mayo' | 'alpaca_lisa';
  leatherColor: 'negro' | 'tabaco' | 'suela' | 'crudo_tiento';
  engravingText: string;
  engravingFont: 'cursiva' | 'clasica' | 'gotica';
  engravingMotif: 'sol_mayo' | 'flor_lis' | 'laurel' | 'pampa' | 'ninguno';
  baseLegs: '4_patas_cuero' | 'base_circular_alpaca';
  totalPriceEur: number;
}

export interface VerifiedSupplier {
  id: string;
  name: string;
  businessName: string;
  registrationNumber: string;
  country: OriginCountry;
  countryName: Record<Language, string>;
  region: string;
  specialty: Record<Language, string>;
  certifications: string[];
  verificationDate: string;
  verifiedBy: string;
  auditNotes: Record<Language, string>;
  representative: string;
  logoBadge: string;
}

export interface CurrencyRate {
  code: Currency;
  symbol: string;
  rate: number; // relative to EUR = 1
  prefix: boolean;
}

export interface ArtisanProducer {
  id: string;
  name: string;
  workshop: string;
  location: string;
  province: string;
  country: string;
  experienceYears: number;
  craftSpecialty: string;
  story: Record<Language, string>;
  techniques: Record<Language, string[]>;
  image: string;
  badge: Record<Language, string>;
}

export interface ProductExtra {
  id: string;
  name: Record<Language, string>;
  description: Record<Language, string>;
  priceEur: number;
  isEngraving?: boolean;
  category: 'bombilla' | 'care' | 'thermo' | 'bag' | 'yerba';
  icon: string;
}

export interface Product {
  id: string;
  slug: string;
  name: Record<Language, string>;
  category: 'mate' | 'yerba' | 'accessory';
  subCategory: 'imperial' | 'camionero' | 'torpedo' | 'algarrobo' | 'cuia' | 'guampa' | 'bombilla' | 'termo' | 'organica' | 'barbacua' | 'despalada' | 'chimarrao' | 'terere';
  originCountry: OriginCountry;
  shortDescription: Record<Language, string>;
  fullDescription: Record<Language, string>;
  priceEur: number;
  featured: boolean;
  image: string;
  additionalImages?: string[];
  artisanId: string;
  materials: Record<Language, string[]>;
  capacity?: string;
  weightGrams?: number;
  originBadge: Record<Language, string>;
  // For yerba:
  tastingNotes?: {
    intensity: number; // 1-5
    bitterness: number; // 1-5
    body: number; // 1-5
    cutType: Record<Language, string>;
    dryingMethod: Record<Language, string>;
    agingMonths: number;
  };
  inStock: boolean;
  stockCount: number;
}

export interface CartExtraSelection {
  extraId: string;
  name: string;
  priceEur: number;
  engravingText?: string;
}

export interface CartItem {
  id: string;
  product: Product;
  quantity: number;
  selectedExtras: CartExtraSelection[];
}

export interface FinancingOption {
  installments: number; // 1, 3, 6, 12
  interestRate: number; // 0 for 3, 0.05 for 6, etc.
  name: Record<Language, string>;
  badge?: Record<Language, string>;
}
