'use client';

import React, { useEffect, useRef } from 'react';
import { Mail, Compass } from 'lucide-react';
import { Button } from '../ui/button';
import { gsap } from 'gsap';

export const Hero: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const buttonsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // GSAP Heading & Text Reveal Timeline
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      // Split title into words and animate them in
      tl.fromTo(
        '.hero-title-line',
        { y: 80, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.2, stagger: 0.15 }
      )
        .fromTo(
          subtitleRef.current,
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.8 },
          '-=0.6'
        )
        .fromTo(
          buttonsRef.current,
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.8 },
          '-=0.6'
        );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div
      id="home"
      ref={containerRef}
      className="relative w-full h-screen overflow-hidden flex items-center justify-center bg-black"
    >
      {/* Background Video */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover opacity-50 scale-105 animate-kenburns pointer-events-none"
      >
        <source
          src="https://assets.mixkit.co/videos/preview/mixkit-pouring-red-wine-into-a-glass-in-slow-motion-41808-large.mp4"
          type="video/mp4"
        />
      </video>

      {/* Dark Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-luxury-obsidian via-transparent to-black/75 z-10" />
      <div className="absolute inset-0 bg-black/30 z-10" />

      {/* Gold Frame Border Details */}
      <div className="absolute inset-8 border border-luxury-gold/15 pointer-events-none z-20 hidden md:block" />

      {/* Content */}
      <div className="relative z-20 text-center max-w-4xl px-6 flex flex-col items-center">
        {/* Fine Dining Subtag */}
        <div className="overflow-hidden mb-4">
          <p className="font-cormorant text-xs md:text-sm uppercase tracking-[0.6em] text-luxury-gold gold-text-glow font-medium">
            L&apos;Étoile Dorée Paris
          </p>
        </div>

        {/* Cinematic Headline */}
        <h1 className="font-cinzel text-3xl sm:text-5xl md:text-7xl font-bold tracking-wider text-white leading-tight mb-6">
          <div className="overflow-hidden">
            <span className="hero-title-line inline-block">Experience Luxury</span>
          </div>
          <div className="overflow-hidden">
            <span className="hero-title-line inline-block text-luxury-gold gold-text-glow font-extrabold italic">
              Dining
            </span>
          </div>
          <div className="overflow-hidden">
            <span className="hero-title-line inline-block">Like Never Before</span>
          </div>
        </h1>

        {/* Descriptive subtitle */}
        <p
          ref={subtitleRef}
          className="font-poppins text-xs sm:text-sm md:text-base text-gray-300 max-w-2xl leading-relaxed tracking-wider mb-10 opacity-0"
        >
          Embark on a culinary journey where Michelin craftsmanship meets artistic elegance. Indulge in refined culinary masterpieces created by Chef Antoine L’Étoile.
        </p>

        {/* Call to Actions */}
        <div ref={buttonsRef} className="flex flex-col sm:flex-row gap-5 items-center opacity-0">
          <a href="#contact">
            <Button variant="solid" size="lg" glow>
              <Mail className="w-4 h-4 mr-2" />
              Concierge Desk
            </Button>
          </a>
          <a href="#menu">
            <Button variant="glass" size="lg">
              <Compass className="w-4 h-4 mr-2 text-luxury-gold" />
              Explore Menu
            </Button>
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2">
        <span className="font-poppins text-[9px] uppercase tracking-[0.4em] text-gray-500">
          Scroll Down
        </span>
        <div className="w-[1.5px] h-8 bg-gradient-to-b from-luxury-gold to-transparent relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1/2 bg-white animate-[scroll-indicator_2s_infinite]" />
        </div>
      </div>
    </div>
  );
};
