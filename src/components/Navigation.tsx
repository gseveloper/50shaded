/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { ShoppingBag, Search, Menu, X, Edit, Heart, Phone, MapPin, Sparkles, HelpCircle, ShieldCheck } from 'lucide-react';
import { CustomizerSettings } from '../types';

interface NavigationProps {
  currentPage: string;
  setCurrentPage: (page: string) => void;
  cartCount: number;
  onOpenCart: () => void;
  onOpenCustomizer: () => void;
  customizer: CustomizerSettings;
}

export default function Navigation({
  currentPage,
  setCurrentPage,
  cartCount,
  onOpenCart,
  onOpenCustomizer,
  customizer
}: NavigationProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'shop', label: 'Shop All' },
    { id: 'instock', label: 'In Stock & RTW' },
    { id: 'blog', label: 'Hair Uncovered' },
    { id: 'policies', label: 'Policies' },
    { id: 'faq', label: 'FAQ' },
    { id: 'about', label: 'Our Story' },
    { id: 'contact', label: 'Contact' }
  ];

  const handleNavClick = (id: string) => {
    setCurrentPage(id);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-white/90 backdrop-blur-md border-b border-slate-200">
      {/* Top Banner Accent */}
      <div 
        className="w-full text-white text-xs py-2 px-4 text-center tracking-widest font-sans uppercase flex justify-center items-center gap-2 overflow-hidden bg-black"
        style={{ backgroundColor: customizer.secondaryColor }}
      >
        <Sparkles className="w-3.5 h-3.5 animate-pulse text-pink-300" />
        <span>Luxury Raw Human Hair & Pre-Plucked Custom Wigs • Free Shipping on Wigs!</span>
        <Sparkles className="w-3.5 h-3.5 animate-pulse text-pink-300" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center cursor-pointer" onClick={() => handleNavClick('home')}>
            <span 
              className="text-2xl font-bold tracking-tight font-sans transition-all duration-300 flex items-center gap-1 text-black hover:opacity-85"
            >
              50ShadesOf<span className="text-pink-500" style={{ color: customizer.primaryColor }}>Bundles</span>
            </span>
          </div>

          {/* Desktop Navigation Menu */}
          <nav className="hidden lg:flex space-x-8">
            {navItems.map((item) => {
              const isActive = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  id={`nav-item-${item.id}`}
                  className={`text-sm font-medium tracking-wide transition-colors duration-200 relative py-2 border-b-2 hover:opacity-100 ${
                    isActive 
                      ? 'border-pink-500 font-semibold' 
                      : 'border-transparent text-gray-600 hover:text-black'
                  }`}
                  style={{ borderBottomColor: isActive ? customizer.primaryColor : 'transparent' }}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Right Utilities (Search, Customize, Wishlist, Bag) */}
          <div className="flex items-center gap-4">
            {/* Customizer Button for Admin */}
            <button
              onClick={onOpenCustomizer}
              id="btn-admin-customize"
              className="p-2 text-gray-700 hover:text-slate-900 hover:bg-slate-100/70 rounded-full transition-colors flex items-center gap-1.5 focus:outline-none"
              title="Open Merchant Customizer"
            >
              <Edit className="w-5 h-5 text-slate-700" style={{ color: customizer.primaryColor }} />
              <span className="text-xs font-semibold text-gray-800 hidden md:inline">Admin System</span>
            </button>

            {/* Cart Icon */}
            <button
              onClick={onOpenCart}
              id="btn-nav-cart"
              className="p-2 text-gray-700 hover:text-slate-900 hover:bg-slate-100/70 rounded-full transition-colors relative focus:outline-none"
            >
              <ShoppingBag className="w-5 h-5" />
              {cartCount > 0 && (
                <span 
                  className="absolute -top-1 -right-1 text-[10px] font-bold text-white w-5 h-5 rounded-full flex items-center justify-center animate-bounce shadow-sm"
                  style={{ backgroundColor: customizer.primaryColor }}
                >
                  {cartCount}
                </span>
              )}
            </button>

            {/* Mobile Menu Icon */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 text-gray-700 hover:text-slate-950 rounded-lg focus:outline-none"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Panel */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-slate-200 bg-white shadow-inner animate-fade-in">
          <div className="px-2 pt-2 pb-4 space-y-1">
            {navItems.map((item) => {
              const isActive = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`block w-full text-left px-4 py-3 rounded-lg text-base font-medium transition-colors ${
                    isActive 
                      ? 'bg-slate-50 text-slate-900 font-semibold border-l-4 border-slate-800' 
                      : 'text-gray-600 hover:bg-slate-50 hover:text-black'
                  }`}
                  style={{ 
                    borderLeftColor: isActive ? customizer.primaryColor : undefined,
                    color: isActive ? customizer.primaryColor : undefined
                  }}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </header>
  );
}
