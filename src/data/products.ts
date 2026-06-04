/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Product } from '../types';

// Precise Pricing Tables from the PDF

export const BUNDLE_PRICES: Record<string, { virgin: number; doubleDrawn: number }> = {
  "14\"": { virgin: 130, doubleDrawn: 165 },
  "16\"": { virgin: 145, doubleDrawn: 180 },
  "18\"": { virgin: 160, doubleDrawn: 195 },
  "20\"": { virgin: 175, doubleDrawn: 210 },
  "22\"": { virgin: 195, doubleDrawn: 230 },
  "24\"": { virgin: 215, doubleDrawn: 250 },
  "26\"": { virgin: 240, doubleDrawn: 275 },
  "28\"": { virgin: 265, doubleDrawn: 300 },
  "30\"": { virgin: 295, doubleDrawn: 330 },
  "32\"": { virgin: 325, doubleDrawn: 360 }
};

export const TEXTURE_ADD_ONS: Record<string, number> = {
  "Straight": 0,
  "Body Wave": 0,
  "Loose Wave": 0,
  "Deep Wave": 10,
  "Water Wave": 10,
  "Kinky Curly": 15,
  "Burmese Curly": 15
};

export const STAGGERED_BUNDLE_DEALS: Record<string, { virgin: number; doubleDrawn: number }> = {
  "14/16/18": { virgin: 420, doubleDrawn: 520 },
  "16/18/20": { virgin: 465, doubleDrawn: 565 },
  "18/20/22": { virgin: 520, doubleDrawn: 620 },
  "20/22/24": { virgin: 585, doubleDrawn: 685 },
  "22/24/26": { virgin: 650, doubleDrawn: 750 },
  "24/26/28": { virgin: 720, doubleDrawn: 820 },
  "26/28/30": { virgin: 800, doubleDrawn: 900 },
  "28/30/32": { virgin: 885, doubleDrawn: 985 }
};

export const SAME_LENGTH_BUNDLE_DEALS: Record<string, { virgin: number; doubleDrawn: number }> = {
  "14/14/14": { virgin: 390, doubleDrawn: 490 },
  "16/16/16": { virgin: 435, doubleDrawn: 535 },
  "18/18/18": { virgin: 480, doubleDrawn: 580 },
  "20/20/20": { virgin: 525, doubleDrawn: 625 },
  "22/22/22": { virgin: 585, doubleDrawn: 685 },
  "24/24/24": { virgin: 645, doubleDrawn: 745 },
  "26/26/26": { virgin: 720, doubleDrawn: 820 },
  "28/28/28": { virgin: 795, doubleDrawn: 895 },
  "30/30/30": { virgin: 885, doubleDrawn: 985 },
  "32/32/32": { virgin: 975, doubleDrawn: 1075 }
};

// Wig Pricing - 13x4 Standard base mapping [Length][LaceType + "_" + Quality]
export const CUSTOM_WIG_PRICES: Record<string, Record<string, number>> = {
  "14\"": {
    "Transparent_Virgin Premium": 425,
    "HD_Virgin Premium": 525,
    "Transparent_Double Drawn Luxury": 525,
    "HD_Double Drawn Luxury": 625
  },
  "16\"": {
    "Transparent_Virgin Premium": 465,
    "HD_Virgin Premium": 575,
    "Transparent_Double Drawn Luxury": 565,
    "HD_Double Drawn Luxury": 675
  },
  "18\"": {
    "Transparent_Virgin Premium": 510,
    "HD_Virgin Premium": 635,
    "Transparent_Double Drawn Luxury": 610,
    "HD_Double Drawn Luxury": 735
  },
  "20\"": {
    "Transparent_Virgin Premium": 560,
    "HD_Virgin Premium": 700,
    "Transparent_Double Drawn Luxury": 660,
    "HD_Double Drawn Luxury": 800
  },
  "22\"": {
    "Transparent_Virgin Premium": 625,
    "HD_Virgin Premium": 780,
    "Transparent_Double Drawn Luxury": 765,
    "HD_Double Drawn Luxury": 920
  },
  "24\"": {
    "Transparent_Virgin Premium": 690,
    "HD_Virgin Premium": 865,
    "Transparent_Double Drawn Luxury": 830,
    "HD_Double Drawn Luxury": 1005
  },
  "26\"": {
    "Transparent_Virgin Premium": 760,
    "HD_Virgin Premium": 955,
    "Transparent_Double Drawn Luxury": 900,
    "HD_Double Drawn Luxury": 1095
  },
  "28\"": {
    "Transparent_Virgin Premium": 840,
    "HD_Virgin Premium": 1060,
    "Transparent_Double Drawn Luxury": 1020,
    "HD_Double Drawn Luxury": 1240
  },
  "30\"": {
    "Transparent_Virgin Premium": 925,
    "HD_Virgin Premium": 1175,
    "Transparent_Double Drawn Luxury": 1105,
    "HD_Double Drawn Luxury": 1355
  },
  "32\"": {
    "Transparent_Virgin Premium": 1025,
    "HD_Virgin Premium": 1300,
    "Transparent_Double Drawn Luxury": 1205,
    "HD_Double Drawn Luxury": 1480
  }
};

export const WIG_LACE_ADD_ONS: Record<string, number> = {
  "4x4": -125,
  "5x5": -90,
  "13x4": 0,
  "13x6": 125
};

export const WIG_TEXTURE_ADD_ONS: Record<string, number> = {
  "Straight": 0,
  "Body Wave": 0,
  "Loose Wave": 0,
  "Deep Wave": 35,
  "Water Wave": 35,
  "Kinky Curly": 50,
  "Burmese Curly": 50
};

export const WIG_COLOR_ADD_ONS: Record<string, number> = {
  "Natural Black": 0,
  "Jet Black": 65,
  "613 Blonde": 125,
  "Ginger": 125,
  "Red": 125,
  "Blue": 125,
  "Green": 125,
  "Pink": 125
};

// Frontals
export const FRONTAL_BASE_PRICES: Record<string, { transparent: number; hd: number }> = {
  "14\"": { transparent: 145, hd: 225 },
  "16\"": { transparent: 165, hd: 250 },
  "18\"": { transparent: 185, hd: 275 },
  "20\"": { transparent: 210, hd: 305 },
  "22\"": { transparent: 235, hd: 335 }
};

export const FRONTAL_LACE_ADD_ONS: Record<string, number> = {
  "13x4": 0,
  "13x6": 65
};

// Closures
export const CLOSURE_BASE_PRICES: Record<string, { transparent: number; hd: number }> = {
  "14\"": { transparent: 115, hd: 175 },
  "16\"": { transparent: 135, hd: 200 },
  "18\"": { transparent: 155, hd: 225 },
  "20\"": { transparent: 180, hd: 250 },
  "22\"": { transparent: 205, hd: 280 }
};

export const CLOSURE_LACE_ADD_ONS: Record<string, number> = {
  "4x4": 0,
  "5x5": 45
};

// Calculations Helper
export function calculateProductPrice(
  product: Product,
  selections: {
    length?: string;
    quality?: string;
    texture?: string;
    laceType?: string;
    laceSize?: string;
    capSize?: string;
    color?: string;
    bundleSet?: string;
    comboLaceSize?: string;
    comboLaceType?: string;
    comboLength?: string;
  }
): number {
  if (!product.isVariable) {
    return product.basePrice;
  }

  const length = selections.length || product.lengths?.[0] || '14"';
  const quality = selections.quality || product.qualities?.[0] || 'Virgin Premium';
  const texture = selections.texture || product.textures?.[0] || 'Straight';
  const laceType = selections.laceType || product.laceTypes?.[0] || 'Transparent';
  const laceSize = selections.laceSize || product.laceSizes?.[0] || '13x4';
  const color = selections.color || product.colors?.[0] || 'Natural Black';
  const bundleSet = selections.bundleSet || product.bundleSets?.[0];

  let price = product.basePrice;

  // CUSTOM WIGS
  if (product.category === 'Custom Wigs') {
    const baseLookup = CUSTOM_WIG_PRICES[length];
    if (baseLookup) {
      const key = `${laceType}_${quality}`;
      const baseWigPrice = baseLookup[key] || baseLookup["Transparent_Virgin Premium"] || 425;
      price = baseWigPrice;
    }
    // Add-on adjustments
    price += WIG_LACE_ADD_ONS[laceSize] || 0;
    price += WIG_TEXTURE_ADD_ONS[texture] || 0;
    price += WIG_COLOR_ADD_ONS[color] || 0;
  }

  // BUNDLES
  else if (product.category === 'Bundles') {
    const bundleLookup = BUNDLE_PRICES[length];
    if (bundleLookup) {
      const isDD = quality.includes('Double Drawn');
      price = isDD ? bundleLookup.doubleDrawn : bundleLookup.virgin;
    }
    price += TEXTURE_ADD_ONS[texture] || 0;
  }

  // BUNDLE DEALS
  else if (product.category === 'Bundle Deals' && bundleSet) {
    const isDD = quality.includes('Double Drawn');
    const lookup = bundleSet.includes('/') ? STAGGERED_BUNDLE_DEALS[bundleSet] : SAME_LENGTH_BUNDLE_DEALS[bundleSet];
    if (lookup) {
      price = isDD ? lookup.doubleDrawn : lookup.virgin;
    }
    price += TEXTURE_ADD_ONS[texture] || 0;
  }

  // FRONTALS
  else if (product.category === 'Frontals') {
    const frontalLookup = FRONTAL_BASE_PRICES[length];
    if (frontalLookup) {
      const isHD = laceType === 'HD Lace';
      price = isHD ? frontalLookup.hd : frontalLookup.transparent;
    }
    price += FRONTAL_LACE_ADD_ONS[laceSize] || 0;
    const isDD = quality.includes('Double Drawn');
    if (isDD) price += 35; // Double drawn upgrade for frontal
    // Texture add-ons on frontals match bundle texture add-ons
    price += TEXTURE_ADD_ONS[texture] || 0;
  }

  // CLOSURES
  else if (product.category === 'Closures') {
    const closureLookup = CLOSURE_BASE_PRICES[length];
    if (closureLookup) {
      const isHD = laceType === 'HD Lace';
      price = isHD ? closureLookup.hd : closureLookup.transparent;
    }
    price += CLOSURE_LACE_ADD_ONS[laceSize] || 0;
    const isDD = quality.includes('Double Drawn');
    if (isDD) price += 35; // Double Drawn upgrade for closure
    price += TEXTURE_ADD_ONS[texture] || 0;
  }

  // COMBO DEALS
  else if (product.category === 'Combo Deals' && bundleSet) {
    const isClosureDeal = product.name.toLowerCase().includes('closure');
    const isDD = quality.includes('Double Drawn');

    // 3-bundle price
    let bundlePrice = 0;
    const bundleLookup = bundleSet.includes('/') ? STAGGERED_BUNDLE_DEALS[bundleSet] : SAME_LENGTH_BUNDLE_DEALS[bundleSet];
    if (bundleLookup) {
      bundlePrice = isDD ? bundleLookup.doubleDrawn : bundleLookup.virgin;
    }

    // Frontal or closure price
    let accessoryPrice = 0;
    const accLength = selections.comboLength || '14"';
    const accLaceType = selections.comboLaceType || 'Transparent';
    const accLaceSize = selections.comboLaceSize || (isClosureDeal ? '4x4' : '13x4');

    if (isClosureDeal) {
      const closureLookup = CLOSURE_BASE_PRICES[accLength];
      if (closureLookup) {
        const isHD = accLaceType === 'HD Lace';
        accessoryPrice = isHD ? closureLookup.hd : closureLookup.transparent;
      }
      accessoryPrice += CLOSURE_LACE_ADD_ONS[accLaceSize] || 0;
    } else {
      const frontalLookup = FRONTAL_BASE_PRICES[accLength];
      if (frontalLookup) {
        const isHD = accLaceType === 'HD Lace';
        accessoryPrice = isHD ? frontalLookup.hd : frontalLookup.transparent;
      }
      accessoryPrice += FRONTAL_LACE_ADD_ONS[accLaceSize] || 0;
    }

    // Upgrades
    if (isDD) {
      accessoryPrice += 35; // double drawn upgrade for piece
    }

    price = bundlePrice + accessoryPrice;
    price += TEXTURE_ADD_ONS[texture] || 0; // overall texture upgrade
  }

  return price;
}

// 20+ High-End Products
export const SAMPLE_PRODUCTS: Product[] = [
  // Custom Wigs Category
  {
    id: "wig-lux-straight",
    name: "Luxury Custom Wig Unit - Straight",
    category: "Custom Wigs",
    description: "Our signature luxury custom wig unit. Hand-crafted using our premium human hair, configured exactly to your preference. Double-drawn options provide maximum fullness from roots to ends for a head-turning glam statement.",
    basePrice: 425,
    image: "https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&q=80&w=800",
    tags: ["Custom", "Wig", "Luxury", "Bestseller"],
    isVariable: true,
    isCustom: true,
    lengths: ["14\"", "16\"", "18\"", "20\"", "22\"", "24\"", "26\"", "28\"", "30\"", "32\""],
    textures: ["Straight", "Body Wave", "Loose Wave", "Deep Wave", "Water Wave", "Kinky Curly", "Burmese Curly"],
    qualities: ["Virgin Premium", "Double Drawn Luxury"],
    laceTypes: ["Transparent", "HD Lace"],
    capSizes: ["Small 21\"", "Medium 22\"", "Large 24\""],
    laceSizes: ["4x4", "5x5", "13x4", "13x6"],
    colors: ["Natural Black", "Jet Black", "613 Blonde", "Ginger", "Red", "Blue", "Green", "Pink"],
    includes: "Custom Wig Unit, Fully Bleached Knots, Pre-Plucked Hairline, Adjustable Straps, and Elastic Band",
    processingEstimate: "Approximately 7-14 business days"
  },
  {
    id: "wig-lux-bodywave",
    name: "Luxury Custom Wig Unit - Body Wave",
    category: "Custom Wigs",
    description: "A gorgeous, luscious waving custom wig unit providing effortless bounce and volume. Tailored precisely to your selected size, lace melt, and color.",
    basePrice: 425,
    image: "https://images.unsplash.com/photo-1595959183075-c1d0a5113cc3?auto=format&fit=crop&q=80&w=800",
    tags: ["Custom", "Wig", "Waves"],
    isVariable: true,
    isCustom: true,
    lengths: ["14\"", "16\"", "18\"", "20\"", "22\"", "24\"", "26\"", "28\"", "30\"", "32\""],
    textures: ["Body Wave", "Straight", "Loose Wave", "Deep Wave", "Water Wave", "Kinky Curly", "Burmese Curly"],
    qualities: ["Virgin Premium", "Double Drawn Luxury"],
    laceTypes: ["Transparent", "HD Lace"],
    capSizes: ["Small 21\"", "Medium 22\"", "Large 24\""],
    laceSizes: ["4x4", "5x5", "13x4", "13x6"],
    colors: ["Natural Black", "Jet Black", "613 Blonde", "Ginger", "Red", "Blue", "Green", "Pink"],
    includes: "Custom Wig Unit, Pre-Plucked Hairline, Bleached Knots, Combing Clips, and Elastic Band",
    processingEstimate: "Approximately 7-14 business days"
  },
  {
    id: "wig-lux-curly",
    name: "Luxury Custom Wig Unit - Burmese Curly",
    category: "Custom Wigs",
    description: "For the ultimate luxury curl lover. Thick, dense premium textures with deep defined patterns that turn heads. Rich, healthy and low maintenance protective styling at its absolute best.",
    basePrice: 475, // $425 base + $50 texture add-on
    image: "https://images.unsplash.com/photo-1492106087820-71f1a00d2b11?auto=format&fit=crop&q=80&w=800",
    tags: ["Custom", "Curly", "Premium"],
    isVariable: true,
    isCustom: true,
    lengths: ["14\"", "16\"", "18\"", "20\"", "22\"", "24\"", "26\"", "28\"", "30\"", "32\""],
    textures: ["Burmese Curly", "Kinky Curly", "Straight", "Body Wave", "Loose Wave", "Deep Wave", "Water Wave"],
    qualities: ["Virgin Premium", "Double Drawn Luxury"],
    laceTypes: ["Transparent", "HD Lace"],
    capSizes: ["Small 21\"", "Medium 22\"", "Large 24\""],
    laceSizes: ["4x4", "5x5", "13x4", "13x6"],
    colors: ["Natural Black", "Jet Black", "613 Blonde", "Ginger", "Red", "Blue", "Green", "Pink"],
    includes: "Custom Wig Unit (Curled), Definition Brush, Velvet Grip band, and Wig Caps",
    processingEstimate: "Approximately 7-14 business days"
  },

  // Bundles Category
  {
    id: "bundle-virgin-premium",
    name: "Premium Virgin Hair Bundle",
    category: "Bundles",
    description: "Premium single-donor human hair bundle. Silky smooth, healthy cuticles aligned, dyeable, and reusable for multiple installs with premium longevity and bounce.",
    basePrice: 130,
    image: "https://images.unsplash.com/photo-1481325545291-94394fe1cf95?auto=format&fit=crop&q=80&w=800",
    tags: ["Single Bundle", "Premium", "Dyeable"],
    isVariable: true,
    lengths: ["14\"", "16\"", "18\"", "20\"", "22\"", "24\"", "26\"", "28\"", "30\"", "32\""],
    textures: ["Straight", "Body Wave", "Loose Wave", "Deep Wave", "Water Wave", "Kinky Curly", "Burmese Curly"],
    qualities: ["Virgin Premium", "Double Drawn Luxury"],
    includes: "One raw single-donor bundle weight ~100 grams"
  },
  {
    id: "bundle-double-drawn",
    name: "Double Drawn Luxury Hair Bundle",
    category: "Bundles",
    description: "Upgrade to ultimate density. Our Double Drawn Luxury bundle has short hairs manually removed, resulting in a bundle that is wonderfully thick and full from the weft all the way down to the ends.",
    basePrice: 165,
    image: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&q=80&w=800",
    tags: ["Thick Ends", "Luxury Bundle", "Double Drawn"],
    isVariable: true,
    lengths: ["14\"", "16\"", "18\"", "20\"", "22\"", "24\"", "26\"", "28\"", "30\"", "32\""],
    textures: ["Straight", "Body Wave", "Loose Wave", "Deep Wave", "Water Wave", "Kinky Curly", "Burmese Curly"],
    qualities: ["Double Drawn Luxury", "Virgin Premium"],
    includes: "One luxury thick double-drawn bundle weight ~100-110 grams"
  },

  // Bundle Deals Category
  {
    id: "deal-staggered-3",
    name: "Classic Staggered 3-Bundle Deal",
    category: "Bundle Deals",
    description: "Get the perfect tiered look. This package features three bundles in staggered lengths (e.g., 14\", 16\", and 18\"). Saves money and creates beautiful natural layers.",
    basePrice: 420,
    image: "https://images.unsplash.com/photo-1596178065887-1198b6148b2b?auto=format&fit=crop&q=80&w=800",
    tags: ["Bundle Deal", "Value Pack", "Tiered Layer"],
    isVariable: true,
    bundleSets: ["14/16/18", "16/18/20", "18/20/22", "20/22/24", "22/24/26", "24/26/28", "26/28/30", "28/30/32"],
    textures: ["Straight", "Body Wave", "Loose Wave", "Deep Wave", "Water Wave", "Kinky Curly", "Burmese Curly"],
    qualities: ["Virgin Premium", "Double Drawn Luxury"],
    includes: "Three premium tier-length bundles (~300g total weight)"
  },
  {
    id: "deal-same-3",
    name: "Ultra-Full Same Length 3-Bundle Deal",
    category: "Bundle Deals",
    description: "Three bundles of the exact same length (e.g., three 20\" bundles) to customize your build with amazing uniform volume and a sleek, jaw-dropping full finish.",
    basePrice: 390,
    image: "https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&q=80&w=800",
    tags: ["Uniform Length", "Bundle Deal", "Extra Thick"],
    isVariable: true,
    bundleSets: ["14/14/14", "16/16/16", "18/18/18", "20/20/20", "22/22/22", "24/24/24", "26/26/26", "28/28/28", "30/30/30", "32/32/32"],
    textures: ["Straight", "Body Wave", "Loose Wave", "Deep Wave", "Water Wave", "Kinky Curly", "Burmese Curly"],
    qualities: ["Virgin Premium", "Double Drawn Luxury"],
    includes: "Three uniform length bundles (~300g total weight)"
  },

  // Frontals Category
  {
    id: "frontal-premium",
    name: "Luxury Ear-To-Ear HD / Transparent Frontal",
    category: "Frontals",
    description: "Highly requested luxury frontal. Protect your hair from ear-to-ear (13x4 or 13x6 size options) while creating a totally custom hairline melt. Seamless thin lace blends directly into any skin tone.",
    basePrice: 145,
    image: "https://images.unsplash.com/photo-1605497746444-ac9dbd39f402?auto=format&fit=crop&q=80&w=800",
    tags: ["Frontal", "Ear To Ear", "Thin Lace"],
    isVariable: true,
    lengths: ["14\"", "16\"", "18\"", "20\"", "22\""],
    textures: ["Straight", "Body Wave", "Loose Wave", "Deep Wave", "Water Wave", "Kinky Curly", "Burmese Curly"],
    qualities: ["Virgin Premium", "Double Drawn Luxury"],
    laceTypes: ["Transparent", "HD Lace"],
    laceSizes: ["13x4", "13x6"],
    includes: "One premium hand-tied lace frontal size 13x4 or 13x6"
  },

  // Closures Category
  {
    id: "closure-premium",
    name: "Premium Hand-Tied Closure piece",
    category: "Closures",
    description: "Convenient protective closing piece. Available in 4x4 or 5x5. Crafted with lightweight invisible lace knots to avoid hair damaging heat or styling glues.",
    basePrice: 115,
    image: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&q=80&w=800",
    tags: ["Closure", "Protective Piece", "Low Maintenance"],
    isVariable: true,
    lengths: ["14\"", "16\"", "18\"", "20\"", "22\""],
    textures: ["Straight", "Body Wave", "Loose Wave", "Deep Wave", "Water Wave", "Kinky Curly", "Burmese Curly"],
    qualities: ["Virgin Premium", "Double Drawn Luxury"],
    laceTypes: ["Transparent", "HD Lace"],
    laceSizes: ["4x4", "5x5"],
    includes: "One premium hand-tied closure piece"
  },

  // Combo Deals Category
  {
    id: "combo-frontal-deal",
    name: "3 Bundles + Ear-to-Ear Frontal Combo Deal",
    category: "Combo Deals",
    description: "The complete glam set. Select your hair quality, bundle bundleSet lengths, styling texture, and your frontal lace requirements to complete your install at an amazing bundled discount.",
    basePrice: 565, // Standard base calculations from tables combined (e.g. 14/16/18 + 14" transparent frontal etc)
    image: "https://images.unsplash.com/photo-1605497746444-ac9dbd39f402?auto=format&fit=crop&q=80&w=800",
    tags: ["Full Glam Combo", "Bundles + Frontal", "Best Value"],
    isVariable: true,
    bundleSets: ["14/16/18", "16/18/20", "18/20/22", "20/22/24", "22/24/26", "24/26/28", "26/28/30", "28/30/32"],
    textures: ["Straight", "Body Wave", "Loose Wave", "Deep Wave", "Water Wave", "Kinky Curly", "Burmese Curly"],
    qualities: ["Virgin Premium", "Double Drawn Luxury"],
    laceTypes: ["Transparent", "HD Lace"],
    laceSizes: ["13x4", "13x6"],
    includes: "Three premium bundles plus one matching 13x4 / 13x6 frontal piece"
  },
  {
    id: "combo-closure-deal",
    name: "3 Bundles + Hand-Tied Closure Combo Deal",
    category: "Combo Deals",
    description: "Our complete low-maintenance bundle deal. Contains three premium hair bundles plus a hand-tied closure piece, so you can lock in a natural-looking style while fully protecting your natural crown.",
    basePrice: 505,
    image: "https://images.unsplash.com/photo-1596178065887-1198b6148b2b?auto=format&fit=crop&q=80&w=800",
    tags: ["Combo Deal", "Bundles + Closure", "Low Maintenance"],
    isVariable: true,
    bundleSets: ["14/16/18", "16/18/20", "18/20/22", "20/22/24", "22/24/26", "24/26/28", "26/28/30", "28/30/32"],
    textures: ["Straight", "Body Wave", "Loose Wave", "Deep Wave", "Water Wave", "Kinky Curly", "Burmese Curly"],
    qualities: ["Virgin Premium", "Double Drawn Luxury"],
    laceTypes: ["Transparent", "HD Lace"],
    laceSizes: ["4x4", "5x5"],
    includes: "Three premium bundles plus one matching 4x4 / 5x5 closure piece"
  },

  // Ready to Ship / In Stock Page
  {
    id: "stock-rtw-transparent",
    name: "Transparent Lace Ready-To-Ship Custom Wig",
    category: "In Stock",
    description: "Skip the processing line! This gorgeous, fully finished, professionally styled premium wig unit is currently on-hand and pre-packaged to ship out immediately. Beautiful transparent melt lace.",
    basePrice: 450,
    image: "https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&q=80&w=800",
    tags: ["In Stock", "Ready To Ship", "Fast Delivery"],
    isVariable: false,
    inStock: true,
    stockQty: 3,
    includes: "Ready-To-Ship Wig Unit, Velvet custom bags, and stock wig cap set"
  },
  {
    id: "stock-rtw-hdlace",
    name: "HD Lace Ready-To-Ship Custom Wig",
    category: "In Stock",
    description: "Pre-crafted to perfection. Featuring ultra-thin professional HD Melt Lace. Already fully customized, knots fully bleached, ready to wear at delivery. Limited inventory.",
    basePrice: 575,
    image: "https://images.unsplash.com/photo-1595959183075-c1d0a5113cc3?auto=format&fit=crop&q=80&w=800",
    tags: ["In Stock", "HD Lace", "RTW Wig"],
    isVariable: false,
    inStock: true,
    stockQty: 1,
    includes: "Ready-To-Ship HD Wig, Definition comb, silk satin band, custom styling pins"
  },
  {
    id: "stock-col-wig",
    name: "Custom Colored Ready-to-Ship Wig Unit",
    category: "In Stock",
    description: "Show off a premium designer tone without the coloring wait. Fully toned and highlights treated. Incredibly silky, soft, and professionally colored using rich salon protectives.",
    basePrice: 650,
    image: "https://images.unsplash.com/photo-1492106087820-71f1a00d2b11?auto=format&fit=crop&q=80&w=800",
    tags: ["In Stock", "Colored", "Custom Design"],
    isVariable: false,
    inStock: true,
    stockQty: 2,
    includes: "Colored RTW Custom Unit, custom silk packing sleeves"
  },
  {
    id: "stock-rtw-long",
    name: "Long-Length Ready-To-Ship Luxury Wig - 26\"+",
    category: "In Stock",
    description: "For the extra-long luxury hair lover. Professionally pre-styled 26\" or 28\". Incredible thickness, rich volume, beautifully curled and styled ready to melt.",
    basePrice: 750,
    image: "https://images.unsplash.com/photo-1481325545291-94394fe1cf95?auto=format&fit=crop&q=80&w=800",
    tags: ["In Stock", "Long Wig", "Premium Length"],
    isVariable: false,
    inStock: true,
    stockQty: 1,
    includes: "Long RTW Unit, Deluxe Hair Brush, customized satin headwraps"
  },

  // Hair Accessories / Hair Care
  {
    id: "acc-bonnet",
    name: "Luxury Silk Satin Sleeping Bonnet",
    category: "Hair Accessories",
    description: "Protect your investmenet while you sleep. Made with double-lined 100% luxury satin. Retains hair moisture, eliminates friction tangles, prevents frizzing and extends your install's life.",
    basePrice: 20,
    image: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&q=80&w=800",
    tags: ["Accessory", "Satin Bonnet", "Hair Care"],
    isVariable: false,
    inStock: true,
    stockQty: 45
  },
  {
    id: "acc-meltband",
    name: "Satin Lace Melting Custom Band",
    category: "Hair Accessories",
    description: "The ultimate tool for a flawless lace melt. Soft, highly breathable elastic layout designed to firmly secure and set custom adhesives or melting mousses.",
    basePrice: 15,
    image: "https://images.unsplash.com/photo-1596178065887-1198b6148b2b?auto=format&fit=crop&q=80&w=800",
    tags: ["Accessory", "Melt Band", "Lace Setup"],
    isVariable: false,
    inStock: true,
    stockQty: 100
  },
  {
    id: "acc-shampoo",
    name: "Sulfate-Free Premium Moisture Shampoo",
    category: "Hair Accessories",
    description: "Fully organic sulfate-free moisturizing shampoo. Highly recommended care routine for both bundles and custom lace wig units to retain natural shine, bounce, and silk locks.",
    basePrice: 25,
    image: "https://images.unsplash.com/photo-1608248597481-496100c80836?auto=format&fit=crop&q=80&w=800",
    tags: ["Hair Care", "Shampoo", "Sulfate-Free"],
    isVariable: false,
    inStock: true,
    stockQty: 30
  },
  {
    id: "acc-conditioner",
    name: "Sulfate-Free Premium Hydrating Conditioner",
    category: "Hair Accessories",
    description: "Rich hydrating conditioner to detangle and nourish human hair extensions. Formulated with organic argan oils to restore brilliant sleekness and elite bouncy vibes.",
    basePrice: 28,
    image: "https://images.unsplash.com/photo-1535585209827-a15fcdbc4c2d?auto=format&fit=crop&q=80&w=800",
    tags: ["Hair Care", "Conditioner", "Hydration"],
    isVariable: false,
    inStock: true,
    stockQty: 25
  },
  {
    id: "acc-lashes",
    name: "3D Luxury Silk Dramatic Lash Set",
    category: "Hair Accessories",
    description: "Elegant and soft premium lashes to complement your luxury bundle hairstyle. Reusable up to 25 times under standard cosmetic care.",
    basePrice: 18,
    image: "https://images.unsplash.com/photo-1583001809072-70bf7e17cb03?auto=format&fit=crop&q=80&w=800",
    tags: ["Dramatic Lashes", "Makeup", "Glamor"],
    isVariable: false,
    inStock: true,
    stockQty: 50
  }
];

export const ALL_CATEGORIES = [
  "Custom Wigs",
  "Bundles",
  "Bundle Deals",
  "Frontals",
  "Closures",
  "Combo Deals",
  "In Stock",
  "Hair Accessories"
];
