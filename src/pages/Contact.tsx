/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, MessageSquare, Sparkles } from 'lucide-react';
import { CustomizerSettings } from '../types';

interface ContactProps {
  customizer: CustomizerSettings;
}

export default function Contact({ customizer }: ContactProps) {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', email: '', message: '' });
      alert("Doll, your message was sent! A dedicated 50Shades stylist will respond within 12-24 hours.");
    }, 1500);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 py-6">
      
      {/* Page Header */}
      <div className="text-center space-y-3 pb-8 border-b border-slate-200">
        <h1 
          className="text-3xl font-extrabold text-gray-950 tracking-tight"
          style={{ fontFamily: customizer.typography === 'Serif Luxury' ? 'Playfair Display, Georgia, serif' : 'inherit' }}
        >
          Contact Stylist
        </h1>
        <p className="text-xs text-slate-500 uppercase tracking-widest font-bold">We would Love to Hear From You, Doll!</p>
      </div>

      <div className="grid md:grid-cols-2 gap-8 items-start pt-4">
        
        {/* Contact form column */}
        <div className="p-6 bg-white border border-slate-200 rounded-2xl shadow-xs space-y-4 hover:border-slate-300 transition-colors">
          <h3 className="text-sm font-bold text-gray-950 uppercase tracking-widest">Send Direct Query</h3>
          <p className="text-[11px] text-gray-400">Specify wig requirements, customized coloring designs, or delivery inquiries.</p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-[10px] font-bold text-gray-500 uppercase">Your Name</label>
              <input
                type="text"
                required
                className="mt-1 block w-full px-3 py-2 border border-slate-250 bg-slate-50 rounded-md text-xs focus:ring-1 focus:ring-slate-400 outline-none focus:border-slate-450 transition-all"
                placeholder=" Sarah Doll"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              />
            </div>
            <div>
              <label className="block text-[10px] font-bold text-gray-500 uppercase">Email Address</label>
              <input
                type="email"
                required
                className="mt-1 block w-full px-3 py-2 border border-slate-250 bg-slate-50 rounded-md text-xs focus:ring-1 focus:ring-slate-400 outline-none focus:border-slate-450 transition-all"
                placeholder="sarah@example.com"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              />
            </div>
            <div>
              <label className="block text-[10px] font-bold text-gray-500 uppercase">Your Message</label>
              <textarea
                required
                rows={4}
                className="mt-1 block w-full px-3 py-2 border border-slate-250 bg-slate-50 rounded-md text-xs focus:ring-1 focus:ring-slate-400 outline-none focus:border-slate-450 transition-all"
                placeholder="Describe your custom locks or bundle requirements in detail..."
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              />
            </div>

            <button
              type="submit"
              disabled={submitted}
              className="w-full py-2.5 px-4 text-xs font-bold text-white uppercase tracking-wider rounded-lg flex items-center justify-center gap-1.5 focus:outline-none hover:opacity-90 active:scale-95 transition-all cursor-pointer"
              style={{ backgroundColor: customizer.primaryColor }}
            >
              <Send className="w-3.5 h-3.5" />
              <span>{submitted ? 'Sending Inquiry...' : 'Submit Doll Ticket'}</span>
            </button>
          </form>
        </div>

        {/* Brand coordinates column */}
        <div className="space-y-6">
          <div className="p-5 bg-slate-50 border border-slate-200 rounded-2xl space-y-4">
            <h3 className="text-sm font-bold text-gray-900 uppercase">Miami HQ Coordinates</h3>
            
            <div className="space-y-3 pt-2 text-xs text-gray-600">
              <div className="flex gap-3 items-center">
                <Mail className="w-4 h-4 text-pink-500" style={{ color: customizer.primaryColor }} />
                <span>support@50shadesofbundles.com</span>
              </div>
              <div className="flex gap-3 items-center">
                <Phone className="w-4 h-4 text-pink-500" style={{ color: customizer.primaryColor }} />
                <span>+1 (800) 50-SHADES (742-337)</span>
              </div>
              <div className="flex gap-3 items-center">
                <MapPin className="w-4 h-4 text-pink-500" style={{ color: customizer.primaryColor }} />
                <span>Luxury Design Hub - Brickell Ave, Miami, FL 33131</span>
              </div>
            </div>
          </div>

          <div className="p-5 bg-zinc-950 text-white rounded-2xl space-y-2 text-xs relative overflow-hidden">
            <h4 className="font-bold flex items-center gap-1">
              <Sparkles className="w-4 h-4 text-pink-400 animate-pulse" />
              <span>Free Wig Consultations Ready</span>
            </h4>
            <p className="text-gray-400 text-[11px] leading-relaxed">
              Unsure about which lace parting size (4x4, 5x5, 13x4 or 13x6) or styling texture to pick? Message our online chatbot or call our hotline to connect directly with a licensed protective hairstylist.
            </p>
          </div>
        </div>

      </div>

    </div>
  );
}
