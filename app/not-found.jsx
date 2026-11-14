import React from 'react';
import Link from 'next/link';
import { 
  Sparkles, 
  Phone, 
  Compass, 
  Layers, 
  Bot, 
  ArrowRight
} from 'lucide-react';
import AnimatedButton from '../components/ui/AnimatedButton';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col bg-[#090A0D] text-slate-100 selection:bg-[#C8CDD4] selection:text-[#090A0D]">
      {/* Top Navigation */}
      <Navbar />

      <main className="flex-1 relative flex items-center justify-center py-16 sm:py-24 px-4 sm:px-6 lg:px-10 overflow-hidden">
        {/* ===================================================
            LUMINOUS SILVER & CHARCOAL AMBIENT BACKGROUND
           =================================================== */}
        <div className="absolute inset-0 pointer-events-none select-none" aria-hidden="true">
          {/* Central Silver Spotlight Glow */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] sm:w-[1100px] h-[500px] bg-gradient-to-b from-[rgba(200,205,212,0.08)] via-[rgba(240,235,225,0.03)] to-transparent blur-3xl rounded-full" />
          
          {/* Subtle Ambient Dots */}
          <div className="absolute inset-0 opacity-[0.03] unified-bg-matrix" />

          {/* Floating Subtle Metallic Orbs */}
          <div className="absolute top-1/4 left-1/5 w-64 h-64 bg-[rgba(200,205,212,0.04)] rounded-full blur-[80px]" />
          <div className="absolute bottom-1/4 right-1/5 w-64 h-64 bg-[rgba(200,205,212,0.04)] rounded-full blur-[80px]" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto text-center flex flex-col items-center">
          
          {/* Eyebrow Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-[rgba(200,205,212,0.15)] text-[#C8CDD4] text-[11px] font-bold tracking-[0.22em] uppercase mb-4 shadow-2xs">
            <Sparkles className="w-3.5 h-3.5 text-[#C8CDD4] animate-pulse" />
            <span>ERROR 404 • PAGE NOT FOUND</span>
          </div>

          {/* Giant Metallic 404 Headline */}
          <div className="relative select-none my-2">
            <h1 className="text-8xl sm:text-9xl lg:text-[150px] font-black tracking-tighter leading-none text-gradient-silver drop-shadow-sm">
              404
            </h1>
            <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-48 h-1 bg-gradient-to-r from-transparent via-[#C8CDD4] to-transparent rounded-full opacity-30" />
          </div>

          {/* Main Title & Description */}
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight mt-4 mb-3">
            Lost in the Digital Dimension?
          </h2>
          <p className="text-sm sm:text-base text-[#89919D] max-w-lg mx-auto font-normal leading-relaxed mb-8">
            The link you followed may be broken, or the page may have been removed. Let&apos;s get you back to engineering the future.
          </p>

          {/* Master Action Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
            <AnimatedButton href="/" size="md" showArrow={true}>
              Back to Homepage
            </AnimatedButton>
            
            <Link
              href="/contact"
              className="h-[54px] sm:h-[58px] px-8 rounded-full border border-[rgba(200,205,212,0.2)] bg-[#111318] hover:bg-[#161a22] text-white font-bold text-[15px] sm:text-[16px] flex items-center justify-center gap-2 transition-all shadow-xs hover:border-[#C8CDD4]/40 cursor-pointer"
            >
              <Phone className="w-4 h-4 text-[#C8CDD4]" />
              <span>Contact Support</span>
            </Link>
          </div>

          {/* Quick Helpful Destinations Grid */}
          <div className="w-full max-w-2xl pt-8 border-t border-[rgba(200,205,212,0.1)]">
            <p className="text-xs font-bold uppercase tracking-wider text-[#89919D] mb-4">
              Or Explore Popular Destinations
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              
              <Link 
                href="/#services-section" 
                className="group p-4 rounded-xl bg-[#111318] border border-[rgba(200,205,212,0.12)] hover:border-[rgba(200,205,212,0.35)] shadow-2xs hover:shadow-sm transition-all text-left flex items-center justify-between"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-[#161a22] flex items-center justify-center text-[#C8CDD4] group-hover:bg-[#C8CDD4] group-hover:text-[#090A0D] transition-colors">
                    <Layers className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-white">Our Services</h4>
                    <span className="text-[11px] text-[#89919D] font-normal">Explore capabilities</span>
                  </div>
                </div>
                <ArrowRight className="w-3.5 h-3.5 text-[#89919D] group-hover:text-[#C8CDD4] group-hover:translate-x-1 transition-all" />
              </Link>

              <Link 
                href="/ai/agentic-ai" 
                className="group p-4 rounded-xl bg-[#111318] border border-[rgba(200,205,212,0.12)] hover:border-[rgba(200,205,212,0.35)] shadow-2xs hover:shadow-sm transition-all text-left flex items-center justify-between"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-[#161a22] flex items-center justify-center text-[#C8CDD4] group-hover:bg-[#C8CDD4] group-hover:text-[#090A0D] transition-colors">
                    <Bot className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-white">Agentic AI</h4>
                    <span className="text-[11px] text-[#89919D] font-normal">Autonomous stacks</span>
                  </div>
                </div>
                <ArrowRight className="w-3.5 h-3.5 text-[#89919D] group-hover:text-[#C8CDD4] group-hover:translate-x-1 transition-all" />
              </Link>

              <Link 
                href="/contact" 
                className="group p-4 rounded-xl bg-[#111318] border border-[rgba(200,205,212,0.12)] hover:border-[rgba(200,205,212,0.35)] shadow-2xs hover:shadow-sm transition-all text-left flex items-center justify-between"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-[#161a22] flex items-center justify-center text-[#C8CDD4] group-hover:bg-[#C8CDD4] group-hover:text-[#090A0D] transition-colors">
                    <Compass className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-white">Get in Touch</h4>
                    <span className="text-[11px] text-[#89919D] font-normal">Book consultation</span>
                  </div>
                </div>
                <ArrowRight className="w-3.5 h-3.5 text-[#89919D] group-hover:text-[#C8CDD4] group-hover:translate-x-1 transition-all" />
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
