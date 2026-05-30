'use client';

import React from 'react';
import Link from 'next/link';
import { Mail, Phone, MapPin, Instagram, Facebook, Clock } from 'lucide-react';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-luxury-charcoal border-t border-luxury-gold/15 mt-auto">
      {/* Visual background shading */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,rgba(212,175,55,0.05)_0%,transparent_70%)] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6 md:px-8 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          
          {/* Column 1: Brand details */}
          <div className="flex flex-col gap-6">
            <Link href="/" className="flex flex-col">
              <span className="font-cinzel text-xl md:text-2xl font-bold tracking-[0.2em] text-luxury-gold">
                L&apos;ÉTOILE DORÉE
              </span>
              <span className="font-cormorant text-[9px] uppercase tracking-[0.4em] text-gray-400 -mt-1 pl-0.5">
                Haute Gastronomie
              </span>
            </Link>
            <p className="font-poppins text-xs leading-relaxed text-gray-400 max-w-sm">
              Indulge in a sensory fine-dining experience where traditional French culinary techniques meet modern gastronomic experimentation.
            </p>
            {/* Social Icons */}
            <div className="flex items-center gap-4 mt-2">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 border border-luxury-gold/20 hover:border-luxury-gold hover:text-luxury-gold transition-colors duration-300 rounded-none flex items-center justify-center text-gray-400 cursor-pointer"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 border border-luxury-gold/20 hover:border-luxury-gold hover:text-luxury-gold transition-colors duration-300 rounded-none flex items-center justify-center text-gray-400 cursor-pointer"
                aria-label="Facebook"
              >
                <Facebook className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="flex flex-col gap-5">
            <h3 className="font-cinzel text-sm font-semibold tracking-[0.15em] text-luxury-gold">
              EXPLORE
            </h3>
            <div className="grid grid-cols-2 gap-x-4 gap-y-3 font-poppins text-xs text-gray-400">
              <a href="#about" className="hover:text-luxury-gold transition-colors">Our Story</a>
              <a href="#menu" className="hover:text-luxury-gold transition-colors">The Menu</a>
              <a href="#chef" className="hover:text-luxury-gold transition-colors">The Chef</a>
              <a href="#gallery" className="hover:text-luxury-gold transition-colors">Gallery</a>
              <a href="#reviews" className="hover:text-luxury-gold transition-colors">Reviews</a>
              <a href="#contact" className="hover:text-luxury-gold transition-colors">Contact</a>
            </div>
          </div>

          {/* Column 3: Contact Info */}
          <div className="flex flex-col gap-5">
            <h3 className="font-cinzel text-sm font-semibold tracking-[0.15em] text-luxury-gold">
              CONTACT INFO
            </h3>
            <div className="flex flex-col gap-4 font-poppins text-xs text-gray-400">
              <div className="flex items-start gap-3">
                <MapPin className="w-4.5 h-4.5 text-luxury-gold shrink-0 mt-0.5" />
                <span>45 Avenue Montaigne, 75008 Paris, France</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-4.5 h-4.5 text-luxury-gold shrink-0" />
                <span>+33 (0) 1 47 20 00 01</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-4.5 h-4.5 text-luxury-gold shrink-0" />
                <span>restaurant@letoile-doree.com</span>
              </div>
            </div>
          </div>

          {/* Column 4: Opening Hours */}
          <div className="flex flex-col gap-5">
            <h3 className="font-cinzel text-sm font-semibold tracking-[0.15em] text-luxury-gold">
              HOURS OF SERVICE
            </h3>
            <div className="flex flex-col gap-3 font-poppins text-xs text-gray-400">
              <div className="flex items-start gap-3">
                <Clock className="w-4.5 h-4.5 text-luxury-gold shrink-0 mt-0.5" />
                <div className="flex flex-col gap-1">
                  <div className="flex items-center justify-between gap-4">
                    <span className="font-semibold text-gray-300">Wednesday – Sunday:</span>
                  </div>
                  <span>Lunch: 12:00 PM – 2:30 PM</span>
                  <span>Dinner: 7:00 PM – 11:00 PM</span>
                </div>
              </div>
              <div className="text-[10px] text-gray-500 italic mt-1 border-t border-luxury-gold/5 pt-2">
                Closed on Mondays & Tuesdays for kitchen research & development.
              </div>
            </div>
          </div>

        </div>

        {/* Bottom copyright row */}
        <div className="flex flex-col sm:flex-row items-center justify-between border-t border-luxury-gold/5 mt-16 pt-8 font-poppins text-[11px] text-gray-500 gap-4">
          <p>© {currentYear} L&apos;Étoile Dorée. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link href="/privacy" className="hover:text-luxury-gold transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-luxury-gold transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
