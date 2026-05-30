'use client';

import React, { useEffect, useRef } from 'react';
import Image from 'next/image';
import { Button } from '../ui/button';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export const Ambience: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Left image slide
      gsap.fromTo(
        '.ambience-left',
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 80%',
          },
        }
      );

      // Right content slide
      gsap.fromTo(
        '.ambience-right',
        { opacity: 0, x: 50 },
        {
          opacity: 1,
          x: 0,
          duration: 1.2,
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 80%',
          },
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const handleScrollToSection = (e: React.MouseEvent, target: string) => {
    e.preventDefault();
    const el = document.getElementById(target);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section ref={containerRef} className="py-24 bg-luxury-obsidian border-b border-luxury-gold/5 relative overflow-hidden">
      {/* Background soft lighting glows */}
      <div className="absolute top-1/4 right-0 w-[500px] h-[500px] bg-luxury-gold/5 rounded-full filter blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Column 1: Image Blocks (6 cols) */}
          <div className="ambience-left lg:col-span-6 grid grid-cols-2 gap-4">
            <div className="relative aspect-[3/4] bg-gray-900 overflow-hidden border border-white/5">
              <Image
                src="https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80"
                alt="Main Dining Salon"
                fill
                sizes="(max-w-768px) 50vw, 300px"
                className="object-cover transition-transform duration-700 hover:scale-105"
              />
            </div>
            <div className="relative aspect-[3/4] bg-gray-900 overflow-hidden border border-white/5 mt-8">
              <Image
                src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=600&q=80"
                alt="Chandelier details"
                fill
                sizes="(max-w-768px) 50vw, 300px"
                className="object-cover transition-transform duration-700 hover:scale-105"
              />
            </div>
          </div>

          {/* Column 2: Text Content (6 cols) */}
          <div className="ambience-right lg:col-span-6 flex flex-col gap-6 lg:pl-6">
            <span className="font-cormorant text-xs uppercase tracking-[0.4em] text-luxury-gold font-medium">
              The Architecture of Ambience
            </span>
            <h2 className="font-cinzel text-3xl md:text-5xl font-bold tracking-wider text-white leading-tight">
              A SANCTUARY OF <br />
              <span className="text-luxury-gold gold-text-glow">SOBER ELEGANCE</span>
            </h2>
            <div className="w-12 h-[1px] bg-luxury-gold my-2" />

            <p className="font-poppins text-xs md:text-sm leading-relaxed text-gray-300">
              Designed by award-winning architects, our space blends dark slate, molten bronze, and hand-woven gold leaf accents. Warm low-level lighting is mapped to every individual seating pocket, ensuring intimate candlelit isolation for each party, while soft, live ambient cello strings float through the room.
            </p>

            <div className="flex flex-col gap-4 font-poppins text-xs text-gray-400 mt-2">
              <div className="flex gap-4 items-center">
                <span className="w-1.5 h-1.5 bg-luxury-gold shadow-[0_0_6px_#D4AF37]" />
                <span>The Main Salon: Generous high-vaulted crystal ceiling.</span>
              </div>
              <div className="flex gap-4 items-center">
                <span className="w-1.5 h-1.5 bg-luxury-gold shadow-[0_0_6px_#D4AF37]" />
                <span>The Glass Terrace: Heated garden environment overlooking starlight views.</span>
              </div>
              <div className="flex gap-4 items-center">
                <span className="w-1.5 h-1.5 bg-luxury-gold shadow-[0_0_6px_#D4AF37]" />
                <span>The Chef’s Counter: Counter stools crafted from raw volcanic obsidian blocks.</span>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-4">
              <a href="#gallery" onClick={(e) => handleScrollToSection(e, 'gallery')}>
                <Button variant="solid" size="md" className="cursor-pointer">
                  View Gallery
                </Button>
              </a>
              <a href="#about" onClick={(e) => handleScrollToSection(e, 'about')}>
                <Button variant="glass" size="md" className="cursor-pointer">
                  Explore Story
                </Button>
              </a>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
