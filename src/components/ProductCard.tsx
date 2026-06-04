/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { ShoppingBag, Eye, Heart, Star, Sparkles } from 'lucide-react';
import { Product, CustomizerSettings } from '../types';
import { calculateProductPrice } from '../data/products';

interface ProductCardProps {
  key?: any;
  product: Product;
  onViewDetails: (productId: string) => void;
  onAddToCart: (product: Product, quantity: number, options: any, price: number) => void;
  customizer: CustomizerSettings;
}

export default function ProductCard({
  product,
  onViewDetails,
  onAddToCart,
  customizer
}: ProductCardProps) {
  // Store selections made directly inside the grid item
  const [selectedLength, setSelectedLength] = useState<string>(product.lengths?.[0] || '14"');
  const [selectedQuality, setSelectedQuality] = useState<string>(product.qualities?.[0] || 'Virgin Premium');
  const [selectedTexture, setSelectedTexture] = useState<string>(product.textures?.[0] || 'Straight');
  const [selectedBundleSet, setSelectedBundleSet] = useState<string>(product.bundleSets?.[0] || '14/14/14');

  // Compute dynamic price for this card loop item
  const displayPrice = calculateProductPrice(product, {
    length: selectedLength,
    quality: selectedQuality,
    texture: selectedTexture,
    bundleSet: selectedBundleSet
  });

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    
    // Package selected attributes
    const options: any = {};
    if (product.lengths) options.selectedLength = selectedLength;
    if (product.qualities) options.selectedQuality = selectedQuality;
    if (product.textures) options.selectedTexture = selectedTexture;
    if (product.bundleSets) options.selectedBundleSet = selectedBundleSet;
    if (product.capSizes) options.selectedCapSize = product.capSizes[0];
    if (product.laceSizes) options.selectedLaceSize = product.laceSizes[0];
    if (product.laceTypes) options.selectedLaceType = product.laceTypes[0];
    if (product.colors) options.selectedColor = product.colors[0];

    // Trigger cart addition
    onAddToCart(product, 1, options, displayPrice);
  };

  return (
    <div 
      className="group bg-white rounded-xl border border-slate-200 overflow-hidden shadow-xs hover:shadow-md transition-all duration-300 flex flex-col justify-between hover:border-slate-300"
      style={{ fontFamily: customizer.typography === 'Space Tech' ? 'font-mono' : 'inherit' }}
    >
      {/* Product Image Panel with Hover Badge */}
      <div 
        className="relative overflow-hidden cursor-pointer aspect-square bg-gray-50"
        onClick={() => onViewDetails(product.id)}
      >
        <img
          src={product.image}
          alt={product.name}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />

        {/* Categories / Tags badges */}
        <div className="absolute top-2 left-2 flex flex-col gap-1 z-10">
          <span 
            className="text-[10px] font-bold text-white uppercase px-2 py-1 rounded bg-slate-900"
          >
            {product.category}
          </span>
          {product.tags && product.tags.map((tag) => (
            <span 
              key={tag}
              className="text-[9px] font-semibold text-slate-700 bg-slate-100 px-1.5 py-0.5 rounded"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Quick View Button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            onViewDetails(product.id);
          }}
          className="absolute inset-0 bg-black/25 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2 text-white font-medium text-xs rounded-t-xl"
        >
          <Eye className="w-4 h-4 bg-white/20 p-1 rounded-full text-white" />
          <span>Customize & Shop Units</span>
        </button>
      </div>

      {/* Product Details Panel */}
      <div className="p-4 flex-grow flex flex-col justify-between">
        <div>
          <h3 
            className="text-sm font-semibold text-gray-900 hover:opacity-85 cursor-pointer line-clamp-1 py-0.5 transition-colors"
            onClick={() => onViewDetails(product.id)}
          >
            {product.name}
          </h3>

          <p className="text-xs text-gray-500 line-clamp-2 mt-1 mb-3">
            {product.description}
          </p>

          {/* DYNAMIC DROPDOWNS IN GRID - USER CRITICAL DIRECTIVE */}
          {product.isVariable && (
            <div className="space-y-2 mt-2 pt-2 border-t border-dotted border-slate-200">
              {/* Length dropdown - required for responsive loop grid */}
              {product.lengths && (
                <div className="flex items-center justify-between gap-2">
                  <label className="text-[10px] font-semibold uppercase tracking-wider text-gray-400">Length:</label>
                  <select 
                    id={`grid-length-select-${product.id}`}
                    value={selectedLength}
                    onChange={(e) => setSelectedLength(e.target.value)}
                    onClick={(e) => e.stopPropagation()}
                    className="text-xs bg-slate-50 border border-slate-200 rounded px-2 py-1 text-slate-800 outline-none focus:border-slate-400 focus:bg-white transition-all"
                  >
                    {product.lengths.map((len) => (
                      <option key={len} value={len}>{len}</option>
                    ))}
                  </select>
                </div>
              )}

              {/* Bundle Set selection (for Bundle Deals & Combos) */}
              {product.bundleSets && (
                <div className="flex items-center justify-between gap-2">
                  <label className="text-[10px] font-semibold uppercase tracking-wider text-gray-400">Combo Set:</label>
                  <select
                    id={`grid-set-select-${product.id}`}
                    value={selectedBundleSet}
                    onChange={(e) => setSelectedBundleSet(e.target.value)}
                    onClick={(e) => e.stopPropagation()}
                    className="text-xs bg-slate-50 border border-slate-200 rounded px-2 py-1 text-slate-800 outline-none focus:border-slate-400 focus:bg-white transition-all w-[110px]"
                  >
                    {product.bundleSets.map((set) => (
                      <option key={set} value={set}>{set}</option>
                    ))}
                  </select>
                </div>
              )}

              {/* Quality level selection */}
              {product.qualities && (
                <div className="flex items-center justify-between gap-2">
                  <label className="text-[10px] font-semibold uppercase tracking-wider text-gray-400">Quality:</label>
                  <select
                    id={`grid-quality-select-${product.id}`}
                    value={selectedQuality}
                    onChange={(e) => setSelectedQuality(e.target.value)}
                    onClick={(e) => e.stopPropagation()}
                    className="text-xs bg-slate-50 border border-slate-200 rounded px-2 py-1 text-slate-800 outline-none focus:border-slate-400 focus:bg-white transition-all w-[110px]"
                  >
                    {product.qualities.map((qual) => (
                      <option key={qual} value={qual}>{qual.split(' ')[0]}</option>
                    ))}
                  </select>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Pricing tag and Add-to-Cart Trigger */}
        <div className="mt-4 pt-3 border-t border-slate-200 flex items-center justify-between">
          <div className="flex flex-col">
            <span className="text-[9px] text-gray-400 uppercase tracking-widest leading-none">Starting Price</span>
            <span 
              className="text-lg font-bold text-gray-900 leading-tight"
              style={{ color: customizer.primaryColor }}
            >
              ${displayPrice}
            </span>
          </div>

          <button
            onClick={handleQuickAdd}
            id={`btn-add-cart-${product.id}`}
            className="px-3 py-2 text-xs font-semibold rounded-lg bg-black text-white hover:opacity-85 active:scale-95 transition-all flex items-center gap-1.5"
            style={{ backgroundColor: customizer.secondaryColor }}
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            <span>Bag It</span>
          </button>
        </div>
      </div>
    </div>
  );
}
