/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { ShoppingBag, ArrowLeft, Heart, ShieldCheck, RefreshCw, Sparkles, AlertTriangle } from 'lucide-react';
import { Product, CustomizerSettings } from '../types';
import { calculateProductPrice } from '../data/products';

interface ProductDetailProps {
  product: Product;
  onBack: () => void;
  onAddToCart: (product: Product, quantity: number, options: any, price: number) => void;
  customizer: CustomizerSettings;
}

export default function ProductDetail({
  product,
  onBack,
  onAddToCart,
  customizer
}: ProductDetailProps) {
  // Option selectors for customizable elements
  const [selectedLength, setSelectedLength] = useState<string>(product.lengths?.[0] || '14"');
  const [selectedQuality, setSelectedQuality] = useState<string>(product.qualities?.[0] || 'Virgin Premium');
  const [selectedTexture, setSelectedTexture] = useState<string>(product.textures?.[0] || 'Straight');
  const [selectedLaceType, setSelectedLaceType] = useState<string>(product.laceTypes?.[0] || 'Transparent');
  const [selectedLaceSize, setSelectedLaceSize] = useState<string>(product.laceSizes?.[0] || '13x4');
  const [selectedCapSize, setSelectedCapSize] = useState<string>(product.capSizes?.[0] || 'Medium 22"');
  const [selectedColor, setSelectedColor] = useState<string>(product.colors?.[0] || 'Natural Black');
  const [selectedBundleSet, setSelectedBundleSet] = useState<string>(product.bundleSets?.[0] || '14/14/14');

  // Combo accessory configurations
  const [comboLength, setComboLength] = useState<string>('14"');
  const [comboLaceType, setComboLaceType] = useState<string>('Transparent');
  const [comboLaceSize, setComboLaceSize] = useState<string>('13x4');

  const [quantity, setQuantity] = useState(1);

  // Compute live computed price based on selections
  const finalPrice = calculateProductPrice(product, {
    length: selectedLength,
    quality: selectedQuality,
    texture: selectedTexture,
    laceType: selectedLaceType,
    laceSize: selectedLaceSize,
    color: selectedColor,
    bundleSet: selectedBundleSet,
    capSize: selectedCapSize,
    comboLength,
    comboLaceType,
    comboLaceSize
  });

  const handleAddClick = () => {
    const options: any = {};
    if (product.lengths) options.selectedLength = selectedLength;
    if (product.qualities) options.selectedQuality = selectedQuality;
    if (product.textures) options.selectedTexture = selectedTexture;
    if (product.laceTypes) options.selectedLaceType = selectedLaceType;
    if (product.laceSizes) options.selectedLaceSize = selectedLaceSize;
    if (product.capSizes) options.selectedCapSize = selectedCapSize;
    if (product.colors) options.selectedColor = selectedColor;
    if (product.bundleSets) options.selectedBundleSet = selectedBundleSet;

    // Attach combo selections
    if (product.category === 'Combo Deals') {
      options.comboLength = comboLength;
      options.comboLaceType = comboLaceType;
      options.comboLaceSize = comboLaceSize;
    }

    onAddToCart(product, quantity, options, finalPrice);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 py-6">
      
      {/* Back button */}
      <button
        onClick={onBack}
        className="inline-flex items-center gap-1.5 text-xs font-bold text-gray-500 hover:text-black uppercase tracking-wider focus:outline-none"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to catalog</span>
      </button>

      {/* Main Panel Detail Grid */}
      <div className="grid md:grid-cols-2 gap-8 items-start">
        
        {/* Left Column: Product Image Panel */}
        <div className="space-y-4 sticky top-24">
          <div className="aspect-square bg-gray-50 rounded-2xl overflow-hidden border border-pink-50 shadow-sm">
            <img
              src={product.image}
              alt={product.name}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="p-4 bg-pink-50/25 rounded-xl border border-pink-100/50 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-pink-800 flex items-center gap-1">
              <ShieldCheck className="w-4 h-4" />
              <span>50Shades Quality Promise</span>
            </h4>
            <p className="text-[11px] text-gray-500 leading-relaxed">
              Every bundle and custom wig unit is handled with elite artisan standards. Double-drawn hairs undergo rigorous triple-combed sorting. All sales represent custom customisations and are strictly final sale under beauty sanitary mandates.
            </p>
          </div>
        </div>

        {/* Right Column: Customizer options, info, additions */}
        <div className="space-y-6">
          <div className="space-y-2">
            <div className="flex gap-2">
              <span className="text-[10px] font-bold text-white uppercase px-2 py-1 rounded bg-black">
                {product.category}
              </span>
              {product.tags && product.tags.map((tag) => (
                <span key={tag} className="text-[10px] font-semibold text-pink-600 bg-pink-100 px-2 py-0.5 rounded">
                  {tag}
                </span>
              ))}
            </div>

            <h1 
              className="text-2xl sm:text-3xl font-extrabold text-gray-950 tracking-tight leading-tight"
              style={{ fontFamily: customizer.typography === 'Serif Luxury' ? 'Playfair Display, Georgia, serif' : 'inherit' }}
            >
              {product.name}
            </h1>

            {/* Dynamic Real-time Pricing */}
            <div className="pt-2 border-b border-pink-50 pb-3 flex items-baseline gap-3">
              <span className="text-2xl font-black text-gray-950" style={{ color: customizer.primaryColor }}>
                ${finalPrice * quantity}
              </span>
              {quantity > 1 && (
                <span className="text-xs text-gray-400 font-medium">(${finalPrice} each)</span>
              )}
              <span className="text-[10px] text-green-600 font-extrabold bg-green-50 px-2 py-1 rounded border border-green-100">
                In Stock & Custom Order Compatible
              </span>
            </div>
          </div>

          {/* Description */}
          <div className="text-xs text-gray-600 leading-relaxed space-y-2">
            <p>{product.description}</p>
          </div>

          {/* OPTIONS SELECTION ZONE */}
          <div className="p-5 bg-zinc-50 border border-zinc-100 rounded-2xl space-y-4">
            <div className="text-xs font-bold text-gray-800 uppercase tracking-widest border-b border-gray-100 pb-2 flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-pink-500 animate-pulse" />
              <span>Customize Your Option Set</span>
            </div>

            <p className="text-[11px] text-pink-600 font-semibold italic">
              "Choose your lace, length, texture, and color to create your custom look."
            </p>

            <div className="grid grid-cols-2 gap-4">
              {/* Length selection */}
              {product.lengths && (
                <div className="space-y-1">
                  <label id={`lbl-length-${product.id}`} className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider">Hair Length</label>
                  <select
                    id={`length-select-${product.id}`}
                    value={selectedLength}
                    onChange={(e) => setSelectedLength(e.target.value)}
                    className="w-full text-xs border border-gray-200 bg-white rounded-lg p-2 focus:ring-1 focus:ring-pink-500 outline-none"
                  >
                    {product.lengths.map((len) => (
                      <option key={len} value={len}>{len}</option>
                    ))}
                  </select>
                </div>
              )}

              {/* Quality selection */}
              {product.qualities && (
                <div className="space-y-1">
                  <label id={`lbl-quality-${product.id}`} className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider">Hair Quality</label>
                  <select
                    id={`quality-select-${product.id}`}
                    value={selectedQuality}
                    onChange={(e) => setSelectedQuality(e.target.value)}
                    className="w-full text-xs border border-gray-200 bg-white rounded-lg p-2 focus:ring-1 focus:ring-pink-500 outline-none"
                  >
                    {product.qualities.map((qual) => (
                      <option key={qual} value={qual}>{qual}</option>
                    ))}
                  </select>
                </div>
              )}

              {/* Texture selection */}
              {product.textures && (
                <div className="space-y-1">
                  <label id={`lbl-texture-${product.id}`} className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider">Texture Pattern</label>
                  <select
                    id={`texture-select-${product.id}`}
                    value={selectedTexture}
                    onChange={(e) => setSelectedTexture(e.target.value)}
                    className="w-full text-xs border border-gray-200 bg-white rounded-lg p-2 focus:ring-1 focus:ring-pink-500 outline-none"
                  >
                    {product.textures.map((txt) => (
                      <option key={txt} value={txt}>{txt}</option>
                    ))}
                  </select>
                </div>
              )}

              {/* Bundle Set selections (Combo / Deals) */}
              {product.bundleSets && (
                <div className="space-y-1">
                  <label id={`lbl-set-${product.id}`} className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider">Combo Pack Sizes</label>
                  <select
                    id={`set-select-${product.id}`}
                    value={selectedBundleSet}
                    onChange={(e) => setSelectedBundleSet(e.target.value)}
                    className="w-full text-xs border border-gray-200 bg-white rounded-lg p-2 focus:ring-1 focus:ring-pink-500 outline-none"
                  >
                    {product.bundleSets.map((set) => (
                      <option key={set} value={set}>{set}</option>
                    ))}
                  </select>
                </div>
              )}

              {/* Lace Types (Wigs, Frontals, Closures) */}
              {product.laceTypes && (
                <div className="space-y-1">
                  <label id={`lbl-lacetype-${product.id}`} className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider">Lace Material</label>
                  <select
                    id={`lacetype-select-${product.id}`}
                    value={selectedLaceType}
                    onChange={(e) => setSelectedLaceType(e.target.value)}
                    className="w-full text-xs border border-gray-200 bg-white rounded-lg p-2 focus:ring-1 focus:ring-pink-500 outline-none"
                  >
                    {product.laceTypes.map((lt) => (
                      <option key={lt} value={lt}>{lt}</option>
                    ))}
                  </select>
                </div>
              )}

              {/* Lace Sizes */}
              {product.laceSizes && (
                <div className="space-y-1">
                  <label id={`lbl-lacesize-${product.id}`} className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider">Lace Parting Dimensions</label>
                  <select
                    id={`lacesize-select-${product.id}`}
                    value={selectedLaceSize}
                    onChange={(e) => setSelectedLaceSize(e.target.value)}
                    className="w-full text-xs border border-gray-200 bg-white rounded-lg p-2 focus:ring-1 focus:ring-pink-500 outline-none"
                  >
                    {product.laceSizes.map((ls) => (
                      <option key={ls} value={ls}>{ls}</option>
                    ))}
                  </select>
                </div>
              )}

              {/* Cap Sizes (Custom Wigs Only) */}
              {product.category === 'Custom Wigs' && product.capSizes && (
                <div className="space-y-1">
                  <label id={`lbl-capsize-${product.id}`} className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider">Dome Cap Size</label>
                  <select
                    id={`capsize-select-${product.id}`}
                    value={selectedCapSize}
                    onChange={(e) => setSelectedCapSize(e.target.value)}
                    className="w-full text-xs border border-gray-200 bg-white rounded-lg p-2 focus:ring-1 focus:ring-pink-500 outline-none"
                  >
                    {product.capSizes.map((cs) => (
                      <option key={cs} value={cs}>{cs}</option>
                    ))}
                  </select>
                </div>
              )}

              {/* Custom Coloring options */}
              {product.category === 'Custom Wigs' && product.colors && (
                <div className="space-y-1">
                  <label id={`lbl-color-${product.id}`} className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider">Dye Tone / Highlights</label>
                  <select
                    id={`color-select-${product.id}`}
                    value={selectedColor}
                    onChange={(e) => setSelectedColor(e.target.value)}
                    className="w-full text-xs border border-gray-200 bg-white rounded-lg p-2 focus:ring-1 focus:ring-pink-500 outline-none"
                  >
                    {product.colors.map((col) => (
                      <option key={col} value={col}>{col}</option>
                    ))}
                  </select>
                </div>
              )}
            </div>

            {/* COMBO DEALS DETAILED PIECES CUSTOMIZER */}
            {product.category === 'Combo Deals' && (
              <div className="border-t border-dashed border-gray-200 pt-3 space-y-3">
                <div className="text-[10px] font-black text-gray-400 uppercase tracking-wider">Customise Pieces Inside Glam combo:</div>
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block text-[9px] font-semibold text-gray-500 uppercase">Piece Length</label>
                    <select value={comboLength} onChange={(e) => setComboLength(e.target.value)} className="w-full text-[11px] border border-gray-200 rounded p-1.5 bg-white">
                      {["14\"", "16\"", "18\"", "20\"", "22\""].map(l => <option key={l} value={l}>{l}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="block text-[9px] font-semibold text-gray-500 uppercase">Piece Lace Type</label>
                    <select value={comboLaceType} onChange={(e) => setComboLaceType(e.target.value)} className="w-full text-[11px] border border-gray-200 rounded p-1.5 bg-white">
                      {["Transparent", "HD Lace"].map(lt => <option key={lt} value={lt}>{lt}</option>)}
                    </select>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* WARNING LABEL: STATED REQUIRED IN DOCUMENT */}
          <div className="p-3 bg-pink-50 border border-pink-100 rounded-lg text-[10px] font-bold text-pink-700 flex items-start gap-2">
            <AlertTriangle className="w-4 h-4 text-pink-600 flex-shrink-0" />
            <div>
              <strong>Product note to review:</strong> All custom wig units are made based on the selected lace type, lace size, cap size, length, texture, color, and hair quality. Final price may vary based on customization. Please review all selections before checkout. Double drawn hair is a luxury upgrade designed for a fuller look from top to bottom.
            </div>
          </div>

          {/* QUANTITY & SHOP TRIGGERS */}
          <div className="flex gap-4 items-center">
            <div className="space-y-1 flex-shrink-0">
              <label className="block text-[10px] font-bold text-gray-400 uppercase">Quantity</label>
              <div className="flex items-center border border-gray-200 bg-white rounded-lg overflow-hidden h-10 w-24">
                <button 
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-3 hover:bg-gray-100 h-full text-xs font-bold"
                >
                  -
                </button>
                <span className="flex-1 text-center text-xs font-bold">{quantity}</span>
                <button 
                  onClick={() => setQuantity(quantity + 1)}
                  className="px-3 hover:bg-gray-100 h-full text-xs font-bold"
                >
                  +
                </button>
              </div>
            </div>

            <div className="flex-1 pt-4">
              <button
                onClick={handleAddClick}
                id={`btn-detail-add-${product.id}`}
                className="w-full py-3 px-6 text-xs font-bold text-white rounded-lg flex items-center justify-center gap-2 tracking-widest uppercase cursor-pointer"
                style={{ backgroundColor: customizer.primaryColor }}
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Add Selected Option to Bag</span>
              </button>
            </div>
          </div>

          {/* REUSABLE PRODUCT META ACCORDION */}
          <div className="border-t border-gray-100 pt-4 space-y-4">
            <div className="grid grid-cols-2 gap-4 text-xs">
              <div>
                <strong className="block text-gray-900">What is Included:</strong>
                <span className="text-gray-500 text-[11px] leading-relaxed block mt-0.5">{product.includes || "Premium selected hair bundle wraps"}</span>
              </div>
              <div>
                <strong className="block text-gray-900">Recommended Care:</strong>
                <span className="text-gray-500 text-[11px] leading-relaxed block mt-0.5">Use sulfate-free moisturising shampoo. Wash and comb in downward motions with love. Satin sleeping wraps recommended.</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 text-xs border-t border-gray-100 pt-3">
              <div>
                <strong className="block text-gray-900">Shipping Policy:</strong>
                <span className="text-gray-500 text-[11px] leading-relaxed block mt-0.5">Free wig shipping. 7-14 business days production on custom preorders. In-stock products dispatch immediately.</span>
              </div>
              <div>
                <strong className="block text-gray-900">Returns Policy:</strong>
                <span className="text-pink-600 text-[11px] font-bold leading-relaxed block mt-0.5">Strictly all sales are final. No cancellations, returns or exchanges.</span>
              </div>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
