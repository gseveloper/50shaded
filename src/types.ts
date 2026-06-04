/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Product {
  id: string;
  name: string;
  category: string; // 'Custom Wigs' | 'Bundles' | 'Bundle Deals' | 'Frontals' | 'Closures' | 'Combo Deals' | 'In Stock' | 'Hair Accessories'
  description: string;
  basePrice: number;
  image: string;
  tags?: string[];
  inStock?: boolean;
  stockQty?: number;
  isCustom?: boolean;

  // Pricing structure variables supported
  isVariable?: boolean;
  lengths?: string[]; // e.g. ["14\"", "16\"", "18\""]
  textures?: string[]; // e.g. ["Straight", "Body Wave", "Deep Wave"]
  qualities?: string[]; // e.g. ["Virgin Premium", "Double Drawn Luxury"]
  laceTypes?: string[]; // e.g. ["Transparent", "HD Lace"]
  capSizes?: string[]; // e.g. ["Small 21\"", "Medium 22\"", "Large 24\""]
  laceSizes?: string[]; // e.g. ["4x4", "5x5", "13x4", "13x6"]
  bundleSets?: string[]; // e.g. ["14/16/18", "16/18/20", "14/14/14", "16/16/16"]
  colors?: string[]; // e.g. ["Natural Black", "Jet Black", "613 Blonde", "Ginger"]
  
  // Custom metadata for display
  includes?: string;
  processingEstimate?: string;
}

export interface CartItem {
  id: string; // unique item id (composite: product_id + options hash)
  product: Product;
  quantity: number;
  selectedLength: string;
  selectedTexture?: string;
  selectedQuality?: string;
  selectedLaceType?: string;
  selectedCapSize?: string;
  selectedLaceSize?: string;
  selectedBundleSet?: string;
  selectedColor?: string;
  unitPrice: number;
}

export interface Review {
  id: string;
  author: string;
  rating: number;
  date: string;
  comment: string;
  verified: boolean;
}

export interface BlogPost {
  id: string;
  title: string;
  category: string;
  publishDate: string;
  excerpt: string;
  content: string;
  image: string;
  youtubeId?: string;
}

export interface WooCommerceConfig {
  apiUrl: string;
  consumerKey: string;
  consumerSecret: string;
}

export interface CustomizerSettings {
  primaryColor: string; // e.g. '#ec4899' or '#f43f5e'
  secondaryColor: string; // e.g. '#000000'
  accentColor: string; // e.g. '#fbcfe8'
  typography: 'Classic Sans' | 'Space Tech' | 'Serif Luxury';
  heroHeadline: string;
  heroSubheadline: string;
  enableSnowEffect: boolean;
}
