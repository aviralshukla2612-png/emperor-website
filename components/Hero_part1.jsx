'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import AnimatedButton from './ui/AnimatedButton';
import { 
  Sparkles, 
  Cloud, 
  Code2, 
  Settings2, 
  FolderGit2, 
  Users2, 
  Binary, 
  Building
} from 'lucide-react';

// Custom High-Fidelity Brand Logos for AI Tools
const LovableIcon = () => (
  <svg className="w-4 h-4 sm:w-4.5 sm:h-4.5 shrink-0 transition-transform duration-300 group-hover:scale-110" viewBox="0 0 24 24" fill="none">
    <defs>
      <linearGradient id="lovableGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#ff5722" />
        <stop offset="45%" stopColor="#f43f5e" />
        <stop offset="100%" stopColor="#8b5cf6" />
      </linearGradient>
    </defs>
    <path
      d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
      fill="url(#lovableGrad)"
    />
  </svg>
);

const CursorIcon = () => (
  <svg className="w-4 h-4 sm:w-4.5 sm:h-4.5 shrink-0 transition-transform duration-300 group-hover:scale-110" viewBox="0 0 24 24" fill="none">
    <polygon points="12,2 22,8.5 22,17.5 12,24 2,17.5 2,8.5" fill="#1e293b" />
    <polygon points="12,2 22,8.5 12,14 2,8.5" fill="#64748b" />
    <polygon points="2,8.5 12,14 12,24 2,17.5" fill="#475569" />
    <polygon points="22,8.5 12,14 12,24 22,17.5" fill="#0f172a" />
    <polygon points="12,7 18,10.5 12,14 6,10.5" fill="#ffffff" fillOpacity="0.9" />
  </svg>
);

const ClaudeIcon = () => (
  <svg className="w-4 h-4 sm:w-4.5 sm:h-4.5 shrink-0 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-45" viewBox="0 0 24 24" fill="none">
    <path
      d="M12 2v20M2 12h20M4.93 4.93l14.14 14.14M4.93 19.07L19.07 4.93M1.5 7.5l21 9M1.5 16.5l21-9M7.5 1.5l9 21M16.5 1.5l-9 21"
      stroke="#c2410c"
      strokeWidth="2.5"
      strokeLinecap="round"
    />
  </svg>
);

const GeminiIcon = () => (
  <svg className="w-4 h-4 sm:w-4.5 sm:h-4.5 shrink-0 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-12" viewBox="0 0 24 24" fill="none">
    <defs>
      <linearGradient id="geminiGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#4285f4" />
        <stop offset="35%" stopColor="#9b72cb" />
        <stop offset="70%" stopColor="#d96570" />
        <stop offset="100%" stopColor="#10b981" />
      </linearGradient>
    </defs>
    <path
      d="M12 0C12 6.627 6.627 12 0 12c6.627 0 12 5.373 12 12 0-6.627 5.373-12 12-12-6.627 0-12-5.373-12-12z"
      fill="url(#geminiGrad)"
    />
  </svg>
);

const AI_TOOL_PILLS = [
  {
    id: 'lovable',
    label: 'Lovable',
    icon: LovableIcon,
    borderColor: 'border-[#f43f5e]/40 hover:border-[#f43f5e]',
    hoverShadow: 'hover:shadow-[0_0_24px_rgba(244,63,94,0.45),0_8px_18px_rgba(244,63,94,0.15)]',
  },
  {
    id: 'cursor',
    label: 'Cursor AI',
    icon: CursorIcon,
    borderColor: 'border-slate-300 hover:border-slate-900',
    hoverShadow: 'hover:shadow-[0_0_22px_rgba(15,23,42,0.35),0_8px_18px_rgba(0,0,0,0.15)]',
  },
  {
    id: 'claude',
    label: 'Claude AI',
    icon: ClaudeIcon,
    borderColor: 'border-[#c2410c]/40 hover:border-[#c2410c]',
    hoverShadow: 'hover:shadow-[0_0_24px_rgba(194,65,12,0.45),0_8px_18px_rgba(194,65,12,0.15)]',
  },
  {
    id: 'gemini',
    label: 'Gemini AI',
    icon: GeminiIcon,
    borderColor: 'border-[#3b82f6]/40 hover:border-[#3b82f6]',
    hoverShadow: 'hover:shadow-[0_0_24px_rgba(59,130,246,0.45),0_8px_18px_rgba(59,130,246,0.15)]',
  },
];

const STAT_CARDS = [
  {
    id: 'projects',
    label: 'Projects Delivered',
    value: '100+',
    icon: FolderGit2,
  },
  {
    id: 'clients',
    label: 'Happy Clients',
    value: '100+',
    icon: Users2,
  },
  {
    id: 'technologies',
    label: 'Technologies',
    value: '20+',
    icon: Binary,
  },
  {
    id: 'industries',
    label: 'Industries',
    value: '10+',
    icon: Building,
  },
];

export default function Hero() {

  return (
    <section className="relative min-h-[92vh] flex flex-col justify-between pt-8 sm:pt-12 pb-12 sm:pb-16 px-4 sm:px-6 lg:px-8 overflow-hidden bg-[#fcfdfe]">
      {/* ===================================================
          BACKGROUND IMAGE: /logo/bg.png
         =================================================== */}
      <div className="absolute inset-0 pointer-events-none select-none -z-0" aria-hidden="true">
        <Image
          src="/logo/bg.png"
          alt="Hero Background"
          fill
          priority
          className="object-cover object-center"
        />
        {/* Subtle gradient wash to blend seamlessly into the rest of the page */}
        <div className="absolute inset-0 bg-gradient-to-b from-white/20 via-transparent to-[#fcfdfe]" />

        {/* Four-Point Sparkle Stars (Subtle Ambient Accents) */}
        <div className="absolute left-[12%] top-[30%] text-slate-700/40 animate-pulse hidden sm:block">
          <svg width="34" height="34" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 0 C12 6.627 6.627 12 0 12 C6.627 12 12 17.373 12 24 C12 17.373 17.373 12 24 12 C17.373 12 12 6.627 12 0 Z" />
          </svg>
        </div>
        <div className="absolute right-[12%] top-[36%] text-slate-700/40 animate-pulse hidden sm:block">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 0 C12 6.627 6.627 12 0 12 C6.627 12 12 17.373 12 24 C12 17.373 17.373 12 24 12 C17.373 12 12 6.627 12 0 Z" />
          </svg>
        </div>
      </div>

      {/* ===================================================
          CENTER MAIN HERO CONTENT
         =================================================== */}
      <div className="relative z-10 max-w-5xl mx-auto w-full text-center flex flex-col items-center justify-center my-auto pt-6 sm:pt-10">
        {/* 1. Sub-banner Divider: DIGITAL ENGINEERING · AI · CLOUD · PRODUCT DEVELOPMENT */}
        <div className="flex items-center justify-center gap-3 sm:gap-4 mb-7 max-w-2xl w-full">
          <div className="h-px bg-slate-300 flex-1" />
          <span className="text-[11px] sm:text-[12px] font-bold tracking-[0.24em] text-slate-600 uppercase whitespace-nowrap">
            DIGITAL ENGINEERING &nbsp;·&nbsp; AI &nbsp;·&nbsp; CLOUD &nbsp;·&nbsp; PRODUCT DEVELOPMENT
          </span>
          <div className="h-px bg-slate-300 flex-1" />
        </div>

        {/* 2. AI Tool Pills (Lovable, Cursor AI, Claude AI, Gemini AI with Hover Jump & Glowing Borders) */}
        <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 mb-8 sm:mb-11">
          {AI_TOOL_PILLS.map((pill) => {
            const Icon = pill.icon;
            return (
              <div
                key={pill.id}
                className={`group relative flex items-center gap-2.5 px-5 sm:px-6 py-2.5 sm:py-2.5 rounded-full text-xs sm:text-[13.5px] font-semibold transition-all duration-250 ease-out cursor-pointer select-none bg-white border ${pill.borderColor} ${pill.hoverShadow} text-slate-800 hover:text-black hover:-translate-y-1.5 hover:scale-[1.04] active:scale-[0.97] shadow-xs`}
              >
                <Icon />
                <span className="tracking-tight">{pill.label}</span>
              </div>
            );
          })}
        </div>

        {/* 3. Bold Dual-Tone Headline */}
        <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-[76px] font-extrabold tracking-[-0.035em] text-slate-950 leading-[1.06] max-w-4xl">
          <span>You imagine it,</span>
          <br />
          <span className="bg-gradient-to-r from-slate-950 via-slate-700 to-slate-400 bg-clip-text text-transparent">
            We engineer it.
          </span>
        </h1>

        {/* 4. Subtitle Description */}
