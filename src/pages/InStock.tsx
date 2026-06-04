/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { ShoppingBag, Sparkles, Filter, AlertTriangle, ShieldCheck } from 'lucide-react';
import { Product, CustomizerSettings } from '../types';

interface InStockProps {
  products: Product[];
  onAddToCart: (product: Product, quantity: number, options: any, price: number) => void;
  customizer: CustomizerSettings;
}

export default function InStock({ products, onAddToCart, customizer }: InStockProps) {
  // In stock filter state (Categories: Wigs, Bundles, Frontals, Closures, Accessories)
  const [selectedSub, setSelectedSub] = useState<string>('All');

  // In Stock Page is dedicated to 'In Stock' and accessories. We filter those out.
  const rawStock = products.filter(p => p.category === 'In Stock' || p.category === 'Hair Accessories');

  const filteredStock = rawStock.filter(p => {
    if (selectedSub === 'All') return true;
    if (selectedSub === 'Wigs') return p.name.toLowerCase().includes('wig');
    if (selectedSub === 'Bundles') return p.name.toLowerCase().includes('bundle');
    if (selectedSub === 'Lace') return p.name.toLowerCase().includes('lace') || p.name.toLowerCase().includes('frontal') || p.name.toLowerCase().includes('closure');
    if (selectedSub === 'Accessories') return p.category === 'Hair Accessories';
    return true;
  });

  const handleQuickAdd = (product: Product) => {
    // In-stock items are simple non-variable products in our catalog. Add directly.
    onAddToCart(product, 1, {}, product.basePrice);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 py-6">
      
      {/* 1. HERO TITLE PANEL */}
      <div className="bg-zinc-950 text-white p-8 sm:p-12 rounded-2xl relative overflow-hidden text-center border border-white/5">
        <div className="relative z-10 space-y-4 max-w-xl mx-auto">
          <div className="inline-flex items-center gap-1 bg-pink-500/10 border border-pink-500/20 text-pink-400 font-bold uppercase tracking-widest text-[10px] px-2.5 py-1 rounded-full animate-pulse">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Miami on-hand Inventory</span>
          </div>

          <h1 
            className="text-3xl sm:text-4xl font-black tracking-tight"
            style={{ fontFamily: customizer.typography === 'Serif Luxury' ? 'Playfair Display, Georgia, serif' : 'inherit' }}
          >
            In Stock & Ready to Order
          </h1>

          <p className="text-gray-400 text-xs sm:text-sm leading-relaxed">
            Shop available 50ShadesOfBundles products that are currently in stock and ready for purchase online. Packaged and dispatched directly from our workshop with no processing wait!
          </p>
        </div>

        {/* Ambient glow decoration */}
        <div 
          className="absolute right-1/2 translate-x-1/2 bottom-0 top-0 w-80 opacity-40 blur-[90px] rounded-full pointer-events-none"
          style={{ background: `radial-gradient(circle, ${customizer.primaryColor} 0%, transparent 60%)` }}
        />
      </div>

      {/* 2. LIVE NOTICES */}
      <div className="grid md:grid-cols-2 gap-4">
        <div className="p-4 bg-amber-50 border border-amber-100 rounded-xl text-xs font-bold text-amber-800 flex gap-2">
          <AlertTriangle className="w-4 h-4 text-amber-600 flex-shrink-0" />
          <span>Limited Quantity Notice: In-stock items are extremely limited and available only while supplies last. Restocks occur every Wednesday.</span>
        </div>
        <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-800 flex gap-2">
          <ShieldCheck className="w-4 h-4 text-slate-650 flex-shrink-0" />
          <span>Final sale Notice: Please review your order carefully before checking out, as all on-hand and accessories sales are strictly non-refundable and final.</span>
        </div>
      </div>

      {/* 3. SUB FILTERS */}
      <div className="flex flex-wrap gap-1 border-b border-slate-200 pb-2">
        {[
          { id: 'All', label: 'All On-Hand' },
          { id: 'Wigs', label: 'Ready-to-Ship Wigs' },
          { id: 'Lace', label: 'Frontals & Closures' },
          { id: 'Accessories', label: 'Lashes & Accessories' }
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setSelectedSub(tab.id)}
            className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-all ${
              selectedSub === tab.id 
                ? 'bg-slate-100 text-slate-900 font-extrabold border border-slate-300' 
                : 'text-gray-500 hover:text-black border border-transparent'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* 4. ON HAND CARDS GRID */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {filteredStock.map(product => (
          <div key={product.id} className="bg-white rounded-xl border border-slate-200 overflow-hidden flex flex-col justify-between p-4 hover:shadow-md transition-shadow">
            <div>
              {/* Product Image */}
              <div className="aspect-square bg-gray-50 rounded-lg overflow-hidden relative">
                <img
                  src={product.image}
                  alt={product.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                
                {/* Stock Left banner */}
                <div className="absolute top-2 left-2 z-10 flex flex-col gap-1">
                  <span className="text-[9px] font-black uppercase text-white bg-red-650 px-1.5 py-0.5 rounded shadow">
                    Only {product.stockQty || 5} Left
                  </span>
                </div>
              </div>

              {/* Title & metadata */}
              <div className="mt-4 space-y-1">
                <h3 className="text-xs font-bold text-gray-900 leading-tight line-clamp-1">{product.name}</h3>
                <p className="text-[10px] text-gray-400 leading-relaxed font-semibold line-clamp-2">{product.description}</p>
                {product.includes && (
                  <p className="text-[9px] text-slate-600 font-semibold italic mt-1 leading-snug">
                    Includes: {product.includes}
                  </p>
                )}
              </div>
            </div>

            {/* Direct purchase action */}
            <div className="mt-4 pt-3 border-t border-slate-200 flex items-center justify-between">
              <span className="text-base font-extrabold text-gray-950" style={{ color: customizer.primaryColor }}>
                ${product.basePrice}
              </span>

              <button
                onClick={() => handleQuickAdd(product)}
                id={`btn-stock-add-${product.id}`}
                className="px-2.5 py-1.5 text-[10px] font-bold uppercase tracking-wider bg-black text-white rounded hover:opacity-85 active:scale-95 transition-all flex items-center gap-1 focus:outline-none cursor-pointer"
                style={{ backgroundColor: customizer.secondaryColor }}
              >
                <ShoppingBag className="w-3 h-3" />
                <span>Bag Now</span>
              </button>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
}
