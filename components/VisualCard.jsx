'use client';

import { Sparkles, Activity, Layers, TrendingUp, Cpu, ShieldCheck } from 'lucide-react';

// =========================================================================
// 1. AI & AUTOMATION VISUAL (Light, Silver & Electric Blue)
// =========================================================================
const AIVisualScene = () => (
  <div className="relative w-full h-36 sm:h-40 flex items-center justify-center overflow-hidden rounded-xl bg-gradient-to-br from-slate-50 via-slate-100/80 to-slate-200/60 p-3 border border-slate-200/60">
    {/* Discovered Tiny Metallic "E" Geometry Detail */}
    <div className="absolute top-2.5 right-3 font-mono text-[9px] font-extrabold tracking-widest text-slate-400/80 border border-slate-300/80 px-1.5 py-0.5 rounded bg-white/70">
      EMP-AI // 01
    </div>

    {/* Subtle Neural Network SVG */}
    <svg className="w-full h-full object-contain relative z-10" viewBox="0 0 280 140" fill="none">
      <defs>
        <linearGradient id="aiLineLight" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.7" />
          <stop offset="50%" stopColor="#6366f1" stopOpacity="0.5" />
          <stop offset="100%" stopColor="#0ea5e9" stopOpacity="0.3" />
        </linearGradient>
      </defs>

      {/* Pathways */}
      <line x1="50" y1="70" x2="110" y2="35" stroke="url(#aiLineLight)" strokeWidth="1.5" strokeDasharray="3 3" />
      <line x1="50" y1="70" x2="110" y2="105" stroke="url(#aiLineLight)" strokeWidth="1.5" />
      <line x1="110" y1="35" x2="170" y2="50" stroke="url(#aiLineLight)" strokeWidth="1.6" />
      <line x1="110" y1="105" x2="170" y2="90" stroke="url(#aiLineLight)" strokeWidth="1.5" />
      <line x1="170" y1="50" x2="230" y2="70" stroke="url(#aiLineLight)" strokeWidth="1.8" />
      <line x1="170" y1="90" x2="230" y2="70" stroke="url(#aiLineLight)" strokeWidth="1.6" />
      <line x1="110" y1="35" x2="170" y2="90" stroke="#cbd5e1" strokeWidth="1" />
      <line x1="110" y1="105" x2="170" y2="50" stroke="#cbd5e1" strokeWidth="1" />

      {/* Central Floating Hub */}
      <circle cx="140" cy="70" r="24" stroke="#3b82f6" strokeWidth="1" strokeDasharray="2 3" opacity="0.4" />
      <circle cx="140" cy="70" r="16" fill="#ffffff" stroke="#3b82f6" strokeWidth="1.5" />
      <circle cx="140" cy="70" r="5" fill="#3b82f6" />

      {/* Nodes */}
      <circle cx="50" cy="70" r="7" fill="#ffffff" stroke="#0ea5e9" strokeWidth="1.8" />
      <circle cx="50" cy="70" r="3" fill="#0ea5e9" />

      <circle cx="110" cy="35" r="6" fill="#ffffff" stroke="#6366f1" strokeWidth="1.8" />
      <circle cx="110" cy="35" r="2.5" fill="#6366f1" />

      <circle cx="110" cy="105" r="6" fill="#ffffff" stroke="#6366f1" strokeWidth="1.8" />
      <circle cx="110" cy="105" r="2.5" fill="#6366f1" />

      <circle cx="170" cy="50" r="6" fill="#ffffff" stroke="#3b82f6" strokeWidth="1.8" />
      <circle cx="170" cy="50" r="2.5" fill="#3b82f6" />

      <circle cx="170" cy="90" r="6" fill="#ffffff" stroke="#3b82f6" strokeWidth="1.8" />
      <circle cx="170" cy="90" r="2.5" fill="#3b82f6" />

      <circle cx="230" cy="70" r="7.5" fill="#ffffff" stroke="#2563eb" strokeWidth="2" />
      <circle cx="230" cy="70" r="3.5" fill="#2563eb" />
    </svg>
  </div>
);

// =========================================================================
// 2. SOFTWARE ENGINEERING VISUAL (Light, Minimal Layered Architecture)
// =========================================================================
const SoftwareVisualScene = () => (
  <div className="relative w-full h-36 sm:h-40 flex items-center justify-center overflow-hidden rounded-xl bg-gradient-to-br from-slate-50 via-slate-100/80 to-slate-200/60 p-3 border border-slate-200/60">
    {/* Discovered Tiny Metallic "E" Geometry Detail */}
    <div className="absolute top-2.5 right-3 font-mono text-[9px] font-extrabold tracking-widest text-slate-400/80 border border-slate-300/80 px-1.5 py-0.5 rounded bg-white/70">
      EMP-ARCH // 02
    </div>

    {/* Layered Isometric Geometry */}
    <svg className="w-full h-full object-contain relative z-10" viewBox="0 0 280 140" fill="none">
      <defs>
        <linearGradient id="layerGradLight1" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="100%" stopColor="#e2e8f0" />
        </linearGradient>
        <linearGradient id="layerGradLight2" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#f8fafc" />
          <stop offset="100%" stopColor="#cbd5e1" />
        </linearGradient>
      </defs>

      {/* Base Layer */}
      <polygon points="140,92 215,112 140,132 65,112" fill="url(#layerGradLight2)" stroke="#94a3b8" strokeWidth="1" />
      
      {/* Middle Layer */}
      <polygon points="140,60 215,80 140,100 65,80" fill="url(#layerGradLight1)" stroke="#64748b" strokeWidth="1.2" />
      
      {/* Top Application Layer */}
      <polygon points="140,28 215,48 140,68 65,48" fill="#ffffff" stroke="#0ea5e9" strokeWidth="1.6" />

      {/* Floating Micro-nodes */}
      <circle cx="140" cy="44" r="3.5" fill="#0ea5e9" />
      <circle cx="115" cy="50" r="2.5" fill="#64748b" />
      <circle cx="165" cy="50" r="2.5" fill="#64748b" />

      {/* Vertical Bus Lines */}
      <line x1="65" y1="48" x2="65" y2="112" stroke="#0ea5e9" strokeWidth="1" strokeDasharray="2 2" opacity="0.6" />
      <line x1="215" y1="48" x2="215" y2="112" stroke="#0ea5e9" strokeWidth="1" strokeDasharray="2 2" opacity="0.6" />
      <line x1="140" y1="68" x2="140" y2="132" stroke="#0ea5e9" strokeWidth="1.2" opacity="0.7" />
    </svg>
  </div>
);

// =========================================================================
// 3. DIGITAL GROWTH & SEO VISUAL (Light, Minimal Graph)
// =========================================================================
const GrowthVisualScene = () => (
  <div className="relative w-full h-36 sm:h-40 flex items-center justify-center overflow-hidden rounded-xl bg-gradient-to-br from-slate-50 via-slate-100/80 to-slate-200/60 p-3 border border-slate-200/60">
    {/* Discovered Tiny Metallic "E" Geometry Detail */}
    <div className="absolute top-2.5 right-3 font-mono text-[9px] font-extrabold tracking-widest text-slate-400/80 border border-slate-300/80 px-1.5 py-0.5 rounded bg-white/70">
      EMP-GROWTH // 03
    </div>

    {/* Rising Telemetry Curve */}
    <svg className="w-full h-full object-contain relative z-10" viewBox="0 0 280 140" fill="none">
      <defs>
        <linearGradient id="growthGradFill" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#6366f1" stopOpacity="0.25" />
          <stop offset="100%" stopColor="#6366f1" stopOpacity="0.0" />
        </linearGradient>
      </defs>

      {/* Grid Lines */}
      <line x1="40" y1="110" x2="240" y2="110" stroke="#cbd5e1" strokeWidth="1" />
      <line x1="40" y1="80" x2="240" y2="80" stroke="#e2e8f0" strokeWidth="1" strokeDasharray="3 3" />
      <line x1="40" y1="50" x2="240" y2="50" stroke="#e2e8f0" strokeWidth="1" strokeDasharray="3 3" />

      {/* Area Fill */}
      <path
        d="M50 102 Q 95 95, 125 75 T 180 50 T 230 28 L 230 110 L 50 110 Z"
        fill="url(#growthGradFill)"
      />

      {/* Line Vector */}
      <path
        d="M50 102 Q 95 95, 125 75 T 180 50 T 230 28"
        stroke="#6366f1"
        strokeWidth="2.5"
        strokeLinecap="round"
      />

      {/* Waypoints */}
      <circle cx="50" cy="102" r="3.5" fill="#ffffff" stroke="#6366f1" strokeWidth="1.8" />
      <circle cx="125" cy="75" r="3.5" fill="#ffffff" stroke="#6366f1" strokeWidth="1.8" />
      <circle cx="180" cy="50" r="4" fill="#ffffff" stroke="#6366f1" strokeWidth="1.8" />
      <circle cx="230" cy="28" r="5" fill="#ffffff" stroke="#4f46e5" strokeWidth="2.2" />
      <circle cx="230" cy="28" r="2.5" fill="#4f46e5" />
    </svg>
  </div>
);

// =========================================================================
// 4. ENTERPRISE SOLUTIONS VISUAL (Light, Connected Modular System)
// =========================================================================
const BusinessVisualScene = () => (
  <div className="relative w-full h-36 sm:h-40 flex items-center justify-center overflow-hidden rounded-xl bg-gradient-to-br from-slate-50 via-slate-100/80 to-slate-200/60 p-3 border border-slate-200/60">
    {/* Discovered Tiny Metallic "E" Geometry Detail */}
    <div className="absolute top-2.5 right-3 font-mono text-[9px] font-extrabold tracking-widest text-slate-400/80 border border-slate-300/80 px-1.5 py-0.5 rounded bg-white/70">
      EMP-SYS // 04
    </div>

    {/* Connected Modular Blocks */}
    <svg className="w-full h-full object-contain relative z-10" viewBox="0 0 280 140" fill="none">
      {/* Central Core */}
      <rect x="115" y="45" width="50" height="50" rx="10" fill="#ffffff" stroke="#475569" strokeWidth="1.8" />
      <circle cx="140" cy="70" r="9" fill="#f1f5f9" stroke="#0ea5e9" strokeWidth="1.5" />
      <path d="M135 70 H145 M140 65 V75" stroke="#0ea5e9" strokeWidth="1.8" strokeLinecap="round" />

      {/* Satellites */}
      <rect x="45" y="24" width="36" height="28" rx="6" fill="#ffffff" stroke="#94a3b8" strokeWidth="1.2" />
      <rect x="45" y="88" width="36" height="28" rx="6" fill="#ffffff" stroke="#94a3b8" strokeWidth="1.2" />
      <rect x="199" y="24" width="36" height="28" rx="6" fill="#ffffff" stroke="#94a3b8" strokeWidth="1.2" />
      <rect x="199" y="88" width="36" height="28" rx="6" fill="#ffffff" stroke="#94a3b8" strokeWidth="1.2" />

      {/* Connectors */}
      <line x1="81" y1="38" x2="115" y2="58" stroke="#94a3b8" strokeWidth="1.2" strokeDasharray="3 3" />
      <line x1="81" y1="102" x2="115" y2="82" stroke="#94a3b8" strokeWidth="1.2" strokeDasharray="3 3" />
      <line x1="199" y1="38" x2="165" y2="58" stroke="#94a3b8" strokeWidth="1.2" strokeDasharray="3 3" />
      <line x1="199" y1="102" x2="165" y2="82" stroke="#94a3b8" strokeWidth="1.2" strokeDasharray="3 3" />
    </svg>
  </div>
);

// =========================================================================
// MAIN REFINED VISUAL CARD COMPONENT
// =========================================================================
export default function VisualCard({ card, isFront = false }) {
  const renderVisualScene = () => {
    switch (card.type) {
      case 'ai':
        return <AIVisualScene />;
      case 'software':
        return <SoftwareVisualScene />;
      case 'growth':
        return <GrowthVisualScene />;
      case 'business':
      default:
        return <BusinessVisualScene />;
    }
  };

  return (
    <div className="w-full h-full flex flex-col justify-between p-4 sm:p-5 bg-white/95 backdrop-blur-xl rounded-[24px] border border-slate-900/[0.08] shadow-[0_18px_50px_rgba(15,23,42,0.08)] select-none overflow-hidden transition-all">
      {/* Top Header Row */}
      <div className="flex items-center justify-between gap-2 mb-2">
        <div className="flex items-center gap-2">
          <span className="font-mono text-xs font-bold text-slate-400">
            {card.index}
          </span>
          <span className="w-1 h-1 rounded-full bg-slate-300" />
          <span className="text-[11px] font-bold tracking-wider text-slate-700 uppercase">
            {card.category}
          </span>
        </div>

        {/* Status Chip */}
        <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-slate-100 border border-slate-200 text-[10.5px] font-semibold text-slate-700">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
          <span>{card.pillText}</span>
        </div>
      </div>

      {/* Central Visual Scene Graphic */}
      <div className="my-auto py-1">
        {renderVisualScene()}
      </div>

      {/* Bottom Metadata & Stats */}
      <div className="mt-2 pt-2.5 border-t border-slate-100 flex items-center justify-between gap-2">
        <div className="min-w-0 pr-2">
          <h4 className="text-xs sm:text-[13.5px] font-bold text-slate-900 tracking-tight leading-snug truncate">
            {card.title}
          </h4>
          <p className="text-[11px] text-slate-500 truncate">
            {card.description}
          </p>
        </div>

        <div className="shrink-0 font-mono text-[10.5px] font-bold text-slate-700 bg-slate-50 border border-slate-200/80 px-2 py-0.5 rounded-md">
          {card.stats}
        </div>
      </div>
    </div>
  );
}
