'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import AnimatedButton from './ui/AnimatedButton';

// Count-up Animated Percentage component
function AnimatedCounter({ target, isVisible }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isVisible) {
      setCount(0);
      return;
    }

    let startTimestamp = null;
    const duration = 1400; // 1.4 seconds

    const step = (timestamp) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      // Ease out cubic function for smooth deceleration
      const easedProgress = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(easedProgress * target));

      if (progress < 1) {
        window.requestAnimationFrame(step);
      } else {
        setCount(target);
      }
    };

    const animId = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(animId);
  }, [target, isVisible]);

  return <span>{count}%</span>;
}

// High-Fidelity Brand Logos
const CursorLogo = () => (
  <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24" fill="none">
    <polygon points="12,2 22,8.5 22,17.5 12,24 2,17.5 2,8.5" fill="#1e293b" />
    <polygon points="12,2 22,8.5 12,14 2,8.5" fill="#64748b" />
    <polygon points="2,8.5 12,14 12,24 2,17.5" fill="#475569" />
    <polygon points="22,8.5 12,14 12,24 22,17.5" fill="#0f172a" />
    <polygon points="12,7 18,10.5 12,14 6,10.5" fill="#ffffff" fillOpacity="0.9" />
  </svg>
);

const ClaudeLogo = () => (
  <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24" fill="none">
    <path
      d="M12 2v20M2 12h20M4.93 4.93l14.14 14.14M4.93 19.07L19.07 4.93M1.5 7.5l21 9M1.5 16.5l21-9M7.5 1.5l9 21M16.5 1.5l-9 21"
      stroke="#c2410c"
      strokeWidth="2.4"
      strokeLinecap="round"
    />
  </svg>
);

const OpenCodeLogo = () => (
  <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24" fill="none">
    <circle cx="8" cy="12" r="5" stroke="#2563eb" strokeWidth="2.5" />
    <circle cx="16" cy="12" r="5" stroke="#3b82f6" strokeWidth="2.5" />
    <path d="M12 7c1.5 1.5 2 3.5 2 5s-.5 3.5-2 5" stroke="#1d4ed8" strokeWidth="2" />
  </svg>
);

const CopilotLogo = () => (
  <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24" fill="none">
    <path
      d="M12 2C6.48 2 2 6.48 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.1-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2z"
      fill="#0969da"
    />
  </svg>
);

const LovableLogo = () => (
  <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24" fill="none">
    <defs>
      <linearGradient id="lovableCardGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#ff5722" />
        <stop offset="45%" stopColor="#f43f5e" />
        <stop offset="100%" stopColor="#8b5cf6" />
      </linearGradient>
    </defs>
    <path
      d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
      fill="url(#lovableCardGrad)"
    />
  </svg>
);

const ReplitLogo = () => (
  <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24" fill="none">
    <path d="M4 4h7v5H4z" fill="#f26207" />
    <path d="M11 9h7v5h-7z" fill="#f26207" />
    <path d="M4 14h7v5H4z" fill="#f26207" />
  </svg>
);

const BubbleLogo = () => (
  <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24" fill="none">
    <circle cx="9" cy="9" r="4.5" fill="#032b43" />
    <circle cx="15" cy="15" r="4.5" fill="#146ef5" />
    <path d="M9 13.5v5.5" stroke="#032b43" strokeWidth="2.5" strokeLinecap="round" />
  </svg>
);

const WebflowLogo = () => (
  <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24" fill="none">
    <path
      d="M17.8 7.4c-1.3 0-2.4.6-3 1.7-.5-1.1-1.6-1.7-2.9-1.7-1.1 0-2.1.5-2.7 1.3L7.7 17h3.6l1.2-4c.2-.7.7-1.1 1.4-1.1.7 0 1.2.4 1.4 1.1l1.2 4h3.6l-2.3-9.6zm-12.1 0L2 17h3.6l2.1-5.9c.3-.8 1-1.3 1.8-1.3h.3L8.6 7.4H5.7z"
      fill="#146ef5"
    />
  </svg>
);

const ChatGPTLogo = () => (
  <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24" fill="none">
    <path
      d="M20.5 10.2a4.8 4.8 0 0 0-.4-3.8 5 5 0 0 0-4.6-2.5 4.9 4.9 0 0 0-3.6-1.6 5 5 0 0 0-4.8 3.5 4.8 4.8 0 0 0-3.3 2.4 5 5 0 0 0 .5 5.2 4.8 4.8 0 0 0 .4 3.8 5 5 0 0 0 4.6 2.5 4.9 4.9 0 0 0 3.6 1.6 5 5 0 0 0 4.8-3.5 4.8 4.8 0 0 0 3.3-2.4 5 5 0 0 0-.5-5.2z"
      stroke="#10a37f"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path d="M12 8.5v7M9 10.2l6 3.6M15 10.2l-6 3.6" stroke="#10a37f" strokeWidth="1.5" />
  </svg>
);

const GeminiLogo = () => (
  <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24" fill="none">
    <defs>
      <linearGradient id="geminiCardGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#4285f4" />
        <stop offset="35%" stopColor="#9b72cb" />
        <stop offset="70%" stopColor="#d96570" />
        <stop offset="100%" stopColor="#10b981" />
      </linearGradient>
    </defs>
    <path
      d="M12 0C12 6.627 6.627 12 0 12c6.627 0 12 5.373 12 12 0-6.627 5.373-12 12-12-6.627 0-12-5.373-12-12z"
      fill="url(#geminiCardGrad)"
    />
  </svg>
);

const HuggingFaceLogo = () => (
  <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24" fill="none">
    <circle cx="12" cy="12" r="9.5" fill="#facc15" />
    <circle cx="8.5" cy="10" r="1.5" fill="#1e293b" />
    <circle cx="15.5" cy="10" r="1.5" fill="#1e293b" />
    <path d="M8 14c1.5 2 6.5 2 8 0" stroke="#1e293b" strokeWidth="1.5" strokeLinecap="round" />
    <circle cx="6" cy="13" r="1.2" fill="#f43f5e" opacity="0.6" />
    <circle cx="18" cy="13" r="1.2" fill="#f43f5e" opacity="0.6" />
    <path d="M4 16c1.5-1 3-1 4 1M20 16c-1.5-1-3-1-4 1" stroke="#ca8a04" strokeWidth="1.8" strokeLinecap="round" />
  </svg>
);

const N8NLogo = () => (
  <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24" fill="none">
    <circle cx="6" cy="12" r="3.5" fill="#ea4b71" />
    <circle cx="18" cy="8" r="3.5" fill="#ea4b71" />
    <circle cx="18" cy="16" r="3.5" fill="#ea4b71" />
    <path d="M9.5 12h5M14.5 12l-5-4M14.5 12l-5 4" stroke="#ea4b71" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

const LangChainLogo = () => (
  <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24" fill="none">
    <rect x="3" y="5" width="18" height="14" rx="7" fill="#1c3c3c" />
    <circle cx="8" cy="12" r="3" fill="#22c55e" />
    <circle cx="16" cy="12" r="3" fill="#ffffff" />
    <line x1="8" y1="12" x2="16" y2="12" stroke="#ffffff" strokeWidth="1.5" />
  </svg>
);

const CrewAILogo = () => (
  <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24" fill="none">
    <circle cx="12" cy="12" r="9" stroke="#631c26" strokeWidth="2.2" />
    <path d="M12 6a6 6 0 0 1 6 6c0 2-1 3.5-2.5 4.5" stroke="#991b1b" strokeWidth="2" strokeLinecap="round" />
    <circle cx="12" cy="12" r="2.5" fill="#631c26" />
  </svg>
);

const AI_GROUPS_DATA = [
  {
    id: 'assisted-dev',
    title: 'AI-Assisted Software Development',
    isElevated: false,
    accentColor: '#38bdf8', // Cyan / Electric Blue
    borderColor: 'rgba(56, 189, 248, 0.4)',
    glowColor: 'rgba(56, 189, 248, 0.18)',
    items: [
      { name: 'Cursor AI', percentage: 95, icon: CursorLogo },
      { name: 'Claude Code', percentage: 94, icon: ClaudeLogo },
      { name: 'OpenCode', percentage: 94, icon: OpenCodeLogo },
      { name: 'Github Copilot', percentage: 89, icon: CopilotLogo },
    ],
  },
  {
    id: 'fast-builds',
    title: 'AI Agents for Fast Product Builds',
    isElevated: false,
    accentColor: '#f59e0b', // Warm Amber / Gold
    borderColor: 'rgba(245, 158, 11, 0.4)',
    glowColor: 'rgba(245, 158, 11, 0.18)',
    items: [
      { name: 'Lovable', percentage: 88, icon: LovableLogo },
      { name: 'Replit', percentage: 80, icon: ReplitLogo },
      { name: 'Bubble', percentage: 75, icon: BubbleLogo },
      { name: 'Webflow', percentage: 75, icon: WebflowLogo },
    ],
  },
  {
    id: 'developer-productivity',
    title: 'AI for Developer Productivity',
    isElevated: false,
    accentColor: '#a855f7', // Violet / Purple
    borderColor: 'rgba(168, 85, 247, 0.4)',
    glowColor: 'rgba(168, 85, 247, 0.18)',
    items: [
      { name: 'ChatGPT', percentage: 98, icon: ChatGPTLogo },
      { name: 'Claude', percentage: 95, icon: ClaudeLogo },
      { name: 'Gemini', percentage: 89, icon: GeminiLogo },
      { name: 'Hugging Face', percentage: 87, icon: HuggingFaceLogo },
    ],
  },
  {
    id: 'workflow-automation',
    title: 'AI Workflow Automation',
    isElevated: false,
    accentColor: '#10b981', // Emerald / Mint Green
    borderColor: 'rgba(16, 185, 129, 0.4)',
    glowColor: 'rgba(16, 185, 129, 0.18)',
    items: [
      { name: 'n8n', percentage: 95, icon: N8NLogo },
      { name: 'LangChain', percentage: 92, icon: LangChainLogo },
      { name: 'Crew AI', percentage: 89, icon: CrewAILogo },
    ],
  },
];

export default function AIToolsSection() {
  const [hoveredItem, setHoveredItem] = useState(null);
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      { threshold: 0.15 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) observer.disconnect();
    };
  }, []);

  return (
    <section 
      ref={sectionRef} 
      className="relative py-14 sm:py-20 md:py-24 px-3 sm:px-6 lg:px-8 bg-[#060709] text-white overflow-hidden"
    >
      {/* FLOATING LUXURY ISLAND CONTAINER IN PURE DEEP OBSIDIAN DARK */}
      <div className="relative max-w-7xl mx-auto rounded-[28px] sm:rounded-[36px] lg:rounded-[44px] bg-[#090B11]/98 border border-white/[0.12] p-6 sm:p-10 lg:p-14 overflow-hidden shadow-[0_30px_90px_rgba(0,0,0,0.95),inset_0_1px_1px_rgba(255,255,255,0.15)]">
        
        {/* Subtle Ambient Radial Lighting Inside Container */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[750px] h-[260px] bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,0.03)_0%,transparent_70%)] blur-2xl pointer-events-none" />
        <div className="absolute inset-0 opacity-[0.025] unified-bg-matrix pointer-events-none" />

        <div className="relative z-10">
          {/* SECTION HEADER - CLEAN HIGH-CONTRAST CRISP WHITE TYPOGRAPHY */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 mb-12 sm:mb-14">
            <div className="max-w-3xl">
              <h2 className="text-3xl sm:text-4xl md:text-[46px] font-black tracking-tight text-white leading-tight">
                <span>AI Tools That Supercharge Our </span>
                <span className="text-gradient-silver block sm:inline">
                  Product Development
                </span>
              </h2>
              <p className="mt-3 sm:mt-4 text-base sm:text-[17px] text-[#94A3B8] font-normal leading-relaxed">
                We combine AI tools, agents, and engineering expertise to move your product from idea to execution in days.
              </p>
            </div>

            <div className="shrink-0">
              <AnimatedButton href="/contact" size="sm" showArrow={true}>
                Talk to our AI Experts
              </AnimatedButton>
            </div>
          </div>

          {/* 4-COLUMN AI TOOL GRID - CONTINUOUS FLOWING ANIMATED BORDER BEAM AROUND EACH SQUARE */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-start">
            {AI_GROUPS_DATA.map((group) => {
              return (
                <div
                  key={group.id}
                  className="relative p-[1.5px] rounded-2xl overflow-hidden transition-all duration-300 group/card hover:-translate-y-1.5"
                  style={{
                    boxShadow: `0 15px 35px rgba(0,0,0,0.6), 0 0 25px ${group.glowColor}`
                  }}
                >
                  {/* Rotating Conic Laser Beam Flowing Along Perimeter */}
                  <div 
                    className="absolute inset-[-150%] animate-[spin_5s_linear_infinite] pointer-events-none"
                    style={{
                      background: `conic-gradient(from 0deg, transparent 0 290deg, ${group.borderColor} 330deg, ${group.accentColor} 360deg)`
                    }}
                  />

                  {/* Subtle Static Border Track Underneath */}
                  <div 
                    className="absolute inset-0 rounded-2xl pointer-events-none" 
                    style={{ border: `1px solid ${group.borderColor}` }}
                  />

                  {/* Inner Dark Surface Card Content */}
                  <div className="relative z-10 flex flex-col justify-between p-6 sm:p-7 rounded-[15px] bg-[#0A0D15]/95 backdrop-blur-md h-full">
                    {/* Column Heading */}
                    <h3 className="text-[17px] font-bold text-white tracking-tight leading-snug mb-7 min-h-[48px]">
                      {group.title}
                    </h3>

                    {/* List of Tools */}
                    <div className="space-y-4">
                      {group.items.map((tool) => {
                        const Icon = tool.icon;
                        const isHovered = hoveredItem === `${group.id}-${tool.name}`;
                        return (
                          <div
                            key={tool.name}
                            onMouseEnter={() => setHoveredItem(`${group.id}-${tool.name}`)}
                            onMouseLeave={() => setHoveredItem(null)}
                            className="group flex items-center justify-between gap-3 py-1.5 px-2 -mx-2 rounded-xl transition-all duration-200 hover:bg-white/[0.06] cursor-pointer select-none"
                          >
                            {/* Left: Logo + Tool Name */}
                            <div className="flex items-center gap-2.5 min-w-0 flex-1">
                              <div className="w-5 h-5 shrink-0 flex items-center justify-center transition-transform duration-200 group-hover:scale-115">
                                <Icon />
                              </div>
                              <span className="text-[13.5px] font-medium text-slate-200 group-hover:text-white group-hover:font-semibold transition-colors truncate">
                                {tool.name}
                              </span>
                            </div>

                            {/* Middle: Horizontal Progress Bar & Divider */}
                            <div className="w-12 sm:w-14 shrink-0 relative flex items-center">
                              <div className="w-full h-[3px] bg-white/[0.08] rounded-full overflow-hidden">
                                <div 
                                  className="h-full bg-gradient-to-r from-[#FFFFFF] via-[#E2E8F0] to-[#94A3B8] transition-all duration-1000 ease-out rounded-full shadow-[0_0_8px_rgba(255,255,255,0.5)]"
                                  style={{ width: isVisible ? `${tool.percentage}%` : '0%' }}
                                />
                              </div>
                            </div>

                            {/* Right: Animated Percentage Value */}
                            <span className="text-[14px] font-mono font-medium text-[#C8CDD4] tabular-nums shrink-0 group-hover:text-white group-hover:font-bold transition-all w-9 text-right">
                              <AnimatedCounter target={tool.percentage} isVisible={isVisible} />
                            </span>
                          </div>
                        );
                      })}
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
