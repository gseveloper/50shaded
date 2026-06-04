/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { HelpCircle, ChevronRight, ChevronDown } from 'lucide-react';
import { CustomizerSettings } from '../types';

interface FAQProps {
  customizer: CustomizerSettings;
}

export default function FAQ({ customizer }: FAQProps) {
  const faqList = [
    {
      q: "What is 50ShadesOfBundles?",
      a: "50ShadesOfBundles is a luxury hair brand created to help women enjoy seamless protective styling with premium wigs, bundles, frontals, closures, hair care items, and beauty accessories."
    },
    {
      q: "What type of hair do you sell?",
      a: "We sell premium human hair products including custom wigs, bundles, frontals, closures, combo deals, and hair accessories. Options may include Straight, Body Wave, Loose Wave, Deep Wave, Water Wave, Kinky Curly, and Burmese Curly textures."
    },
    {
      q: "What is double drawn hair?",
      a: "Double drawn hair is a luxury upgrade that creates a fuller look from top to bottom. The ends appear thicker and more polished than standard hair, which is why it costs more. The shorter lengths are manually removed from the bundle."
    },
    {
      q: "What is the difference between HD lace and transparent lace?",
      a: "HD lace is thinner and designed for a more seamless, melted look. Transparent lace is still beautiful and versatile, but it is slightly thicker and may need tinting to blend."
    },
    {
      q: "Which lace should I choose?",
      a: "Choose HD lace for the most natural luxury finish. Choose transparent lace for a beautiful everyday lace option that can still be customized and blended."
    },
    {
      q: "What is the difference between a closure and a frontal?",
      a: "A closure covers a smaller top/front section, usually 4x4 or 5x5. A frontal covers more of the hairline from ear to ear, usually 13x4 or 13x6, allowing more styling flexibility."
    },
    {
      q: "How many bundles do I need?",
      a: "Most full installs need 3 bundles. For 26 inches and longer, 3-4 bundles may be better for a fuller look. If adding a frontal or closure, 3 bundles are usually enough for most styles."
    },
    {
      q: "Are custom wigs ready to ship?",
      a: "Custom wig units are made or prepared based on selected options, so processing time varies. In-stock wigs are separate and may ship faster."
    },
    {
      q: "Do you offer refunds?",
      a: "All sales are final. Custom hair, wigs, lace items, hair care products, and beauty products cannot be returned or refunded once the order has been placed or processing has started."
    },
    {
      q: "How long does processing and shipping take?",
      a: "Processing time varies by product and customization. Shipping time begins after processing and depends on carrier and location. Custom items may take longer than in-stock items."
    },
    {
      q: "How do I care for my hair?",
      a: "Use sulfate-free shampoo and conditioner, detangle gently from ends to roots, avoid excessive heat, use heat protectant, and store hair properly when not in use."
    },
    {
      q: "How can I contact 50ShadesOfBundles?",
      a: "Use the Contact page or the listed business email/social media links. Customers should contact us before ordering if they need help choosing the best product."
    }
  ];

  const [expandedIdx, setExpandedIdx] = useState<number | null>(0);

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 py-6">
      
      {/* Page Header */}
      <div className="text-center space-y-3 pb-8 border-b border-slate-200">
        <h1 
          className="text-3xl font-extrabold text-gray-950 tracking-tight"
          style={{ fontFamily: customizer.typography === 'Serif Luxury' ? 'Playfair Display, Georgia, serif' : 'inherit' }}
        >
          Frequently Asked Questions
        </h1>
        <p className="text-xs text-slate-500 uppercase tracking-widest font-bold">Answers from 50ShadesOfBundles Stylists</p>
      </div>

      {/* Accordion List */}
      <div className="space-y-4 pt-4">
        {faqList.map((item, idx) => {
          const isExpanded = expandedIdx === idx;
          return (
            <div 
              key={idx}
              className="border border-slate-200 rounded-xl bg-white overflow-hidden shadow-xs transition-all duration-205 hover:border-slate-300"
            >
              <button
                onClick={() => setExpandedIdx(isExpanded ? null : idx)}
                id={`btn-faq-q-${idx}`}
                className="w-full px-5 py-4 text-left font-bold text-xs sm:text-sm text-gray-900 flex justify-between items-center bg-slate-50 hover:bg-slate-100/70 outline-none"
              >
                <span>{item.q}</span>
                {isExpanded ? <ChevronDown className="w-4.5 h-4.5" style={{ color: customizer.primaryColor }} /> : <ChevronRight className="w-4.5 h-4.5 text-gray-400" />}
              </button>

              {isExpanded && (
                <div className="px-5 py-4 border-t border-slate-200 bg-white text-xs sm:text-sm text-gray-650 leading-relaxed animate-fade-in whitespace-pre-line">
                  {item.a}
                </div>
              )}
            </div>
          );
        })}
      </div>

    </div>
  );
}
