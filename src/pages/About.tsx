/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Heart, Sparkles, Star, Award, ShieldCheck } from 'lucide-react';
import { CustomizerSettings } from '../types';

interface AboutProps {
  customizer: CustomizerSettings;
}

export default function About({ customizer }: AboutProps) {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 py-6">
      
      {/* Page Header */}
      <div className="text-center space-y-3 pb-8 border-b border-slate-200">
        <h1 
          className="text-3xl font-extrabold text-gray-950 tracking-tight"
          style={{ fontFamily: customizer.typography === 'Serif Luxury' ? 'Playfair Display, Georgia, serif' : 'inherit' }}
        >
          Our Story
        </h1>
        <p className="text-xs text-slate-500 uppercase tracking-widest font-bold">The Luxury Behind 50ShadesOfBundles</p>
      </div>

      <div className="grid md:grid-cols-2 gap-8 items-center pt-4">
        <div className="space-y-4 text-xs sm:text-sm text-gray-600 leading-relaxed">
          <h3 
            className="text-lg font-bold text-gray-950"
            style={{ color: customizer.primaryColor }}
          >
            We Are More Than a Hair Store
          </h3>

          <p>
            Welcome to the ultimate luxury destination for high-end human hair extensions and customized glueless units. Founded on the principle of premium elegance and custom protective styling, 50ShadesOfBundles was created to empower women to feel like absolute dolls every single day.
          </p>

          <p>
            We specialize in single-donor virgin premium hair and double-drawn luxury extensions, ensuring our bundles maintain breathtaking fullness from roots to tips. Our team of hair artisans handcrafts every custom wig unit with professional care—including pre-plucking baby hairlines and bleach-toning knots so your lace seamlessly melts into your skin tone at arrival.
          </p>

          <p>
            Whether you are preparing for a wedding, photoshoot, major birthday, or simply updating your everyday protective look, we ensure that every purchase from us is launch-ready and premium.
          </p>
        </div>

        <div className="rounded-2xl overflow-hidden aspect-square shadow-md border border-slate-200 relative group">
          <img
            src="https://images.unsplash.com/photo-1596178065887-1198b6148b2b?auto=format&fit=crop&q=80&w=800"
            alt="Artisanal wig styling"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/65 to-transparent flex items-end p-5 text-white">
            <div>
              <span className="text-[10px] text-pink-300 font-extrabold uppercase tracking-widest">Handmade with love</span>
              <h4 className="font-bold text-sm mt-0.5">Professional Lace Melting Preparation</h4>
            </div>
          </div>
        </div>
      </div>

      {/* Value badges panel */}
      <div className="p-8 bg-zinc-50 border border-zinc-100 rounded-2xl grid sm:grid-cols-3 gap-8">
        <div className="text-center space-y-2">
          <Award className="w-8 h-8 text-pink-500 mx-auto" style={{ color: customizer.primaryColor }} />
          <h4 className="text-xs font-extrabold text-gray-900 uppercase tracking-widest">Elite Standard</h4>
          <p className="text-[11px] text-gray-500 leading-relaxed">Triple combed sorting removes split/short strands, leaving only rich healthy fibers.</p>
        </div>
        <div className="text-center space-y-2">
          <Sparkles className="w-8 h-8 text-pink-500 mx-auto" style={{ color: customizer.primaryColor }} />
          <h4 className="text-xs font-extrabold text-gray-900 uppercase tracking-widest">Perfect Melt</h4>
          <p className="text-[11px] text-gray-500 leading-relaxed">Sourcing ultra-thin HD and transparent soft Swiss laces that virtually disappear.</p>
        </div>
        <div className="text-center space-y-2">
          <ShieldCheck className="w-8 h-8 text-pink-500 mx-auto" style={{ color: customizer.primaryColor }} />
          <h4 className="text-xs font-extrabold text-gray-900 uppercase tracking-widest">Secure Care</h4>
          <p className="text-[11px] text-gray-500 leading-relaxed">Strict quality checkpoints and encrypted SSL billing integrations for absolute safety.</p>
        </div>
      </div>

    </div>
  );
}
