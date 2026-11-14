'use client';

import { useRef, useEffect } from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

// 3 Independent Vertical Streams with multi-color accents matching Unified Infotech reference design
const COLUMN_STREAMS = [
  // Column 1 (Left Stream)
  [
    {
      id: 'engineering-services',
      title: 'Engineering Services',
      accentColor: '#38bdf8', // Electric Cyan
      glowColor: 'rgba(56, 189, 248, 0.65)',
      items: [
        { name: 'Digital Product Engineering', href: '/services/product-engineering/' },
        { name: 'Custom Software Development', href: '/services/custom-software-development/' },
        { name: 'Application Modernization', href: '/services/digital-transformation/' },
        { name: 'MVP & POC Engineering', href: '/services/product-engineering/' },
        { name: 'Blockchain Solutions', href: '/services/software-development/' },
        { name: 'Website Development', href: '/services/web-development/' },
        { name: 'Mobile App Development', href: '/services/mobile-application/' },
        { name: 'Testing & Quality Engineering', href: '/services/testing-qa-services/' },
      ],
    },
    {
      id: 'digital-strategy',
      title: 'Digital Strategy',
      accentColor: '#6366f1', // Indigo Blue
      glowColor: 'rgba(99, 102, 241, 0.65)',
      items: [
        { name: 'Digital Transformation Consulting', href: '/services/digital-transformation/' },
        { name: 'Technology Roadmapping & Audits', href: '/services/consulting/' },
        { name: 'Legacy System Modernization Strategy', href: '/services/digital-transformation/' },
        { name: 'Enterprise Architecture Consulting', href: '/services/consulting/' },
        { name: 'IT Governance & Compliance', href: '/services/cybersecurity/' },
      ],
    },
  ],

  // Column 2 (Center Stream - Staggered organically)
  [
    {
      id: 'dedicated-hiring',
      title: 'Dedicated Hiring',
      accentColor: '#f59e0b', // Warm Amber / Orange
      glowColor: 'rgba(245, 158, 11, 0.65)',
      items: [
        { name: 'Dedicated Project Teams', href: '/hire/' },
        { name: 'Fixed Price Project Engagement', href: '/hire/' },
        { name: 'IT Staff Augmentation', href: '/hire/' },
      ],
    },
    {
      id: 'digital-experience',
      title: 'Digital Experience',
      accentColor: '#f43f5e', // Rose Coral
      glowColor: 'rgba(244, 63, 94, 0.65)',
      items: [
        { name: 'User Research', href: '/services/ui-ux-design/' },
        { name: 'Web Design', href: '/services/ui-ux-design/' },
        { name: 'UI/UX Design', href: '/services/ui-ux-design/' },
        { name: 'Design Systems & Prototyping', href: '/services/ui-ux-design/' },
        { name: 'Conversion Rate Optimization (CRO)', href: '/services/product-engineering/' },
      ],
    },
  ],

  // Column 3 (Right Stream - Staggered organically)
  [
    {
      id: 'ai-solutions',
      title: 'AI Solutions',
      accentColor: '#10b981', // Mint / Emerald Green
      glowColor: 'rgba(16, 185, 129, 0.65)',
      items: [
        { name: 'AI-Native Product Engineering', href: '/ai/applied-ai/' },
        { name: 'AI-Led Application Modernisation', href: '/ai/generative-ai/' },
        { name: 'Data Hyperautomation & AI Enablement', href: '/ai/agentic-ai/' },
      ],
    },
    {
      id: 'cloud-engineering',
      title: 'Cloud Engineering',
      accentColor: '#8b5cf6', // Violet / Purple
      glowColor: 'rgba(139, 92, 246, 0.65)',
      items: [
        { name: 'DevOps', href: '/services/devops/' },
        { name: 'Cloud Migration', href: '/services/cloud-engineering/' },
        { name: 'Cybersecurity', href: '/services/cybersecurity/' },
        { name: 'Kubernetes Container Orchestration', href: '/services/infrastructure/' },
        { name: 'Multi-Cloud Architecture (AWS / Azure / GCP)', href: '/services/cloud-engineering/' },
      ],
    },
  ],
];

export default function ServicesSection() {
  const sectionRef = useRef(null);
  const headlineWrapRef = useRef(null);
  const eyebrowRef = useRef(null);

  const line1Ref = useRef(null);
  const line2Ref = useRef(null);
  const line3Ref = useRef(null);
  const line4Ref = useRef(null);
  const line5Ref = useRef(null);
  const streamGridRef = useRef(null);

  useEffect(() => {
    // Respect user's reduced-motion preference
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      // ScrollTrigger timeline scrubbed directly to user's scroll progress
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: headlineWrapRef.current,
          start: 'top 85%',
          end: 'bottom 40%',
          scrub: 1.2, // Buttery smooth scroll-tied lag
        },
      });

      // 1. Eyebrow gently floats in from left
      tl.fromTo(
        eyebrowRef.current,
        { x: -30, opacity: 0 },
        { x: 0, opacity: 1, ease: 'power2.out' },
        0
      );

      // 2. Line 1 flows in from the right
      tl.fromTo(
        line1Ref.current,
        { x: 120, opacity: 0 },
        { x: 0, opacity: 1, ease: 'power2.out' },
        0.08
      );

      // 3. Line 2 flows in from the right
      tl.fromTo(
        line2Ref.current,
        { x: 120, opacity: 0 },
        { x: 0, opacity: 1, ease: 'power2.out' },
        0.24
      );

      // 4. Line 3 ("with AI built into every step,") flows in from the right
      tl.fromTo(
        line3Ref.current,
        { x: 120, opacity: 0 },
        { x: 0, opacity: 1, ease: 'power2.out' },
        0.42
      );

      // 5. Line 4 ("helping your business stay") flows in from the right
      tl.fromTo(
        line4Ref.current,
        { x: 120, opacity: 0 },
        { x: 0, opacity: 1, ease: 'power2.out' },
        0.60
      );

      // 6. Line 5 ("modern, efficient and agile.") flows in from the right with glow
      tl.fromTo(
        line5Ref.current,
        { x: 140, opacity: 0 },
        { x: 0, opacity: 1, ease: 'power2.out' },
        0.78
      );

      // 7. Category streams grid fades in as headline finishes
      if (streamGridRef.current) {
        tl.fromTo(
          streamGridRef.current,
          { y: 35, opacity: 0 },
          { y: 0, opacity: 1, ease: 'power2.out' },
          1.0
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section 
      ref={sectionRef}
      id="services"
      className="relative py-24 sm:py-32 px-4 sm:px-6 lg:px-12 bg-[#090A0D] text-slate-100 border-t border-[rgba(200,205,212,0.1)] overflow-hidden"
    >
      {/* ATMOSPHERIC DARK TONE LIGHTING */}
      <div className="absolute inset-0 pointer-events-none select-none" aria-hidden="true">
        <div className="absolute top-10 left-1/4 w-[700px] h-[400px] bg-[radial-gradient(ellipse_at_center,rgba(37,99,235,0.04)_0%,transparent_70%)] blur-3xl" />
        <div className="absolute top-1/2 right-10 w-[600px] h-[400px] bg-[radial-gradient(ellipse_at_center,rgba(200,205,212,0.03)_0%,transparent_70%)] blur-3xl" />
        <div className="absolute inset-0 opacity-[0.02] unified-bg-matrix" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* ========================================================
            TOP SECTION: SPLIT EDITORIAL HEADLINE WITH SCROLL FLOW FROM RIGHT
           ======================================================== */}
        <div 
          ref={headlineWrapRef}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 mb-16 sm:mb-20 items-start"
        >
          {/* Left Column: Monospace Eyebrow Tag */}
          <div className="lg:col-span-3 pt-2">
            <div 
              ref={eyebrowRef} 
              className="font-mono text-xs sm:text-[13px] text-[#89919D] leading-[1.65] tracking-normal space-y-0.5 will-change-transform"
            >
              <span className="block">From idea to</span>
              <span className="block">production, AI-</span>
              <span className="block">native throughout</span>
            </div>
          </div>

          {/* Right Column: Editorial Headline Flowing From Right on Scroll */}
          <div className="lg:col-span-9 flex flex-col items-end text-right">
            <h2 className="text-right text-3xl sm:text-4xl md:text-5xl lg:text-[52px] xl:text-[58px] font-extrabold tracking-[-0.03em] leading-[1.14] text-[#A6AFBC] max-w-4xl">
              {/* Line 1: Primary White */}
              <span ref={line1Ref} className="block text-white will-change-transform">
                We ideate, engineer, and
              </span>

              {/* Line 2: Primary White */}
              <span ref={line2Ref} className="block text-white will-change-transform">
                transform digital landscapes
              </span>

              {/* Line 3: Silver-Gray Text with AI built into every step */}
              <span ref={line3Ref} className="block text-[#A6AFBC] will-change-transform">
                with{' '}
                <span className="text-[#E2E8F0] font-extrabold">
                  AI built into every step
                </span>
                ,
              </span>

              {/* Line 4: Cool Silver-Gray */}
              <span ref={line4Ref} className="block text-[#A6AFBC] will-change-transform">
                helping your business stay
              </span>

              {/* Line 5: Final Navy-Blue Phrase Flowing From Right */}
              <span 
                ref={line5Ref} 
                className="block font-extrabold text-[#3870e0] will-change-transform" 
                style={{ textShadow: '0 0 24px rgba(56, 112, 224, 0.4)' }}
              >
                modern, efficient and agile.
              </span>
            </h2>
          </div>
        </div>

        {/* ========================================================
            ORGANIC STAGGERED MASONRY SERVICE COLUMNS (MULTI-COLOR ACCENTS)
           ======================================================== */}
        <div ref={streamGridRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 lg:gap-x-16 gap-y-12">
          {COLUMN_STREAMS.map((stream, streamIdx) => (
            <div key={streamIdx} className="space-y-12 sm:space-y-14">
              {stream.map((category) => (
                <div key={category.id} className="relative pt-6">
                  {/* Distinct Multi-Color Signature Accent Divider Line with Ambient Glow */}
                  <div 
                    className="absolute top-0 left-0 right-0 h-[2px] transition-all duration-300"
                    style={{
                      background: `linear-gradient(90deg, ${category.accentColor} 0%, ${category.accentColor}99 55%, transparent 100%)`,
                      boxShadow: `0 0 14px ${category.glowColor}`
                    }}
                  />

                  {/* Category Title */}
                  <h3 className="text-xl sm:text-[22px] font-bold text-white tracking-tight mb-5">
                    {category.title}
                  </h3>

                  {/* Direct List of Service Links */}
                  <ul className="space-y-2.5 sm:space-y-3">
                    {category.items.map((item, idx) => (
                      <li key={idx}>
                        <Link
                          href={item.href}
                          className="text-[14.5px] sm:text-[15.5px] text-[#A1A7B3] hover:text-white transition-all duration-200 inline-block font-normal hover:translate-x-1.5 transform leading-snug"
                        >
                          {item.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          ))}
        </div>

        {/* ========================================================
            INTEGRATED OFFERINGS: FLOWS NATURALLY AFTER THE SERVICE COLUMNS
            No separating border or isolated gap - unified with the section flow
           ======================================================== */}
        <div className="mt-10 sm:mt-12 pt-0 relative">
          {/* Subtle Ambient Radial Glow */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[220px] bg-[radial-gradient(ellipse_at_center,rgba(59,130,246,0.07)_0%,transparent_70%)] blur-2xl pointer-events-none" />

          <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-8 sm:gap-12">
            {/* Left Headline */}
            <div className="max-w-md">
              <h3 className="text-2xl sm:text-3xl lg:text-[34px] font-bold text-white tracking-tight leading-[1.18]">
                Leading Technology<br />Offerings
              </h3>
            </div>

            {/* Right Core Offerings with Real Emperor Pages & Diagonal Arrows (Exactly 3 Links) */}
            <div className="w-full md:w-auto flex flex-col gap-3.5 sm:gap-4 min-w-[280px] sm:min-w-[380px]">
              {[
                { title: 'Digital Transformation', href: '/services/digital-transformation/', accent: '#38bdf8' },
                { title: 'Product Engineering', href: '/services/product-engineering/', accent: '#6366f1' },
                { title: 'Hire Dedicated Developers', href: '/hire/', accent: '#f59e0b' },
              ].map((offering, idx) => (
                <Link
                  key={idx}
                  href={offering.href}
                  className="group flex items-center justify-between py-2 border-b border-white/[0.08] hover:border-white/[0.3] transition-all duration-200 cursor-pointer"
                >
                  <span className="text-base sm:text-[17px] font-medium text-white group-hover:text-slate-200 transition-colors">
                    {offering.title}
                  </span>
                  <ArrowUpRight className="w-4 h-4 sm:w-5 sm:h-5 text-[#89919D] group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
