'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { 
  Sparkles, 
  Home, 
  ArrowLeft, 
  Phone, 
  Compass, 
  Layers, 
  Bot, 
  Search,
  ArrowRight
} from 'lucide-react';
import AnimatedButton from '../components/ui/AnimatedButton';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col bg-[#fcfdfe] text-slate-900 selection:bg-slate-900 selection:text-white">
      {/* Top Navigation */}
      <Navbar />

      <main className="flex-1 relative flex items-center justify-center py-16 sm:py-24 px-4 sm:px-6 lg:px-10 overflow-hidden">
        {/* ===================================================
            LUMINOUS SILVER & WHITE AMBIENT BACKGROUND
           =================================================== */}
        <div className="absolute inset-0 pointer-events-none select-none" aria-hidden="true">
          {/* Central Silver Spotlight Glow */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] sm:w-[1100px] h-[500px] bg-gradient-to-b from-slate-200/50 via-slate-100/20 to-transparent blur-3xl rounded-full" />
          
          {/* Subtle Ambient Dots */}
          <div 
            className="absolute inset-0 opacity-[0.04]"
            style={{
              backgroundImage: `radial-gradient(#0f172a 1px, transparent 1px)`,
              backgroundSize: '24px 24px'
            }}
          />

          {/* Floating Subtle Metallic Orbs */}
          <div className="absolute top-1/4 left-1/5 w-64 h-64 bg-slate-200/30 rounded-full blur-[80px]" />
          <div className="absolute bottom-1/4 right-1/5 w-64 h-64 bg-slate-300/30 rounded-full blur-[80px]" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto text-center flex flex-col items-center">
          
          {/* Eyebrow Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-100 border border-slate-200/90 text-slate-800 text-[11px] font-bold tracking-[0.22em] uppercase mb-4 shadow-2xs">
            <Sparkles className="w-3.5 h-3.5 text-slate-700 animate-pulse" />
            <span>ERROR 404 • PAGE NOT FOUND</span>
          </div>

          {/* Giant Dual-Tone 404 Headline */}
          <div className="relative select-none my-2">
            <h1 className="text-8xl sm:text-9xl lg:text-[150px] font-black tracking-tighter leading-none bg-gradient-to-r from-slate-950 via-slate-700 to-slate-400 bg-clip-text text-transparent drop-shadow-sm">
              404
            </h1>
            <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-48 h-1 bg-gradient-to-r from-transparent via-slate-900 to-transparent rounded-full opacity-30" />
          </div>

          {/* Main Title & Description */}
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-950 tracking-tight mt-4 mb-3">
            Lost in the Digital Dimension?
          </h2>
          <p className="text-sm sm:text-base text-slate-600 max-w-lg mx-auto font-normal leading-relaxed mb-8">
            The link you followed may be broken, or the page may have been removed. Let&apos;s get you back to engineering the future.
          </p>

          {/* Master Action Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
            <AnimatedButton href="/" size="md" showArrow={true}>
              Back to Homepage
            </AnimatedButton>
            
            <Link
              href="/contact"
              className="h-[54px] sm:h-[58px] px-8 rounded-full border border-slate-300 bg-white hover:bg-slate-100 text-slate-900 font-bold text-[15px] sm:text-[16px] flex items-center justify-center gap-2 transition-all shadow-xs hover:shadow-md cursor-pointer"
            >
              <Phone className="w-4 h-4 text-slate-700" />
              <span>Contact Support</span>
            </Link>
          </div>

          {/* Quick Helpful Destinations Grid */}
          <div className="w-full max-w-2xl pt-8 border-t border-slate-200/80">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-4">
              Or Explore Popular Destinations
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              
              <Link 
                href="/#services-section" 
                className="group p-4 rounded-xl bg-white border border-slate-200/90 hover:border-slate-400 shadow-2xs hover:shadow-sm transition-all text-left flex items-center justify-between"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center text-slate-800 group-hover:bg-slate-950 group-hover:text-white transition-colors">
                    <Layers className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-950">Our Services</h4>
                    <span className="text-[11px] text-slate-500 font-normal">Explore capabilities</span>
                  </div>
                </div>
                <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-slate-950 group-hover:translate-x-1 transition-all" />
              </Link>

              <Link 
                href="/ai/agentic-ai" 
                className="group p-4 rounded-xl bg-white border border-slate-200/90 hover:border-slate-400 shadow-2xs hover:shadow-sm transition-all text-left flex items-center justify-between"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center text-slate-800 group-hover:bg-slate-950 group-hover:text-white transition-colors">
                    <Bot className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-950">Agentic AI</h4>
                    <span className="text-[11px] text-slate-500 font-normal">Autonomous stacks</span>
                  </div>
                </div>
                <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-slate-950 group-hover:translate-x-1 transition-all" />
              </Link>

              <Link 
                href="/contact" 
                className="group p-4 rounded-xl bg-white border border-slate-200/90 hover:border-slate-400 shadow-2xs hover:shadow-sm transition-all text-left flex items-center justify-between"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center text-slate-800 group-hover:bg-slate-950 group-hover:text-white transition-colors">
                    <Compass className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-950">Get in Touch</h4>
                    <span className="text-[11px] text-slate-500 font-normal">Book consultation</span>
                  </div>
                </div>
                <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-slate-950 group-hover:translate-x-1 transition-all" />
              </Link>

            </div>
          </div>

        </div>
      </main>

      {/* Bottom Footer */}
      <Footer />
    </div>
  );
}
