'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

const INDUSTRIES_DATA = [
  {
    id: 'education',
    name: 'Education & eLearning',
    shortName: 'Education',
    p1: 'We engineer interactive learning management systems, virtual classroom portals, and adaptive testing engines that modernize digital education for global institutions.',
    p2: 'Our eLearning software solutions leverage student data analytics and AI to create intuitive, interactive, and personalized educational journeys.',
    href: '/industries/education',
    icon: (
      // Desktop monitor with graduation cap and students (matches Screenshot 1)
      <svg className="w-24 h-24 sm:w-28 sm:h-28" viewBox="0 0 80 80" fill="none">
        <defs>
          <linearGradient id="eduGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#C084FC" />
            <stop offset="50%" stopColor="#818CF8" />
            <stop offset="100%" stopColor="#38BDF8" />
          </linearGradient>
        </defs>
        <rect x="14" y="12" width="52" height="38" rx="6" stroke="url(#eduGrad)" strokeWidth="3" fill="none" />
        <path d="M40 20 L24 27 L40 34 L56 27 Z" stroke="url(#eduGrad)" strokeWidth="2.5" strokeLinejoin="round" fill="none" />
        <path d="M30 30 L30 36 C30 39 50 39 50 36 L50 30" stroke="url(#eduGrad)" strokeWidth="2" strokeLinecap="round" fill="none" />
        <line x1="53" y1="28" x2="53" y2="38" stroke="url(#eduGrad)" strokeWidth="2" strokeLinecap="round" />
        <circle cx="53" cy="39" r="1.5" fill="#38BDF8" />
        <line x1="40" y1="50" x2="40" y2="58" stroke="url(#eduGrad)" strokeWidth="3" />
        <line x1="30" y1="58" x2="50" y2="58" stroke="url(#eduGrad)" strokeWidth="3" strokeLinecap="round" />
        <circle cx="22" cy="63" r="3.5" stroke="url(#eduGrad)" strokeWidth="2" />
        <path d="M15 74 C15 69 29 69 29 74" stroke="url(#eduGrad)" strokeWidth="2" strokeLinecap="round" />
        <circle cx="40" cy="63" r="3.5" stroke="url(#eduGrad)" strokeWidth="2" />
        <path d="M33 74 C33 69 47 69 47 74" stroke="url(#eduGrad)" strokeWidth="2" strokeLinecap="round" />
        <circle cx="58" cy="63" r="3.5" stroke="url(#eduGrad)" strokeWidth="2" />
        <path d="M51 74 C51 69 65 69 65 74" stroke="url(#eduGrad)" strokeWidth="2" strokeLinecap="round" />
      </svg>
    )
  },
  {
    id: 'fintech',
    name: 'Fintech, Banking, Financial Services',
    shortName: 'Fintech & Banking',
    p1: 'As a leading fintech software development company, we help financial institutions deliver winning experiences using advanced technology, data analytics, and talent.',
    p2: 'Our fintech software solutions maximize market efficiency and align them with industry standards and regulations.',
    href: '/industries/fintech',
    icon: (
      // Browser window with pie chart and bar chart (matches Screenshot 1)
      <svg className="w-24 h-24 sm:w-28 sm:h-28" viewBox="0 0 80 80" fill="none">
        <defs>
          <linearGradient id="fintechGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#C084FC" />
            <stop offset="50%" stopColor="#818CF8" />
            <stop offset="100%" stopColor="#38BDF8" />
          </linearGradient>
        </defs>
        <rect x="10" y="14" width="60" height="52" rx="7" stroke="url(#fintechGrad)" strokeWidth="3" fill="none" />
        <line x1="10" y1="26" x2="70" y2="26" stroke="url(#fintechGrad)" strokeWidth="2.5" />
        <circle cx="17" cy="20" r="1.5" fill="#C084FC" />
        <circle cx="23" cy="20" r="1.5" fill="#818CF8" />
        <circle cx="29" cy="20" r="1.5" fill="#38BDF8" />
        <path d="M26 36 A 12 12 0 1 0 38 48 L26 48 Z" stroke="url(#fintechGrad)" strokeWidth="2.5" strokeLinejoin="round" fill="none" />
        <path d="M30 34 A 12 12 0 0 1 42 46 L30 46 Z" stroke="url(#fintechGrad)" strokeWidth="2" strokeLinejoin="round" fill="none" />
        <line x1="49" y1="60" x2="49" y2="44" stroke="url(#fintechGrad)" strokeWidth="4" strokeLinecap="round" />
        <line x1="56" y1="60" x2="56" y2="36" stroke="url(#fintechGrad)" strokeWidth="4" strokeLinecap="round" />
        <line x1="63" y1="60" x2="63" y2="48" stroke="url(#fintechGrad)" strokeWidth="4" strokeLinecap="round" />
      </svg>
    )
  },
  {
    id: 'healthcare',
    name: 'Pharma, Healthcare & Life Sciences',
    shortName: 'Healthcare & Pharma',
    p1: 'Empowering healthcare providers and pharmaceutical enterprises with HIPAA-compliant telemedicine, clinical trial platforms, and predictive medical diagnostics.',
    p2: 'Our HL7 FHIR interoperable healthcare solutions ensure encrypted patient records, seamless practitioner collaboration, and strict regulatory adherence.',
    href: '/industries/healthcare',
    icon: (
      // Hospital building with cross (matches Screenshot 1)
      <svg className="w-24 h-24 sm:w-28 sm:h-28" viewBox="0 0 80 80" fill="none">
        <defs>
          <linearGradient id="healthGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#C084FC" />
            <stop offset="50%" stopColor="#818CF8" />
            <stop offset="100%" stopColor="#38BDF8" />
          </linearGradient>
        </defs>
        <path d="M28 70 L28 22 L40 14 L52 22 L52 70 Z" stroke="url(#healthGrad)" strokeWidth="3" strokeLinejoin="round" fill="none" />
        <path d="M12 70 L12 36 L28 36" stroke="url(#healthGrad)" strokeWidth="2.5" fill="none" />
        <path d="M68 70 L68 36 L52 36" stroke="url(#healthGrad)" strokeWidth="2.5" fill="none" />
        <rect x="37" y="26" width="6" height="14" rx="1.5" stroke="url(#healthGrad)" strokeWidth="2" fill="none" />
        <rect x="33" y="30" width="14" height="6" rx="1.5" stroke="url(#healthGrad)" strokeWidth="2" fill="none" />
        <rect x="35" y="46" width="10" height="8" rx="1.5" stroke="url(#healthGrad)" strokeWidth="2" />
        <path d="M36 70 L36 60 L44 60 L44 70" stroke="url(#healthGrad)" strokeWidth="2.5" />
        <rect x="17" y="44" width="6" height="6" stroke="url(#healthGrad)" strokeWidth="1.8" />
        <rect x="17" y="56" width="6" height="6" stroke="url(#healthGrad)" strokeWidth="1.8" />
        <rect x="57" y="44" width="6" height="6" stroke="url(#healthGrad)" strokeWidth="1.8" />
        <rect x="57" y="56" width="6" height="6" stroke="url(#healthGrad)" strokeWidth="1.8" />
      </svg>
    )
  },
  {
    id: 'media',
    name: 'Media & Entertainment',
    shortName: 'Media & Entertainment',
    p1: 'We engineer high-concurrency video streaming engines, OTT distribution platforms, and interactive digital media experiences that engage global audiences.',
    p2: 'Our media solutions integrate DRM content security, adaptive bitrate transcoding, and real-time personalized recommendation pipelines.',
    href: '/industries/media',
    icon: (
      // Retro TV with antenna, person on screen, and 3 control buttons (exact match to latest screenshot)
      <svg className="w-24 h-24 sm:w-28 sm:h-28" viewBox="0 0 80 80" fill="none">
        <defs>
          <linearGradient id="mediaGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#C084FC" />
            <stop offset="50%" stopColor="#818CF8" />
            <stop offset="100%" stopColor="#38BDF8" />
          </linearGradient>
        </defs>
        {/* Antenna wires with circular loops */}
        <line x1="33" y1="23" x2="25" y2="13" stroke="url(#mediaGrad)" strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="23" cy="11" r="2.5" stroke="url(#mediaGrad)" strokeWidth="2" />
        <line x1="47" y1="23" x2="55" y2="13" stroke="url(#mediaGrad)" strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="57" cy="11" r="2.5" stroke="url(#mediaGrad)" strokeWidth="2" />
        {/* Outer TV Housing */}
        <rect x="12" y="23" width="56" height="42" rx="8" stroke="url(#mediaGrad)" strokeWidth="3" fill="none" />
        {/* Inner Screen */}
        <rect x="18" y="29" width="36" height="30" rx="5" stroke="url(#mediaGrad)" strokeWidth="2" fill="none" />
        {/* Person inside screen */}
        <circle cx="36" cy="39" r="4" stroke="url(#mediaGrad)" strokeWidth="2" />
        <path d="M28 53 C28 47 44 47 44 53" stroke="url(#mediaGrad)" strokeWidth="2" strokeLinecap="round" />
        {/* 3 Control Knobs on Right Panel */}
        <circle cx="60" cy="34" r="2" fill="#C084FC" />
        <circle cx="60" cy="42" r="2" fill="#818CF8" />
        <circle cx="60" cy="50" r="2" fill="#38BDF8" />
        {/* TV Feet */}
        <line x1="22" y1="65" x2="18" y2="70" stroke="url(#mediaGrad)" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="58" y1="65" x2="62" y2="70" stroke="url(#mediaGrad)" strokeWidth="2.5" strokeLinecap="round" />
      </svg>
    )
  },
  {
    id: 'construction',
    name: 'Construction & Real Estate',
    shortName: 'Construction & Real Estate',
    p1: 'Transforming real estate and construction management with BIM modeling workflows, interactive 3D virtual site walkthroughs, and automated contractor scheduling.',
    p2: 'We build intuitive property intelligence platforms, digital smart contracts, and unified commercial property management portals.',
    href: '/industries/real-estate',
    icon: (
      // Two 3D isometric buildings side-by-side with windows (exact match to latest screenshot)
      <svg className="w-24 h-24 sm:w-28 sm:h-28" viewBox="0 0 80 80" fill="none">
        <defs>
          <linearGradient id="constGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#C084FC" />
            <stop offset="50%" stopColor="#818CF8" />
            <stop offset="100%" stopColor="#38BDF8" />
          </linearGradient>
        </defs>
        {/* Left Building (Isometric) */}
        <path d="M26 18 L38 24 L26 30 L14 24 Z" stroke="url(#constGrad)" strokeWidth="2.5" strokeLinejoin="round" fill="none" />
        <path d="M14 24 L14 62 L26 68 L26 30" stroke="url(#constGrad)" strokeWidth="2.5" strokeLinejoin="round" fill="none" />
        <path d="M38 24 L38 62 L26 68" stroke="url(#constGrad)" strokeWidth="2.5" strokeLinejoin="round" fill="none" />
        {/* Windows Left Wall */}
        <rect x="17" y="34" width="3" height="4" stroke="url(#constGrad)" strokeWidth="1.5" />
        <rect x="22" y="36" width="3" height="4" stroke="url(#constGrad)" strokeWidth="1.5" />
        <rect x="17" y="44" width="3" height="4" stroke="url(#constGrad)" strokeWidth="1.5" />
        <rect x="22" y="46" width="3" height="4" stroke="url(#constGrad)" strokeWidth="1.5" />
        <rect x="17" y="54" width="3" height="4" stroke="url(#constGrad)" strokeWidth="1.5" />
        <rect x="22" y="56" width="3" height="4" stroke="url(#constGrad)" strokeWidth="1.5" />

        {/* Right Building (Isometric, Taller) */}
        <path d="M52 20 L64 26 L52 32 L40 26 Z" stroke="url(#constGrad)" strokeWidth="2.5" strokeLinejoin="round" fill="none" />
        <path d="M40 26 L40 64 L52 70 L52 32" stroke="url(#constGrad)" strokeWidth="2.5" strokeLinejoin="round" fill="none" />
        <path d="M64 26 L64 64 L52 70" stroke="url(#constGrad)" strokeWidth="2.5" strokeLinejoin="round" fill="none" />
        {/* Windows Right Building */}
        <rect x="43" y="36" width="3" height="4" stroke="url(#constGrad)" strokeWidth="1.5" />
        <rect x="48" y="38" width="3" height="4" stroke="url(#constGrad)" strokeWidth="1.5" />
        <rect x="56" y="38" width="3" height="4" stroke="url(#constGrad)" strokeWidth="1.5" />
        <rect x="43" y="46" width="3" height="4" stroke="url(#constGrad)" strokeWidth="1.5" />
        <rect x="48" y="48" width="3" height="4" stroke="url(#constGrad)" strokeWidth="1.5" />
        <rect x="56" y="48" width="3" height="4" stroke="url(#constGrad)" strokeWidth="1.5" />
        <rect x="43" y="56" width="3" height="4" stroke="url(#constGrad)" strokeWidth="1.5" />
        <rect x="48" y="58" width="3" height="4" stroke="url(#constGrad)" strokeWidth="1.5" />
        <rect x="56" y="58" width="3" height="4" stroke="url(#constGrad)" strokeWidth="1.5" />
      </svg>
    )
  },
  {
    id: 'saas',
    name: 'SaaS & Digital Platforms',
    shortName: 'SaaS Platforms',
    p1: 'Engineering multi-tenant distributed cloud runtimes, high-throughput microservices, and AI workflow automation platforms built for 99.99% uptime.',
    p2: 'Our scalable digital architectures feature automated CI/CD deployments, SOC-2 compliance, and enterprise-grade multi-region resilience.',
    href: '/industries/saas',
    icon: (
      // Monitor with Gear and code lines on screen (exact match to latest screenshot)
      <svg className="w-24 h-24 sm:w-28 sm:h-28" viewBox="0 0 80 80" fill="none">
        <defs>
          <linearGradient id="saasPlatformGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#C084FC" />
            <stop offset="50%" stopColor="#818CF8" />
            <stop offset="100%" stopColor="#38BDF8" />
          </linearGradient>
        </defs>
        <rect x="12" y="14" width="56" height="40" rx="7" stroke="url(#saasPlatformGrad)" strokeWidth="3" fill="none" />
        <line x1="40" y1="54" x2="40" y2="64" stroke="url(#saasPlatformGrad)" strokeWidth="3" />
        <path d="M28 66 L52 66" stroke="url(#saasPlatformGrad)" strokeWidth="3" strokeLinecap="round" />
        {/* Gear on left */}
        <circle cx="30" cy="34" r="5" stroke="url(#saasPlatformGrad)" strokeWidth="2.5" />
        <path d="M30 25 L30 27 M30 41 L30 43 M21 34 L23 34 M37 34 L39 34 M24 28 L25.5 29.5 M34.5 38.5 L36 40 M24 40 L25.5 38.5 M34.5 29.5 L36 28" stroke="url(#saasPlatformGrad)" strokeWidth="2.5" strokeLinecap="round" />
        {/* Code / Text lines on right */}
        <rect x="44" y="28" width="16" height="4" rx="2" fill="url(#saasPlatformGrad)" />
        <rect x="44" y="36" width="10" height="4" rx="2" fill="url(#saasPlatformGrad)" />
      </svg>
    )
  },
  {
    id: 'retail',
    name: 'Retail, Consumer Goods & eCommerce',
    shortName: 'Retail & eCommerce',
    p1: 'Connecting physical storefronts, automated warehouses, and high-conversion headless e-commerce touchpoints into one unified customer engagement ecosystem.',
    p2: 'Our enterprise retail solutions deliver real-time inventory synchronization, sub-second checkout pipelines, and AI recommendation engines.',
    href: '/industries/retail',
    icon: (
      // Shopping Bag with Digital Chip Card
      <svg className="w-24 h-24 sm:w-28 sm:h-28" viewBox="0 0 80 80" fill="none">
        <defs>
          <linearGradient id="retailGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#C084FC" />
            <stop offset="50%" stopColor="#818CF8" />
            <stop offset="100%" stopColor="#38BDF8" />
          </linearGradient>
        </defs>
        <path d="M22 28 L58 28 L54 68 L26 68 Z" stroke="url(#retailGrad)" strokeWidth="3" strokeLinejoin="round" fill="none" />
        <path d="M32 28 C32 18 48 18 48 28" stroke="url(#retailGrad)" strokeWidth="3" strokeLinecap="round" />
        <rect x="30" y="38" width="20" height="14" rx="2" stroke="url(#retailGrad)" strokeWidth="2" />
        <line x1="30" y1="44" x2="50" y2="44" stroke="url(#retailGrad)" strokeWidth="2" />
        <circle cx="36" cy="48" r="1.5" fill="#38BDF8" />
      </svg>
    )
  },
  {
    id: 'logistics',
    name: 'Logistics, Fleet & Supply Chain',
    shortName: 'Logistics & Supply Chain',
    p1: 'Automating fleet route planning, IoT cold-chain telemetry, autonomous sorting dispatch, and last-mile mobile delivery portals.',
    p2: 'Our logistics software optimizes dispatch intervals, minimizes transit operational overhead, and ensures complete delivery traceability.',
    href: '/industries/logistics',
    icon: (
      // Freight Truck with GPS Radar
      <svg className="w-24 h-24 sm:w-28 sm:h-28" viewBox="0 0 80 80" fill="none">
        <defs>
          <linearGradient id="logGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#C084FC" />
            <stop offset="50%" stopColor="#818CF8" />
            <stop offset="100%" stopColor="#38BDF8" />
          </linearGradient>
        </defs>
        <path d="M12 26 L48 26 L48 58 L12 58 Z" stroke="url(#logGrad)" strokeWidth="3" fill="none" />
        <path d="M48 38 L62 38 L68 48 L68 58 L48 58" stroke="url(#logGrad)" strokeWidth="3" fill="none" />
        <circle cx="24" cy="62" r="5" stroke="url(#logGrad)" strokeWidth="3" />
        <circle cx="58" cy="62" r="5" stroke="url(#logGrad)" strokeWidth="3" />
        <path d="M26 18 C34 14 42 14 50 18" stroke="url(#logGrad)" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M32 22 C36 20 40 20 44 22" stroke="url(#logGrad)" strokeWidth="2" strokeLinecap="round" />
      </svg>
    )
  }
];

export default function IndustriesSection() {
  const [isPaused, setIsPaused] = useState(false);
  const totalCards = INDUSTRIES_DATA.length;
  // Duplicate array for endless seamless continuous smooth scroll loop
  const marqueeCards = [...INDUSTRIES_DATA, ...INDUSTRIES_DATA];

  return (
    <section 
      id="industries" 
      className="relative py-24 sm:py-32 px-4 sm:px-6 lg:px-16 bg-[#06070A] text-white border-t border-[rgba(200,205,212,0.08)] overflow-hidden"
    >
      {/* Subtle Ambient Atmosphere */}
      <div className="absolute top-1/4 -right-20 w-[500px] h-[500px] bg-[#7C66DC]/5 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-10 -left-20 w-[500px] h-[500px] bg-[#3B90B2]/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto">
        
        {/* EDITORIAL SPLIT HEADER - EXACT MATCH TO USER SCREENSHOT 1 */}
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 sm:gap-12 mb-14 sm:mb-20">
          {/* Left Eyebrow Label matching Screenshot 1 */}
          <div className="font-mono text-sm sm:text-base text-white/90 shrink-0 font-normal leading-snug tracking-normal">
            <div>Industries We</div>
            <div>Serve</div>
          </div>

          {/* Right Display Headline matching Screenshot 1 */}
          <div className="max-w-3xl">
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-[46px] font-bold text-white tracking-tight leading-[1.18]">
              <span>Powering growth across industries with</span><br className="hidden sm:inline" />
              <span> innovative solutions</span>
            </h2>
          </div>
        </div>

        {/* CONTINUOUS SMOOTH SCROLL MARQUEE VIEWPORT (PAUSES ON HOVER) */}
        <div className="relative overflow-hidden py-4 -mx-4 px-4 sm:-mx-6 sm:px-6 lg:-mx-16 lg:px-16">
          {/* Edge Gradient Fade Masks */}
          <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-16 sm:w-28 bg-gradient-to-r from-[#06070A] via-[#06070A]/80 to-transparent z-20" />
          <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-16 sm:w-28 bg-gradient-to-l from-[#06070A] via-[#06070A]/80 to-transparent z-20" />

          {/* Infinite Smooth Scroll Marquee Track (Stops on Card Hover) */}
          <div 
            className="animate-industries-marquee flex gap-6 sm:gap-7"
            style={{ animationPlayState: isPaused ? 'paused' : 'running' }}
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            {marqueeCards.map((ind, idx) => (
              <div
                key={`${ind.id}-${idx}`}
                onMouseEnter={() => setIsPaused(true)}
                onMouseLeave={() => setIsPaused(false)}
                className="w-[82vw] sm:w-[340px] lg:w-[360px] h-[330px] sm:h-[350px] shrink-0 rounded-2xl sm:rounded-3xl p-7 sm:p-8 relative overflow-hidden group cursor-pointer transition-all duration-300 bg-gradient-to-b from-[#13161F] via-[#0E1017] to-[#0A0B0E] border border-white/10 hover:border-white/30 shadow-xl hover:shadow-[0_0_35px_rgba(200,205,212,0.15)] flex flex-col justify-between"
              >
                {/* ========================================================
                    SHINE CARD EFFECTS:
                    1. Top border specular light highlight
                    2. Ambient top spotlight
                    3. Diagonal metallic light beam shine sweep on hover
                    ======================================================== */}
                <div className="absolute inset-x-0 top-0 h-[1.5px] bg-gradient-to-r from-transparent via-white/45 to-transparent pointer-events-none z-20" />
                <div className="absolute -top-14 left-1/2 -translate-x-1/2 w-48 h-24 bg-gradient-to-b from-white/15 to-transparent rounded-full blur-xl pointer-events-none opacity-40 group-hover:opacity-100 transition-opacity duration-700 z-10" />
                <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out bg-gradient-to-r from-transparent via-white/[0.14] to-transparent -skew-x-12 pointer-events-none z-30" />

                {/* ========================================================
                    FRONT FACE: CLEAN CENTERED ICON & TITLE (NO NUMBERS)
                    ======================================================== */}
                <div className="flex flex-col justify-between h-full py-1 transition-transform duration-700 ease-out group-hover:-translate-y-2 relative z-10">
                  <div className="my-auto py-2 flex items-center justify-center">
                    <div className="group-hover:scale-105 transition-transform duration-700 drop-shadow-[0_0_22px_rgba(129,140,248,0.3)]">
                      {ind.icon}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-white/[0.08] min-h-[58px] flex items-center justify-center">
                    <h3 className="text-lg sm:text-xl font-bold text-white tracking-tight text-center leading-snug">
                      {ind.name}
                    </h3>
                  </div>
                </div>

                {/* ========================================================
                    BACK FACE: CURTAIN REVEAL (DOWN TO UP, SMOOTH & CINEMATIC)
                    ======================================================== */}
                <div className="absolute inset-0 p-7 sm:p-8 rounded-2xl sm:rounded-3xl bg-gradient-to-br from-[#7C66DC] via-[#5B78E5] to-[#3B90B2] text-white flex flex-col justify-between shadow-2xl translate-y-full group-hover:translate-y-0 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] z-40 will-change-transform">
                  <div className="transform translate-y-3 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-700 delay-100">
                    <p className="text-xs sm:text-[13.5px] text-white/95 font-medium leading-relaxed mb-3.5 font-normal">
                      {ind.p1}
                    </p>
                    <p className="text-xs sm:text-[13.5px] text-white/95 font-medium leading-relaxed font-normal">
                      {ind.p2}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-white/20 transform translate-y-3 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-700 delay-200">
                    <Link
                      href={ind.href}
                      className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-white hover:text-white/80 transition-colors uppercase tracking-wider font-mono"
                    >
                      <span>Explore {ind.shortName}</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
