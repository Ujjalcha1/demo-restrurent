'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import { MENU_ITEMS } from '@/data/menu-items';
import { formatPrice } from '@/lib/utils';
import { Button } from '@/components/ui/button';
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
import { Award, CheckSquare, ChefHat, Play } from 'lucide-react';

export const ChefSection: React.FC = () => {
  const [hasWindow, setHasWindow] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    setHasWindow(true);
  }, []);

  const chefSignatureDishes = MENU_ITEMS.filter((item) => item.isChefSpecial).slice(0, 2);

  const handleScrollToMenu = (e: React.MouseEvent) => {
    e.preventDefault();
    const menuEl = document.getElementById('menu');
    if (menuEl) {
      menuEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div id="chef" className="bg-luxury-obsidian text-gray-200">
      {/* Profile & History */}
      <section className="py-24 bg-luxury-obsidian border-t border-luxury-gold/5">
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            
            {/* Left side info (4 cols) */}
            <div className="lg:col-span-4 flex flex-col gap-6 bg-luxury-charcoal/45 border border-luxury-gold/15 p-8">
              <div className="relative aspect-[3/4] bg-gray-900 border border-white/10 overflow-hidden">
                <Image
                  src="https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&w=600&q=80"
                  alt="Chef Antoine posing"
                  fill
                  sizes="(max-w-768px) 100vw, 300px"
                  className="object-cover"
                />
              </div>
              
              <div className="flex flex-col gap-1 border-t border-white/5 pt-4">
                <span className="font-cinzel text-xs text-luxury-gold uppercase tracking-wider font-bold">Positions held:</span>
                <span className="font-poppins text-xs text-gray-300">Executive Chef, L’Étoile Dorée</span>
                <span className="font-poppins text-xs text-gray-400">Head de Cuisine, Le Crillon (Paris)</span>
                <span className="font-poppins text-xs text-gray-400">Sous Chef, La Pyramide (Vienne)</span>
              </div>
            </div>

            {/* Right side narrative (8 cols) */}
            <div className="lg:col-span-8 flex flex-col gap-6">
              <span className="font-cormorant text-xs uppercase tracking-[0.4em] text-luxury-gold font-medium">
                The Plating Ideology
              </span>
              <h2 className="font-cinzel text-2xl md:text-3xl text-white tracking-widest uppercase">
                THE PHILOSOPHY OF EMOTIONAL GASTRONOMY
              </h2>
              <div className="w-12 h-[1px] bg-luxury-gold my-1" />

              <p className="font-poppins text-xs md:text-sm leading-relaxed text-gray-300">
                To dine at L’Étoile Dorée is to step into a sensory theater. Chef Antoine approaches food with a core belief: a master chef does not cook simply to feed, but to tell a story that resonates with memory.
              </p>
              
              <p className="font-poppins text-xs md:text-sm leading-relaxed text-gray-300">
                Drawing inspiration from traditional French classicism, Chef Antoine incorporates modern chemistry, smoke chambers, and custom wood fire grills. This results in dishes that are both visually complex and comforting in flavor.
              </p>

              {/* Achievements points */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
                {[
                  'Awarded Master Chef of the Year (Paris, 2019)',
                  'Maintainer of Three Michelin Stars (2018 - Present)',
                  '100% committed to sustainable organic local farms',
                  'Developer of L’Étoile Signature Sourdough culture (aged 12 years)',
                ].map((item, i) => (
                  <div key={i} className="flex gap-3 items-center">
                    <CheckSquare className="w-4.5 h-4.5 text-luxury-gold shrink-0" />
                    <span className="font-poppins text-xs text-gray-400">{item}</span>
                  </div>
                ))}
              </div>

              {/* Awards detail badges */}
              <div className="border-t border-white/5 pt-6 mt-4 flex flex-wrap gap-6 items-center">
                <div className="flex gap-3 items-center">
                  <Award className="w-8 h-8 text-luxury-gold" />
                  <div className="flex flex-col">
                    <span className="font-cinzel text-xs font-bold text-white tracking-wider">MICHELIN GUIDE</span>
                    <span className="font-poppins text-[10px] text-gray-500">Three Star Rating</span>
                  </div>
                </div>
                
                <div className="flex gap-3 items-center">
                  <ChefHat className="w-8 h-8 text-luxury-gold" />
                  <div className="flex flex-col">
                    <span className="font-cinzel text-xs font-bold text-white tracking-wider">COLLÈGE CULINAIRE</span>
                    <span className="font-poppins text-[10px] text-gray-500">Master Artisan Practitioner</span>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Video Interview */}
      <section className="py-20 bg-luxury-charcoal/50 border-t border-luxury-gold/5">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-12 flex flex-col items-center">
            <span className="font-cormorant text-xs uppercase tracking-[0.4em] text-luxury-gold mb-2">
              Inside the mind
            </span>
            <h2 className="font-cinzel text-2xl font-bold tracking-wider text-white">
              VIDEO INTERVIEW
            </h2>
            <div className="w-12 h-[1px] bg-luxury-gold mt-3" />
          </div>

          <div className="relative aspect-[16/9] bg-black border border-luxury-gold/15 overflow-hidden">
            {hasWindow ? (
              <ReactPlayer
                url="https://assets.mixkit.co/videos/preview/mixkit-chef-cooking-in-a-professional-kitchen-40763-large.mp4"
                width="100%"
                height="100%"
                playing={isPlaying}
                controls={true}
                className="absolute inset-0"
              />
            ) : (
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-10 h-10 border-2 border-luxury-gold border-t-transparent animate-spin rounded-full" />
              </div>
            )}

            {!isPlaying && (
              <div className="absolute inset-0 z-10 w-full h-full bg-gray-900 pointer-events-none">
                <Image
                  src="https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&w=1200&q=80"
                  alt="Chef Antoine sitting"
                  fill
                  sizes="100vw"
                  className="object-cover opacity-60"
                />
                <div className="absolute inset-0 bg-black/40" />
                <button
                  onClick={() => setIsPlaying(true)}
                  className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 bg-luxury-gold text-luxury-obsidian flex items-center justify-center pointer-events-auto cursor-pointer hover:scale-105 transition-transform"
                >
                  <Play className="w-6 h-6 fill-luxury-obsidian ml-0.5" />
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Signature Dishes highlight */}
      <section className="py-24 bg-luxury-obsidian border-t border-luxury-gold/5">
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          <div className="text-center mb-16 flex flex-col items-center">
            <span className="font-cormorant text-xs uppercase tracking-[0.4em] text-luxury-gold mb-2">
              Culinary Artworks
            </span>
            <h2 className="font-cinzel text-3xl font-bold tracking-wider text-white">
              CHEF SIGNATURE DISHES
            </h2>
            <div className="w-16 h-[1px] bg-luxury-gold mt-4" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {chefSignatureDishes.map((item) => (
              <div
                key={item.id}
                className="bg-luxury-charcoal/40 border border-luxury-gold/10 hover:border-luxury-gold/30 p-4 transition-all duration-300 flex flex-col justify-between"
              >
                <div className="relative aspect-[4/3] bg-gray-900 overflow-hidden mb-6 border border-white/5">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    sizes="(max-w-768px) 100vw, 400px"
                    className="object-cover"
                  />
                  <span className="absolute top-3 left-3 bg-luxury-gold text-luxury-obsidian font-poppins font-extrabold text-[8px] uppercase tracking-widest px-2 py-0.5 z-10 border border-luxury-gold">
                    Chef Choice
                  </span>
                </div>

                <div className="flex flex-col gap-3">
                  <div className="flex justify-between items-start gap-4">
                    <h3 className="font-cinzel text-sm font-semibold text-white tracking-wide">
                      {item.name}
                    </h3>
                    <span className="font-poppins text-xs font-bold text-luxury-gold">
                      {formatPrice(item.price)}
                    </span>
                  </div>
                  <p className="font-poppins text-[11px] leading-relaxed text-gray-400 line-clamp-3">
                    {item.description}
                  </p>
                  <a href="#menu" onClick={handleScrollToMenu}>
                    <Button
                      variant="outline"
                      size="sm"
                      className="w-full flex items-center justify-center gap-2 mt-2 text-[10px] tracking-widest py-3 hover:bg-luxury-gold hover:text-luxury-obsidian transition-all cursor-pointer"
                    >
                      Explore Menu Options
                    </Button>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
