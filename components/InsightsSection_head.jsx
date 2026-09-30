'use client';

import React from 'react';
import Link from 'next/link';
import { Sparkles, ArrowRight, Clock, BookOpen, Bot, TrendingUp, Users, Cpu } from 'lucide-react';
import { INSIGHTS } from '../data/insights';
import AnimatedButton from './ui/AnimatedButton';

// =========================================================================
// HIGH-FIDELITY VECTOR ILLUSTRATIONS IN WHITE / SILVER / TECH PALETTE
// =========================================================================

// 1. Developer Supervising Autonomous AI Agents
const DeveloperAgentsIllustration = () => (
  <div className="relative w-full h-44 sm:h-48 bg-gradient-to-b from-slate-100/90 via-slate-50/80 to-white flex items-center justify-center p-4 overflow-hidden border-b border-slate-100">
    {/* Grid Background */}
    <div 
      className="absolute inset-0 opacity-[0.05]"
      style={{
        backgroundImage: `radial-gradient(#0f172a 1px, transparent 1px)`,
        backgroundSize: '16px 16px'
      }}
    />

    {/* Developer Workspace Graphic */}
    <svg className="w-full h-full max-h-36 select-none" viewBox="0 0 320 160" fill="none">
      {/* Top Banner Tag */}
      <rect x="70" y="8" width="180" height="20" rx="10" fill="#ffffff" stroke="#e2e8f0" strokeWidth="1" />
      <text x="160" y="22" textAnchor="middle" fontFamily="system-ui, sans-serif" fontSize="8.5" fontWeight="700" fill="#1e293b" letterSpacing="0.2">
        Changing Developer Roles
      </text>

      {/* Main Agent Dashboard Window */}
      <rect x="95" y="38" width="130" height="82" rx="8" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />
      <rect x="95" y="38" width="130" height="16" rx="8" fill="#0f172a" />
      <circle cx="106" cy="46" r="2.5" fill="#ef4444" />
      <circle cx="114" cy="46" r="2.5" fill="#f59e0b" />
      <circle cx="122" cy="46" r="2.5" fill="#10b981" />
      <text x="160" y="49" textAnchor="middle" fontFamily="system-ui, sans-serif" fontSize="7.5" fontWeight="600" fill="#94a3b8">
        AGENT DASHBOARD
      </text>

      {/* Code / Flow Nodes inside Monitor */}
      <rect x="105" y="62" width="50" height="6" rx="2" fill="#e2e8f0" />
      <rect x="105" y="73" width="70" height="6" rx="2" fill="#3b82f6" fillOpacity="0.2" />
      <rect x="105" y="84" width="40" height="6" rx="2" fill="#e2e8f0" />
      <rect x="105" y="95" width="80" height="6" rx="2" fill="#10b981" fillOpacity="0.2" />

      {/* Monitor Stand */}
      <path d="M152 120 L148 135 H172 L168 120 Z" fill="#94a3b8" />
      <rect x="140" y="135" width="40" height="4" rx="2" fill="#64748b" />

      {/* Left Node: Code Agent */}
      <g className="transition-transform duration-300 group-hover:-translate-x-1">
        <circle cx="45" cy="70" r="18" fill="#ffffff" stroke="#3b82f6" strokeWidth="1.5" />
        <rect x="36" y="66" width="18" height="8" rx="2" fill="#3b82f6" fillOpacity="0.15" />
        <path d="M41 70 L49 70" stroke="#2563eb" strokeWidth="1.5" strokeLinecap="round" />
        <text x="45" y="98" textAnchor="middle" fontFamily="system-ui, sans-serif" fontSize="7" fontWeight="700" fill="#475569">
          Code Agent
        </text>
