/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Sparkles, ArrowRight, ShieldCheck, Heart, Star, Award, Truck, HelpCircle } from 'lucide-react';
import { Product, CustomizerSettings } from '../types';

interface HomeProps {
  onNavigate: (page: string) => void;
  onViewProduct: (id: string) => void;
  products: Product[];
  customizer: CustomizerSettings;
}

export default function Home({
  onNavigate,
  onViewProduct,
  products,
  customizer
}: HomeProps) {
  const featuredWigs = products.filter(p => p.category === 'Custom Wigs').slice(0, 3);
  const hotDeals = products.filter(p => p.category === 'Bundle Deals').slice(0, 2);

  return (
    <div className="space-y-12">
      
      {/* 1. LUXURY HERO BANNER */}
      <section className="relative overflow-hidden bg-zinc-950 text-white py-24 px-4 sm:px-8 lg:py-32">
        {/* Animated Snow Ambient Accents (Requested) */}
        {customizer.enableSnowEffect && (
          <div className="absolute inset-0 pointer-events-none overflow-hidden z-10 opacity-30">
            <div className="absolute w-2 h-2 bg-white rounded-full top-2 left-10 animate-bounce" />
            <div className="absolute w-1.5 h-1.5 bg-white rounded-full top-4 left-1/4 animate-ping" />
            <div className="absolute w-2 h-2 bg-white rounded-full top-10 left-1/2 animate-bounce" />
            <div className="absolute w-1 h-1 bg-white rounded-full top-5 left-3/4 animate-pulse" />
            <div className="absolute w-2 h-2 bg-white rounded-full top-16 left-11/12 animate-ping" />
          </div>
        )}

        {/* Ambient glow decoration */}
        <div 
          className="absolute right-0 bottom-0 top-0 w-1/2 opacity-30 blur-[120px] rounded-full pointer-events-none"
          style={{ background: `radial-gradient(circle, ${customizer.primaryColor} 0%, transparent 70%)` }}
        />

        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-8 items-center relative z-20">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-pink-500/10 rounded-full border border-pink-500/20 text-pink-400 text-xs font-semibold uppercase tracking-widest leading-none">
              <Sparkles className="w-3.5 h-3.5 animate-pulse" />
              <span>Premium Remy & Raw Hair Quality Standard</span>
            </div>

            <h1 
              className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight"
              style={{ fontFamily: customizer.typography === 'Serif Luxury' ? 'Playfair Display, Georgia, serif' : 'inherit' }}
            >
              {customizer.heroHeadline}
            </h1>

            <p className="text-gray-300 text-sm sm:text-base leading-relaxed max-w-lg">
              {customizer.heroSubheadline}
            </p>

            <div className="flex flex-wrap gap-4 pt-2">
              <button
                onClick={() => onNavigate('shop')}
                id="btn-hero-shop"
                className="px-6 py-3.5 bg-pink-500 text-white font-bold text-xs uppercase tracking-widest rounded-lg hover:opacity-90 transition-all flex items-center gap-2 active:scale-95 cursor-pointer shadow-lg"
                style={{ backgroundColor: customizer.primaryColor }}
              >
                <span>Shop Custom Wigs</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={() => onNavigate('instock')}
                className="px-6 py-3.5 bg-white/10 hover:bg-white/15 border border-white/20 text-white font-bold text-xs uppercase tracking-widest rounded-lg transition-all cursor-pointer"
              >
                Ready-to-Ship Deals
              </button>
            </div>
          </div>

          <div className="relative flex justify-center items-center">
            {/* Main promotional aesthetic layout */}
            <div className="w-80 h-96 relative rounded-2xl overflow-hidden shadow-2xl border border-white/10 group">
              <img
                src="https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&q=80&w=800"
                alt="Luxury Human Hair Bundle"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent flex flex-col justify-end p-6">
                <span className="text-[10px] text-pink-300 uppercase font-black tracking-widest leading-none">Double Drawn Luxury</span>
                <h3 className="text-lg font-bold text-white mt-1">Stately HD Melt Custom Unit</h3>
                <p className="text-xs text-gray-300 mt-1 line-clamp-1">Signature look for 50ShadesOfBundles brides</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. FEATURED CATEGORIES GRID */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-2 mb-10">
          <h2 className="text-2xl font-bold tracking-tight text-gray-900 border-b border-pink-50 pb-2 inline-block">
            Glamour Catalog Selections
          </h2>
          <p className="text-xs text-gray-400 uppercase tracking-widest font-semibold">Hand-tied closures, Ear-To-Ear frontals, and Bundle bundlesets</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
          {[
            { id: 'Custom Wigs', label: 'Custom Wigs', desc: 'Pre-Plucked Units', img: 'https://images.unsplash.com/photo-1595959183075-c1d0a5113cc3?auto=format&fit=crop&q=80&w=800' },
            { id: 'Bundles', label: 'Remy Bundles', desc: 'Thick Double Drawn', img: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&q=80&w=800' },
            { id: 'Bundle Deals', label: 'Bundle Deals', desc: '3-Bundle Staggered', img: 'https://images.unsplash.com/photo-1596178065887-1198b6148b2b?auto=format&fit=crop&q=80&w=800' },
            { id: 'In Stock', label: 'Ready-to-Ship', desc: 'Same-Day Dispatch', img: 'https://images.unsplash.com/photo-1492106087820-71f1a00d2b11?auto=format&fit=crop&q=80&w=800' }
          ].map((cat) => (
            <div 
              key={cat.id} 
              onClick={() => onNavigate('shop')}
              className="group cursor-pointer rounded-xl overflow-hidden relative border border-pink-50 h-48 sm:h-56 shadow-sm hover:shadow-md transition-shadow"
            >
              <img
                src={cat.img}
                alt={cat.label}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent flex flex-col justify-end p-4 text-white">
                <span className="text-[10px] text-pink-300 font-extrabold uppercase tracking-widest">{cat.desc}</span>
                <h4 className="text-sm sm:text-base font-extrabold mt-0.5 group-hover:translate-x-1 transition-transform">{cat.label}</h4>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. "WHY SHOP WITH US?" */}
      <section className="bg-pink-50/20 border-y border-pink-50/50 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-8">
          {[
            { icon: Award, title: "100% Unprocessed Virgin Hair", desc: "No chemical processing or synthetic fillers. Cuticles securely aligned." },
            { icon: Sparkles, title: "Custom Scalp Melt Design", desc: "Bleached knots and pre-plucked baby hairs for premium glueless wears." },
            { icon: Truck, title: "On-Hand Same Day Shipping", desc: "Skip custom periods! Complete RTW catalog ready for instant mail courier." },
            { icon: ShieldCheck, title: "Fully Secure payment layers", desc: "Full SSL checkout integration safeguarding card credentials easily." }
          ].map((item, idx) => (
            <div key={idx} className="flex gap-4 items-start">
              <div 
                className="p-3 rounded-full flex-shrink-0"
                style={{ backgroundColor: `${customizer.primaryColor}15`, color: customizer.primaryColor }}
              >
                <item.icon className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <h4 className="text-sm font-bold text-gray-900">{item.title}</h4>
                <p className="text-xs text-gray-500 leading-relaxed">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. LUXURY PRODUCT SECTION: BESTSELLING PORTRAIT WIGS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-3 mb-8">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-gray-900 leading-none">
              Client Favorites: Custom Wigs
            </h2>
            <p className="text-xs text-gray-400 mt-1 uppercase tracking-wider font-semibold">Bleached knots, custom styled, glueless option</p>
          </div>
          <button
            onClick={() => onNavigate('shop')}
            className="text-xs font-bold text-pink-600 hover:text-black uppercase tracking-wider flex items-center gap-1"
            style={{ color: customizer.primaryColor }}
          >
            <span>Explore All Wigs</span>
            <ArrowRight className="w-4.5 h-4.5" />
          </button>
        </div>

        <div className="grid sm:grid-cols-3 gap-6">
          {featuredWigs.map((wig) => (
            <div 
              key={wig.id}
              onClick={() => onViewProduct(wig.id)}
              className="cursor-pointer group flex flex-col justify-between p-4 bg-white rounded-xl border border-pink-50 hover:shadow-lg transition-all"
            >
              <div className="aspect-square rounded-lg overflow-hidden bg-gray-50">
                <img
                  src={wig.image}
                  alt={wig.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="mt-4">
                <span className="text-[9px] text-pink-500 uppercase tracking-widest font-black" style={{ color: customizer.primaryColor }}>
                  {wig.category}
                </span>
                <h3 className="text-sm font-semibold text-gray-900 group-hover:text-pink-600 mt-0.5 line-clamp-1">
                  {wig.name}
                </h3>
                <div className="flex justify-between items-center mt-3">
                  <span className="text-sm font-bold text-gray-900">${wig.basePrice}</span>
                  <span className="text-[10px] text-gray-400 font-semibold uppercase">Customize &rarr;</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. IN STOCK FEATURE SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 bg-zinc-50 rounded-2xl border border-zinc-100 grid md:grid-cols-2 gap-8 items-center">
        <div>
          <span className="text-[10px] text-pink-500 uppercase font-bold tracking-widest leading-none block mb-2" style={{ color: customizer.primaryColor }}>
            Tired of Waiting 10 Days?
          </span>
          <h2 className="text-2xl font-extrabold text-gray-900 tracking-tight">
            Shop the On-Hand In Stock Page
          </h2>
          <p className="text-xs text-gray-500 leading-relaxed mt-2 max-w-md">
            Our private ready-to-wear stockpile features pre-colored, pre-cut, and pre-styled HD wigs, bundles, lashes, bonnets, and melt wraps. Shipped out immediately from our Miami hub! All sales represent final dispatch rules.
          </p>
          <div className="mt-6">
            <button
              onClick={() => onNavigate('instock')}
              className="px-5 py-3 rounded-lg bg-black text-white text-xs font-bold uppercase tracking-widest flex items-center gap-1.5 hover:opacity-90 active:scale-95 cursor-pointer"
              style={{ backgroundColor: customizer.secondaryColor }}
            >
              <span>Explore In Stock Items</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="rounded-lg overflow-hidden h-40">
            <img src="https://images.unsplash.com/photo-1595959183075-c1d0a5113cc3?auto=format&fit=crop&q=80&w=600" alt="HD wig" className="w-full h-full object-cover" />
          </div>
          <div className="rounded-lg overflow-hidden h-40 mt-4">
            <img src="https://images.unsplash.com/photo-1481325545291-94394fe1cf95?auto=format&fit=crop&q=80&w=600" alt="Bundles" className="w-full h-full object-cover" />
          </div>
        </div>
      </section>

      {/* 6. CLIENT REVIEWS PANEL */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-gray-900">
            What 50ShadesOfBundles Dolls Say
          </h2>
          <p className="text-xs text-gray-400 mt-1 uppercase tracking-widest font-semibold">Verified reviews from custom wig installs</p>
        </div>

        <div className="grid sm:grid-cols-3 gap-6 text-left">
          {[
            { author: "Kendra M.", comment: "The HD Melt is seriously unreal. It matches my skin perfectly without makeup tinting! Double drawn hair ends are incredibly full to the bottom. Will buy again!", rating: 5, date: "2026-05-24" },
            { author: "Aaliyah J.", comment: "Excellent customer service! I was worried about my cap size, but the medium fits snugly. Hair has stayed soft and silky after multiple sulfate-free washes.", rating: 5, date: "2026-05-18" },
            { author: "Zoe P.", comment: "Incredible bundles! I got the Burmese curly 3-bundle combination set with a 13x6 HD frontal. Thick, bouncy curl loops, minimal shedding. Highly customized look indeed.", rating: 5, date: "2026-05-02" }
          ].map((rev, i) => (
            <div key={i} className="p-5 rounded-xl border border-pink-50 bg-white shadow-sm flex flex-col justify-between">
              <div>
                <div className="flex gap-1.5 text-amber-500 mb-3">
                  {[...Array(rev.rating)].map((_, idx) => (
                    <Star key={idx} className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
                  ))}
                </div>
                <p className="text-xs text-gray-600 italic leading-relaxed">
                  "{rev.comment}"
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-pink-50/50 flex justify-between items-center text-[10px] font-semibold text-gray-400">
                <span className="text-gray-900">{rev.author}</span>
                <span>{rev.date}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 7. EMAIL PROMOTION SIGNUP */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 bg-pink-50/30 rounded-2xl border border-pink-100 flex flex-col items-center text-center space-y-4">
        <Sparkles className="w-8 h-8 text-pink-500" style={{ color: customizer.primaryColor }} />
        <h2 className="text-xl sm:text-2xl font-extrabold text-gray-900 tracking-tight">Become a 50Shades VIP Installs Client</h2>
        <p className="text-xs text-gray-500 leading-relaxed max-w-md">
          Sign up to receive early stock alerts, VIP install coupons, double drawn pricing updates, and luxury hair care tutorials straight to your inbox.
        </p>
        <form className="flex w-full max-w-sm gap-2 mt-2" onSubmit={(e) => { e.preventDefault(); alert("Welcome to the VIP Dolls Circle! Your first coupon code has been sent."); }}>
          <input
            type="email"
            required
            placeholder="Enter your email"
            className="flex-1 px-4 py-2 text-xs border border-gray-200 bg-white rounded-lg focus:outline-none focus:ring-1 focus:ring-pink-500"
          />
          <button
            type="submit"
            className="px-4 py-2 bg-black text-white text-xs font-bold uppercase tracking-wider rounded-lg hover:opacity-90 active:scale-95 transition-all"
            style={{ backgroundColor: customizer.secondaryColor }}
          >
            Join Besties
          </button>
        </form>
      </section>

    </div>
  );
}
