'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, X, CheckCircle2, ShieldCheck, Zap } from 'lucide-react';

// =========================================================================
// VIBRANT COLORFUL LINE-ART ICONS (MATCHING EXACT SCREENSHOT)
// =========================================================================

// 01. Real Estate (Vibrant Coral / Red-Orange)
const RealEstateIcon = () => (
  <svg 
    className="w-11 h-11 sm:w-13 sm:h-13 transition-transform duration-300 group-hover:scale-110" 
    viewBox="0 0 48 48" 
    fill="none" 
    stroke="#ea580c" 
    strokeWidth="2.2" 
    strokeLinecap="round" 
    strokeLinejoin="round"
  >
    {/* Left Building with Antenna & Pin */}
    <rect x="7" y="24" width="9" height="18" rx="1.5" />
    <line x1="11.5" y1="24" x2="11.5" y2="16" />
    <circle cx="11.5" cy="14" r="2.2" fill="#ea580c" />
    
    {/* Center Tall Tower */}
    <rect x="18" y="10" width="13" height="32" rx="1.5" />
    <line x1="24.5" y1="16" x2="24.5" y2="18.5" />
    <line x1="24.5" y1="24" x2="24.5" y2="26.5" />
    <line x1="24.5" y1="32" x2="24.5" y2="34.5" />
    
    {/* Right Tower */}
    <path d="M31 18 H41 V42 H31" />
    <line x1="36" y1="24" x2="36" y2="26.5" />
    <line x1="36" y1="32" x2="36" y2="34.5" />
    
    {/* Ground Baseline */}
    <line x1="4" y1="42" x2="44" y2="42" strokeWidth="2.2" />
  </svg>
);

// 02. FinTech (Vibrant Magenta / Hot Pink)
const FinTechIcon = () => (
  <svg 
    className="w-11 h-11 sm:w-13 sm:h-13 transition-transform duration-300 group-hover:scale-110" 
    viewBox="0 0 48 48" 
    fill="none" 
    stroke="#db2777" 
    strokeWidth="2.2" 
    strokeLinecap="round" 
    strokeLinejoin="round"
  >
    {/* Coin Symbol */}
    <circle cx="29" cy="14" r="7.5" />
    <path d="M29 10 V18 M26.5 12 H31.5 C32.2 12 32.8 12.5 32.8 13.2 C32.8 14 32.2 14.3 31.2 14.6 C30.2 14.9 29.5 15.2 29.5 16 C29.5 16.8 30.2 17.2 31.5 17.2 H26.5" strokeWidth="1.8" />
    
    {/* Hand Offering / Presenting */}
    <path d="M7 32 H13 L24 28 C26.5 27 29 27.5 31.5 29 L39.5 31.5 C41 32 41.5 33.5 40.5 35 L36 39.5 H19 L11 41.5 H7 V32 Z" />
    <path d="M19 29.5 L15 32" />
