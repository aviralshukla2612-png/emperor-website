'use client';

import { useState, useRef, useEffect } from 'react';
import gsap from 'gsap';
import AnimatedButton from './ui/AnimatedButton';

// HIGH-FIDELITY FULL-COLOR BRAND LOGOS FOR AI TOOLS (EXACT TO REFERENCE)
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
      strokeWidth="2.6"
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

const TRENDING_AI_PILLS = [
  {
    id: 'lovable',
    label: 'Lovable',
    icon: LovableIcon,
    borderColor: 'border-[#f43f5e]/40 hover:border-[#f43f5e]/80',
    glowShadow: 'shadow-[0_4px_20px_rgba(244,63,94,0.2)] hover:shadow-[0_6px_28px_rgba(244,63,94,0.4)]',
    activeGlow: 'bg-[#f43f5e]/20 border-[#f43f5e]',
  },
  {
    id: 'cursor',
    label: 'Cursor AI',
    icon: CursorIcon,
    borderColor: 'border-white/20 hover:border-white/50',
    glowShadow: 'shadow-[0_4px_20px_rgba(255,255,255,0.1)] hover:shadow-[0_6px_28px_rgba(255,255,255,0.2)]',
    activeGlow: 'bg-white/20 border-white/60',
  },
  {
    id: 'claude',
    label: 'Claude AI',
    icon: ClaudeIcon,
    borderColor: 'border-[#c2410c]/40 hover:border-[#c2410c]/80',
    glowShadow: 'shadow-[0_4px_20px_rgba(194,65,12,0.2)] hover:shadow-[0_6px_28px_rgba(194,65,12,0.4)]',
    activeGlow: 'bg-[#c2410c]/20 border-[#c2410c]',
  },
  {
    id: 'gemini',
    label: 'Gemini AI',
    icon: GeminiIcon,
    borderColor: 'border-[#3b82f6]/40 hover:border-[#3b82f6]/80',
    glowShadow: 'shadow-[0_4px_20px_rgba(59,130,246,0.2)] hover:shadow-[0_6px_28px_rgba(59,130,246,0.4)]',
    activeGlow: 'bg-[#3b82f6]/20 border-[#3b82f6]',
  },
];

export default function Hero() {
  const [activePill, setActivePill] = useState(null);
  const videoRefA = useRef(null);
  const videoRefB = useRef(null);
  const [activeVideo, setActiveVideo] = useState('A');

  const heroSectionRef = useRef(null);
  const heroPillsRef = useRef(null);
  const heroLine1Ref = useRef(null);
  const heroLine2Ref = useRef(null);
  const heroSubtitleRef = useRef(null);
  const heroCtaRef = useRef(null);

  // Bulletproof Entrance Animation (guarantees text is never stuck at opacity 0)
  useEffect(() => {
    const prefersReducedMotion = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ 
        defaults: { 
          ease: 'power3.out', 
          clearProps: 'all' 
        } 
      });

      if (heroPillsRef.current) {
        tl.from(heroPillsRef.current, { y: 16, opacity: 0, duration: 0.7 }, 0.05);
      }
      if (heroLine1Ref.current) {
        tl.from(heroLine1Ref.current, { y: 24, opacity: 0, duration: 0.8 }, 0.12);
      }
      if (heroLine2Ref.current) {
        tl.from(heroLine2Ref.current, { y: 24, opacity: 0, duration: 0.85 }, 0.22);
      }
      if (heroSubtitleRef.current) {
        tl.from(heroSubtitleRef.current, { y: 16, opacity: 0, duration: 0.75 }, 0.35);
      }
      if (heroCtaRef.current) {
        tl.from(heroCtaRef.current, { y: 14, opacity: 0, scale: 0.97, duration: 0.7 }, 0.48);
      }
    }, heroSectionRef);

    return () => ctx.revert();
  }, []);

  // Seamless Dual-Video Crossfade Loop Engine
  useEffect(() => {
    const vA = videoRefA.current;
    const vB = videoRefB.current;
    if (!vA || !vB) return;

    vA.muted = true;
    vB.muted = true;
    vA.volume = 0;
    vB.volume = 0;
    vA.playbackRate = 0.55;
    vB.playbackRate = 0.55;

    const crossfadeWindow = 1.2; // 1.2s crossfade buffer

    const handleTimeA = () => {
      if (vA.duration && vA.currentTime >= vA.duration - crossfadeWindow) {
        if (activeVideo === 'A') {
          vB.currentTime = 0;
          vB.play().catch(() => {});
          setActiveVideo('B');
        }
      }
    };

    const handleTimeB = () => {
      if (vB.duration && vB.currentTime >= vB.duration - crossfadeWindow) {
        if (activeVideo === 'B') {
          vA.currentTime = 0;
          vA.play().catch(() => {});
          setActiveVideo('A');
        }
      }
    };

    vA.addEventListener('timeupdate', handleTimeA);
    vB.addEventListener('timeupdate', handleTimeB);

    if (activeVideo === 'A') {
      vA.play().catch(() => {});
    } else {
      vB.play().catch(() => {});
    }

    return () => {
      vA.removeEventListener('timeupdate', handleTimeA);
      vB.removeEventListener('timeupdate', handleTimeB);
    };
  }, [activeVideo]);

  return (
    <section 
      ref={heroSectionRef}
      className="relative min-h-screen flex flex-col justify-center items-center pt-20 sm:pt-28 pb-16 sm:pb-22 overflow-hidden bg-[#090A0D] text-white"
    >
      {/* ===================================================
          CINEMATIC 3D METALLIC VIDEO BACKGROUND (SEAMLESS DUAL-CROSSFADE)
          =================================================== */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none" aria-hidden="true">
        {/* Primary Video Track A */}
        <video
          ref={videoRefA}
          autoPlay
          muted
          playsInline
          preload="auto"
          className={`absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-1000 ease-in-out ${
            activeVideo === 'A' ? 'opacity-100 z-1' : 'opacity-0 z-0 pointer-events-none'
          }`}
        >
          <source src="/bg/hero-animation.mp4" type="video/mp4" />
        </video>

        {/* Secondary Video Track B (Preloaded Crossfade Buffer) */}
        <video
          ref={videoRefB}
          muted
          playsInline
          preload="auto"
          className={`absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-1000 ease-in-out ${
            activeVideo === 'B' ? 'opacity-100 z-1' : 'opacity-0 z-0 pointer-events-none'
          }`}
        >
          <source src="/bg/hero-animation.mp4" type="video/mp4" />
        </video>

        {/* Subtle top shade so header is readable, keeping video fully bright & clear */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#090A0D]/60 via-transparent to-transparent pointer-events-none" />

        {/* Soft Radial Ambient Specular Lighting */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[850px] h-[500px] bg-[radial-gradient(ellipse_at_center,rgba(200,205,212,0.08)_0%,transparent_70%)] blur-3xl pointer-events-none" />
      </div>

      {/* ===================================================
          HERO TEXT & CONTENT (BALANCED TOP AND BOTTOM GAPS)
          =================================================== */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full text-center relative z-10 flex flex-col items-center">
        
        {/* GLASSMORPHISM FULL-COLOR AI PILLS */}
        <div 
          ref={heroPillsRef} 
          className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3 mb-6 sm:mb-8 will-change-transform"
        >
          {TRENDING_AI_PILLS.map((pill) => {
            const PillIcon = pill.icon;
            const isActive = activePill === pill.id;

            return (
              <button
                key={pill.id}
                type="button"
                onClick={() => setActivePill(pill.id)}
                className={`group inline-flex items-center gap-2 px-4.5 sm:px-5 py-2 rounded-full text-xs sm:text-[13.5px] font-medium backdrop-blur-xl transition-all duration-300 transform hover:-translate-y-0.5 hover:scale-[1.03] active:scale-95 cursor-pointer border shadow-[inset_0_1px_1px_rgba(255,255,255,0.3)] ${pill.borderColor} ${pill.glowShadow} ${
                  isActive 
                    ? `${pill.activeGlow} text-white ring-1 ring-white/50 scale-[1.04]` 
                    : 'bg-white/[0.09] hover:bg-white/[0.16] text-white hover:text-white'
                }`}
              >
                <PillIcon />
                <span className="tracking-tight text-white font-medium drop-shadow-xs">{pill.label}</span>
              </button>
            );
          })}
        </div>

        {/* HERO MAIN HEADINGS WITH KINETIC TYPOGRAPHY (OVERFLOW-HIDDEN LINE CLIPPING) */}
        <div className="max-w-4xl mx-auto mb-5 sm:mb-6">
          <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-[72px] font-extrabold tracking-[-0.03em] leading-[1.08] text-white drop-shadow-[0_2px_15px_rgba(0,0,0,0.8)]">
            <span ref={heroLine1Ref} className="block will-change-transform">
              You imagine it,
            </span>
            <span ref={heroLine2Ref} className="block text-gradient-silver will-change-transform">
              We engineer it.
            </span>
          </h1>
        </div>

        {/* SUBTITLE PARAGRAPH - HIGH VISIBILITY OVER VIDEO GLOW */}
        <p 
          ref={heroSubtitleRef}
          className="max-w-2xl mx-auto text-[15px] sm:text-[17px] text-[#E2E6EC] leading-relaxed font-medium mb-8 sm:mb-9 will-change-transform"
          style={{ textShadow: '0 2px 8px rgba(0, 0, 0, 0.95), 0 0 20px rgba(0, 0, 0, 0.85)' }}
        >
          We turn ambitious ideas into intelligent digital products, scalable software, 
          AI solutions, and enterprise systems that move businesses forward.
        </p>

        {/* HERO CTA BUTTON: METALLIC SILVER PILL WITH EXPANDING ARROW */}
        <div ref={heroCtaRef} className="flex justify-center pb-4 sm:pb-8 will-change-transform">
          <AnimatedButton href="/contact" size="lg" showArrow={true}>
            Start a Project
          </AnimatedButton>
        </div>
      </div>
    </section>
  );
}
