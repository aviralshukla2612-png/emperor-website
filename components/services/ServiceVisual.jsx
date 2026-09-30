'use client';

export default function ServiceVisual({ type, mouseOffset = { x: 0, y: 0 } }) {
  const depthTransform = {
    transform: `rotateY(${mouseOffset.x * 1.5}deg) rotateX(${-mouseOffset.y * 1.5}deg) translateZ(10px)`,
    transition: 'transform 0.15s cubic-bezier(0.16, 1, 0.3, 1)',
  };

  switch (type) {
    // 1. AI SOLUTIONS: 3D Holographic Neural Polyhedron & Cosmic Orbit
    case 'ai-network':
      return (
        <div className="relative w-full h-36 flex items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-b from-indigo-50/50 via-white to-transparent p-4 border border-indigo-100/50 perspective-1000">
          <div style={depthTransform} className="relative w-52 h-28 flex items-center justify-center transform-style-3d">
            <svg viewBox="0 0 200 110" fill="none" className="w-full h-full drop-shadow-sm">
              {/* Outer 3D Orbit Ring */}
              <ellipse 
                cx="100" 
                cy="55" 
                rx="82" 
                ry="28" 
                stroke="#c7d2fe" 
                strokeWidth="1.2" 
                strokeDasharray="4 4" 
                className="animate-3d-radar-sweep opacity-75"
              />

              {/* 3D Polyhedron Vertex Lines */}
              <g className="animate-3d-orbit" style={{ transformOrigin: '100px 55px' }}>
                <polygon points="100,18 152,38 152,72 100,92 48,72 48,38" stroke="#818cf8" strokeWidth="1.4" fill="rgba(99, 102, 241, 0.04)" />
                <polygon points="100,18 132,55 100,82 68,55" stroke="#6366f1" strokeWidth="1.2" fill="rgba(79, 70, 229, 0.08)" />
                
                {/* Diagonal Connections */}
                <line x1="48" y1="38" x2="132" y2="55" stroke="#a5b4fc" strokeWidth="1" strokeDasharray="3 3" />
                <line x1="152" y1="38" x2="68" y2="55" stroke="#a5b4fc" strokeWidth="1" strokeDasharray="3 3" />
                <line x1="48" y1="72" x2="100" y2="18" stroke="#c7d2fe" strokeWidth="1" />
                <line x1="152" y1="72" x2="100" y2="18" stroke="#c7d2fe" strokeWidth="1" />
                
                {/* Glowing Vertices */}
                <circle cx="100" cy="18" r="4.5" fill="#4f46e5" stroke="#ffffff" strokeWidth="1.5" />
                <circle cx="152" cy="38" r="4" fill="#6366f1" stroke="#ffffff" strokeWidth="1.5" />
                <circle cx="152" cy="72" r="4" fill="#4f46e5" stroke="#ffffff" strokeWidth="1.5" />
                <circle cx="100" cy="92" r="4.5" fill="#4338ca" stroke="#ffffff" strokeWidth="1.5" />
                <circle cx="48" cy="72" r="4" fill="#6366f1" stroke="#ffffff" strokeWidth="1.5" />
                <circle cx="48" cy="38" r="4" fill="#4f46e5" stroke="#ffffff" strokeWidth="1.5" />
              </g>

              {/* Pulsing Core Quantum Center */}
              <circle cx="100" cy="55" r="16" fill="#e0e7ff" fillOpacity="0.7" className="animate-pulse" />
              <circle cx="100" cy="55" r="7" fill="#4f46e5" />
              <circle cx="100" cy="55" r="2.5" fill="#ffffff" />

              {/* Ambient Micro Stardust */}
              <circle cx="32" cy="30" r="1.5" fill="#818cf8" className="animate-ping" />
              <circle cx="170" cy="78" r="1.5" fill="#6366f1" className="animate-ping" style={{ animationDelay: '0.8s' }} />
            </svg>
          </div>
        </div>
      );

    // 2. SOFTWARE DEVELOPMENT: 3D Floating Isometric Cloud/Server Layers
    case 'software-layers':
      return (
        <div className="relative w-full h-36 flex items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-b from-slate-50/90 via-white to-transparent p-4 border border-slate-200/60 perspective-1000">
          <div style={depthTransform} className="relative w-52 h-28 flex items-center justify-center transform-style-3d">
            <svg viewBox="0 0 200 110" fill="none" className="w-full h-full drop-shadow-sm">
              {/* Vertical Glowing Laser Data Columns */}
              <line x1="100" y1="18" x2="100" y2="88" stroke="#cbd5e1" strokeWidth="1.2" strokeDasharray="3 3" />
              <line x1="60" y1="42" x2="60" y2="82" stroke="#e2e8f0" strokeWidth="1" strokeDasharray="2 2" />
              <line x1="140" y1="42" x2="140" y2="82" stroke="#e2e8f0" strokeWidth="1" strokeDasharray="2 2" />

              {/* Base Layer (Cloud Infra / DB Storage) */}
              <g className="animate-3d-float-1">
                <polygon points="100,90 152,68 100,46 48,68" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.4" />
                <polygon points="100,96 152,74 100,52 48,74" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="1.2" strokeOpacity="0.5" />
                {/* Database Grid Nodes */}
                <circle cx="85" cy="68" r="2" fill="#94a3b8" />
                <circle cx="100" cy="68" r="2" fill="#64748b" />
                <circle cx="115" cy="68" r="2" fill="#94a3b8" />
              </g>

              {/* Middle Layer (Microservices & APIs) */}
              <g className="animate-3d-float-2">
                <polygon points="100,66 148,46 100,26 52,46" fill="#ffffff" stroke="#64748b" strokeWidth="1.5" />
                <line x1="75" y1="46" x2="125" y2="46" stroke="#94a3b8" strokeWidth="1.4" strokeDasharray="3 2" />
                <circle cx="100" cy="46" r="3.5" fill="#0f172a" stroke="#ffffff" strokeWidth="1" />
              </g>

              {/* Top Layer (Floating High-Performance App Frame) */}
              <g className="animate-3d-float-3">
                <polygon points="100,44 144,26 100,8 56,26" fill="#090d16" stroke="#334155" strokeWidth="1.6" />
                {/* Window Dots */}
                <circle cx="74" cy="26" r="2" fill="#ffffff" />
                <circle cx="81" cy="26" r="2" fill="#94a3b8" />
                <circle cx="88" cy="26" r="2" fill="#64748b" />
                {/* Active Code Bar */}
                <line x1="98" y1="26" x2="126" y2="26" stroke="#38bdf8" strokeWidth="1.5" strokeLinecap="round" />
              </g>
            </svg>
          </div>
        </div>
      );

    // 3. SEO & DIGITAL GROWTH: 3D Holographic Orbit Radar & Ascending Growth Vector
    case 'seo-radar':
      return (
        <div className="relative w-full h-36 flex items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-b from-blue-50/50 via-white to-transparent p-4 border border-blue-100/50 perspective-1000">
          <div style={depthTransform} className="relative w-52 h-28 flex items-center justify-center transform-style-3d">
            <svg viewBox="0 0 200 110" fill="none" className="w-full h-full drop-shadow-sm">
              {/* Concentric Gimbal Radar Rings */}
              <g style={{ transformOrigin: '70px 58px' }}>
                <ellipse cx="70" cy="58" rx="22" ry="14" stroke="#bfdbfe" strokeWidth="1.2" />
                <ellipse cx="70" cy="58" rx="46" ry="28" stroke="#93c5fd" strokeWidth="1.2" strokeDasharray="4 4" className="animate-3d-radar-sweep" />
                <ellipse cx="70" cy="58" rx="66" ry="40" stroke="#dbeafe" strokeWidth="1" />
              </g>

              {/* Expanding Radar Ping Waves */}
              <circle cx="70" cy="58" r="18" fill="#3b82f6" fillOpacity="0.15" className="animate-3d-radar-ring" style={{ transformOrigin: '70px 58px' }} />
              <circle cx="70" cy="58" r="5" fill="#2563eb" stroke="#ffffff" strokeWidth="1.5" />

              {/* 3D Ascending Growth Vector Curve */}
              <path 
                d="M40 85 Q 85 76, 120 46 T 172 16" 
                stroke="#1d4ed8" 
                strokeWidth="2.5" 
                strokeLinecap="round" 
              />

              {/* Dynamic Gradient Area Under Curve */}
              <path 
                d="M40 85 Q 85 76, 120 46 T 172 16 L 172 96 L 40 96 Z" 
                fill="url(#seo3dGrad)" 
                opacity="0.25" 
              />
              <defs>
                <linearGradient id="seo3dGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#2563eb" />
                  <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
                </linearGradient>
              </defs>

              {/* 3D Bar Graph Pillars */}
              <g className="animate-3d-wave">
                <rect x="120" y="58" width="6" height="28" rx="2" fill="#bfdbfe" />
                <rect x="134" y="44" width="6" height="42" rx="2" fill="#60a5fa" />
                <rect x="148" y="28" width="6" height="58" rx="2" fill="#2563eb" />
              </g>

              {/* Top High-Rank Target Beacon */}
              <circle cx="172" cy="16" r="6" fill="#1d4ed8" stroke="#ffffff" strokeWidth="2" />
              <circle cx="172" cy="16" r="2.5" fill="#ffffff" />
            </svg>
          </div>
        </div>
      );

    // 4. BUSINESS SOLUTIONS: 3D Connected Enterprise Data Hub & Pipeline
    case 'business-nodes':
      return (
        <div className="relative w-full h-36 flex items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-b from-slate-50/90 via-white to-transparent p-4 border border-slate-200/60 perspective-1000">
          <div style={depthTransform} className="relative w-52 h-28 flex items-center justify-center transform-style-3d">
            <svg viewBox="0 0 200 110" fill="none" className="w-full h-full drop-shadow-sm">
              {/* Data Flow Transmission Pipelines */}
              <path d="M72 36 H96 V54 H130" stroke="#64748b" strokeWidth="1.8" className="animate-3d-pipeline" />
              <path d="M72 76 H96 V56 H130" stroke="#64748b" strokeWidth="1.8" className="animate-3d-pipeline" />

              {/* Left Source Module 1 */}
              <g className="animate-3d-float-1">
                <rect x="30" y="22" width="42" height="28" rx="8" fill="#ffffff" stroke="#94a3b8" strokeWidth="1.5" />
                <line x1="38" y1="31" x2="60" y2="31" stroke="#475569" strokeWidth="2" strokeLinecap="round" />
                <line x1="38" y1="39" x2="52" y2="39" stroke="#cbd5e1" strokeWidth="1.5" strokeLinecap="round" />
                <circle cx="64" cy="36" r="3" fill="#10b981" />
              </g>

              {/* Left Source Module 2 */}
              <g className="animate-3d-float-2">
                <rect x="30" y="62" width="42" height="28" rx="8" fill="#ffffff" stroke="#94a3b8" strokeWidth="1.5" />
                <line x1="38" y1="71" x2="60" y2="71" stroke="#475569" strokeWidth="2" strokeLinecap="round" />
                <line x1="38" y1="79" x2="52" y2="79" stroke="#cbd5e1" strokeWidth="1.5" strokeLinecap="round" />
                <circle cx="64" cy="76" r="3" fill="#3b82f6" />
              </g>

              {/* Central Transformer Hub Node */}
              <circle cx="96" cy="55" r="7" fill="#e2e8f0" stroke="#475569" strokeWidth="1.5" />
              <circle cx="96" cy="55" r="3" fill="#090d16" />

              {/* Right Enterprise Integration Hub (3D Dark Obsidian Unit) */}
              <g className="animate-3d-float-3">
                <rect x="130" y="38" width="46" height="34" rx="9" fill="#090d16" stroke="#334155" strokeWidth="1.8" />
                <line x1="140" y1="50" x2="166" y2="50" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" />
                <line x1="140" y1="58" x2="158" y2="58" stroke="#94a3b8" strokeWidth="1.5" strokeLinecap="round" />
                <circle cx="166" cy="58" r="2.5" fill="#38bdf8" />
              </g>
            </svg>
          </div>
        </div>
      );

    // 5. TRADING SOLUTIONS: 3D Holographic Candlestick Wave & Market Grid
    case 'trading-charts':
      return (
        <div className="relative w-full h-36 flex items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-b from-teal-50/50 via-white to-transparent p-4 border border-teal-100/50 perspective-1000">
          <div style={depthTransform} className="relative w-52 h-28 flex items-center justify-center transform-style-3d">
            <svg viewBox="0 0 200 110" fill="none" className="w-full h-full drop-shadow-sm">
              {/* 3D Perspective Grid Background */}
              <line x1="25" y1="28" x2="175" y2="28" stroke="#ccfbf1" strokeWidth="1" strokeDasharray="4 4" />
              <line x1="25" y1="55" x2="175" y2="55" stroke="#ccfbf1" strokeWidth="1" strokeDasharray="4 4" />
              <line x1="25" y1="82" x2="175" y2="82" stroke="#ccfbf1" strokeWidth="1" strokeDasharray="4 4" />

              {/* 3D Oscillating Candlesticks */}
              <g className="animate-3d-wave">
                {/* Candle 1 */}
                <line x1="45" y1="42" x2="45" y2="80" stroke="#5eead4" strokeWidth="1.2" />
                <rect x="41" y="52" width="8" height="20" rx="2" fill="#14b8a6" />

                {/* Candle 2 */}
                <line x1="75" y1="32" x2="75" y2="70" stroke="#5eead4" strokeWidth="1.2" />
                <rect x="71" y="38" width="8" height="18" rx="2" fill="#0d9488" />

                {/* Candle 3 */}
                <line x1="105" y1="20" x2="105" y2="65" stroke="#5eead4" strokeWidth="1.2" />
                <rect x="101" y="28" width="8" height="24" rx="2" fill="#0f766e" />

                {/* Candle 4 */}
                <line x1="135" y1="12" x2="135" y2="52" stroke="#5eead4" strokeWidth="1.2" />
                <rect x="131" y="18" width="8" height="22" rx="2" fill="#14b8a6" />
              </g>

              {/* Smooth Spline Trend Wave */}
              <path 
                d="M40 75 Q 75 56, 105 35 T 168 14" 
                stroke="#0d9488" 
                strokeWidth="2.5" 
                strokeLinecap="round" 
              />
              <circle cx="168" cy="14" r="5.5" fill="#0f766e" stroke="#ffffff" strokeWidth="2" />
              <circle cx="168" cy="14" r="2" fill="#ffffff" />
            </svg>
          </div>
        </div>
      );

    default:
      return null;
  }
}
