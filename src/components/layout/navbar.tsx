'use client';

import React, { useState, useEffect } from 'react';
import { Menu, X, Mail } from 'lucide-react';
import { cn, getMailtoUrl } from '@/lib/utils';
import { Button } from '../ui/button';
import { motion, AnimatePresence } from 'framer-motion';

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }

      // Determine active section based on scroll position
      const sections = ['home', 'about', 'menu', 'chef', 'reviews', 'gallery', 'contact'];
      const scrollPosition = window.scrollY + 200;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const top = element.offsetTop;
          const height = element.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', target: 'home' },
    { name: 'About', target: 'about' },
    { name: 'Menu', target: 'menu' },
    { name: 'Chef', target: 'chef' },
    { name: 'Reviews', target: 'reviews' },
    { name: 'Gallery', target: 'gallery' },
    { name: 'Contact', target: 'contact' },
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, target: string) => {
    e.preventDefault();
    const element = document.getElementById(target);
    if (element) {
      setIsMobileMenuOpen(false);
      element.scrollIntoView({ behavior: 'smooth' });
      setActiveSection(target);
    }
  };

  return (
    <>
      <nav
        className={cn(
          'fixed top-0 left-0 w-full z-40 transition-all duration-500 py-5',
          isScrolled
            ? 'glass-nav py-3 shadow-[0_4px_30px_rgba(0,0,0,0.8)]'
            : 'bg-transparent'
        )}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-8 flex items-center justify-between">
          {/* Brand Logo */}
          <a
            href="#home"
            onClick={(e) => handleNavClick(e as unknown as React.MouseEvent<HTMLAnchorElement>, 'home')}
            className="group flex flex-col cursor-pointer"
          >
            <span className="font-cinzel text-xl md:text-2xl font-bold tracking-[0.2em] text-luxury-gold group-hover:text-luxury-gold-light transition-all duration-300">
              L&apos;ÉTOILE DORÉE
            </span>
            <span className="font-cormorant text-[9px] uppercase tracking-[0.4em] text-gray-400 group-hover:text-luxury-gold transition-all duration-300 -mt-1 pl-0.5">
              Haute Gastronomie
            </span>
          </a>

          {/* Desktop Navigation Links */}
          <div className="hidden xl:flex items-center gap-7">
            {navLinks.map((link) => (
              <a
                key={link.target}
                href={`#${link.target}`}
                onClick={(e) => handleNavClick(e, link.target)}
                className={cn(
                  'relative font-poppins text-xs font-medium tracking-widest uppercase transition-all duration-300 py-1.5 cursor-pointer',
                  activeSection === link.target
                    ? 'text-luxury-gold gold-text-glow'
                    : 'text-gray-300 hover:text-luxury-gold'
                )}
              >
                {link.name}
                {activeSection === link.target && (
                  <motion.span
                    layoutId="activeNavIndicator"
                    className="absolute bottom-0 left-0 w-full h-[1.5px] bg-luxury-gold shadow-[0_0_8px_#D4AF37]"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
              </a>
            ))}
          </div>

          {/* Action Buttons */}
          <div className="hidden xl:flex items-center gap-5">
            {/* Direct inquiry email button */}
            <a href={getMailtoUrl()}>
              <Button variant="outline" size="sm" glow className="py-2.5">
                <Mail className="w-3.5 h-3.5 mr-2" />
                Concierge Desk
              </Button>
            </a>
          </div>

          {/* Mobile Actions & Toggle */}
          <div className="flex xl:hidden items-center gap-4">
            {/* Mobile Menu Trigger */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 text-gray-300 hover:text-luxury-gold transition-colors cursor-pointer"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Sidebar Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="fixed inset-0 bg-black/90 backdrop-blur-md z-45 xl:hidden"
            />

            {/* Sidebar Container */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'tween', duration: 0.35 }}
              className="fixed top-0 right-0 h-screen w-[280px] sm:w-[350px] bg-luxury-charcoal border-l border-luxury-gold/10 z-50 p-8 flex flex-col justify-between overflow-y-auto xl:hidden"
            >
              <div className="flex flex-col gap-8">
                {/* Header inside Sidebar */}
                <div className="flex items-center justify-between pb-6 border-b border-luxury-gold/15">
                  <span className="font-cinzel text-base font-bold tracking-widest text-luxury-gold">
                    NAVIGATION
                  </span>
                  <button
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="p-1 text-gray-400 hover:text-luxury-gold cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Nav Links List */}
                <div className="flex flex-col gap-5">
                  {navLinks.map((link) => (
                    <a
                      key={link.target}
                      href={`#${link.target}`}
                      onClick={(e) => handleNavClick(e, link.target)}
                      className={cn(
                        'font-poppins text-xs font-semibold tracking-widest uppercase transition-all duration-300 py-1 cursor-pointer',
                        activeSection === link.target
                          ? 'text-luxury-gold pl-2 border-l border-luxury-gold'
                          : 'text-gray-400 hover:text-luxury-gold hover:pl-2'
                      )}
                    >
                      {link.name}
                    </a>
                  ))}
                </div>
              </div>

              {/* Sidebar Footer Elements */}
              <div className="flex flex-col gap-4 mt-8 border-t border-luxury-gold/15 pt-6">
                <a
                  href={getMailtoUrl()}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="w-full text-center"
                >
                  <Button variant="solid" size="md" className="w-full text-xs py-3">
                    <Mail className="w-3.5 h-3.5 mr-2" />
                    Concierge Desk
                  </Button>
                </a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};
