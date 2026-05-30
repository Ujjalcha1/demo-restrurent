'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { Star, Clock, Flame, Eye, ShieldAlert, Award, X } from 'lucide-react';
import { Button } from '../ui/button';
import { Dialog } from '../ui/dialog';
import { MENU_ITEMS } from '@/data/menu-items';
import { MenuItem, MenuItemCategory } from '@/types';
import { formatPrice } from '@/lib/utils';

export const MenuSection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<MenuItemCategory | 'all'>('all');
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);

  const categories: { label: string; value: MenuItemCategory | 'all' }[] = [
    { label: 'All Creations', value: 'all' },
    { label: 'Starters', value: 'starters' },
    { label: 'Main Course', value: 'main-course' },
    { label: 'Seafood', value: 'seafood' },
    { label: 'Steaks', value: 'steak' },
    { label: 'Pasta', value: 'pasta' },
    { label: 'Pizza', value: 'pizza' },
    { label: 'Desserts', value: 'desserts' },
    { label: 'Drinks', value: 'drinks' },
    { label: 'Cocktails', value: 'cocktails' },
    { label: 'Fine Wines', value: 'wine' },
  ];

  const filteredItems = activeCategory === 'all'
    ? MENU_ITEMS
    : MENU_ITEMS.filter((item) => item.category === activeCategory);

  return (
    <div id="menu" className="bg-luxury-obsidian text-gray-200">
      {/* Spacer Header */}
      <section className="relative py-24 bg-luxury-charcoal/20 border-t border-luxury-gold/5 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(212,175,55,0.02)_0%,transparent_70%)] pointer-events-none" />
        <div className="max-w-7xl mx-auto px-6 md:px-8 text-center flex flex-col items-center">
          <span className="font-cormorant text-xs uppercase tracking-[0.5em] text-luxury-gold gold-text-glow font-medium mb-3 block">
            A Sensory Journey
          </span>
          <h2 className="font-cinzel text-3xl md:text-5xl font-bold tracking-wider text-white">
            THE ROYAL MENU
          </h2>
          <div className="w-16 h-[1.5px] bg-luxury-gold mx-auto mt-4 mb-8" />
          <p className="font-poppins text-xs text-gray-400 max-w-lg leading-relaxed">
            Discover a curated collection of culinary masterpieces designed by Chef Antoine L’Étoile. Each creation features high-end ingredients and artistic sensory plating.
          </p>
        </div>
      </section>

      {/* Categories Selector */}
      <section className="sticky top-[60px] z-30 bg-luxury-obsidian/95 backdrop-blur-md border-y border-luxury-gold/10 py-4">
        <div className="max-w-7xl mx-auto px-6 overflow-x-auto flex items-center gap-3 no-scrollbar scroll-smooth">
          {categories.map((cat) => (
            <button
              key={cat.value}
              onClick={() => setActiveCategory(cat.value)}
              className={`px-5 py-2 font-poppins text-[10px] md:text-xs font-bold uppercase tracking-widest transition-all duration-300 rounded-none whitespace-nowrap cursor-pointer ${
                activeCategory === cat.value
                  ? 'bg-luxury-gold text-luxury-obsidian border border-luxury-gold shadow-[0_0_8px_rgba(212,175,55,0.2)]'
                  : 'text-gray-400 border border-white/5 hover:border-luxury-gold/30 hover:text-white'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </section>

      {/* Grid of Dishes */}
      <section className="py-16 bg-luxury-obsidian">
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredItems.map((item) => (
              <div
                key={item.id}
                className="group bg-luxury-charcoal/30 border border-luxury-gold/10 hover:border-luxury-gold/30 p-4 transition-all duration-500 flex flex-col justify-between"
              >
                {/* Image Box */}
                <div className="relative aspect-[4/3] bg-gray-900 overflow-hidden mb-6 border border-white/5">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    sizes="(max-w-768px) 100vw, 350px"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />

                  {/* Actions overlay */}
                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-center justify-center">
                    <button
                      onClick={() => setSelectedItem(item)}
                      className="p-4 bg-luxury-gold text-luxury-obsidian hover:bg-white hover:text-luxury-obsidian transition-all duration-300 cursor-pointer"
                      title="View Details"
                    >
                      <Eye className="w-5 h-5" />
                    </button>
                  </div>

                  {/* Badges */}
                  <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-10">
                    {item.isChefSpecial && (
                      <span className="bg-luxury-gold text-luxury-obsidian font-poppins font-extrabold text-[8px] uppercase tracking-widest px-2 py-0.5 border border-luxury-gold">
                        Chef Pick
                      </span>
                    )}
                    {item.isPopular && (
                      <span className="bg-amber-600 text-white font-poppins font-bold text-[8px] uppercase tracking-widest px-2 py-0.5">
                        Popular
                      </span>
                    )}
                    {item.isSpicy && (
                      <span className="bg-luxury-crimson text-white font-poppins font-bold text-[8px] uppercase tracking-widest px-2 py-0.5 flex items-center gap-0.5">
                        <Flame className="w-3 h-3 fill-white" />
                        Spicy
                      </span>
                    )}
                  </div>
                </div>

                {/* Text meta */}
                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-start justify-between gap-4 mb-2">
                      <h3 className="font-cinzel text-sm md:text-base font-semibold text-white tracking-wide group-hover:text-luxury-gold transition-colors duration-300 leading-tight">
                        {item.name}
                      </h3>
                      <span className="font-poppins text-xs md:text-sm font-bold text-luxury-gold">
                        {formatPrice(item.price)}
                      </span>
                    </div>

                    {/* Prep time & stars */}
                    <div className="flex items-center justify-between text-gray-500 font-poppins text-[10px] mb-4">
                      <div className="flex text-luxury-gold">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`w-3 h-3 ${
                              i < Math.floor(item.rating || 5)
                                ? 'fill-luxury-gold text-luxury-gold'
                                : 'text-gray-600'
                            }`}
                          />
                        ))}
                      </div>
                      
                      {item.preparationTime && (
                        <span className="flex items-center gap-1">
                          <Clock className="w-3 h-3 text-luxury-gold" />
                          {item.preparationTime}
                        </span>
                      )}
                    </div>

                    <p className="font-poppins text-[11px] leading-relaxed text-gray-400 mb-6 line-clamp-2">
                      {item.description}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-luxury-gold/5">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setSelectedItem(item)}
                      className="w-full text-[10px] tracking-widest py-3 border border-white/5 hover:border-luxury-gold/30"
                    >
                      View Recipe Details
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Item Detail Modal overlay */}
      <Dialog
        isOpen={!!selectedItem}
        onClose={() => setSelectedItem(null)}
        title={selectedItem?.name}
        size="lg"
      >
        {selectedItem && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 p-1">
            {/* Image Box */}
            <div className="relative aspect-square md:aspect-auto bg-gray-900 border border-luxury-gold/15 overflow-hidden">
              <Image
                src={selectedItem.image}
                alt={selectedItem.name}
                fill
                sizes="(max-w-768px) 100vw, 400px"
                className="object-cover"
              />
            </div>

            {/* Content Details */}
            <div className="flex flex-col justify-between gap-6">
              <div className="flex flex-col gap-4">
                {/* Badges bar */}
                <div className="flex flex-wrap gap-2">
                  <span className="bg-luxury-gold/10 border border-luxury-gold/30 text-luxury-gold font-poppins font-bold text-[9px] uppercase tracking-widest px-2.5 py-1">
                    {selectedItem.category.replace('-', ' ')}
                  </span>
                  {selectedItem.isVegetarian && (
                    <span className="bg-emerald-950/50 border border-emerald-500/30 text-emerald-400 font-poppins font-bold text-[9px] uppercase tracking-widest px-2.5 py-1">
                      Vegetarian
                    </span>
                  )}
                  {selectedItem.isChefSpecial && (
                    <span className="bg-amber-950/50 border border-amber-500/30 text-amber-400 font-poppins font-bold text-[9px] uppercase tracking-widest px-2.5 py-1 flex items-center gap-1">
                      <Award className="w-3 h-3" />
                      Chef Pick
                    </span>
                  )}
                </div>

                <div className="flex items-baseline justify-between gap-4 border-b border-white/5 pb-2">
                  <span className="font-poppins text-lg font-bold text-luxury-gold">
                    {formatPrice(selectedItem.price)}
                  </span>
                  <span className="font-poppins text-xs text-gray-400 flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-luxury-gold" />
                    Prep: {selectedItem.preparationTime || '15 mins'}
                  </span>
                </div>

                <p className="font-poppins text-xs md:text-sm leading-relaxed text-gray-300">
                  {selectedItem.description}
                </p>

                {/* Ingredients list */}
                {selectedItem.ingredients && (
                  <div className="flex flex-col gap-1.5 border-t border-white/5 pt-4">
                    <h5 className="font-cinzel text-xs font-bold text-luxury-gold tracking-wide">
                      INGREDIENTS
                    </h5>
                    <div className="flex flex-wrap gap-1.5">
                      {selectedItem.ingredients.map((ing, i) => (
                        <span
                          key={i}
                          className="bg-white/5 text-gray-300 font-poppins text-[10px] px-2.5 py-1"
                        >
                          {ing}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Allergens warning */}
                {selectedItem.allergens && (
                  <div className="flex items-start gap-2.5 bg-luxury-crimson/5 border border-luxury-crimson/20 p-3 rounded-none mt-2">
                    <ShieldAlert className="w-4 h-4 text-luxury-crimson shrink-0 mt-0.5" />
                    <div className="flex flex-col">
                      <span className="font-poppins text-[10px] font-bold text-luxury-crimson uppercase tracking-wider">
                        Allergens Alert
                      </span>
                      <span className="font-poppins text-[10px] text-gray-400">
                        Contains: {selectedItem.allergens.join(', ')}
                      </span>
                    </div>
                  </div>
                )}
              </div>

              {/* Close trigger */}
              <div className="border-t border-white/5 pt-6 mt-auto">
                <Button
                  variant="solid"
                  size="lg"
                  onClick={() => setSelectedItem(null)}
                  className="w-full flex items-center justify-center gap-2 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                  Close Details
                </Button>
              </div>
            </div>
          </div>
        )}
      </Dialog>
    </div>
  );
};
