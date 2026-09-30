'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import AnimatedButton from './ui/AnimatedButton';
import AnimatedCounter from './ui/AnimatedCounter';
import HeroVisualStack from './HeroVisualStack';
import { 
  Sparkles, 
  ArrowRight,
  FolderGit2, 
  Users2, 
  Binary, 
  Building,
  CheckCircle2,
  ShieldCheck,
  Zap,
  Globe
} from 'lucide-react';

const AI_TOOL_PILLS = [
  { id: 'custom-sw', label: 'Custom Software', icon: Zap },
  { id: 'ai-rag', label: 'AI RAG Systems', icon: Sparkles },
  { id: 'algo-trading', label: 'Algo Trading', icon: Binary },
  { id: 'cloud-devops', label: 'Cloud Architecture', icon: Globe },
];

const STAT_CARDS = [
  {
    id: 'projects',
    label: 'Design & Dev Projects',
    value: '200+',
    icon: FolderGit2,
  },
  {
    id: 'clients',
    label: 'Client Satisfaction',
    value: '98%',
    icon: Users2,
  },
  {
    id: 'technologies',
    label: 'Years of Experience',
    value: '5+',
    icon: Binary,
  },
  {
    id: 'industries',
    label: 'Enterprise Clients',
    value: '20+',
    icon: Building,
  },
];

export default function Hero() {
  return (
    <section className="relative min-h-[90vh] flex flex-col justify-between pt-28 sm:pt-32 pb-16 sm:pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden bg-[#fafbfc]">
      
      {/* ===================================================
          LIGHT BACKGROUND LIGHTING & TECHNICAL LINES
         =================================================== */}
      <div className="absolute inset-0 pointer-events-none select-none -z-0" aria-hidden="true">
        {/* Soft Silver & Off-White Radial Glows */}
        <div className="absolute top-[-10%] left-[20%] w-[600px] h-[600px] bg-gradient-to-br from-slate-200/50 via-slate-100/30 to-transparent rounded-full blur-3xl opacity-70" />
        <div className="absolute bottom-[10%] right-[10%] w-[500px] h-[500px] bg-gradient-to-tr from-slate-200/40 via-white to-transparent rounded-full blur-3xl opacity-60" />

        {/* Subtle technical Grid & Lines */}
        <div 
          className="absolute inset-0 opacity-[0.03]" 
          style={{
            backgroundImage: `radial-gradient(#0f172a 1px, transparent 1px)`,
            backgroundSize: '24px 24px'
          }}
        />

        {/* Subtle 4-Point Ambient Sparkle Accents */}
        <div className="absolute left-[10%] top-[25%] text-slate-400/40 animate-pulse hidden sm:block">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 0 C12 6.627 6.627 12 0 12 C6.627 12 12 17.373 12 24 C12 17.373 17.373 12 24 12 C17.373 12 12 6.627 12 0 Z" />
          </svg>
        </div>
        <div className="absolute right-[12%] top-[32%] text-slate-400/40 animate-pulse hidden sm:block">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 0 C12 6.627 6.627 12 0 12 C6.627 12 12 17.373 12 24 C12 17.373 17.373 12 24 12 C17.373 12 12 6.627 12 0 Z" />
          </svg>
        </div>
      </div>

      {/* ===================================================
          CENTER MAIN HERO CONTENT + ABSTRACT VISUAL STACK
         =================================================== */}
      <div className="relative z-10 max-w-7xl mx-auto w-full my-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center pt-4">
        
        {/* LEFT COLUMN: HEADLINE, SUBTEXT & CTAs */}
        <div className="lg:col-span-7 text-left flex flex-col items-start">
          
          {/* Eyebrow Pill */}
          <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-slate-100 border border-slate-200/80 text-xs font-bold tracking-wider text-slate-700 uppercase mb-6 shadow-xs">
            <span className="w-2 h-2 rounded-full bg-slate-900 animate-ping" />
            <span>DIGITAL ENGINEERING · AI · CLOUD · SOFTWARE</span>
          </div>

          {/* Capabilities Pills */}
          <div className="flex flex-wrap items-center gap-2 mb-6">
            {AI_TOOL_PILLS.map((pill) => {
              const Icon = pill.icon;
              return (
                <div 
                  key={pill.id}
                  className="flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-white border border-slate-200 text-slate-800 shadow-2xs hover:border-slate-400 transition-colors"
                >
                  <Icon className="w-3.5 h-3.5 text-slate-700" />
                  <span>{pill.label}</span>
                </div>
              );
            })}
          </div>

          {/* Bold Dual-Tone Headline */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-[66px] font-black tracking-[-0.035em] text-slate-950 leading-[1.08] max-w-2xl">
            <span>You imagine it,</span>
            <br />
            <span className="bg-gradient-to-r from-slate-950 via-slate-700 to-slate-500 bg-clip-text text-transparent">
              We engineer it.
            </span>
          </h1>

          {/* Subtitle Description */}
          <p className="mt-6 text-base sm:text-lg text-slate-600 max-w-xl leading-relaxed font-normal">
            Emperor Smart Solution is a technology and digital engineering company in Ahmedabad building scalable web applications, custom enterprise software, AI systems, algo trading engines, and digital growth platforms.
          </p>

          {/* Action CTAs */}
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <AnimatedButton href="/contact" size="md" showArrow={true}>
              Book a 30 Min Call
            </AnimatedButton>

            <Link 
              href="#services"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-bold text-slate-800 bg-white border border-slate-300 hover:bg-slate-50 hover:border-slate-400 transition-all shadow-xs hover:shadow-sm"
            >
              <span>Explore Services</span>
              <ArrowRight className="w-4 h-4 text-slate-600" />
            </Link>
          </div>

          {/* Trust Guarantees */}
          <div className="mt-8 pt-6 border-t border-slate-200/70 flex flex-wrap items-center gap-6 text-xs font-semibold text-slate-500">
            <div className="flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-slate-900" />
              <span>Enterprise SLA Uptime</span>
            </div>
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-slate-900" />
              <span>Dedicated Engineering Pods</span>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: ABSTRACT 3D LAYERED GEOMETRY VISUAL STACK */}
        <div className="lg:col-span-5 flex justify-center lg:justify-end">
          <HeroVisualStack />
        </div>
      </div>

      {/* ===================================================
          BOTTOM FLOATING STATS CARD WITH ANIMATED COUNTERS
         =================================================== */}
      <div className="relative z-10 max-w-7xl mx-auto w-full mt-12 sm:mt-16">
        <div className="bg-white/95 backdrop-blur-md rounded-2xl sm:rounded-3xl border border-slate-200 shadow-[0_12px_35px_-10px_rgba(0,0,0,0.05)] p-5 sm:p-7">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 divide-y sm:divide-y-0 sm:divide-x divide-slate-100">
            {STAT_CARDS.map((stat, idx) => {
              const StatIcon = stat.icon;
              return (
                <div 
                  key={stat.id} 
                  className={`flex items-center gap-4 text-left ${
                    idx > 0 ? 'sm:pl-6 pt-3 sm:pt-0' : ''
                  }`}
                >
                  {/* Rounded Icon Box */}
                  <div className="w-12 h-12 rounded-2xl bg-slate-100 border border-slate-200/80 flex items-center justify-center text-slate-900 shrink-0 shadow-xs">
                    <StatIcon className="w-5 h-5" strokeWidth={2} />
                  </div>

                  {/* Numbers & Label */}
                  <div>
                    <div className="text-xs sm:text-[13px] font-bold text-slate-500 uppercase tracking-wider">
                      {stat.label}
                    </div>
                    <div className="text-2xl sm:text-3xl font-black text-slate-950 tracking-tight leading-tight mt-0.5">
                      <AnimatedCounter value={stat.value} />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

    </section>
  );
}
