'use client';

import React, { useState, useRef } from 'react';
import { Play, X } from 'lucide-react';

const CLIENT_STORIES = [
  {
    id: 'brett',
    name: 'Brett Susan',
    role: 'Managing Director',
    company: 'Global Commerce Corp',
    title: 'PDX GLOBAL x Emperor | Client Testimonial',
    headline: 'Thousands of Transactions a day.',
    quote: 'I sincerely thank Emperor Smart Solutions and the team for the wonderful application they have developed for me. I will be keeping in touch with them to do more projects in future.',
    youtubeId: 'o9uxDrMFCwo',
    wideImage: '/images/clients/client-video-main.jpg',
    portraitImage: '/images/clients/client-brett.jpg'
  },
  {
    id: 'marcus',
    name: 'Marcus Vance',
    role: 'Chief Technology Officer',
    company: 'Apex Capital & Algorithms',
    title: 'Apex Capital x Emperor | Client Testimonial',
    headline: 'Sub-millisecond execution at scale.',
    quote: 'The algorithmic trading platform engineered by Emperor delivered ultra-low latency and 99.99% uptime. Their technical depth and architectural precision are unmatched.',
    youtubeId: 'o9uxDrMFCwo',
    wideImage: '/images/clients/client-marcus-wide.jpg',
    portraitImage: '/images/clients/client-marcus.jpg'
  },
  {
    id: 'elena',
    name: 'Elena Rostova',
    role: 'VP of Product Engineering',
    company: 'NovaTech Solutions',
    title: 'NovaTech x Emperor | Client Testimonial',
    headline: 'Mission-critical cloud microservices.',
    quote: 'Working with Emperor transformed our enterprise software. They delivered complex cloud microservices ahead of schedule with flawless reliability and real performance gains.',
    youtubeId: 'o9uxDrMFCwo',
    wideImage: '/images/clients/client-video-main.jpg',
    portraitImage: '/images/clients/client-elena.jpg'
  },
  {
    id: 'david',
    name: 'David Chen',
    role: 'Founder & CEO',
    company: 'OmniChannel Retail',
    title: 'OmniRetail x Emperor | Client Testimonial',
    headline: 'Unified omnichannel scale & AI.',
    quote: 'From AI integrations to enterprise MLM scaling, Emperor proved to be an invaluable technology partner. Their proactive communication made all the difference.',
    youtubeId: 'o9uxDrMFCwo',
    wideImage: '/images/clients/client-david.jpg',
    portraitImage: '/images/clients/client-david.jpg'
  },
  {
    id: 'michael',
    name: 'Michael Chen',
    role: 'CEO & Founder',
    company: 'TechInnovate Systems',
    title: 'TechInnovate x Emperor | Client Testimonial',
    headline: 'AI native architecture from day one.',
    quote: 'Emperor delivered our next-generation platform on time and with zero defects. Their AI engineering capabilities exceeded all stakeholder benchmarks.',
    youtubeId: 'o9uxDrMFCwo',
    wideImage: '/images/clients/client-video-main.jpg',
    portraitImage: '/images/clients/client-video-main.jpg'
  }
];

export default function TestimonialsSection() {
  const [activeStoryIndex, setActiveStoryIndex] = useState(0); // Card 1 (1st video) active by default
  const [isPlayingInline, setIsPlayingInline] = useState(false);
  const hoverTimerRef = useRef(null);

  const handleCardHover = (idx) => {
    if (hoverTimerRef.current) clearTimeout(hoverTimerRef.current);
    hoverTimerRef.current = setTimeout(() => {
      setActiveStoryIndex(idx);
      setIsPlayingInline(true);
    }, 180);
  };

  const cancelHover = () => {
    if (hoverTimerRef.current) clearTimeout(hoverTimerRef.current);
  };

  const handleCardClick = (idx) => {
    cancelHover();
    setActiveStoryIndex(idx);
    setIsPlayingInline(true);
  };

  return (
    <section 
      id="testimonials-section"
      className="relative py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-[#090A0D] text-slate-100 border-t border-[rgba(200,205,212,0.1)] overflow-hidden"
    >
      {/* Ambient Lighting */}
      <div className="absolute top-1/3 left-0 w-[450px] h-[450px] bg-gradient-to-br from-[rgba(200,205,212,0.06)] via-transparent to-transparent blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-0 w-[350px] h-[350px] bg-gradient-to-tl from-[rgba(240,235,225,0.04)] via-transparent to-transparent blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-6xl mx-auto">
        
        {/* EDITORIAL SPLIT HEADER - ALIGNED ON SAME HORIZONTAL BASELINE */}
        <div className="flex flex-col md:flex-row md:items-baseline justify-between gap-6 mb-8 sm:mb-10">
          {/* Left Monospace Editorial Label */}
          <div className="font-mono text-xs sm:text-sm uppercase tracking-widest text-[#94A3B8] shrink-0 font-medium">
            Client Stories
          </div>

          {/* Right Display Headline - Polished Metallic Silver Accent */}
          <div className="text-left md:text-right">
            <h2 className="text-2xl sm:text-3xl md:text-[34px] font-semibold tracking-tight text-white leading-tight">
              <span>What our </span>
              <span className="font-semibold text-gradient-silver">
                clients
              </span>
              <span> say about us</span>
              <span className="text-[#C8CDD4]">.</span>
            </h2>
          </div>
        </div>

        {/* 5-CARD HORIZONTAL ACCORDION ROW WITH HOVER AUTOPLAY & SELECTIVE BLUR */}
        <div className="flex flex-row gap-2.5 sm:gap-3.5 w-full items-stretch h-[290px] sm:h-[330px] md:h-[360px] overflow-hidden">
          {CLIENT_STORIES.map((story, idx) => {
            const isActive = idx === activeStoryIndex;

            return (
              <div
                key={story.id}
                onMouseEnter={() => handleCardHover(idx)}
                onMouseLeave={cancelHover}
                onClick={() => handleCardClick(idx)}
                className={`relative rounded-[16px] sm:rounded-[20px] overflow-hidden transition-all duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] flex flex-col justify-between select-none ${
                  isActive
                    ? 'flex-[3.5] sm:flex-[3.8] min-w-[240px] sm:min-w-[340px] md:min-w-[420px] border border-white/20 shadow-[0_20px_60px_rgba(0,0,0,0.95)] cursor-default'
                    : 'flex-[1] min-w-[48px] sm:min-w-[65px] md:min-w-[80px] border border-white/10 hover:border-white/30 cursor-pointer group'
                }`}
              >
                {/* INLINE VIDEO PLAYER (PLAYS AUTOMATICALLY DIRECTLY INSIDE THE CARD ON HOVER) */}
                {isActive && isPlayingInline ? (
                  <div className="absolute inset-0 z-20 w-full h-full bg-black">
                    <iframe
                      src={`https://www.youtube.com/embed/${story.youtubeId}?autoplay=1&mute=1&enablejsapi=1&rel=0&modestbranding=1&controls=1`}
                      title={story.title}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      className="w-full h-full border-0"
                    />
                    {/* Return to Preview Button */}
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setIsPlayingInline(false);
                      }}
                      aria-label="Exit video"
                      className="absolute top-3 right-3 z-30 w-7 h-7 rounded-full bg-black/70 hover:bg-black text-white flex items-center justify-center transition-all cursor-pointer border border-white/20 shadow-md"
                      title="Return to preview"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ) : (
                  /* Background Image: Crisp for Active, Strongly Blurred for All Inactive */
                  <div className="absolute inset-0 z-0 overflow-hidden">
                    <img
                      src={isActive ? (story.wideImage || story.portraitImage) : story.portraitImage}
                      alt={story.name}
                      className={`w-full h-full object-cover object-center transition-all duration-700 ease-out ${
                        isActive 
                          ? 'blur-0 scale-100' 
                          : 'blur-[7px] sm:blur-[9px] scale-110 opacity-70 group-hover:opacity-90 group-hover:blur-[5px]'
                      }`}
                    />
                    {/* Vignette Overlay */}
                    <div 
                      className={`absolute inset-0 transition-opacity duration-500 ${
                        isActive 
                          ? 'bg-gradient-to-t from-black/90 via-black/30 to-black/60' 
                          : 'bg-gradient-to-t from-black/85 via-black/20 to-black/40'
                      }`} 
                    />
                  </div>
                )}

                {/* ========================================================
                    ACTIVE / EXPANDED PREVIEW VIEW
                    ======================================================== */}
                {isActive && !isPlayingInline && (
                  <>
                    {/* TOP-LEFT: Channel Badge & "Watch the Video" Pill */}
                    <div className="relative z-10 p-5 sm:p-6 flex flex-col items-start gap-3 animate-in fade-in duration-500">
                      {/* Logo + Channel Title */}
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-md border border-white/20 p-2 flex items-center justify-center shrink-0">
                          <img src="/logo/e-logoicon.webp" alt="Emperor" className="w-full h-full object-contain" />
                        </div>
                        <div>
                          <h4 className="text-sm sm:text-base font-bold text-white tracking-tight drop-shadow-md leading-snug">
                            {story.title}
                          </h4>
                          <p className="text-xs text-[#94A3B8] font-mono">
                            {story.company}
                          </p>
                        </div>
                      </div>

                      {/* "Watch the Video" Pill Button */}
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setIsPlayingInline(true);
                        }}
                        className="inline-flex items-center gap-2.5 px-4.5 py-2 sm:px-5 sm:py-2.5 rounded-full bg-black/40 hover:bg-black/60 backdrop-blur-md border border-white/25 text-white font-semibold text-xs sm:text-sm shadow-md hover:scale-105 active:scale-95 transition-all duration-200 cursor-pointer group/btn mt-1"
                      >
                        <Play className="w-3.5 h-3.5 fill-white text-white" />
                        <span>Watch the Video</span>
                      </button>
                    </div>

                    {/* CENTER: Clean Headline Text */}
                    <div className="relative z-10 px-6 sm:px-10 my-auto animate-in fade-in zoom-in-95 duration-500">
                      <h3 className="text-2xl sm:text-3xl lg:text-4xl font-black text-white tracking-tight max-w-sm drop-shadow-lg leading-tight">
                        {story.headline}
                      </h3>
                    </div>

                    {/* BOTTOM BAR: Quote & YouTube Link */}
                    <div className="relative z-10 p-5 sm:p-6 flex items-end justify-between gap-4 bg-gradient-to-t from-black/95 to-transparent animate-in fade-in duration-500">
                      <div className="max-w-md">
                        <p className="text-xs sm:text-sm text-slate-200 line-clamp-2 italic drop-shadow-md">
                          &ldquo;{story.quote}&rdquo;
                        </p>
                        <p className="text-xs font-bold text-white mt-1.5">
                          {story.name} <span className="text-[#94A3B8] font-normal">&bull; {story.role}</span>
                        </p>
                      </div>

                      <div className="flex items-center gap-2 text-white/80 shrink-0 font-bold text-xs uppercase tracking-wider">
                        <span className="text-red-500 text-lg">&bull;</span>
                        <span>YouTube</span>
                      </div>
                    </div>
                  </>
                )}

                {/* ========================================================
                    INACTIVE / COLLAPSED VIEW (BLURRED BACKGROUND + CRISP PLAY)
                    ======================================================== */}
                {!isActive && (
                  <>
                    <div className="relative z-10" />

                    {/* Center Circular Play Button */}
                    <div className="relative z-10 self-center my-auto transition-transform duration-300 group-hover:scale-115">
                      <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-full border border-white/80 bg-black/35 backdrop-blur-md text-white flex items-center justify-center pl-0.5 group-hover:bg-white group-hover:text-black transition-colors duration-300 shadow-lg">
                        <Play className="w-4 h-4 fill-current stroke-none" />
                      </div>
                    </div>

                    <div className="relative z-10 p-2 sm:p-3" />
                  </>
                )}
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
