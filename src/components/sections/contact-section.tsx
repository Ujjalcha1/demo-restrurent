'use client';

import React from 'react';
import { Button } from '@/components/ui/button';
import { Mail, Phone, MapPin, Clock } from 'lucide-react';
import { getMailtoUrl } from '@/lib/utils';

export const ContactSection: React.FC = () => {
  const emailAddress = 'restaurant@letoile-doree.com';
  const mailtoUrl = getMailtoUrl();

  return (
    <div id="contact" className="bg-luxury-obsidian text-gray-200">
      {/* Spacer Header */}
      <section className="relative py-24 bg-luxury-charcoal/20 border-t border-luxury-gold/5 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,rgba(212,175,55,0.02)_0%,transparent_60%)] pointer-events-none" />
        <div className="max-w-7xl mx-auto px-6 md:px-8 text-center flex flex-col items-center">
          <span className="font-cormorant text-xs uppercase tracking-[0.5em] text-luxury-gold gold-text-glow font-medium mb-3 block">
            Reach Out to Us
          </span>
          <h2 className="font-cinzel text-3xl md:text-5xl font-bold tracking-wider text-white">
            CONTACT CONCIERGE
          </h2>
          <div className="w-16 h-[1.5px] bg-luxury-gold mx-auto mt-4 mb-8" />
          <p className="font-poppins text-xs text-gray-400 max-w-lg leading-relaxed">
            Inquire about reservations, private dinner setups, or exclusive chef events. Our concierge is available to curate your fine dining experience.
          </p>
        </div>
      </section>

      {/* Details Grid & Mailto Action */}
      <section className="py-16 bg-luxury-obsidian">
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
            
            {/* Info column */}
            <div className="flex flex-col gap-8">
              <div className="flex flex-col gap-3">
                <span className="font-cormorant text-xs uppercase tracking-[0.4em] text-luxury-gold font-medium">
                  Direct Line
                </span>
                <h2 className="font-cinzel text-2xl md:text-3xl text-white tracking-widest uppercase">
                  GET IN TOUCH
                </h2>
                <div className="w-12 h-[1px] bg-luxury-gold my-1" />
                <p className="font-poppins text-xs md:text-sm leading-relaxed text-gray-400">
                  Whether you are planning an intimate anniversary, booking our exclusive Chef’s Counter tasting menu, or inquiring about full buyout private receptions, our concierge team is at your service.
                </p>
              </div>

              {/* Information nodes */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 font-poppins text-xs text-gray-400">
                <div className="flex gap-4 items-start bg-luxury-charcoal/40 border border-white/5 p-5">
                  <MapPin className="w-5 h-5 text-luxury-gold shrink-0 mt-0.5" />
                  <div className="flex flex-col gap-1">
                    <span className="font-cinzel text-xs font-bold text-white tracking-wide">LOCATION</span>
                    <span>45 Avenue Montaigne, 75008 Paris, France</span>
                  </div>
                </div>

                <div className="flex gap-4 items-start bg-luxury-charcoal/40 border border-white/5 p-5">
                  <Phone className="w-5 h-5 text-luxury-gold shrink-0 mt-0.5" />
                  <div className="flex flex-col gap-1">
                    <span className="font-cinzel text-xs font-bold text-white tracking-wide">TELEPHONE</span>
                    <span>+33 (0) 1 47 20 00 01</span>
                    <span className="text-[10px] text-gray-500">Concierge Desk (10 AM - 10 PM)</span>
                  </div>
                </div>

                <div className="flex gap-4 items-start bg-luxury-charcoal/40 border border-white/5 p-5">
                  <Mail className="w-5 h-5 text-luxury-gold shrink-0 mt-0.5" />
                  <div className="flex flex-col gap-1">
                    <span className="font-cinzel text-xs font-bold text-white tracking-wide">EMAIL INQUIRIES</span>
                    <span>{emailAddress}</span>
                  </div>
                </div>

                <div className="flex gap-4 items-start bg-luxury-charcoal/40 border border-white/5 p-5">
                  <Clock className="w-5 h-5 text-luxury-gold shrink-0 mt-0.5" />
                  <div className="flex flex-col gap-1">
                    <span className="font-cinzel text-xs font-bold text-white tracking-wide">HOURS</span>
                    <span className="font-medium text-gray-300">Wednesday – Sunday</span>
                    <span>Lunch: 12:00 PM – 2:30 PM</span>
                    <span>Dinner: 7:00 PM – 11:00 PM</span>
                  </div>
                </div>
              </div>

              {/* Large Mailto Trigger */}
              <div className="mt-4 p-8 bg-luxury-charcoal/30 border border-luxury-gold/15 flex flex-col gap-4 text-center items-center">
                <h3 className="font-cinzel text-base font-bold text-white tracking-widest uppercase">
                  SEND AN EMAIL ENQUIRY
                </h3>
                <p className="font-poppins text-xs text-gray-400 max-w-sm">
                  Click the button below to launch your default mail client. Our guest managers respond within 2 hours.
                </p>
                <a href={mailtoUrl} className="w-full sm:w-auto mt-2">
                  <Button variant="solid" size="lg" glow className="w-full sm:px-12 py-4">
                    <Mail className="w-4 h-4 mr-2" />
                    Contact via Email
                  </Button>
                </a>
              </div>
            </div>

            {/* Dark Styled Google Map */}
            <div className="w-full aspect-[4/3] lg:aspect-square bg-gray-900 border border-luxury-gold/15 relative overflow-hidden">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2624.512683416738!2d2.3018991156743916!3d48.867503579288764!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47e66fc4cbbd25db%3A0xe5a363dbb11a9f14!2sAvenue%20Montaigne%2C%2075008%20Paris%2C%20France!5e0!3m2!1sen!2sus!4v1621815124012!5m2!1sen!2sus"
                width="100%"
                height="100%"
                style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg) contrast(120%)' }}
                allowFullScreen={true}
                loading="lazy"
                title="Restaurant Location Map"
              />
              {/* Map label overlay */}
              <div className="absolute bottom-4 left-4 z-10 bg-black/75 px-4 py-3 border-l-2 border-luxury-gold backdrop-blur-sm pointer-events-none">
                <span className="font-cinzel text-xs font-bold text-white tracking-widest">L&apos;ÉTOILE DORÉE</span>
                <span className="font-poppins text-[9px] text-gray-400 block mt-1">45 Ave Montaigne, 75008 Paris</span>
              </div>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
};
