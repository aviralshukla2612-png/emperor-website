'use client';

import React from 'react';
import { ShieldCheck } from 'lucide-react';

// =========================================================================
// HIGH-FIDELITY FULL-COLOR CLIENT BRAND LOGOS
// =========================================================================

// 1. Osia HYPERMART Logo (Full Brand Colors: Blue, Amber, Red)
const OsiaHypermartLogo = () => (
  <svg className="h-8 sm:h-9 w-auto object-contain select-none" viewBox="0 0 160 48" fill="none">
    <text x="5" y="30" fontFamily="system-ui, -apple-system, sans-serif" fontWeight="800" fontSize="30" fill="#1e70b8" letterSpacing="-1">
      osia
    </text>
    <path d="M78 12 H98 L94 28 H82 Z" fill="#f59e0b" />
    <path d="M98 12 L102 7 M98 12 L98 8 H104" stroke="#f59e0b" strokeWidth="2.5" strokeLinecap="round" />
    <circle cx="84" cy="33" r="2.5" fill="#1e70b8" />
    <circle cx="92" cy="33" r="2.5" fill="#1e70b8" />
    <text x="7" y="42" fontFamily="system-ui, -apple-system, sans-serif" fontWeight="800" fontSize="9" fill="#dc2626" letterSpacing="0.8">
      HYPERMART
    </text>
    <circle cx="85" cy="40" r="1.5" fill="#1e70b8" />
    <circle cx="91" cy="40" r="1.5" fill="#1e70b8" />
  </svg>
);

// 2. Roofing Megastore Logo (Vibrant Green & Slate)
const RoofingMegastoreLogo = () => (
  <svg className="h-8 sm:h-9 w-auto object-contain select-none" viewBox="0 0 180 48" fill="none">
    <path d="M12 28 L24 14 L36 28" stroke="#64748b" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    <path d="M16 28 L26 14 L42 4" stroke="#22c55e" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    <path d="M24 32 H36 V28" stroke="#64748b" strokeWidth="2.5" strokeLinecap="round" />
    <text x="48" y="22" fontFamily="system-ui, -apple-system, sans-serif" fontWeight="900" fontSize="13" fill="#22c55e" letterSpacing="0.5">
      ROOFING
    </text>
    <text x="48" y="34" fontFamily="system-ui, -apple-system, sans-serif" fontWeight="700" fontSize="9.5" fill="#94a3b8" letterSpacing="0.5">
      MEGASTORE
    </text>
  </svg>
);

// 3. Shishar Logo (Vibrant Royal Blue Script)
const ShisharLogo = () => (
  <svg className="h-8 sm:h-9 w-auto object-contain select-none" viewBox="0 0 160 48" fill="none">
    <text 
      x="8" 
      y="33" 
      fontFamily="Georgia, 'Times New Roman', serif" 
      fontStyle="italic"
      fontWeight="bold" 
      fontSize="27" 
      fill="#3b82f6"
      letterSpacing="0.5"
    >
      Shishar
    </text>
    <path d="M8 35 Q 40 40, 75 37 T 115 35" stroke="#3b82f6" strokeWidth="1.6" fill="none" opacity="0.8" />
  </svg>
);

// 4. ShowScanner Logo (Crisp Slate & Electric Cyan)
const ShowScannerLogo = () => (
  <svg className="h-7 sm:h-8 w-auto object-contain select-none" viewBox="0 0 180 44" fill="none">
    <text x="5" y="29" fontFamily="system-ui, -apple-system, sans-serif" fontWeight="800" fontSize="20" fill="#cbd5e1" letterSpacing="-0.5">
      SHOW
    </text>
    <text x="68" y="29" fontFamily="system-ui, -apple-system, sans-serif" fontWeight="800" fontSize="20" fill="#0ea5e9" letterSpacing="-0.5">
      SCANNER
    </text>
    <path d="M152 14 H164 V18" stroke="#0ea5e9" strokeWidth="2" fill="none" />
    <path d="M152 32 H164 V28" stroke="#0ea5e9" strokeWidth="2" fill="none" />
    <path d="M148 23 H162" stroke="#0ea5e9" strokeWidth="1.5" strokeDasharray="2 1" />
  </svg>
);

// 5. Silver One Recruitment Logo (3D Gradient Cyan Orb & Silver Text)
const SilverOneLogo = () => (
  <svg className="h-8 sm:h-9 w-auto object-contain select-none" viewBox="0 0 190 48" fill="none">
    <defs>
      <linearGradient id="silverSphereColor" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#38bdf8" />
        <stop offset="60%" stopColor="#0284c7" />
        <stop offset="100%" stopColor="#0369a1" />
      </linearGradient>
    </defs>
    <circle cx="20" cy="24" r="12" fill="url(#silverSphereColor)" />
    <path d="M13 19 Q 20 14, 27 19 Q 20 28, 13 19 Z" fill="#ffffff" fillOpacity="0.5" />
    <path d="M11 25 C 11 25, 20 31, 29 25" stroke="#ffffff" strokeWidth="1.5" fill="none" />
    <text x="38" y="23" fontFamily="system-ui, -apple-system, sans-serif" fontWeight="800" fontSize="16" fill="#f8fafc" letterSpacing="-0.5">
      Silver One
    </text>
    <text x="39" y="35" fontFamily="system-ui, -apple-system, sans-serif" fontWeight="700" fontSize="8.5" fill="#94a3b8" letterSpacing="1.2">
      RECRUITMENT
    </text>
  </svg>
);

// 6. Apex Capital (Emerald & White)
const ApexCapitalLogo = () => (
  <svg className="h-7 sm:h-8 w-auto object-contain select-none" viewBox="0 0 170 44" fill="none">
    <path d="M15 32 L25 10 L35 32 L28 32 L25 24 L22 32 Z" fill="#10b981" />
    <text x="42" y="27" fontFamily="system-ui, -apple-system, sans-serif" fontWeight="800" fontSize="16" fill="#f8fafc" letterSpacing="1.5">
      APEX CAPITAL
    </text>
  </svg>
);

// 7. NovaTech (Violet & White)
const NovaTechLogo = () => (
  <svg className="h-7 sm:h-8 w-auto object-contain select-none" viewBox="0 0 160 44" fill="none">
    <circle cx="20" cy="22" r="10" stroke="#a855f7" strokeWidth="2.8" fill="none" />
    <path d="M16 22 L24 22 M20 18 L20 26" stroke="#a855f7" strokeWidth="2.8" strokeLinecap="round" />
    <text x="38" y="27" fontFamily="system-ui, -apple-system, sans-serif" fontWeight="800" fontSize="16" fill="#f8fafc" letterSpacing="1">
      NOVATECH
    </text>
  </svg>
);

// 8. Global Commerce (Electric Blue & White)
const GlobalCommerceLogo = () => (
  <svg className="h-7 sm:h-8 w-auto object-contain select-none" viewBox="0 0 180 44" fill="none">
    <circle cx="20" cy="22" r="11" stroke="#3b82f6" strokeWidth="2" fill="none" opacity="0.8" />
    <ellipse cx="20" cy="22" rx="5" ry="11" stroke="#3b82f6" strokeWidth="1.8" fill="none" />
    <line x1="9" y1="22" x2="31" y2="22" stroke="#3b82f6" strokeWidth="1.8" />
    <text x="38" y="27" fontFamily="system-ui, -apple-system, sans-serif" fontWeight="800" fontSize="15" fill="#f8fafc" letterSpacing="0.8">
      GLOBAL COMMERCE
    </text>
  </svg>
);

const CLIENT_LOGOS = [
  { id: 'osia', component: OsiaHypermartLogo, name: 'Osia Hypermart' },
  { id: 'roofing', component: RoofingMegastoreLogo, name: 'Roofing Megastore' },
  { id: 'shishar', component: ShisharLogo, name: 'Shishar' },
  { id: 'showscanner', component: ShowScannerLogo, name: 'ShowScanner' },
  { id: 'silverone', component: SilverOneLogo, name: 'Silver One Recruitment' },
  { id: 'apex', component: ApexCapitalLogo, name: 'Apex Capital' },
  { id: 'novatech', component: NovaTechLogo, name: 'NovaTech' },
  { id: 'global', component: GlobalCommerceLogo, name: 'Global Commerce' }
];

export default function ClientsSection() {
  // Duplicate array 2x for seamless continuous infinite rotation from 0% to -50%
  const loopLogos = [...CLIENT_LOGOS, ...CLIENT_LOGOS];

  return (
    <section className="relative py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-[#090A0D] border-t border-[rgba(200,205,212,0.1)] overflow-hidden">
      
      {/* Subtle ambient lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[250px] bg-gradient-to-r from-[rgba(200,205,212,0.04)] via-transparent to-transparent blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto">
        
        {/* EDITORIAL HEADER */}
        <div className="flex flex-col md:flex-row md:items-baseline justify-between gap-6 mb-8 sm:mb-10">
          <div>
            <div className="font-mono text-xs sm:text-sm uppercase tracking-widest text-[#94A3B8] font-medium mb-2">
              CLIENT NETWORK
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold tracking-tight text-white leading-tight">
              <span>Trusted by Industry Leaders </span>
              <span className="font-semibold text-gradient-silver">&amp; Innovators</span>
              <span className="text-[#C8CDD4]">.</span>
            </h2>
          </div>

          <div className="flex items-center gap-2 font-mono text-xs text-[#94A3B8] tracking-wider uppercase shrink-0">
            <ShieldCheck className="w-4 h-4 text-[#C8CDD4]" />
            <span>120+ Global Deployments &bull; Enterprise Scale</span>
          </div>
        </div>

        {/* LUXURY CAROUSEL FRAME */}
        <div className="relative w-full rounded-2xl border border-[rgba(200,205,212,0.12)] bg-[#111318]/80 backdrop-blur-xl shadow-[0_15px_50px_rgba(0,0,0,0.8)] overflow-hidden">
          
          {/* Edge fade overlays for dark infinite carousel appearance */}
          <div className="absolute left-0 top-0 bottom-0 w-16 sm:w-28 bg-gradient-to-r from-[#111318] via-[#111318]/90 to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-16 sm:w-28 bg-gradient-to-l from-[#111318] via-[#111318]/90 to-transparent z-10 pointer-events-none" />

          {/* Continuous Loop Marquee Track */}
          <div className="flex items-center overflow-hidden py-3 sm:py-4">
            <div className="animate-client-marquee flex items-center">
              {loopLogos.map((client, idx) => {
                const LogoComponent = client.component;
                return (
                  <div
                    key={`${client.id}-${idx}`}
                    className="flex items-center justify-center min-w-[210px] sm:min-w-[250px] lg:min-w-[270px] h-20 sm:h-22 px-7 border-r border-white/[0.07] hover:bg-white/[0.04] transition-all duration-300 select-none group cursor-pointer"
                  >
                    <div className="filter brightness-105 contrast-105 group-hover:scale-110 transition-transform duration-300">
                      <LogoComponent />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
