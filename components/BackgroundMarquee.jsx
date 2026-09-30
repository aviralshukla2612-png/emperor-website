'use client';

import { MARQUEE_WORDS } from '../data/heroVisuals';

export default function BackgroundMarquee() {
  const marqueeString = MARQUEE_WORDS.join(' • ');

  return (
    <div 
      className="absolute inset-x-0 top-1/2 -translate-y-1/2 overflow-hidden pointer-events-none select-none z-0 opacity-80"
      aria-hidden="true"
    >
      <div className="flex w-max animate-marquee-slow whitespace-nowrap will-change-transform">
        <span className="font-black uppercase tracking-tighter text-[80px] sm:text-[130px] md:text-[160px] lg:text-[200px] text-slate-900/[0.045] leading-none px-6">
          {marqueeString} • {marqueeString} • {marqueeString}
        </span>
        <span className="font-black uppercase tracking-tighter text-[80px] sm:text-[130px] md:text-[160px] lg:text-[200px] text-slate-900/[0.045] leading-none px-6">
          {marqueeString} • {marqueeString} • {marqueeString}
        </span>
      </div>
    </div>
  );
}
