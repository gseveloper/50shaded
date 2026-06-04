/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Search, SlidersHorizontal, Heart, Sparkles, Filter } from 'lucide-react';
import { Product, CustomizerSettings } from '../types';
import ProductCard from '../components/ProductCard';
import { ALL_CATEGORIES } from '../data/products';

interface ShopProps {
  products: Product[];
  onViewProduct: (id: string) => void;
  onAddToCart: (product: Product, quantity: number, options: any, price: number) => void;
  customizer: CustomizerSettings;
}

export default function Shop({
  products,
  onViewProduct,
  onAddToCart,
  customizer
}: ShopProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [showingCustomOnly, setShowingCustomOnly] = useState(false);

  // Perform filtering
  const filteredProducts = products.filter((p) => {
    const matchesCategory = selectedCategory === 'All' || p.category === selectedCategory;
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          p.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCustom = !showingCustomOnly || p.isCustom;
    return matchesCategory && matchesSearch && matchesCustom;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 py-6">
      
      {/* Search and Category Filters panel */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-4 bg-slate-50/80 rounded-2xl border border-slate-200">
        
        {/* Category Pill selectors */}
        <div className="flex flex-wrap gap-1.5 flex-1 order-2 md:order-1">
          <button
            onClick={() => setSelectedCategory('All')}
            className={`px-3 py-1.5 text-xs font-semibold rounded-lg border transition-all ${
              selectedCategory === 'All' 
                ? 'border-slate-800 text-slate-950 bg-slate-100 font-extrabold' 
                : 'border-transparent text-gray-600 hover:text-black bg-transparent hover:bg-slate-100/50'
            }`}
            style={{ 
              borderColor: selectedCategory === 'All' ? customizer.primaryColor : undefined,
              color: selectedCategory === 'All' ? customizer.primaryColor : undefined
            }}
          >
            All Selections
          </button>
          {ALL_CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg border transition-all ${
                selectedCategory === cat 
                  ? 'border-slate-800 text-slate-950 bg-slate-100 font-extrabold' 
                  : 'border-transparent text-gray-600 hover:text-black bg-transparent hover:bg-slate-100/50'
              }`}
              style={{ 
                borderColor: selectedCategory === cat ? customizer.primaryColor : undefined,
                color: selectedCategory === cat ? customizer.primaryColor : undefined
              }}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Search input bar */}
        <div className="relative w-full md:max-w-xs order-1 md:order-2 flex gap-2">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search wig textures..."
              className="w-full pl-9 pr-4 py-2 text-xs border border-slate-200 bg-white rounded-lg focus:outline-none focus:ring-1 focus:ring-slate-400"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <button
            onClick={() => setShowingCustomOnly(!showingCustomOnly)}
            className={`px-2.5 py-2 border rounded-lg flex items-center justify-center gap-1.5 text-xs font-bold ${
              showingCustomOnly ? 'border-slate-800 text-slate-950 bg-slate-100' : 'border-slate-200 text-gray-500 hover:text-black bg-white'
            }`}
            style={{ 
              borderColor: showingCustomOnly ? customizer.primaryColor : undefined,
              color: showingCustomOnly ? customizer.primaryColor : undefined
            }}
            title="Toggle Custom Units Only"
          >
            <Filter className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Wigs</span>
          </button>
        </div>

      </div>

      {/* Grid List View */}
      {filteredProducts.length === 0 ? (
        <div className="py-24 text-center space-y-4">
          <SlidersHorizontal className="h-12 w-12 text-slate-200 mx-auto stroke-[1.5]" />
          <h3 className="text-base font-bold text-gray-800">No Premium Items Match</h3>
          <p className="text-xs text-gray-400 max-w-sm mx-auto">
            Try adjusting your category selection, removing search terms, or checking back within active custom pre-order seasons.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onViewDetails={onViewProduct}
              onAddToCart={onAddToCart}
              customizer={customizer}
            />
          ))}
        </div>
      )}

      {/* In-stock CTA strip */}
      <div className="bg-zinc-950 text-white rounded-2xl p-6 sm:p-10 flex flex-col sm:flex-row items-center justify-between gap-6 border border-white/5 relative overflow-hidden">
        <div className="space-y-2 relative z-10 text-center sm:text-left">
          <span 
            className="text-[10px] uppercase font-bold tracking-widest text-pink-400"
            style={{ color: customizer.primaryColor }}
          >
            Superfast courier delivery
          </span>
          <h3 className="text-lg sm:text-xl font-extrabold tracking-tight">Need hair by this weekend?</h3>
          <p className="text-xs text-gray-400 max-w-md">
            Skip standard processing lines entirely! Our on-hand stockpile contains ready-to-melt units and accessories, packaged and shipped same day.
          </p>
        </div>

        <button
          onClick={() => setSelectedCategory('In Stock')}
          className="px-6 py-3 rounded-lg bg-pink-500 text-white font-bold text-xs uppercase tracking-widest hover:opacity-90 transition-transform active:scale-95 cursor-pointer flex-shrink-0 z-10"
          style={{ backgroundColor: customizer.primaryColor }}
        >
          View On-Hand Stock
        </button>
      </div>

    </div>
  );
}
