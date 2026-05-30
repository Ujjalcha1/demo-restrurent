'use client';

import React, { useEffect, useRef } from 'react';
import Image from 'next/image';
import { Award, Sparkles, Leaf } from 'lucide-react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export const AboutSection: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Timeline items reveal
      gsap.fromTo(
        '.timeline-node',
        { opacity: 0, scale: 0.8, y: 50 },
        {
          opacity: 1,
          scale: 1,
          y: 0,
          duration: 1,
          stagger: 0.25,
          scrollTrigger: {
            trigger: '.timeline-container',
            start: 'top 80%',
          },
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const timelineEvents = [
    {
      year: '2012',
      title: 'The Foundation',
      desc: 'Chef Antoine L’Étoile purchases the historical Avenue Montaigne site, initiating designs for an intimate fine-dining sanctuary.',
    },
    {
      year: '2015',
      title: 'First Michelin Star',
      desc: 'Within three years of launch, the restaurant receives its first star, noted for our lobster ravioli and tableside smoking setups.',
    },
    {
      year: '2018',
      title: 'Three Michelin Stars',
      desc: 'Reaching the peak of culinary excellence. L’Étoile Dorée receives the ultimate accolade, praised for its sensory food storytelling.',
    },
    {
      year: '2022',
      title: 'Gastronomic Renewal',
      desc: 'Complete architectural interior restoration incorporating gold-accented slate, volcanic counter blocks, and custom low-glow layouts.',
    },
  ];

  return (
    <div id="about" ref={containerRef} className="bg-luxury-obsidian text-gray-200">
      {/* Intro Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(212,175,55,0.03)_0%,transparent_60%)] pointer-events-none" />
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Left Column: Image showcase with premium layout */}
            <div className="relative aspect-[4/5] sm:aspect-square lg:aspect-[4/5] w-full border border-luxury-gold/15 bg-black overflow-hidden group">
              <Image
                src="https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1200&q=80"
                alt="Luxury dining room view"
                fill
                sizes="(max-w-1024px) 100vw, 50vw"
                className="object-cover opacity-60 group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-luxury-obsidian via-black/10 to-transparent" />
              <div className="absolute inset-6 border border-luxury-gold/10 pointer-events-none group-hover:border-luxury-gold/20 transition-all duration-500" />
            </div>

            {/* Right Column: Narrative */}
            <div className="flex flex-col gap-6 lg:pl-6">
              <span className="font-cormorant text-xs uppercase tracking-[0.5em] text-luxury-gold gold-text-glow font-medium">
                Our Legacy & Mission
              </span>
              <h2 className="font-cinzel text-3xl md:text-5xl font-bold tracking-wider text-white leading-tight">
                THE STORY OF <span className="text-luxury-gold italic">L’ÉTOILE DORÉE</span>
              </h2>
              <div className="w-16 h-[1.5px] bg-luxury-gold mb-4" />
              
              <p className="font-poppins text-xs md:text-sm leading-relaxed text-gray-400">
                Established on Paris&apos; iconic Avenue Montaigne, L’Étoile Dorée was born from a desire to elevate dining to a fine art. Our philosophy revolves around the concept of &quot;Emotional Plating&quot;—where every recipe balances classic culinary structures with surprising sensory triggers.
              </p>
              <p className="font-poppins text-xs md:text-sm leading-relaxed text-gray-400">
                We partner with biodynamic local farmers, coastal fishmongers, and micro-herbalists to gather ingredients at their absolute peak freshness. Every dish is a testament to the cycles of nature, prepared with rigorous mastery.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* History timeline with GSAP */}
      <section className="py-24 bg-luxury-charcoal/40 border-y border-luxury-gold/5 timeline-container">
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          <div className="text-center mb-20 flex flex-col items-center">
            <span className="font-cormorant text-xs uppercase tracking-[0.4em] text-luxury-gold mb-2">
              Our Journey
            </span>
            <h2 className="font-cinzel text-3xl font-bold tracking-wider text-white">
              LEGACY TIMELINE
            </h2>
            <div className="w-16 h-[1px] bg-luxury-gold mt-4" />
          </div>

          <div className="relative border-l border-luxury-gold/15 max-w-3xl mx-auto pl-8 flex flex-col gap-12">
            {timelineEvents.map((evt, idx) => (
              <div key={idx} className="timeline-node relative flex flex-col gap-2">
                {/* Year dot overlay */}
                <span className="absolute -left-[41px] top-1.5 w-6 h-6 bg-luxury-obsidian border border-luxury-gold text-[10px] font-poppins font-bold text-luxury-gold rounded-full flex items-center justify-center shadow-[0_0_8px_#D4AF37]">
                  •
                </span>

                <div className="flex items-center gap-4">
                  <span className="font-cinzel text-xl font-bold text-luxury-gold gold-text-glow">
                    {evt.year}
                  </span>
                  <span className="w-4 h-[1px] bg-luxury-gold/30" />
                  <h3 className="font-cinzel text-base font-semibold text-white tracking-wide">
                    {evt.title}
                  </h3>
                </div>
                <p className="font-poppins text-xs leading-relaxed text-gray-400 max-w-xl">
                  {evt.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values: Why choose us */}
      <section className="py-24 bg-luxury-obsidian">
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          <div className="text-center mb-16 flex flex-col items-center">
            <span className="font-cormorant text-xs uppercase tracking-[0.4em] text-luxury-gold mb-2">
              Our Values
            </span>
            <h2 className="font-cinzel text-3xl font-bold tracking-wider text-white">
              WHY CHOOSE US
            </h2>
            <div className="w-16 h-[1px] bg-luxury-gold mt-4" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-luxury-charcoal/40 border border-luxury-gold/10 hover:border-luxury-gold/30 p-8 flex flex-col gap-4 transition-all duration-300">
              <Leaf className="w-8 h-8 text-luxury-gold" />
              <h3 className="font-cinzel text-base font-bold text-white tracking-wider">
                100% ORGANIC & LOCAL
              </h3>
              <p className="font-poppins text-xs leading-relaxed text-gray-400">
                We work exclusively with small organic suppliers to curate heritage greens, rare mushrooms, and grass-fed meats harvested sustainably.
              </p>
            </div>

            <div className="bg-luxury-charcoal/40 border border-luxury-gold/10 hover:border-luxury-gold/30 p-8 flex flex-col gap-4 transition-all duration-300">
              <Award className="w-8 h-8 text-luxury-gold" />
              <h3 className="font-cinzel text-base font-bold text-white tracking-wider">
                MICHELIN LEVEL CRAFT
              </h3>
              <p className="font-poppins text-xs leading-relaxed text-gray-400">
                Under the mentorship of Chef Antoine, our kitchen crew represents the finest minds in modern cuisine, ensuring rigorous flavor matching.
              </p>
            </div>

            <div className="bg-luxury-charcoal/40 border border-luxury-gold/10 hover:border-luxury-gold/30 p-8 flex flex-col gap-4 transition-all duration-300">
              <Sparkles className="w-8 h-8 text-luxury-gold" />
              <h3 className="font-cinzel text-base font-bold text-white tracking-wider">
                ATMOSPHERIC PERFECTION
              </h3>
              <p className="font-poppins text-xs leading-relaxed text-gray-400">
                From low-lumen ambient shadows to live acoustic cello ensembles, the dining room layout is engineered to foster memory-making.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
