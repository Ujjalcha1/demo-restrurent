'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import { TESTIMONIALS } from '@/data/testimonials';
import { Star, Quote, Play } from 'lucide-react';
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

export const ReviewsSection: React.FC = () => {
  const [hasWindow, setHasWindow] = useState(false);
  const [playingVideoId, setPlayingVideoId] = useState<string | null>(null);

  useEffect(() => {
    setHasWindow(true);
  }, []);

  const videoReviews = TESTIMONIALS.filter((t) => t.videoUrl);

  return (
    <div id="reviews" className="bg-luxury-obsidian text-gray-200">
      {/* Video Reviews (Only if we have them) */}
      {videoReviews.length > 0 && (
        <section className="py-24 bg-luxury-obsidian border-t border-luxury-gold/5">
          <div className="max-w-7xl mx-auto px-6 md:px-8">
            <div className="text-center mb-16 flex flex-col items-center">
              <span className="font-cormorant text-xs uppercase tracking-[0.4em] text-luxury-gold mb-2">
                Cinematic Stories
              </span>
              <h2 className="font-cinzel text-3xl font-bold tracking-wider text-white">
                VIDEO TESTIMONIALS
              </h2>
              <div className="w-16 h-[1px] bg-luxury-gold mt-4" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              {videoReviews.map((item) => (
                <div
                  key={item.id}
                  className="bg-luxury-charcoal/40 border border-luxury-gold/15 p-4 flex flex-col gap-4"
                >
                  <div className="relative aspect-[16/9] bg-black border border-white/5 overflow-hidden">
                    {hasWindow && playingVideoId === item.id ? (
                      <ReactPlayer
                        url={item.videoUrl}
                        width="100%"
                        height="100%"
                        playing={true}
                        controls={true}
                        className="absolute inset-0"
                      />
                    ) : (
                      <>
                        <Image
                          src={item.image}
                          alt={item.name}
                          fill
                          sizes="(max-w-768px) 100vw, 400px"
                          className="object-cover opacity-60"
                        />
                        <button
                          onClick={() => setPlayingVideoId(item.id)}
                          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-14 h-14 bg-luxury-gold text-luxury-obsidian rounded-full flex items-center justify-center cursor-pointer hover:scale-105 transition-transform z-10"
                        >
                          <Play className="w-5 h-5 fill-luxury-obsidian ml-0.5" />
                        </button>
                      </>
                    )}
                  </div>

                  <div className="flex flex-col">
                    <span className="font-cinzel text-xs font-bold text-white tracking-wide">
                      {item.name}
                    </span>
                    <span className="font-poppins text-[10px] text-gray-500 uppercase tracking-widest mt-0.5">
                      {item.role}
                    </span>
                    <p className="font-poppins text-xs text-gray-400 mt-2 italic leading-relaxed">
                      &quot;{item.review}&quot;
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Grid of Reviews cards */}
      <section className="py-24 bg-luxury-charcoal/30 border-t border-luxury-gold/5">
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          <div className="text-center mb-16 flex flex-col items-center">
            <span className="font-cormorant text-xs uppercase tracking-[0.4em] text-luxury-gold mb-2">
              Reviews Journal
            </span>
            <h2 className="font-cinzel text-3xl font-bold tracking-wider text-white">
              WHAT OUR GUESTS WRITE
            </h2>
            <div className="w-16 h-[1px] bg-luxury-gold mt-4" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {TESTIMONIALS.map((testimonial) => (
              <div
                key={testimonial.id}
                className="bg-luxury-charcoal/40 border border-luxury-gold/10 hover:border-luxury-gold/30 p-8 flex flex-col justify-between transition-all duration-300 group"
              >
                {/* Quote Icon & Rating */}
                <div className="flex justify-between items-start mb-6">
                  <Quote className="w-8 h-8 text-luxury-gold/25 group-hover:text-luxury-gold/45 transition-colors duration-300" />
                  
                  <div className="flex text-luxury-gold">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-3.5 h-3.5 ${
                          i < Math.floor(testimonial.rating)
                            ? 'fill-luxury-gold text-luxury-gold'
                            : 'text-gray-600'
                        }`}
                      />
                    ))}
                  </div>
                </div>

                {/* Review Text */}
                <p className="font-poppins text-xs md:text-sm leading-relaxed text-gray-300 italic mb-8">
                  &quot;{testimonial.review}&quot;
                </p>

                {/* Reviewer Details */}
                <div className="flex items-center gap-4 border-t border-luxury-gold/5 pt-4">
                  <div className="relative w-12 h-12 bg-gray-900 border border-luxury-gold/20 overflow-hidden">
                    <Image
                      src={testimonial.image}
                      alt={testimonial.name}
                      fill
                      sizes="48px"
                      className="object-cover"
                    />
                  </div>
                  <div className="flex flex-col">
                    <span className="font-cinzel text-xs font-bold text-white tracking-wide">
                      {testimonial.name}
                    </span>
                    <span className="font-poppins text-[10px] text-gray-500 uppercase tracking-widest">
                      {testimonial.role}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
