'use client';

import React, { useEffect, useRef } from 'react';
import Image from 'next/image';
import { Star, Eye } from 'lucide-react';
import { MENU_ITEMS } from '@/data/menu-items';
import { formatPrice } from '@/lib/utils';
import { Button } from '../ui/button';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export const Signature: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);

  // Find 3 premium signature items
  const signatureItems = MENU_ITEMS.filter((item) => item.isChefSpecial).slice(0, 3);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Header Animation
      gsap.fromTo(
        '.signature-header',
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          scrollTrigger: {
            trigger: '.signature-header',
            start: 'top 85%',
          },
        }
      );

      // Cards Animation
      gsap.fromTo(
        '.signature-grid',
        { opacity: 0, y: 80 },
        {
          opacity: 1,
          y: 0,
          duration: 1.2,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.signature-grid',
            start: 'top 80%',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleScrollToMenu = (e: React.MouseEvent) => {
    e.preventDefault();
    const menuEl = document.getElementById('menu');
    if (menuEl) {
      menuEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section ref={sectionRef} className="py-24 bg-luxury-obsidian border-b border-luxury-gold/5 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        
        {/* Header */}
        <div className="signature-header text-center mb-16 flex flex-col items-center">
          <span className="font-cormorant text-xs uppercase tracking-[0.4em] text-luxury-gold mb-2">
            Chef&apos;s Recommendations
          </span>
          <h2 className="font-cinzel text-3xl md:text-5xl font-bold tracking-wider text-white">
            SIGNATURE CREATIONS
          </h2>
          <div className="w-16 h-[1px] bg-luxury-gold mt-4" />
        </div>

        {/* Grid List */}
        <div className="signature-grid grid grid-cols-1 md:grid-cols-3 gap-8">
          {signatureItems.map((item) => (
            <div
              key={item.id}
              className="signature-card group bg-luxury-charcoal/40 border border-luxury-gold/10 hover:border-luxury-gold/30 transition-all duration-500 flex flex-col p-4"
            >
              {/* Image box with overlay */}
              <div className="relative aspect-[4/3] bg-gray-900 overflow-hidden mb-6 border border-white/5">
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  sizes="(max-w-768px) 100vw, 33vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                
                {/* Overlay Action Triggers */}
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-center justify-center">
                  <a href="#menu" onClick={handleScrollToMenu}>
                    <span className="p-4 bg-luxury-gold text-luxury-obsidian hover:bg-white hover:text-luxury-obsidian transition-colors cursor-pointer rounded-none block">
                      <Eye className="w-5 h-5" />
                    </span>
                  </a>
                </div>

                {/* Chef Special Badge */}
                <span className="absolute top-3 left-3 bg-luxury-gold text-luxury-obsidian font-poppins font-bold text-[9px] uppercase tracking-widest px-2.5 py-1">
                  Chef Choice
                </span>
              </div>

              {/* Text Meta */}
              <div className="flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-4 mb-2">
                    <h3 className="font-cinzel text-base md:text-lg font-semibold text-white tracking-wide truncate group-hover:text-luxury-gold transition-colors duration-300">
                      {item.name}
                    </h3>
                    <span className="font-poppins text-sm font-bold text-luxury-gold shrink-0">
                      {formatPrice(item.price)}
                    </span>
                  </div>

                  {/* Rating */}
                  <div className="flex items-center gap-1.5 mb-4">
                    <div className="flex text-luxury-gold">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-3.5 h-3.5 ${
                            i < Math.floor(item.rating || 5)
                              ? 'fill-luxury-gold text-luxury-gold'
                              : 'text-gray-600'
                          }`}
                        />
                      ))}
                    </div>
                    <span className="font-poppins text-[10px] text-gray-400">
                      ({item.rating || 5.0})
                    </span>
                  </div>

                  <p className="font-poppins text-xs leading-relaxed text-gray-400 mb-6">
                    {item.description}
                  </p>
                </div>

                {/* View Details */}
                <a href="#menu" onClick={handleScrollToMenu}>
                  <Button
                    variant="outline"
                    size="sm"
                    className="w-full flex items-center justify-center gap-2 text-xs py-3 group-hover:bg-luxury-gold group-hover:text-luxury-obsidian transition-all duration-300 cursor-pointer"
                  >
                    Explore In Menu
                  </Button>
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Menu Link */}
        <div className="text-center mt-16">
          <a href="#menu" onClick={handleScrollToMenu}>
            <Button variant="outline" size="md" glow className="cursor-pointer">
              View Full Menu
            </Button>
          </a>
        </div>
      </div>
    </section>
  );
};
