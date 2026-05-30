'use client';

import React from 'react';
import { cn } from '@/lib/utils';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'solid' | 'outline' | 'glass' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  glow?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'solid', size = 'md', glow = false, children, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          'relative inline-flex items-center justify-center font-poppins font-medium tracking-widest uppercase transition-all duration-300 rounded-none overflow-hidden cursor-pointer select-none focus:outline-none disabled:opacity-50 disabled:pointer-events-none',
          {
            // Solid Gold Variant
            'bg-luxury-gold text-luxury-obsidian border border-luxury-gold hover:bg-transparent hover:text-luxury-gold':
              variant === 'solid',
            // Outline Gold Variant
            'bg-transparent text-luxury-gold border border-luxury-gold/50 hover:border-luxury-gold hover:bg-luxury-gold hover:text-luxury-obsidian':
              variant === 'outline',
            // Glassmorphic Variant
            'bg-white/5 text-gray-200 border border-white/10 hover:border-luxury-gold hover:bg-luxury-gold/10 hover:text-luxury-gold backdrop-blur-md':
              variant === 'glass',
            // Ghost Variant
            'bg-transparent text-gray-400 hover:text-luxury-gold hover:bg-white/5':
              variant === 'ghost',
          },
          {
            'px-4 py-2 text-xs': size === 'sm',
            'px-6 py-3.5 text-sm': size === 'md',
            'px-9 py-4 text-base': size === 'lg',
          },
          glow && 'gold-border-glow shadow-[0_0_15px_rgba(212,175,55,0.15)]',
          className
        )}
        {...props}
      >
        {/* Shimmer Shard Effect on Hover */}
        <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-white/0 via-white/15 to-white/0 -translate-x-full hover:animate-[shimmer_1.5s_infinite] pointer-events-none transition-transform duration-1000" />
        <span className="relative z-10 flex items-center gap-2">{children}</span>
      </button>
    );
  }
);

Button.displayName = 'Button';
