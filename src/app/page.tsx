'use client';

import React from 'react';
import { Navbar } from '@/components/layout/navbar';
import { Footer } from '@/components/layout/footer';
import { WhatsappButton } from '@/components/shared/whatsapp-button';
import { ScrollToTop } from '@/components/shared/scroll-to-top';
import { Hero } from '@/components/home/hero';
import { Signature } from '@/components/home/signature';
import { Ambience } from '@/components/home/ambience';
import { VideoShowcase } from '@/components/home/video-showcase';
import { AboutSection } from '@/components/sections/about-section';
import { MenuSection } from '@/components/sections/menu-section';
import { ChefSection } from '@/components/sections/chef-section';
import { ReviewsSection } from '@/components/sections/reviews-section';
import { GallerySection } from '@/components/sections/gallery-section';
import { ContactSection } from '@/components/sections/contact-section';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen relative bg-luxury-obsidian">
      {/* Navigation Headers */}
      <Navbar />

      {/* Main Sections */}
      <main className="flex-1">
        <Hero />
        <Signature />
        <AboutSection />
        <Ambience />
        <MenuSection />
        <ChefSection />
        <VideoShowcase />
        <ReviewsSection />
        <GallerySection />
        <ContactSection />
      </main>

      {/* Footers */}
      <Footer />

      {/* Global Utilities */}
      <WhatsappButton />
      <ScrollToTop />
    </div>
  );
}
