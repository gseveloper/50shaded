/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { X, Settings, ShoppingBag, Database, ArrowRight, Download, Sparkles, Check, Play, RefreshCw, AlertTriangle, FileText } from 'lucide-react';
import { WooCommerceConfig, CustomizerSettings, Product, BlogPost } from '../types';
import { generateWooCommerceCsv } from '../utils/woocommerceCsv';

interface AdminPanelProps {
  isOpen: boolean;
  onClose: () => void;
  customizer: CustomizerSettings;
  setCustomizer: React.Dispatch<React.SetStateAction<CustomizerSettings>>;
  products: Product[];
  onAddAiBlog: (blog: BlogPost) => void;
}

export default function AdminPanel({
  isOpen,
  onClose,
  customizer,
  setCustomizer,
  products,
  onAddAiBlog
}: AdminPanelProps) {
  const [activeTab, setActiveTab] = useState<'customizer' | 'woocommerce' | 'gemini'>('customizer');
  
  // WooCommerce Sync Form State
  const [wcConfig, setWcConfig] = useState<WooCommerceConfig>({
    apiUrl: localStorage.getItem('wc_apiUrl') || 'https://myhairshop.com',
    consumerKey: localStorage.getItem('wc_consumerKey') || '',
    consumerSecret: localStorage.getItem('wc_consumerSecret') || ''
  });

  const [syncLogs, setSyncLogs] = useState<string[]>([]);
  const [isSyncing, setIsSyncing] = useState(false);
  const [syncStatus, setSyncStatus] = useState<'idle' | 'success' | 'fail'>('idle');

  // Gemini AI Generation State
  const [aiPrompt, setAiPrompt] = useState('Write an educational blog post comparing Straight vs Body Wave hair textures and how to keep them shiny');
  const [isAiGenerating, setIsAiGenerating] = useState(false);

  if (!isOpen) return null;

  // Handles updating WooCommerce credential states
  const handleWcChange = (field: keyof WooCommerceConfig, value: string) => {
    const updated = { ...wcConfig, [field]: value };
    setWcConfig(updated);
    localStorage.setItem(`wc_${field}`, value);
  };

  // Triggers Direct WooCommerce API Product Creation (via express server.ts)
  const handleWcSync = async () => {
    if (!wcConfig.consumerKey || !wcConfig.consumerSecret) {
      setSyncLogs(["Error: WooCommerce API Consumer Key and Secret are required to initialize synchronization."]);
      return;
    }

    setIsSyncing(true);
    setSyncStatus('idle');
    setSyncLogs(["Initializing WooCommerce API client...", "Testing secure connection..."]);

    try {
      const response = await fetch('/api/woocommerce/sync', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          config: wcConfig,
          products: products.slice(0, 5) // Sync first 5 sample products with complete variables for testing to prevent server timeout
        })
      });

      const data = await response.json();
      if (response.ok) {
        setSyncLogs(prev => [...prev, ...data.logs, "SUCCESS: Categories created and products synced automatically!"]);
        setSyncStatus('success');
      } else {
        setSyncLogs(prev => [...prev, `FAIL: ${data.error || 'Connection failed'}`, "Check credentials and SSL configurations."]);
        setSyncStatus('fail');
      }
    } catch (err: any) {
      setSyncLogs(prev => [...prev, `FAIL: Network Error: ${err.message}`, "Please ensure your development server has booted correctly."]);
      setSyncStatus('fail');
    } finally {
      setIsSyncing(false);
    }
  };

  // Triggers Front-end CSV File Compilation and Download
  const handleDownloadCsv = () => {
    const csvContent = generateWooCommerceCsv(products);
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", "50shadesofbundles_woocommerce_import.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Triggers Server-Side Gemini Content Generation
  const handleGeminiGen = async () => {
    setIsAiGenerating(true);
    try {
      const response = await fetch('/api/gemini/generate-blog', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: aiPrompt })
      });
      const data = await response.json();
      if (response.ok && data.blog) {
        onAddAiBlog(data.blog);
        alert(`Gemini AI successfully co-authored a premium post titled: "${data.blog.title}". It has been instantly published in the Hair Uncovered blog section!`);
      } else {
        alert(`AI Generation Fail: ${data.error || 'Server error'}`);
      }
    } catch (err: any) {
      alert(`API Error: ${err.message}`);
    } finally {
      setIsAiGenerating(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden flex items-center justify-center p-4 sm:p-6 bg-black/60 backdrop-blur-sm animate-fade-in">
      <div className="bg-white rounded-2xl max-w-2xl w-full h-[90vh] flex flex-col justify-between overflow-hidden shadow-2xl border border-pink-100">
        
        {/* Modal Header */}
        <div className="px-6 py-5 border-b border-pink-50 flex items-center justify-between bg-zinc-50">
          <div className="flex items-center gap-2">
            <Settings className="w-5 h-5 text-pink-500 animate-spin" style={{ color: customizer.primaryColor }} />
            <div>
              <h2 className="text-base font-bold text-gray-900">Merchant Store Operations Center</h2>
              <p className="text-[10px] text-gray-400 uppercase tracking-widest font-semibold">Store Management & WooCommerce Syncer</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="rounded-full p-1 text-gray-400 hover:text-black hover:bg-gray-100 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Selection */}
        <div className="flex border-b border-pink-50 text-xs font-bold leading-none bg-pink-50/20">
          <button
            onClick={() => setActiveTab('customizer')}
            className={`flex-1 py-4 text-center tracking-wider uppercase border-b-2 ${
              activeTab === 'customizer' ? 'border-pink-500 text-pink-600 bg-white' : 'border-transparent text-gray-500 hover:text-black'
            }`}
            style={{ 
              borderBottomColor: activeTab === 'customizer' ? customizer.primaryColor : undefined,
              color: activeTab === 'customizer' ? customizer.primaryColor : undefined
            }}
          >
            Store Front Customizer
          </button>
          <button
            onClick={() => setActiveTab('woocommerce')}
            className={`flex-1 py-4 text-center tracking-wider uppercase border-b-2 ${
              activeTab === 'woocommerce' ? 'border-pink-500 text-pink-600 bg-white' : 'border-transparent text-gray-500 hover:text-black'
            }`}
            style={{ 
              borderBottomColor: activeTab === 'woocommerce' ? customizer.primaryColor : undefined,
              color: activeTab === 'woocommerce' ? customizer.primaryColor : undefined
            }}
          >
            WooCommerce API syncing
          </button>
          <button
            onClick={() => setActiveTab('gemini')}
            className={`flex-1 py-4 text-center tracking-wider uppercase border-b-2 ${
              activeTab === 'gemini' ? 'border-pink-500 text-pink-600 bg-white' : 'border-transparent text-gray-500 hover:text-black'
            }`}
            style={{ 
              borderBottomColor: activeTab === 'gemini' ? customizer.primaryColor : undefined,
              color: activeTab === 'gemini' ? customizer.primaryColor : undefined
            }}
          >
            Gemini AI Co-author
          </button>
        </div>

        {/* Outer Tab Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">

          {/* TAB 1: STORE CUSTOMIZER */}
          {activeTab === 'customizer' && (
            <div className="space-y-4">
              <div>
                <h3 className="text-xs font-bold text-gray-900 uppercase tracking-widest pb-1 border-b border-pink-50">Visual Brand identity</h3>
                <p className="text-[11px] text-gray-400 mt-1">Directly adjust primary hues and typographic style for immediate site changes.</p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-bold text-gray-500 uppercase">Primary Pink Theme Tone</label>
                  <div className="flex items-center gap-2 mt-1">
                    <input
                      type="color"
                      className="w-8 h-8 rounded cursor-pointer border border-pink-100"
                      value={customizer.primaryColor}
                      onChange={(e) => setCustomizer({ ...customizer, primaryColor: e.target.value })}
                    />
                    <input
                      type="text"
                      className="flex-1 px-2.5 py-1 text-xs border border-gray-200 rounded outline-none"
                      value={customizer.primaryColor}
                      onChange={(e) => setCustomizer({ ...customizer, primaryColor: e.target.value })}
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-gray-500 uppercase">Secondary Dark Contrast</label>
                  <div className="flex items-center gap-2 mt-1">
                    <input
                      type="color"
                      className="w-8 h-8 rounded cursor-pointer border border-pink-100"
                      value={customizer.secondaryColor}
                      onChange={(e) => setCustomizer({ ...customizer, secondaryColor: e.target.value })}
                    />
                    <input
                      type="text"
                      className="flex-1 px-2.5 py-1 text-xs border border-gray-200 rounded outline-none"
                      value={customizer.secondaryColor}
                      onChange={(e) => setCustomizer({ ...customizer, secondaryColor: e.target.value })}
                    />
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <label className="block text-[10px] font-bold text-gray-500 uppercase">Typography Selection</label>
                <div className="grid grid-cols-3 gap-2">
                  {['Classic Sans', 'Space Tech', 'Serif Luxury'].map((font) => (
                    <button
                      key={font}
                      onClick={() => setCustomizer({ ...customizer, typography: font as any })}
                      className={`py-2 px-3 text-xs font-bold rounded-lg border transition-all ${
                        customizer.typography === font ? 'border-pink-500 bg-pink-50/50 text-pink-700 font-extrabold' : 'border-gray-200 text-gray-600 bg-white hover:bg-gray-50'
                      }`}
                    >
                      {font}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <label className="block text-[10px] font-bold text-gray-500 uppercase">Custom Header Headline Title</label>
                <input
                  type="text"
                  className="w-full px-3 py-2 border border-gray-200 rounded-md text-xs focus:ring-1 focus:ring-pink-500"
                  value={customizer.heroHeadline}
                  onChange={(e) => setCustomizer({ ...customizer, heroHeadline: e.target.value })}
                />
              </div>

              <div className="space-y-2">
                <label className="block text-[10px] font-bold text-gray-500 uppercase">Custom Sub-Headline Tagline</label>
                <textarea
                  className="w-full px-3 py-2 border border-gray-200 rounded-md text-xs h-16 focus:ring-1 focus:ring-pink-500"
                  value={customizer.heroSubheadline}
                  onChange={(e) => setCustomizer({ ...customizer, heroSubheadline: e.target.value })}
                />
              </div>

              <div className="bg-pink-50/30 p-3 rounded-lg border border-pink-100 flex items-center justify-between">
                <div>
                  <h4 className="text-xs font-bold text-pink-800">Dynamic Winter Snow Effect</h4>
                  <p className="text-[10px] text-gray-500">Toggle a charming falling ambient snow effect across the header panel.</p>
                </div>
                <input
                  type="checkbox"
                  className="w-4 h-4 cursor-pointer text-pink-500 rounded focus:ring-pink-300"
                  checked={customizer.enableSnowEffect}
                  onChange={(e) => setCustomizer({ ...customizer, enableSnowEffect: e.target.checked })}
                />
              </div>
            </div>
          )}

          {/* TAB 2: WOOCOMMERCE AUTOMATION */}
          {activeTab === 'woocommerce' && (
            <div className="space-y-4">
              <div>
                <h3 className="text-xs font-bold text-gray-900 uppercase tracking-widest pb-1 border-b border-pink-50 flex items-center gap-1.5">
                  <Database className="w-4 h-4 text-purple-600" />
                  <span>WooCommerce Sync Manager</span>
                </h3>
                <p className="text-[11px] text-gray-400 mt-1">Securely push our complete computed product variant tables directly to your WooCommerce shop endpoints, or generate import files.</p>
              </div>

              <div className="space-y-3">
                <div>
                  <label className="block text-[10px] font-bold text-gray-500 uppercase">WooCommerce API Shop URL</label>
                  <input
                    type="url"
                    placeholder="https://50shadesofbundles.com"
                    required
                    className="w-full px-3 py-2 border border-gray-200 rounded-md text-xs focus:ring-1 focus:ring-purple-500"
                    value={wcConfig.apiUrl}
                    onChange={(e) => handleWcChange('apiUrl', e.target.value)}
                  />
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block text-[10px] font-bold text-gray-500 uppercase">Consumer Key (ck_...)</label>
                    <input
                      type="password"
                      placeholder="Enter API Consumer Key"
                      required
                      className="w-full px-3 py-2 border border-gray-200 rounded-md text-xs focus:ring-1 focus:ring-purple-500"
                      value={wcConfig.consumerKey}
                      onChange={(e) => handleWcChange('consumerKey', e.target.value)}
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-gray-500 uppercase">Consumer Secret (cs_...)</label>
                    <input
                      type="password"
                      placeholder="Enter API Consumer Secret"
                      required
                      className="w-full px-3 py-2 border border-gray-200 rounded-md text-xs focus:ring-1 focus:ring-purple-500"
                      value={wcConfig.consumerSecret}
                      onChange={(e) => handleWcChange('consumerSecret', e.target.value)}
                    />
                  </div>
                </div>

                <div className="p-3 bg-indigo-50 border border-indigo-100 rounded-lg text-xs leading-relaxed text-indigo-800">
                  <span className="font-bold flex items-center gap-1"><AlertTriangle className="w-4 h-4 text-amber-500" /> Connection Standard Note:</span>
                  WooCommerce REST API utilizes HTTPS security. Ensure that Write permissions are fully enabled on the target Consumer Key under your WordPress Admin settings.
                </div>

                {/* Automation triggers */}
                <div className="flex gap-2 pt-2">
                  <button
                    onClick={handleWcSync}
                    disabled={isSyncing}
                    className="flex-1 py-3 px-4 rounded-lg bg-black text-white text-xs font-bold font-sans uppercase tracking-widest flex items-center justify-center gap-2 hover:opacity-90 disabled:opacity-55 cursor-pointer"
                  >
                    {isSyncing ? (
                      <>
                        <RefreshCw className="w-4 h-4 animate-spin" />
                        <span>Pushing Wigs & Bundles...</span>
                      </>
                    ) : (
                      <>
                        <Play className="w-4 h-4 fill-white text-white" />
                        <span>Push Directly to WordPress</span>
                      </>
                    )}
                  </button>

                  <button
                    onClick={handleDownloadCsv}
                    className="flex-1 py-3 px-4 rounded-lg border border-gray-200 text-gray-700 bg-white text-xs font-bold font-sans uppercase tracking-widest flex items-center justify-center gap-2 hover:bg-gray-50 cursor-pointer"
                    title="Export schema-ready CSV"
                  >
                    <Download className="w-4 h-4" />
                    <span>Download WooCommerce CSV File</span>
                  </button>
                </div>

                {/* Operations Terminal Logs */}
                {syncLogs.length > 0 && (
                  <div className="p-3.5 bg-zinc-900 rounded-lg text-[10px] font-mono text-green-400 space-y-1 max-h-40 overflow-y-auto shadow-inner border border-zinc-950">
                    <p className="text-[9px] uppercase tracking-wider text-zinc-500 font-bold border-b border-zinc-800 pb-1 mb-1 flex items-center justify-between">
                      <span>Operations Terminal Log</span>
                      <span className="animate-pulse">● LIVE</span>
                    </p>
                    {syncLogs.map((log, idx) => (
                      <div key={idx} className="leading-normal">{log}</div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* TAB 3: GEMINI CO-AUTHOR */}
          {activeTab === 'gemini' && (
            <div className="space-y-4">
              <div>
                <h3 className="text-xs font-bold text-gray-900 uppercase tracking-widest pb-1 border-b border-pink-50 flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-pink-500" style={{ color: customizer.primaryColor }} />
                  <span>Gemini AI Luxury Content Planner</span>
                </h3>
                <p className="text-[11px] text-gray-400 mt-1">Directly prompt Gemini to write brand-level human hair education, product copy, or care tips. Drafts will instantly publish directly into your active customer sitemap!</p>
              </div>

              <div className="space-y-2">
                <label className="block text-[10px] font-bold text-gray-500 uppercase">Write Creative Topic Prompt for Gemini AI</label>
                <textarea
                  className="w-full px-3 py-2 border border-gray-200 rounded-md text-xs h-24 focus:ring-1 focus:ring-pink-500 outline-none"
                  value={aiPrompt}
                  onChange={(e) => setAiPrompt(e.target.value)}
                />
              </div>

              <button
                onClick={handleGeminiGen}
                disabled={isAiGenerating || !aiPrompt}
                className="w-full py-3.5 px-4 rounded-lg text-xs font-bold text-white uppercase tracking-widest flex items-center justify-center gap-2 hover:opacity-90 disabled:opacity-50 cursor-pointer"
                style={{ backgroundColor: customizer.primaryColor }}
              >
                {isAiGenerating ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin" />
                    <span>Gemini AI Drafting Content (7-10s)...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4" />
                    <span>Generate & Publish Luxury Post</span>
                  </>
                )}
              </button>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="px-6 py-4 border-t border-pink-50 bg-zinc-50 flex items-center justify-between">
          <span className="text-[10px] font-sans text-gray-400 font-bold uppercase tracking-wider">
            50ShadesOfBundles Merchant Toolkit v1.1
          </span>
          <button
            onClick={onClose}
            className="px-4 py-2 bg-black text-white rounded text-xs font-bold hover:bg-zinc-800"
          >
            Finished Setup
          </button>
        </div>

      </div>
    </div>
  );
}
