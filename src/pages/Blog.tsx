/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Play, Sparkles, SlidersHorizontal, ArrowRight, Video } from 'lucide-react';
import { BlogPost, CustomizerSettings } from '../types';

interface BlogProps {
  blogs: BlogPost[];
  onNavigateToShop: () => void;
  customizer: CustomizerSettings;
}

export default function Blog({ blogs, onNavigateToShop, customizer }: BlogProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [readingBlog, setReadingBlog] = useState<BlogPost | null>(null);

  const categories = ["All", "Wig Education", "Bundle Education", "Hair Care + Maintenance", "Luxury Hair Buying Tips"];

  const filteredBlogs = blogs.filter(b => {
    return selectedCategory === 'All' || b.category === selectedCategory;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 py-6">
      
      {/* 1. HERO TITLE PANEL */}
      <div className="text-center space-y-4 max-w-xl mx-auto border-b border-slate-200 pb-8">
        <h1 
          className="text-3xl sm:text-4xl font-extrabold text-gray-950 tracking-tight"
          style={{ fontFamily: customizer.typography === 'Serif Luxury' ? 'Playfair Display, Georgia, serif' : 'inherit' }}
        >
          Hair Uncovered by 50ShadesOfBundles
        </h1>
        <p className="text-gray-500 text-xs sm:text-sm leading-relaxed font-sans">
          Real hair education. Luxury styling tips. Protective styling guidance. Everything customers need to feel confident before and after purchase.
        </p>
      </div>

      {/* 2. READ BLOG VIEW (MODAL PREVIEW IF READING) */}
      {readingBlog ? (
        <article className="max-w-3xl mx-auto space-y-6 pt-4 animate-fade-in bg-white rounded-2xl border border-slate-200 p-6 sm:p-10 shadow-sm relative">
          <button
            onClick={() => setReadingBlog(null)}
            className="absolute top-6 right-6 text-xs font-bold text-gray-400 hover:text-black uppercase tracking-wider"
          >
            &larr; Back to articles
          </button>

          <span className="text-[10px] text-slate-500 uppercase font-black tracking-widest block" style={{ color: customizer.primaryColor }}>
            {readingBlog.category} • {readingBlog.publishDate}
          </span>

          <h2 
            className="text-2xl sm:text-3xl font-extrabold text-gray-950 leading-tight tracking-tight mt-1"
            style={{ fontFamily: customizer.typography === 'Serif Luxury' ? 'Playfair Display, Georgia, serif' : 'inherit' }}
          >
            {readingBlog.title}
          </h2>

          <div className="aspect-[16/9] w-full rounded-xl overflow-hidden bg-gray-50 border border-slate-100">
            <img
              src={readingBlog.image}
              alt={readingBlog.title}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="prose max-w-none text-xs sm:text-sm text-gray-700 leading-relaxed space-y-4 whitespace-pre-wrap pt-4">
            {readingBlog.content}
          </div>

          {readingBlog.youtubeId && (
            <div className="bg-zinc-50 border border-zinc-100 rounded-xl p-4 sm:p-6 mt-8 space-y-4 text-center">
              <h4 className="text-xs font-bold text-gray-900 uppercase">Interactive Video Masterclass Included</h4>
              <div className="aspect-[16/9] max-w-lg mx-auto bg-black rounded-lg overflow-hidden relative flex items-center justify-center border border-zinc-800">
                <img src={readingBlog.image} className="absolute inset-0 w-full h-full object-cover opacity-65" />
                <button 
                  onClick={() => alert("Simulated YouTube Playback initiated! Video controls are active inside live channels.")}
                  className="z-10 p-4 bg-red-650 hover:bg-red-755 rounded-full text-white shadow-xl flex items-center justify-center cursor-pointer transition-all hover:scale-105"
                >
                  <Play className="w-5 h-5 fill-white text-white" />
                </button>
              </div>
              <p className="text-[10px] text-gray-400">Watch "Hair Uncovered" Video on YouTube for detailed, step-by-step lace melt visual guidance.</p>
            </div>
          )}

          <div className="pt-6 border-t border-slate-100 flex justify-center">
            <button
              onClick={() => setReadingBlog(null)}
              className="px-5 py-2 border border-slate-205 hover:bg-gray-50 rounded-lg text-xs font-bold uppercase tracking-wider"
            >
              Back to education articles
            </button>
          </div>
        </article>
      ) : (
        /* BLOG DIRECTORY LIST */
        <div className="space-y-8">
          
          {/* CATEGORY SELECTOR TABS */}
          <div className="flex flex-wrap gap-1.5 border-b border-slate-200 pb-2">
            {categories.map(tab => (
              <button
                key={tab}
                onClick={() => setSelectedCategory(tab)}
                className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-all ${
                  selectedCategory === tab 
                    ? 'bg-slate-100 text-slate-900 font-extrabold border border-slate-350' 
                    : 'text-gray-500 hover:text-black border border-transparent bg-transparent'
                }`}
              >
                {tab === 'All' ? 'View All Posts' : tab}
              </button>
            ))}
          </div>

          <div className="grid sm:grid-cols-3 gap-6">
            {filteredBlogs.map(blog => (
              <div 
                key={blog.id} 
                className="group border border-slate-200 bg-white rounded-xl overflow-hidden shadow-xs hover:shadow-md flex flex-col justify-between"
              >
                <div>
                  <div className="aspect-[16/10] bg-gray-50 overflow-hidden relative">
                    <img
                      src={blog.image}
                      alt={blog.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <span className="absolute bottom-2 left-2 text-[9px] font-bold tracking-widest text-white bg-black/85 uppercase px-2 py-0.5 rounded shadow">
                      {blog.category}
                    </span>
                  </div>

                  <div className="p-4 space-y-2">
                    <span className="text-[9px] text-gray-400 font-bold uppercase">{blog.publishDate}</span>
                    <h3 
                      onClick={() => setReadingBlog(blog)}
                      className="text-sm font-bold text-gray-955 hover:opacity-85 line-clamp-2 cursor-pointer leading-tight transition-colors"
                    >
                      {blog.title}
                    </h3>
                    <p className="text-[11px] text-gray-500 line-clamp-3 leading-relaxed">
                      {blog.excerpt}
                    </p>
                  </div>
                </div>

                <div className="px-4 pb-4 pt-1 flex justify-between items-center text-xs">
                  <button
                    onClick={() => setReadingBlog(blog)}
                    id={`btn-read-blog-${blog.id}`}
                    className="font-bold uppercase tracking-wider text-[10px] text-slate-800 flex items-center gap-1 bg-slate-50 hover:bg-slate-100 py-1.5 px-3 rounded-md border border-slate-205"
                  >
                    <span>Read Guide</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                  {blog.youtubeId && (
                    <span className="text-[9px] text-red-600 font-extrabold uppercase tracking-wide flex items-center gap-0.5">
                      <Video className="w-3.5 h-3.5" />
                      <span>Video</span>
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* 3. YOUTUBE VIDEO PROMO BLOCK - SYSTEM REQUIREMENT */}
          <div className="p-6 sm:p-10 rounded-2xl bg-zinc-950 text-white flex flex-col items-center text-center space-y-4 border border-white/5 relative overflow-hidden">
            <Video className="w-8 h-8 text-red-500" />
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight">Watch "Hair Uncovered" on YouTube Channel</h2>
            <p className="text-xs text-gray-400 max-w-md font-sans">
              Get raw, in-depth custom styling, dynamic lace melt hacks, and bundle thickness reviews. Learn how to wash and care for wigs professionally right from home.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3 pt-2 z-10">
              <button 
                onClick={() => alert("Redirecting to 50ShadesOfBundles YouTube Educational Playlist...")}
                className="px-5 py-2.5 bg-red-600 hover:bg-red-700 text-white font-bold text-[10px] uppercase tracking-widest rounded-lg flex items-center gap-1.5 cursor-pointer"
              >
                <Play className="w-3	h-3 fill-white text-white" />
                <span>Watch on YouTube</span>
              </button>
              
              <button 
                onClick={onNavigateToShop}
                className="px-5 py-2.5 bg-white/10 hover:bg-white/15 border border-white/25 text-white font-bold text-[10px] uppercase tracking-widest rounded-lg flex items-center gap-1 z-10 cursor-pointer"
              >
                <span>Shop Featured hair in Videos</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
            
            {/* Ambient background splash */}
            <div className="absolute -bottom-20 -left-20 w-60 h-60 bg-red-600/10 blur-[80px] rounded-full pointer-events-none" />
          </div>

        </div>
      )}

    </div>
  );
}
