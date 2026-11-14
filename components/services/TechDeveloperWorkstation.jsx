'use client';

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { 
  Gauge, 
  ShieldCheck, 
  Cloud, 
  Database, 
  Layers, 
  Zap, 
  Check, 
  Terminal,
  Activity,
  Cpu
} from 'lucide-react';
import { 
  PhpLogo, 
  LaravelLogo, 
  SymfonyLogo,
  NodeJsLogo, 
  ReactLogo, 
  VueLogo, 
  NextJsLogo, 
  PythonLogo, 
  DjangoLogo, 
  AspNetLogo, 
  AngularLogo, 
  AndroidLogo, 
  AppleLogo, 
  FlutterLogo 
} from '../ui/TechLogos';

export default function TechDeveloperWorkstation({ 
  techName = 'PHP', 
  theme = null,
  workstationData = null 
}) {
  const containerRef = useRef(null);
  const terminalRef = useRef(null);
  const pedestalRef = useRef(null);
  const ecoRef = useRef(null);
  const telemetryRef = useRef(null);

  const isPhp = techName.toUpperCase() === 'PHP';

  // Code snippets tailored for each technology
  const getCodeSnippet = () => {
    if (workstationData?.codeSnippet) return workstationData.codeSnippet;
    if (isPhp) {
      return `<?php
Route::get('/api', function () {
    return response()->json([
        'status' => 'success',
        'message' => 'PHP 8.3+ Ready'
    ]);
});`;
    }
    return `// ${techName} Enterprise Engine
export const runtime = 'active';
export async function handleRequest() {
    return { status: 200, latency: '12ms' };
}`;
  };

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const ctx = gsap.context(() => {
      // 1. Initial Reveal Timeline
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      tl.fromTo(
        pedestalRef.current,
        { scale: 0.85, opacity: 0, y: 30 },
        { scale: 1, opacity: 1, y: 0, duration: 1.1 }
      )
      .fromTo(
        terminalRef.current,
        { opacity: 0, x: -30, y: -20, rotateX: 10 },
        { opacity: 1, x: 0, y: 0, rotateX: 0, duration: 0.9 },
        '-=0.6'
      )
      .fromTo(
        ecoRef.current?.children || [],
        { opacity: 0, x: -25, scale: 0.9 },
        { opacity: 1, x: 0, scale: 1, duration: 0.7, stagger: 0.12 },
        '-=0.5'
      )
      .fromTo(
        telemetryRef.current?.children || [],
        { opacity: 0, x: 30, scale: 0.9 },
        { opacity: 1, x: 0, scale: 1, duration: 0.7, stagger: 0.12 },
        '-=0.6'
      );

      // 2. Gentle 3D Spatial Levitation / Floating Sine Waves
      gsap.to(terminalRef.current, {
        y: '-=10',
        duration: 3.6,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut'
      });

      gsap.to(pedestalRef.current, {
        y: '-=6',
        duration: 4.2,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        delay: 0.4
      });

      if (telemetryRef.current) {
        gsap.to(telemetryRef.current, {
          y: '+=8',
          duration: 3.9,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
          delay: 0.8
        });
      }

      if (ecoRef.current) {
        gsap.to(ecoRef.current, {
          y: '-=7',
          duration: 3.4,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
          delay: 0.2
        });
      }

      // 3. Neon Circuit Light Dash Animation
      gsap.to('.circuit-pulse-dash', {
        strokeDashoffset: -200,
        duration: 3,
        repeat: -1,
        ease: 'linear'
      });

      // 4. Bar chart heights oscillation
      gsap.to('.telemetry-bar-1', { height: '80%', duration: 1.8, repeat: -1, yoyo: true, ease: 'sine.inOut' });
      gsap.to('.telemetry-bar-2', { height: '100%', duration: 2.2, repeat: -1, yoyo: true, ease: 'sine.inOut', delay: 0.3 });
      gsap.to('.telemetry-bar-3', { height: '65%', duration: 1.5, repeat: -1, yoyo: true, ease: 'sine.inOut', delay: 0.6 });
      gsap.to('.telemetry-bar-4', { height: '90%', duration: 2.0, repeat: -1, yoyo: true, ease: 'sine.inOut', delay: 0.2 });

    }, containerRef);

    return () => ctx.revert();
  }, [techName]);

  const codeLines = getCodeSnippet().split('\n');

  return (
    <div 
      ref={containerRef} 
      className="relative w-full max-w-[680px] lg:max-w-[760px] xl:max-w-[820px] aspect-[16/10] sm:aspect-[16/9.5] select-none pointer-events-auto flex items-center justify-center p-2 sm:p-4"
    >
      {/* 1. Futuristic Circuit Trace Background SVG Layer */}
      <svg 
        className="absolute inset-0 w-full h-full pointer-events-none overflow-visible z-0" 
        viewBox="0 0 800 480" 
        fill="none"
      >
        {/* Glow Filters */}
        <defs>
          <filter id="cyanGlow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <filter id="purpleGlow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <linearGradient id="cyanLineGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#00E5FF" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#3B82F6" stopOpacity="0.4" />
          </linearGradient>
          <linearGradient id="purpleLineGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#A855F7" stopOpacity="0.75" />
            <stop offset="100%" stopColor="#6366F1" stopOpacity="0.3" />
          </linearGradient>
        </defs>

        {/* Ambient Dark Neon Ground Grid */}
        <ellipse cx="440" cy="300" rx="360" ry="160" fill="url(#cyanLineGrad)" opacity="0.06" filter="blur(40px)" />
        <ellipse cx="450" cy="310" rx="200" ry="90" fill="#3B82F6" opacity="0.12" filter="blur(30px)" />

        {/* Base Static Circuit Lines */}
        {/* Lines from Center Pedestal to Left Frameworks */}
        <path d="M 400 300 L 320 300 L 250 330 L 180 330" stroke="#00E5FF" strokeWidth="1.5" strokeOpacity="0.4" strokeDasharray="3 3" />
        <path d="M 390 320 L 300 320 L 240 390 L 180 390" stroke="#A855F7" strokeWidth="1.5" strokeOpacity="0.4" />
        <path d="M 360 260 L 300 240 L 260 240 L 240 200" stroke="#00E5FF" strokeWidth="1.5" strokeOpacity="0.3" />

        {/* Lines from Center Pedestal to Right Telemetry HUD */}
        <path d="M 490 280 L 560 280 L 610 200 L 660 200" stroke="#00E5FF" strokeWidth="1.5" strokeOpacity="0.4" strokeDasharray="4 4" />
        <path d="M 500 300 L 580 300 L 620 260 L 660 260" stroke="#3B82F6" strokeWidth="1.5" strokeOpacity="0.5" />
        <path d="M 500 320 L 570 320 L 610 320 L 660 320" stroke="#A855F7" strokeWidth="1.5" strokeOpacity="0.4" />
        <path d="M 470 340 L 540 370 L 610 370 L 660 380" stroke="#00E5FF" strokeWidth="1.5" strokeOpacity="0.4" />

        {/* Diagonal Corner Accents */}
        <path d="M 340 360 L 300 400 L 200 400" stroke="#38BDF8" strokeWidth="1.2" strokeOpacity="0.35" />
        <path d="M 520 350 L 560 410 L 700 410" stroke="#C084FC" strokeWidth="1.2" strokeOpacity="0.35" />

        {/* Dynamic Pulsing Traveling Dashes */}
        <path 
          className="circuit-pulse-dash" 
          d="M 400 300 L 320 300 L 250 330 L 180 330" 
          stroke="#00E5FF" 
          strokeWidth="2.5" 
          strokeDasharray="25 100" 
          filter="url(#cyanGlow)" 
        />
        <path 
          className="circuit-pulse-dash" 
          d="M 500 300 L 580 300 L 620 260 L 660 260" 
          stroke="#00E5FF" 
          strokeWidth="2.5" 
          strokeDasharray="30 120" 
          filter="url(#cyanGlow)" 
        />
        <path 
          className="circuit-pulse-dash" 
          d="M 500 320 L 570 320 L 610 320 L 660 320" 
          stroke="#C084FC" 
          strokeWidth="2.5" 
          strokeDasharray="20 90" 
          filter="url(#purpleGlow)" 
        />

        {/* Nodes and Terminals */}
        <circle cx="180" cy="330" r="3.5" fill="#00E5FF" filter="url(#cyanGlow)" />
        <circle cx="180" cy="390" r="3.5" fill="#A855F7" filter="url(#purpleGlow)" />
        <circle cx="660" cy="200" r="3.5" fill="#00E5FF" filter="url(#cyanGlow)" />
        <circle cx="660" cy="260" r="3.5" fill="#3B82F6" />
        <circle cx="660" cy="320" r="3.5" fill="#C084FC" filter="url(#purpleGlow)" />
        <circle cx="660" cy="380" r="3.5" fill="#00E5FF" filter="url(#cyanGlow)" />
      </svg>

      {/* 2. Top-Left Floating Glass Code Terminal Window */}
      <div 
        ref={terminalRef}
        className="absolute top-2 left-4 sm:top-4 sm:left-6 z-20 w-[260px] sm:w-[320px] md:w-[350px] rounded-2xl bg-[#080B12]/85 border border-cyan-500/30 backdrop-blur-xl shadow-[0_20px_50px_rgba(0,0,0,0.85),0_0_30px_rgba(0,229,255,0.15)] overflow-hidden transition-all duration-300 hover:border-cyan-400/50"
      >
        {/* Terminal Header */}
        <div className="flex items-center justify-between px-3.5 py-2.5 bg-white/[0.04] border-b border-white/10">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#EF4444]/90 shadow-sm" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#F59E0B]/90 shadow-sm" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#10B981]/90 shadow-sm" />
            <span className="ml-2 text-[10px] font-mono text-slate-400">api.php</span>
          </div>
          <span className="text-[9px] font-mono font-semibold px-2 py-0.5 rounded bg-cyan-500/10 border border-cyan-500/30 text-cyan-300">
            PHP 8.3 JIT
          </span>
        </div>

        {/* Code Lines with Syntax Coloring */}
        <div className="p-3 sm:p-3.5 font-mono text-[11px] sm:text-[11.5px] leading-relaxed text-slate-300">
          {codeLines.map((line, idx) => {
            const lineNum = idx + 1;
            return (
              <div key={idx} className="flex items-start gap-2.5">
                <span className="w-4 text-right text-[10px] text-slate-600 select-none shrink-0 font-mono">
                  {lineNum}
                </span>
                <span className="font-mono whitespace-pre">
                  {line.includes('<?php') ? (
                    <span className="text-cyan-400 font-bold">{line}</span>
                  ) : line.includes('Route::') ? (
                    <>
                      <span className="text-white font-semibold">Route</span>
                      <span className="text-purple-400">::</span>
                      <span className="text-cyan-300">get</span>
                      <span className="text-slate-400">(</span>
                      <span className="text-emerald-400">&apos;/api&apos;</span>
                      <span className="text-slate-400">, </span>
                      <span className="text-purple-400">function</span>
                      <span className="text-slate-400"> () &#123;</span>
                    </>
                  ) : line.includes('return') ? (
                    <>
                      <span className="text-purple-400 font-medium">    return </span>
                      <span className="text-cyan-300">response</span>
                      <span className="text-slate-400">()-&gt;</span>
                      <span className="text-cyan-300">json</span>
                      <span className="text-slate-400">([</span>
                    </>
                  ) : line.includes('&apos;status&apos;') || line.includes("'status'") ? (
                    <>
                      <span className="text-emerald-400">        &apos;status&apos;</span>
                      <span className="text-purple-400"> =&gt; </span>
                      <span className="text-emerald-300">&apos;success&apos;</span>
                      <span className="text-slate-400">,</span>
                    </>
                  ) : line.includes('&apos;message&apos;') || line.includes("'message'") ? (
                    <>
                      <span className="text-emerald-400">        &apos;message&apos;</span>
                      <span className="text-purple-400"> =&gt; </span>
                      <span className="text-cyan-300">&apos;PHP 8.3+ Ready&apos;</span>
                    </>
                  ) : line.includes(']);') ? (
                    <span className="text-slate-400">    ]);</span>
                  ) : line.includes('});') ? (
                    <span className="text-slate-400">&#125;);</span>
                  ) : (
                    <span className="text-slate-300">{line}</span>
                  )}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* 3. Left Ecosystem Framework Cards (Laravel & Symfony) */}
      <div 
        ref={ecoRef}
        className="absolute bottom-6 left-4 sm:bottom-8 sm:left-8 z-20 flex flex-col gap-2.5"
      >
        {/* Laravel Card */}
        <div className="flex items-center gap-3 px-3.5 py-2.5 rounded-xl bg-[#090D16]/90 border border-white/15 backdrop-blur-xl shadow-[0_10px_25px_rgba(0,0,0,0.6)] hover:border-red-500/50 hover:bg-[#0B101D] transition-all duration-300 group cursor-default">
          <div className="w-8 h-8 rounded-lg bg-red-500/10 border border-red-500/25 flex items-center justify-center p-1.5 group-hover:scale-105 transition-transform">
            <LaravelLogo className="w-full h-full object-contain" />
          </div>
          <div>
            <div className="text-xs font-bold text-white tracking-wide">Laravel</div>
            <div className="text-[10px] font-mono text-slate-400">Full-Stack Core</div>
          </div>
        </div>

        {/* Symfony Card */}
        <div className="flex items-center gap-3 px-3.5 py-2.5 rounded-xl bg-[#090D16]/90 border border-white/15 backdrop-blur-xl shadow-[0_10px_25px_rgba(0,0,0,0.6)] hover:border-cyan-500/50 hover:bg-[#0B101D] transition-all duration-300 group cursor-default">
          <div className="w-8 h-8 rounded-lg bg-white/10 border border-white/20 flex items-center justify-center p-1.5 group-hover:scale-105 transition-transform">
            <SymfonyLogo className="w-full h-full object-contain" />
          </div>
          <div>
            <div className="text-xs font-bold text-white tracking-wide">Symfony</div>
            <div className="text-[10px] font-mono text-slate-400">Enterprise Bundles</div>
          </div>
        </div>
      </div>

      {/* 4. Central 3D Illuminated Pedestal & Standing PHP Badge */}
      <div 
        ref={pedestalRef}
        className="relative z-10 flex flex-col items-center justify-center transform translate-y-6 sm:translate-y-8"
      >
        {/* Floating Standing 3D Oval Logo Badge */}
        <div className="relative group cursor-pointer">
          {/* Intense Radial Neon Halo Underneath */}
          <div className="absolute -inset-4 bg-gradient-to-r from-cyan-500/40 via-blue-600/40 to-indigo-600/40 rounded-full blur-2xl opacity-75 group-hover:opacity-100 transition-opacity duration-500" />
          
          {/* 3D Oval Emblem */}
          <div className="relative w-36 h-24 sm:w-44 sm:h-28 rounded-[48px] bg-gradient-to-b from-[#7A8ABF] via-[#5A68A5] to-[#3B4679] p-1.5 shadow-[0_15px_40px_rgba(0,0,0,0.9),0_0_40px_rgba(0,229,255,0.45)] border-2 border-cyan-300/60 transform -rotate-1 group-hover:scale-105 group-hover:-rotate-3 transition-all duration-500 flex items-center justify-center">
            {/* Inner Gloss Bevel */}
            <div className="w-full h-full rounded-[44px] bg-gradient-to-b from-[#6A78B0] to-[#2E3661] border border-white/30 flex items-center justify-center relative overflow-hidden shadow-inner">
              <div className="absolute top-0 left-0 right-0 h-1/2 bg-gradient-to-b from-white/25 to-transparent rounded-t-[44px] pointer-events-none" />
              
              {/* Bold Glowing PHP Text */}
              <span className="relative z-10 text-3xl sm:text-4xl font-extrabold tracking-wider text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)] font-sans">
                PHP
              </span>

              {/* Glowing Bottom Reflection */}
              <div className="absolute -bottom-3 inset-x-4 h-6 bg-cyan-400/30 rounded-full blur-md" />
            </div>
          </div>

          {/* Glowing Concentric Light Ring Base */}
          <div className="w-40 sm:w-48 h-6 sm:h-8 -mt-2 rounded-full border-2 border-cyan-400/80 bg-cyan-500/20 shadow-[0_0_25px_rgba(0,229,255,0.8)] blur-[0.5px] transform scale-x-110" />
        </div>

        {/* 3D Tiered Metallic Chip Socket & Cooling Fin Base */}
        <div className="relative mt-2 w-48 sm:w-60 md:w-64 h-16 sm:h-20 rounded-2xl bg-gradient-to-b from-[#1E293B] via-[#0F172A] to-[#020617] border-2 border-cyan-500/50 shadow-[0_25px_60px_rgba(0,0,0,0.9),0_0_35px_rgba(0,229,255,0.3)] flex flex-col items-center justify-center">
          {/* Top Metallic Plate */}
          <div className="absolute inset-1.5 rounded-xl border border-white/20 bg-gradient-to-b from-white/[0.08] to-transparent pointer-events-none" />
          
          {/* Glowing Side Bus Pins */}
          <div className="absolute -left-3 inset-y-3 flex flex-col justify-around">
            <span className="w-3 h-1 rounded-l bg-cyan-400 shadow-[0_0_8px_#00e5ff]" />
            <span className="w-3 h-1 rounded-l bg-cyan-400 shadow-[0_0_8px_#00e5ff]" />
            <span className="w-3 h-1 rounded-l bg-cyan-400 shadow-[0_0_8px_#00e5ff]" />
          </div>
          <div className="absolute -right-3 inset-y-3 flex flex-col justify-around">
            <span className="w-3 h-1 rounded-r bg-cyan-400 shadow-[0_0_8px_#00e5ff]" />
            <span className="w-3 h-1 rounded-r bg-cyan-400 shadow-[0_0_8px_#00e5ff]" />
            <span className="w-3 h-1 rounded-r bg-cyan-400 shadow-[0_0_8px_#00e5ff]" />
          </div>

          {/* Status Label on Chip */}
          <div className="text-[10px] sm:text-[11px] font-mono font-bold tracking-widest text-cyan-300 uppercase">
            ENTERPRISE CHIP
          </div>
          <div className="text-[9px] font-mono text-slate-400">
            JIT KERNEL ACTIVE
          </div>
        </div>
      </div>

      {/* 5. Right Telemetry HUD Widgets */}
      <div 
        ref={telemetryRef}
        className="absolute top-4 right-4 sm:top-6 sm:right-6 z-20 flex flex-col gap-2.5 w-[140px] sm:w-[170px]"
      >
        {/* Performance Card */}
        <div className="p-2.5 sm:p-3 rounded-xl bg-[#090D16]/90 border border-cyan-500/30 backdrop-blur-xl shadow-[0_10px_25px_rgba(0,0,0,0.6)] hover:border-cyan-400/50 transition-all duration-300">
          <div className="flex items-center gap-2 text-cyan-300 mb-1">
            <Gauge className="w-4 h-4 shrink-0" />
            <span className="text-[11px] font-bold text-white">Performance</span>
          </div>
          <div className="text-[10px] font-mono text-slate-300">
            &lt; 18ms Latency
          </div>
          <div className="w-full bg-white/10 h-1.5 rounded-full mt-1.5 overflow-hidden">
            <div className="bg-gradient-to-r from-cyan-400 to-blue-500 h-full w-[94%]" />
          </div>
        </div>

        {/* Security Card */}
        <div className="p-2.5 sm:p-3 rounded-xl bg-[#090D16]/90 border border-white/15 backdrop-blur-xl shadow-[0_10px_25px_rgba(0,0,0,0.6)] hover:border-emerald-500/40 transition-all duration-300">
          <div className="flex items-center gap-2 text-emerald-400 mb-1">
            <ShieldCheck className="w-4 h-4 shrink-0" />
            <span className="text-[11px] font-bold text-white">Security</span>
          </div>
          <div className="text-[10px] font-mono text-slate-300">
            OWASP Top 10 Hardened
          </div>
        </div>

        {/* Scalability Card */}
        <div className="p-2.5 sm:p-3 rounded-xl bg-[#090D16]/90 border border-purple-500/30 backdrop-blur-xl shadow-[0_10px_25px_rgba(0,0,0,0.6)] hover:border-purple-400/50 transition-all duration-300">
          <div className="flex items-center gap-2 text-purple-400 mb-1">
            <Cloud className="w-4 h-4 shrink-0" />
            <span className="text-[11px] font-bold text-white">Scalability</span>
          </div>
          <div className="text-[10px] font-mono text-slate-300">
            50k+ Concurrent
          </div>
        </div>

        {/* Database & Live Bar Chart Widget */}
        <div className="p-2.5 sm:p-3 rounded-xl bg-[#090D16]/90 border border-white/15 backdrop-blur-xl shadow-[0_10px_25px_rgba(0,0,0,0.6)] flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-blue-500/10 border border-blue-500/30 flex items-center justify-center text-blue-400">
              <Database className="w-4 h-4" />
            </div>
            <div className="text-[10px] font-mono text-slate-300">
              PostgreSQL
            </div>
          </div>
          {/* Animated Bar Chart */}
          <div className="flex items-end gap-1 h-6 w-8 pb-0.5">
            <div className="telemetry-bar-1 w-1.5 bg-cyan-400 rounded-t h-[60%]" />
            <div className="telemetry-bar-2 w-1.5 bg-blue-500 rounded-t h-[85%]" />
            <div className="telemetry-bar-3 w-1.5 bg-indigo-500 rounded-t h-[50%]" />
            <div className="telemetry-bar-4 w-1.5 bg-purple-500 rounded-t h-[75%]" />
          </div>
        </div>
      </div>
    </div>
  );
}
