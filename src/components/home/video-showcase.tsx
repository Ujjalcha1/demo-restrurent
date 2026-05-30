'use client';

import React, { useEffect, useState } from 'react';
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
import { Play, Pause, Volume2, VolumeX } from 'lucide-react';
import Image from 'next/image';

export const VideoShowcase: React.FC = () => {
  const [hasWindow, setHasWindow] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);

  useEffect(() => {
    setHasWindow(true);
  }, []);

  return (
    <section className="py-24 bg-luxury-charcoal/50 border-b border-luxury-gold/5 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        
        {/* Header */}
        <div className="text-center mb-16 flex flex-col items-center">
          <span className="font-cormorant text-xs uppercase tracking-[0.4em] text-luxury-gold mb-2">
            Cinematic Art
          </span>
          <h2 className="font-cinzel text-3xl md:text-5xl font-bold tracking-wider text-white">
            CULINARY CHRONICLES
          </h2>
          <div className="w-16 h-[1px] bg-luxury-gold mt-4" />
        </div>

        {/* Video Player Wrapper */}
        <div className="relative w-full max-w-4xl mx-auto aspect-[16/9] border border-luxury-gold/15 bg-black overflow-hidden shadow-2xl">
          {hasWindow ? (
            <ReactPlayer
              url="https://assets.mixkit.co/videos/preview/mixkit-chef-cooking-meat-in-slow-motion-on-a-grill-42289-large.mp4"
              width="100%"
              height="100%"
              playing={isPlaying}
              muted={isMuted}
              loop={true}
              controls={false}
              className="absolute inset-0"
            />
          ) : (
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-10 h-10 border-2 border-luxury-gold border-t-transparent animate-spin rounded-full" />
            </div>
          )}

          {/* Fallback image overlay before play */}
          {!isPlaying && (
            <div className="absolute inset-0 z-10 w-full h-full bg-gray-900 pointer-events-none">
              <Image
                src="https://images.unsplash.com/photo-1600565193348-f74bd3c7ccdf?auto=format&fit=crop&w=1200&q=80"
                alt="Culinary prep preview"
                fill
                sizes="100vw"
                className="object-cover opacity-60"
              />
              <div className="absolute inset-0 bg-black/30" />
            </div>
          )}

          {/* Action HUD Controls overlay */}
          <div className="absolute inset-0 bg-black/20 hover:bg-black/40 transition-all duration-300 z-20 flex flex-col justify-between p-6">
            
            {/* Top row */}
            <div className="flex justify-end">
              <button
                onClick={() => setIsMuted(!isMuted)}
                className="p-2 border border-white/10 bg-black/45 text-white hover:text-luxury-gold hover:border-luxury-gold transition-all duration-300 cursor-pointer"
                title={isMuted ? 'Unmute' : 'Mute'}
              >
                {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
              </button>
            </div>

            {/* Center Play Button */}
            <div className="flex items-center justify-center self-center my-auto">
              <button
                onClick={() => setIsPlaying(!isPlaying)}
                className="w-16 h-16 sm:w-20 sm:h-20 bg-luxury-gold text-luxury-obsidian flex items-center justify-center shadow-2xl transition-transform duration-300 hover:scale-105 cursor-pointer"
                title={isPlaying ? 'Pause film' : 'Play film'}
              >
                {isPlaying ? (
                  <Pause className="w-6 h-6 sm:w-8 sm:h-8 fill-luxury-obsidian" />
                ) : (
                  <Play className="w-6 h-6 sm:w-8 sm:h-8 fill-luxury-obsidian ml-1" />
                )}
              </button>
            </div>

            {/* Bottom row */}
            <div className="flex items-center justify-between font-poppins text-[10px] tracking-widest text-gray-400">
              <span className="uppercase">Film duration: 2m 15s</span>
              <span className="uppercase text-luxury-gold">Behind the plating counter</span>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
