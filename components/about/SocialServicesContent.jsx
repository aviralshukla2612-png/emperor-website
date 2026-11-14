'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { 
  Heart, 
  GraduationCap, 
  Leaf, 
  Code2, 
  Users, 
  Globe, 
  ArrowRight, 
  ChevronLeft, 
  ChevronRight, 
  Sparkles,
  CheckCircle2,
  Building2,
  Share2
} from 'lucide-react';
import Navbar from '../Navbar';
import Footer from '../Footer';

const CSR_SLIDES = [
  {
    id: 1,
    tag: 'COMMUNITY DRIVE 2026',
    title: 'Youth Digital Skills Empowerment',
    subtitle: 'Providing underprivileged youth with hands-on coding bootcamps & tech kits.'
  },
  {
    id: 2,
    tag: 'GREEN INITIATIVE',
    title: 'Sustainable Cloud & Clean Computing',
    subtitle: 'Optimizing cloud workloads to reduce carbon emissions across all enterprise deployments.'
  },
  {
    id: 3,
    tag: 'PRO-BONO IMPACT',
    title: 'Software for Non-Profit Charities',
    subtitle: 'Empowering local NGOs with custom donation platforms and digital operations.'
  },
  {
    id: 4,
    tag: 'STEM EDUCATION',
    title: 'Girls Who Code & STEM Mentorship',
    subtitle: 'Bridging the gender gap in technology through weekly mentorship programs.'
  },
  {
    id: 5,
    tag: 'DISASTER RELIEF',
    title: 'Emergency Aid & Rapid Response Tech',
    subtitle: 'Deploying real-time communication tools and supply coordination software during crises.'
  },
  {
    id: 6,
    tag: 'COMMUNITY UPLIFT',
    title: 'Local Literacy & Equipment Drives',
    subtitle: 'Refurbishing and distributing workstations to schools in underserved regions.'
  }
];

const CSR_PILLARS = [
  {
    icon: GraduationCap,
    title: 'Digital Literacy & Tech Education',
    description: 'We conduct free weekend coding workshops, mentor high-school students, and sponsor digital certifications for underrepresented youths entering software engineering.',
    metrics: '5,000+ Students Mentored'
  },
  {
    icon: Leaf,
    title: 'Green Computing & Sustainability',
    description: 'We engineer carbon-aware software architectures, prioritize renewable-powered data centers, and implement responsible e-waste recycling throughout our operations.',
    metrics: '40% Compute Carbon Reduction'
  },
  {
    icon: Code2,
    title: 'Pro-Bono Non-Profit Engineering',
    description: 'Our senior engineers dedicate pro-bono development sprints to build web portals, donation tools, and volunteer management software for verified charities.',
    metrics: '1,200+ Annual Pro-Bono Hours'
  },
  {
    icon: Users,
    title: 'Diversity, Inclusion & Equality',
    description: 'We believe innovation thrives in an inclusive environment. We sponsor STEM scholarships for women and foster accessible career pathways in enterprise tech.',
    metrics: '100% Equal Opportunity Policy'
  }
];

const IMPACT_STATS = [
  { value: '5,000+', label: 'Students & Youths Trained in Tech' },
  { value: '1,200+', label: 'Pro-Bono Engineering Hours' },
  { value: '40%', label: 'Cloud Carbon Footprint Reduced' },
  { value: '25+', label: 'Non-Profit Organizations Empowered' }
];

export default function SocialServicesContent() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  // Auto-advance slides every 4.5 seconds
  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % CSR_SLIDES.length);
    }, 4500);
    return () => clearInterval(interval);
  }, [isPaused]);

  return (
    <div className="min-h-screen bg-[#06070a] text-white selection:bg-[#C8CDD4] selection:text-[#090A0D]">
      <Navbar />

      {/* =========================================================================
          HERO & CSR COMMITMENT SECTION (MATCHES SCREENSHOT EXACTLY)
          ========================================================================= */}
      <section className="relative pt-32 sm:pt-40 pb-20 sm:pb-28 px-4 sm:px-6 lg:px-12 overflow-hidden">
        {/* Ambient Subtle Radial Glows */}
        <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] bg-gradient-to-r from-white/[0.04] via-emerald-500/[0.03] to-transparent blur-[140px] pointer-events-none rounded-full" />
        <div className="absolute top-1/2 right-10 w-[450px] h-[450px] bg-gradient-to-l from-white/[0.03] via-blue-500/[0.02] to-transparent blur-[130px] pointer-events-none rounded-full" />

        <div className="relative z-10 max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            
            {/* ================= LEFT COLUMN: COMING SOON CAROUSEL BOX ================= */}
            <div 
              className="lg:col-span-6 w-full flex flex-col items-center"
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
            >
              {/* White Box with Diagonal COMING SOON text (as requested by user) */}
              <div className="relative w-full aspect-[4/3] sm:aspect-[16/11] max-w-[560px] rounded-2xl sm:rounded-3xl bg-white border border-slate-200 overflow-hidden shadow-2xl flex items-center justify-center group cursor-pointer">
                
                {/* Subtle Grid / Texture for depth */}
                <div 
                  className="absolute inset-0 opacity-[0.03] pointer-events-none"
                  style={{
                    backgroundImage: 'radial-gradient(circle at 1px 1px, #000 1px, transparent 0)',
                    backgroundSize: '24px 24px'
                  }}
                />

                {/* Badge Top Left */}
                <div className="absolute top-4 left-4 sm:top-6 sm:left-6 z-10">
                  <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/[0.06] border border-black/10 backdrop-blur-sm">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                    <span className="text-[11px] font-bold tracking-wider text-slate-800 uppercase font-mono">
                      {CSR_SLIDES[activeSlide].tag}
                    </span>
                  </div>
                </div>

                {/* Slide Counter Top Right */}
                <div className="absolute top-4 right-4 sm:top-6 sm:right-6 z-10 font-mono text-xs font-bold text-slate-400 bg-black/[0.04] px-2.5 py-1 rounded-full border border-black/5">
                  0{activeSlide + 1} / 0{CSR_SLIDES.length}
                </div>

                {/* Large Center Slanted COMING SOON Text */}
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden">
                  <span className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-[0.22em] sm:tracking-[0.28em] text-black uppercase -rotate-45 whitespace-nowrap drop-shadow-[0_2px_12px_rgba(0,0,0,0.18)] transition-transform duration-500 group-hover:scale-105">
                    COMING SOON
                  </span>
                </div>

                {/* Bottom Overlay Info Pill */}
                <div className="absolute bottom-4 left-4 right-4 sm:bottom-6 sm:left-6 sm:right-6 z-10 bg-white/90 backdrop-blur-md p-4 rounded-xl border border-slate-200 shadow-lg">
                  <h4 className="text-slate-900 font-bold text-sm sm:text-base leading-snug">
                    {CSR_SLIDES[activeSlide].title}
                  </h4>
                  <p className="text-slate-600 text-xs sm:text-[13px] mt-1 line-clamp-1">
                    {CSR_SLIDES[activeSlide].subtitle}
                  </p>
                </div>
              </div>

              {/* Pagination Dots / Bars Matching Screenshot Exactly */}
              <div className="flex items-center justify-center gap-2 sm:gap-2.5 mt-5">
                {CSR_SLIDES.map((slide, idx) => {
                  const isActive = idx === activeSlide;
                  return (
                    <button
                      key={slide.id}
                      type="button"
                      onClick={() => setActiveSlide(idx)}
                      className={`h-2 rounded-full transition-all duration-300 focus:outline-none ${
                        isActive
                          ? 'w-10 sm:w-12 bg-white shadow-[0_0_12px_rgba(255,255,255,0.8)]'
                          : 'w-6 sm:w-8 bg-white/20 hover:bg-white/40'
                      }`}
                      aria-label={`Go to slide ${idx + 1}`}
                    />
                  );
                })}
              </div>
            </div>

            {/* ================= RIGHT COLUMN: COMMITMENT TEXT (EXACT TEXT FROM SCREENSHOT) ================= */}
            <div className="lg:col-span-6 flex flex-col justify-center">
              {/* Main Heading Matching Screenshot */}
              <h1 className="text-3xl sm:text-4xl lg:text-[46px] font-extrabold tracking-tight text-white leading-[1.18] mb-6">
                <span className="bg-gradient-to-r from-[#D8DCE3] via-white to-[#9FA8B7] bg-clip-text text-transparent">
                  Our Commitment
                </span>{' '}
                to Corporate Social Responsibility
              </h1>

              {/* Exact Paragraph 1 from screenshot */}
              <p className="text-base sm:text-[16.5px] text-[#A6B0BE] leading-relaxed mb-5 font-normal">
                At Emperor Smart Solutions, we believe in creating impact beyond business. Guided by our core values of being Unified, Confident, Reliable, and Transformative, our Corporate Social Responsibility (CSR) initiatives focus on driving meaningful change in communities and industries alike.
              </p>

              {/* Exact Paragraph 2 from screenshot */}
              <p className="text-base sm:text-[16.5px] text-[#A6B0BE] leading-relaxed mb-5 font-normal">
                We are committed to leveraging our expertise in technology to support education, sustainability, and community development. From empowering underprivileged youth with digital skills to adopting eco-friendly practices in our operations, we strive to contribute to a better, more inclusive future.
              </p>

              {/* Exact Paragraph 3 from screenshot */}
              <p className="text-base sm:text-[16.5px] text-[#A6B0BE] leading-relaxed font-normal">
                Through collaborative efforts and innovative solutions, we aim to foster growth, resilience, and equality, ensuring that our success translates into positive change for the world around us. Together, we're building a brighter tomorrow, one project at a time.
              </p>

              {/* Direct CTA Action Button */}
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-white text-[#06070a] font-bold text-sm tracking-wide shadow-[0_8px_24px_rgba(255,255,255,0.15)] hover:bg-[#C8CDD4] hover:scale-105 transition-all"
                >
                  <span>Partner With Our CSR Initiative</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>

                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white/[0.05] border border-white/15 text-[#C8CDD4] font-semibold text-sm hover:bg-white/10 hover:text-white transition-all"
                >
                  <span>Explore Emperor Culture</span>
                </Link>
              </div>
            </div>

          </div>
        </div>
      </section>


      {/* =========================================================================
          IMPACT STATS BANNER
          ========================================================================= */}
      <section className="py-12 px-4 sm:px-6 lg:px-12 bg-white/[0.02] border-y border-white/[0.08]">
        <div className="max-w-7xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {IMPACT_STATS.map((stat, i) => (
            <div key={i} className="text-center p-4">
              <div className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-white mb-2 font-mono">
                {stat.value}
              </div>
              <p className="text-xs sm:text-sm text-[#89919D] font-medium max-w-[200px] mx-auto">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </section>


      {/* =========================================================================
          SECTION 2: FOUR CORE CSR PILLARS
          ========================================================================= */}
      <section className="py-20 sm:py-28 px-4 sm:px-6 lg:px-12 relative overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-white mb-4">
              How We Create{' '}
              <span className="bg-gradient-to-r from-[#C8CDD4] via-white to-[#89919D] bg-clip-text text-transparent">
                Lasting Impact
              </span>
            </h2>
            <p className="text-[#89919D] text-base sm:text-lg">
              Our initiatives blend cutting-edge technology expertise with heartfelt community outreach to foster real, measurable progress.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            {CSR_PILLARS.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={idx}
                  className="p-8 sm:p-10 rounded-2xl sm:rounded-3xl bg-[#0B0D13] border border-white/10 hover:border-white/25 transition-all duration-300 group hover:-translate-y-1 shadow-lg"
                >
                  <div className="w-14 h-14 rounded-2xl bg-white/[0.06] border border-white/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                    <Icon className="w-7 h-7 text-[#C8CDD4]" />
                  </div>

                  <h3 className="text-xl sm:text-2xl font-bold text-white mb-3">
                    {pillar.title}
                  </h3>

                  <p className="text-sm sm:text-base text-[#89919D] leading-relaxed mb-6">
                    {pillar.description}
                  </p>

                  <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/10 text-xs font-mono font-semibold text-[#C8CDD4]">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                    <span>{pillar.metrics}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>


      {/* =========================================================================
          SECTION 3: CALL TO ACTION FOR COLLABORATION
          ========================================================================= */}
      <section className="py-20 sm:py-28 px-4 sm:px-6 lg:px-12 bg-gradient-to-b from-[#090A0D] to-[#0D1017] border-t border-white/10 relative overflow-hidden">
        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-white mb-6">
            Building a brighter tomorrow,{' '}
            <span className="text-gradient-silver">one project at a time.</span>
          </h2>

          <p className="text-base sm:text-lg text-[#89919D] max-w-2xl mx-auto mb-10 leading-relaxed">
            Are you a registered non-profit, student educational organization, or community foundation? Connect with our team to explore pro-bono software support and tech mentorship.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-white text-[#090A0D] font-bold text-base hover:bg-[#C8CDD4] transition-all shadow-[0_10px_30px_rgba(255,255,255,0.15)] hover:scale-105"
            >
              <span>Get In Touch With CSR</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <Link
              href="/about/life-at-emperor"
              className="inline-flex items-center gap-2.5 px-8 py-4 rounded-full bg-[#11141B] text-[#C8CDD4] border border-white/20 font-semibold text-base hover:bg-[#171B25] hover:text-white transition-all"
            >
              <span>Life at Emperor</span>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
