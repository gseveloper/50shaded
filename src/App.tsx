/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Sparkles, Phone, Mail, Instagram, MessageSquare, Heart, ShieldCheck, Settings } from 'lucide-react';
import { CustomizerSettings, Product, CartItem, BlogPost } from './types';
import { SAMPLE_PRODUCTS } from './data/products';
import { SAMPLE_BLOGS } from './data/blogs';

import Navigation from './components/Navigation';
import CartDrawer from './components/CartDrawer';
import AdminPanel from './components/AdminPanel';

import Home from './pages/Home';
import Shop from './pages/Shop';
import ProductDetail from './pages/ProductDetail';
import InStock from './pages/InStock';
import Blog from './pages/Blog';
import FAQ from './pages/FAQ';
import Policies from './pages/Policies';
import About from './pages/About';
import Contact from './pages/Contact';

export default function App() {
  // Routing State
  const [currentPage, setCurrentPage] = useState<string>('home');
  const [selectedProductId, setSelectedProductId] = useState<string | null>(null);

  // Shopping Cart State (Synced with localStorage)
  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    const stored = localStorage.getItem('50sb_cart');
    return stored ? JSON.parse(stored) : [];
  });
  const [cartOpen, setCartOpen] = useState(false);

  // Merchant Customizer State (Synced with localStorage)
  const [customizerOpen, setCustomizerOpen] = useState(false);
  const [customizer, setCustomizer] = useState<CustomizerSettings>(() => {
    const stored = localStorage.getItem('50sb_customizer');
    return stored ? JSON.parse(stored) : {
      primaryColor: '#db2777', // Premium Rose Pink Accent
      secondaryColor: '#09090b', // Cosmic dark charcoal
      accentColor: '#fbcfe8',
      typography: 'Classic Sans',
      heroHeadline: 'Luxury Hair Reborn',
      heroSubheadline: 'Handmade pre-plucked custom lace wig units, thick double-drawn bundles, and on-hand instant shop accessories.',
      enableSnowEffect: true
    };
  });

  // Dynamic Blog Posts state (To handle server generated content directly)
  const [blogPosts, setBlogPosts] = useState<BlogPost[]>(() => {
    const stored = localStorage.getItem('50sb_blogs');
    return stored ? JSON.parse(stored) : SAMPLE_BLOGS;
  });

  // Sync state mutations
  useEffect(() => {
    localStorage.setItem('50sb_cart', JSON.stringify(cartItems));
  }, [cartItems]);

  useEffect(() => {
    localStorage.setItem('50sb_customizer', JSON.stringify(customizer));
  }, [customizer]);

  useEffect(() => {
    localStorage.setItem('50sb_blogs', JSON.stringify(blogPosts));
  }, [blogPosts]);

  // View individual product
  const handleViewProduct = (productId: string) => {
    setSelectedProductId(productId);
    setCurrentPage('product');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Add Item to Shopping Cart
  const handleAddToCart = (product: Product, quantity: number, options: any, computedPrice: number) => {
    // Generate unique composite key
    const selectionHash = Object.values(options).sort().join('-');
    const cartItemId = `${product.id}-${selectionHash || 'simple'}`;

    setCartItems((prev) => {
      const existing = prev.find((item) => item.id === cartItemId);
      if (existing) {
        return prev.map((item) => 
          item.id === cartItemId 
            ? { ...item, quantity: item.quantity + quantity } 
            : item
        );
      }
      return [...prev, {
        id: cartItemId,
        product,
        quantity,
        selectedLength: options.selectedLength || product.lengths?.[0] || '14"',
        selectedTexture: options.selectedTexture,
        selectedQuality: options.selectedQuality,
        selectedLaceType: options.selectedLaceType,
        selectedCapSize: options.selectedCapSize,
        selectedLaceSize: options.selectedLaceSize,
        selectedBundleSet: options.selectedBundleSet,
        selectedColor: options.selectedColor,
        unitPrice: computedPrice
      }];
    });

    setCartOpen(true);
  };

  const handleUpdateCartQuantity = (id: string, quantity: number) => {
    if (quantity <= 0) {
      handleRemoveCartItem(id);
      return;
    }
    setCartItems(prev => prev.map(item => item.id === id ? { ...item, quantity } : item));
  };

  const handleRemoveCartItem = (id: string) => {
    setCartItems(prev => prev.filter(item => item.id !== id));
  };

  // Publishes a Gemini-generated blog post instantly
  const handleAddAiBlog = (newBlog: BlogPost) => {
    setBlogPosts(prev => [newBlog, ...prev]);
  };

  // Total items currently bagged
  const totalCartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  // Active product details
  const activeProduct = SAMPLE_PRODUCTS.find(p => p.id === selectedProductId);

  return (
    <div 
      className="min-h-screen flex flex-col justify-between bg-white text-zinc-900 selection:bg-pink-200"
      style={{
        fontFamily: customizer.typography === 'Space Tech' 
          ? '"JetBrains Mono", monospace' 
          : customizer.typography === 'Serif Luxury' 
            ? 'Georgia, serif' 
            : 'inherit'
      }}
    >
      
      {/* Dynamic Navigation */}
      <Navigation
        currentPage={currentPage}
        setCurrentPage={(page) => {
          setCurrentPage(page);
          setSelectedProductId(null);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        cartCount={totalCartCount}
        onOpenCart={() => setCartOpen(true)}
        onOpenCustomizer={() => setCustomizerOpen(true)}
        customizer={customizer}
      />

      {/* Main Pages Switch router */}
      <main className="flex-grow">
        {currentPage === 'home' && (
          <Home 
            products={SAMPLE_PRODUCTS}
            onNavigate={setCurrentPage}
            onViewProduct={handleViewProduct}
            customizer={customizer}
          />
        )}
        
        {currentPage === 'shop' && (
          <Shop
            products={SAMPLE_PRODUCTS}
            onViewProduct={handleViewProduct}
            onAddToCart={handleAddToCart}
            customizer={customizer}
          />
        )}

        {currentPage === 'instock' && (
          <InStock
            products={SAMPLE_PRODUCTS}
            onAddToCart={handleAddToCart}
            customizer={customizer}
          />
        )}

        {currentPage === 'blog' && (
          <Blog
            blogs={blogPosts}
            onNavigateToShop={() => {
              setCurrentPage('shop');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            customizer={customizer}
          />
        )}

        {currentPage === 'policies' && (
          <Policies customizer={customizer} />
        )}

        {currentPage === 'faq' && (
          <FAQ customizer={customizer} />
        )}

        {currentPage === 'about' && (
          <About customizer={customizer} />
        )}

        {currentPage === 'contact' && (
          <Contact customizer={customizer} />
        )}

        {currentPage === 'product' && activeProduct && (
          <ProductDetail
            product={activeProduct}
            onBack={() => {
              setCurrentPage('shop');
              setSelectedProductId(null);
            }}
            onAddToCart={handleAddToCart}
            customizer={customizer}
          />
        )}
      </main>

      {/* Luxury Footer (Required) */}
      <footer className="bg-zinc-950 text-white mt-16 border-t border-white/5 py-12 px-4 sm:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 pb-10 border-b border-white/5">
          <div className="space-y-4">
            <span className="text-xl font-bold tracking-tight text-white">
              50ShadesOf<span className="text-pink-500" style={{ color: customizer.primaryColor }}>Bundles</span>
            </span>
            <p className="text-xs text-gray-400 leading-relaxed">
              Premium human hair, customized pre-plucked lace wigs, and on-hand stockpile accessories based in Brickell, Miami, FL. Secure SSL payments.
            </p>
          </div>

          <div className="space-y-3 col-span-1 text-xs">
            <h4 className="font-semibold text-gray-300 uppercase tracking-wider">Shop Collections</h4>
            <div className="flex flex-col gap-2 text-gray-400">
              <button onClick={() => { setCurrentPage('shop'); window.scrollTo({ top: 0 }); }} className="text-left hover:text-white transition-colors">Custom Wigs</button>
              <button onClick={() => { setCurrentPage('shop'); window.scrollTo({ top: 0 }); }} className="text-left hover:text-white transition-colors">HD Frontals & Closures</button>
              <button onClick={() => { setCurrentPage('shop'); window.scrollTo({ top: 0 }); }} className="text-left hover:text-white transition-colors">Staggered Combo Deals</button>
              <button onClick={() => { setCurrentPage('instock'); window.scrollTo({ top: 0 }); }} className="text-left hover:text-white transition-colors">On-Hand Accessories</button>
            </div>
          </div>

          <div className="space-y-3 col-span-1 text-xs">
            <h4 className="font-semibold text-gray-300 uppercase tracking-wider">Policies & Help</h4>
            <div className="flex flex-col gap-2 text-gray-400">
              <button onClick={() => { setCurrentPage('policies'); window.scrollTo({ top: 0 }); }} className="text-left hover:text-white transition-colors">Shipping & Processing</button>
              <button onClick={() => { setCurrentPage('policies'); window.scrollTo({ top: 0 }); }} className="text-left hover:text-white transition-colors">All Sales Are Final Policy</button>
              <button onClick={() => { setCurrentPage('faq'); window.scrollTo({ top: 0 }); }} className="text-left hover:text-white transition-colors">Frequently Asked Questions</button>
              <button onClick={() => { setCurrentPage('contact'); window.scrollTo({ top: 0 }); }} className="text-left hover:text-white transition-colors">Wig Consultations</button>
            </div>
          </div>

          <div className="space-y-4 text-xs">
            <h4 className="font-semibold text-gray-300 uppercase tracking-wider">Newsletter Hub</h4>
            <p className="text-gray-400 text-[11px] leading-relaxed">Join our dolls list for early stock alerts and double drawn upgrades.</p>
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="Enter email..."
                className="flex-1 min-w-0 bg-white/5 border border-white/10 rounded px-2.5 py-1.5 text-xs text-white outline-none focus:border-white/20"
              />
              <button className="px-3 bg-pink-600 rounded text-xs font-bold font-sans hover:opacity-90 active:scale-95 transition-all text-white uppercase text-center" style={{ backgroundColor: customizer.primaryColor }}>
                Join
              </button>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto pt-6 flex flex-col sm:flex-row items-center justify-between text-[11px] text-gray-500 font-semibold uppercase tracking-wider gap-4">
          <span>&copy; {new Date().getFullYear()} 50ShadesOfBundles. All Rights Reserved.</span>
          <div className="flex gap-4">
            <span className="flex items-center gap-1"><ShieldCheck className="w-4 h-4 text-green-500" /> Secure SSL Checked</span>
            <span>Miami Luxury Hair Care Inc.</span>
          </div>
        </div>
      </footer>

      {/* Slideout shopping bag drawer */}
      <CartDrawer
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateCartQuantity}
        onRemoveItem={handleRemoveCartItem}
        customizer={customizer}
      />

      {/* Floating Operations Admin Panel */}
      <AdminPanel
        isOpen={customizerOpen}
        onClose={() => setCustomizerOpen(false)}
        customizer={customizer}
        setCustomizer={setCustomizer}
        products={SAMPLE_PRODUCTS}
        onAddAiBlog={handleAddAiBlog}
      />

    </div>
  );
}
