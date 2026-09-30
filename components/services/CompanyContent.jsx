'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { 
  Building2, 
  Users, 
  Award, 
  Briefcase, 
  Heart, 
  BookOpen, 
  Sparkles, 
  CheckCircle2, 
  ArrowRight,
  ShieldCheck,
  Zap,
  Server
} from 'lucide-react';
import Navbar from '../Navbar';
import Footer from '../Footer';
import ContactSection from '../ContactSection';
import AnimatedButton from '../ui/AnimatedButton';

export default function CompanyContent({
  pageTitle = 'About Emperor Smart Solutions',
  eyebrowText = 'ABOUT EMPEROR SMART SOLUTIONS',
  heroSpan1 = 'Engineering the Future of ',
  heroSpan2 = 'Enterprise Technology',
  heroDescription = 'Emperor Smart Solutions is a global enterprise software engineering and AI consultancy partner. We partner with forward-thinking enterprises, startups, and Fortune 500 companies to build scalable web platforms, AI systems, and cloud infrastructure.',
  heroImage = null,
  items = []
}) {
  return (
    <div className="min-h-screen bg-[#ffffff] text-slate-900 selection:bg-slate-900 selection:text-white">
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 sm:pt-40 sm:pb-28 px-4 sm:px-6 lg:px-10 bg-[#090d14] text-white overflow-hidden">
        <div className="absolute inset-0 pointer-events-none select-none" aria-hidden="true">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[400px] bg-gradient-to-b from-white/10 via-slate-400/5 to-transparent blur-3xl" />
          <div className="absolute inset-0 opacity-[0.04]" style={{ backgroundImage: `radial-gradient(rgba(255, 255, 255, 0.7) 1px, transparent 1px)`, backgroundSize: '28px 28px' }} />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/10 border border-white/20 backdrop-blur-md mb-6">
                <Sparkles className="w-4 h-4 text-cyan-400" />
                <span className="text-[11.5px] font-bold tracking-[0.22em] text-slate-200 uppercase">
                  {eyebrowText}
                </span>
              </div>

              <h1 className="text-4xl sm:text-6xl lg:text-[60px] font-extrabold tracking-tight text-white leading-[1.1]">
                <span>{heroSpan1}</span>
                <span className="bg-gradient-to-r from-blue-400 via-indigo-300 to-rose-400 bg-clip-text text-transparent">
                  {heroSpan2}
                </span>
              </h1>

              <p className="mt-6 text-lg sm:text-xl text-slate-300 leading-relaxed font-normal">
                {heroDescription}
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-4 sm:gap-6">
                <AnimatedButton href="/contact" size="md" showArrow={true}>
                  Connect With Our Leadership
                </AnimatedButton>
                <div className="flex items-center gap-2 text-sm text-slate-300 font-medium">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>ISO 27001 &amp; ISO 9001 Certified Enterprise</span>
                </div>
              </div>
            </div>

            {/* Right Column: 3D Enterprise Headquarters Illustration */}
            <div className="lg:col-span-5 flex justify-center lg:justify-end items-center relative py-6">
              <div className="absolute w-72 h-72 sm:w-96 sm:h-96 rounded-full bg-gradient-to-tr from-blue-500/20 via-indigo-500/10 to-transparent blur-3xl pointer-events-none select-none" />
              <div className="relative z-10 w-full max-w-lg rounded-3xl overflow-hidden border border-white/20 shadow-[0_25px_60px_rgba(0,0,0,0.5)] transform hover:scale-[1.02] transition-transform duration-500 bg-[#0d121d]">
                <Image 
                  src={heroImage || "/images/about_hero_illustration.jpg"}
                  alt={`${pageTitle} Illustration`}
                  width={600}
                  height={450}
                  className="w-full h-auto object-cover"
                  priority
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Section */}
      {items.length > 0 && (
        <section className="py-16 sm:py-24 px-4 sm:px-6 lg:px-10 bg-[#f8fafc] border-t border-slate-200/80">
          <div className="max-w-7xl mx-auto">
            <div className="max-w-3xl mb-14">
              <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-950">
                <span>Core Pillars of </span>
                <span className="bg-gradient-to-r from-slate-950 via-slate-700 to-slate-400 bg-clip-text text-transparent">
                  {pageTitle}
                </span>
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {items.map((item, idx) => (
                <div 
                  key={idx}
                  className="group p-8 rounded-3xl bg-white border border-slate-200/90 shadow-[0_4px_20px_rgba(0,0,0,0.03)] hover:shadow-[0_16px_36px_-10px_rgba(0,0,0,0.08)] hover:border-slate-300 transition-all duration-300"
                >
                  <div className="w-12 h-12 rounded-2xl bg-slate-900 text-white flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                    <Sparkles className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-950 mb-2 tracking-tight">
                    {item.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed font-normal">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <ContactSection />
      <Footer />
    </div>
  );
}
