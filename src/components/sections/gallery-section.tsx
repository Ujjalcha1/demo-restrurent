'use client';

import React, { useState, useEffect, useCallback } from 'react';
import Image from 'next/image';
import { GALLERY_ITEMS } from '@/data/gallery-items';
import { GalleryItem } from '@/types';
import { X, ChevronLeft, ChevronRight, Play, Eye } from 'lucide-react';
import dynamic from 'next/dynamic';
const ReactPlayer = dynamic(() => import('react-player'), { ssr: false }) as React.ComponentType<{
  url?: string;
  width?: string;
  height?: string;
  playing?: boolean;
  muted?: boolean;
  loop?: boolean;
  controls?: boolean;
  className?: string;
  config?: Record<string, unknown>;
}>;
import { motion, AnimatePresence } from 'framer-motion';

export const GallerySection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<'all' | 'ambience' | 'dishes' | 'behind-scenes'>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [hasWindow, setHasWindow] = useState(false);

  useEffect(() => {
    setHasWindow(true);
  }, []);

  const categories: { label: string; value: typeof activeCategory }[] = [
    { label: 'All Visuals', value: 'all' },
    { label: 'Ambience', value: 'ambience' },
    { label: 'Creations', value: 'dishes' },
    { label: 'Behind scenes', value: 'behind-scenes' },
  ];

  const filteredItems = activeCategory === 'all'
    ? GALLERY_ITEMS
    : GALLERY_ITEMS.filter((item) => item.category === activeCategory);

  const openLightbox = (item: GalleryItem) => {
    const globalIdx = GALLERY_ITEMS.findIndex((gi) => gi.id === item.id);
    if (globalIdx !== -1) {
      setLightboxIndex(globalIdx);
    }
  };

  const handlePrev = useCallback(() => {
    if (lightboxIndex === null) return;
    setLightboxIndex((prevIdx) => (prevIdx === null || prevIdx === 0 ? GALLERY_ITEMS.length - 1 : prevIdx - 1));
  }, [lightboxIndex]);

  const handleNext = useCallback(() => {
    if (lightboxIndex === null) return;
    setLightboxIndex((prevIdx) => (prevIdx === null || prevIdx === GALLERY_ITEMS.length - 1 ? 0 : prevIdx + 1));
  }, [lightboxIndex]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (lightboxIndex === null) return;
      if (e.key === 'ArrowLeft') handlePrev();
      if (e.key === 'ArrowRight') handleNext();
      if (e.key === 'Escape') setLightboxIndex(null);
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex, handlePrev, handleNext]);

  const activeLightboxItem = lightboxIndex !== null ? GALLERY_ITEMS[lightboxIndex] : null;

  return (
    <div id="gallery" className="bg-luxury-obsidian text-gray-200">
      {/* Header spacer */}
      <section className="relative py-24 bg-luxury-charcoal/20 border-t border-luxury-gold/5 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,rgba(212,175,55,0.02)_0%,transparent_60%)] pointer-events-none" />
        <div className="max-w-7xl mx-auto px-6 md:px-8 text-center flex flex-col items-center">
          <span className="font-cormorant text-xs uppercase tracking-[0.5em] text-luxury-gold gold-text-glow font-medium mb-3 block">
            Plating & Atmosphere
          </span>
          <h2 className="font-cinzel text-3xl md:text-5xl font-bold tracking-wider text-white">
            THE GALLERY
          </h2>
          <div className="w-16 h-[1.5px] bg-luxury-gold mx-auto mt-4 mb-8" />
          <p className="font-poppins text-xs text-gray-400 max-w-lg leading-relaxed">
            Step inside L’Étoile Dorée. Immerse yourself in the warm candlelit lighting, precision plating prep, and visual gourmet creations.
          </p>
        </div>
      </section>

      {/* Filter Tabs */}
      <section className="border-b border-luxury-gold/10 py-6 bg-luxury-obsidian">
        <div className="max-w-7xl mx-auto px-6 flex flex-wrap justify-center gap-3">
          {categories.map((cat) => (
            <button
              key={cat.value}
              onClick={() => setActiveCategory(cat.value)}
              className={`px-6 py-2.5 font-poppins text-[10px] md:text-xs font-bold uppercase tracking-widest transition-all duration-300 rounded-none cursor-pointer border ${
                activeCategory === cat.value
                  ? 'bg-luxury-gold text-luxury-obsidian border-luxury-gold font-bold shadow-[0_0_8px_rgba(212,175,55,0.15)]'
                  : 'text-gray-400 border-white/5 hover:border-luxury-gold/30 hover:text-white'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </section>

      {/* Masonry Grid */}
      <section className="py-16 bg-luxury-obsidian">
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
            {filteredItems.map((item) => (
              <div
                key={item.id}
                onClick={() => openLightbox(item)}
                className="break-inside-avoid relative bg-luxury-charcoal border border-white/5 overflow-hidden group cursor-pointer"
              >
                {/* Visual Image container */}
                <div className="relative w-full h-auto min-h-[220px]">
                  <Image
                    src={item.image}
                    alt={item.title}
                    width={500}
                    height={500}
                    className="w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  
                  {/* Hover icon details */}
                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-all duration-300 flex flex-col justify-center items-center gap-2">
                    {item.videoUrl ? (
                      <div className="w-12 h-12 bg-luxury-gold text-luxury-obsidian rounded-full flex items-center justify-center">
                        <Play className="w-5 h-5 fill-luxury-obsidian ml-0.5" />
                      </div>
                    ) : (
                      <div className="w-12 h-12 bg-white/10 text-white rounded-full flex items-center justify-center">
                        <Eye className="w-5 h-5" />
                      </div>
                    )}
                    <span className="font-cinzel text-xs font-semibold text-white tracking-widest text-center px-4 mt-2">
                      {item.title}
                    </span>
                  </div>

                  {/* Video Badge indicator */}
                  {item.videoUrl && (
                    <span className="absolute top-3 right-3 bg-luxury-gold text-luxury-obsidian font-poppins font-bold text-[8px] uppercase tracking-widest px-2 py-0.5 z-10 border border-luxury-gold">
                      Cinematic
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Fullscreen Lightbox Modal */}
      <AnimatePresence>
        {activeLightboxItem && (
          <div className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4">
            {/* Close trigger overlay */}
            <button
              onClick={() => setLightboxIndex(null)}
              className="absolute top-6 right-6 z-55 p-2 bg-black/45 border border-white/10 hover:border-luxury-gold text-white hover:text-luxury-gold transition-all duration-300 rounded-none cursor-pointer"
              title="Close gallery lightbox"
            >
              <X className="w-6 h-6" />
            </button>

            {/* Left Button */}
            <button
              onClick={handlePrev}
              className="absolute left-4 z-55 p-3.5 bg-black/45 border border-white/10 hover:border-luxury-gold text-white hover:text-luxury-gold transition-all duration-300 rounded-none cursor-pointer"
              title="Previous photo"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            {/* Right Button */}
            <button
              onClick={handleNext}
              className="absolute right-4 z-55 p-3.5 bg-black/45 border border-white/10 hover:border-luxury-gold text-white hover:text-luxury-gold transition-all duration-300 rounded-none cursor-pointer"
              title="Next photo"
            >
              <ChevronRight className="w-6 h-6" />
            </button>

            {/* Main Visual Display */}
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="relative w-full max-w-4xl aspect-[16/10] bg-black/40 border border-white/10 flex items-center justify-center overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              {activeLightboxItem.videoUrl && hasWindow ? (
                <div className="absolute inset-0 w-full h-full">
                  <ReactPlayer
                    url={activeLightboxItem.videoUrl}
                    width="100%"
                    height="100%"
                    playing={true}
                    controls={true}
                    muted={false}
                    loop={true}
                  />
                </div>
              ) : (
                <div className="relative w-full h-full">
                  <Image
                    src={activeLightboxItem.image}
                    alt={activeLightboxItem.title}
                    fill
                    sizes="100vw"
                    className="object-contain"
                    priority
                  />
                </div>
              )}

              {/* Title Card Overlay */}
              <div className="absolute bottom-4 left-4 right-4 z-50 bg-black/60 p-4 border-l-2 border-luxury-gold backdrop-blur-sm pointer-events-none">
                <p className="font-cinzel text-xs md:text-sm font-semibold tracking-wider text-white">
                  {activeLightboxItem.title}
                </p>
                <p className="font-poppins text-[10px] text-luxury-gold uppercase tracking-widest mt-1">
                  Category: {activeLightboxItem.category}
                </p>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
