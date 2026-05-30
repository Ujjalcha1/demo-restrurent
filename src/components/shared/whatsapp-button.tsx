'use client';

import React from 'react';
import { MessageSquareDot } from 'lucide-react';

export const WhatsappButton: React.FC = () => {
  const whatsappNumber = '33147200001'; // Simulated restaurant phone number
  const message = encodeURIComponent('Hello L’Étoile Dorée, I would like to inquire about reservation options or hosting a private event.');
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${message}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 left-6 z-40 bg-emerald-600 hover:bg-emerald-500 text-white p-3.5 shadow-2xl transition-all duration-300 group cursor-pointer border border-emerald-500/20 hover:scale-110 flex items-center justify-center"
      aria-label="Contact via WhatsApp"
    >
      <MessageSquareDot className="w-5.5 h-5.5" />
      <span className="max-w-0 overflow-hidden group-hover:max-w-xs group-hover:ml-2 transition-all duration-300 ease-out font-poppins text-xs font-semibold tracking-wider uppercase whitespace-nowrap">
        WhatsApp Concierge
      </span>
    </a>
  );
};
