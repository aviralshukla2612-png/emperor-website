'use client';

import { useState, useEffect, useRef, useMemo } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { 
  Users, 
  CheckCircle2, 
  ArrowRight,
  ShieldCheck,
  Zap,
  Clock,
  Code2,
  Server,
  Sparkles,
  Award,
  Terminal,
  Cpu,
  Layers,
  Database,
  Globe,
  Activity,
  Workflow,
  Check,
  ChevronUp,
  ChevronDown,
  Copy,
  CheckCheck,
  Laptop,
  Briefcase,
  GitBranch,
  Flame,
  FileCode2,
  Calendar,
  Lock,
  ChevronRight
} from 'lucide-react';
import Navbar from '../Navbar';
import Footer from '../Footer';
import ContactSection from '../ContactSection';
import AnimatedButton from '../ui/AnimatedButton';
import { getHireRoleData, HIRE_ROLES_DATA } from '../../data/hireRolesData';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export default function HireDeveloperContent({ roleSlug = 'developers', roleTitle = null, heroImage = null }) {
  const roleData = useMemo(() => {
    const data = getHireRoleData(roleSlug);
    if (roleTitle) {
      return { ...data, title: roleTitle };
    }
    if (heroImage) {
      return { ...data, heroImage };
    }
    return data;
  }, [roleSlug, roleTitle, heroImage]);

  // Active state for interactive sections
  const [activeCapability, setActiveCapability] = useState(0);
  const [activeEngagementModel, setActiveEngagementModel] = useState('dedicated');
  const [openFaq, setOpenFaq] = useState(0);
  const [faqStartIndex, setFaqStartIndex] = useState(0);

  // References for GSAP
  const containerRef = useRef(null);
  const heroRef = useRef(null);
  const capabilityRef = useRef(null);
  const vettingRef = useRef(null);
  const engagementRef = useRef(null);
  const statsRef = useRef(null);
  const faqSectionRef = useRef(null);
  const faqListRef = useRef(null);
  const faqVideoRef = useRef(null);

  // Auto-play ambient FAQ background video loop
  useEffect(() => {
    if (faqVideoRef.current) {
      faqVideoRef.current.playbackRate = 0.75;
      faqVideoRef.current.play().catch(() => {});
    }
  }, []);

  // Vetting stages
  const VETTING_STAGES = [
    {
      step: '01',
      title: 'Senior Portfolio & GitHub Audit',
      rate: 'Top 3.2% Pass Rate',
      desc: 'Deep inspection of actual production commits, architectural decisions, and open-source contributions to filter out superficial experience.',
      icon: GitBranch,
      highlight: 'Real-world code audit'
    },
    {
      step: '02',
      title: 'Live Algorithmic & Deep Tech Screening',
      rate: 'Top 2.1% Pass Rate',
      desc: 'Rigorous 90-minute live pair coding evaluating memory management, asynchronous execution, type safety, and optimal data structures.',
      icon: Terminal,
      highlight: 'Live interactive coding'
    },
    {
      step: '03',
      title: 'Distributed System Design Challenge',
      rate: 'Top 1.5% Pass Rate',
      desc: 'Candidates architect high-concurrency microservices, multi-region database failover, caching topologies, and rate-limiting gateways.',
      icon: Cpu,
      highlight: 'Enterprise architecture'
    },
    {
      step: '04',
      title: 'Communication & Timezone Alignment',
      rate: 'Top 1.0% Acceptance',
      desc: 'Comprehensive English fluency screening, agile sprint communication evaluation, and cultural fit verification for seamless teamwork.',
      icon: Users,
      highlight: 'Fluent English & C-level ready'
    },
    {
      step: '05',
      title: 'Immediate 48h Dispatch & Onboarding',
      rate: 'Guaranteed SLA',
      desc: 'Your selected engineer integrates directly into your Slack, Jira, and GitHub within 48 hours, protected by Emperor enterprise quality SLAs and direct code ownership.',
      icon: ShieldCheck,
      highlight: 'Guaranteed 48h SLA'
    }
  ];

  // Engagement tiers (Autonomous Squad at Left, Dedicated Engineer MOST POPULAR in Center, On-Demand Retainer at Right)
  const ENGAGEMENT_TIERS = [
    {
      id: 'squad',
      title: 'Autonomous Engineering Pod',
      tagline: 'Complete self-managing feature delivery squad',
      hours: 'Full Feature Team (Dev + QA + Architect)',
      turnaround: 'Assembled in 5-7 Days',
      features: [
        'Dedicated Tech Lead + Senior Engineers + QA',
        'End-to-end sprint ownership and architecture',
        'Weekly executive roadmap demos & metrics',
        'Continuous automated DevSecOps pipelines',
        'Flexible capacity scale-up or scale-down'
      ],
      badge: 'FOR SCALING STARTUPS & SAAS',
      isPopular: false
    },
    {
      id: 'dedicated',
      title: 'Dedicated Full-Time Engineer',
      tagline: 'Directly embedded in your engineering sprint team',
      hours: '160 Hours / Month',
      turnaround: 'Starts within 48 Hours',
      features: [
        '100% dedicated to your product alone',
        'Direct Slack, Teams, and Jira integration',
        'Daily Scrum standups in your time zone',
        'Direct Git branch pushes & code reviews',
        '100% IP & Source Code Ownership'
      ],
      badge: 'MOST POPULAR',
      isPopular: true
    },
    {
      id: 'hourly',
      title: 'On-Demand Elastic Retainer',
      tagline: 'Flexible capacity for sprint surges and audits',
      hours: 'Pay-as-you-go / 40h+ Monthly Pool',
      turnaround: 'Available on standby',
      features: [
        'Ideal for architectural audits & MVP launches',
        'Zero long-term lock-in or recruiter fees',
        'Access to specialized domain architects',
        'Detailed transparent hourly timesheet logs',
        'Roll over unused hours effortlessly'
      ],
      badge: 'FLEXIBLE CAPACITY',
      isPopular: false
    }
  ];

  // GSAP Scroll Animations
  useEffect(() => {
    const ctx = gsap.context(() => {
      // 1. Hero Banner Reveal with Smooth Zoom & Stagger
      if (heroRef.current) {
        const bgBanner = heroRef.current.querySelector('.hero-bg-banner');
        if (bgBanner) {
          gsap.fromTo(
            bgBanner,
            { scale: 1.12, opacity: 0 },
            { scale: 1.05, opacity: 0.38, duration: 1.4, ease: 'power2.out', clearProps: 'all' }
          );
        }

        gsap.from(heroRef.current.querySelectorAll('.hero-anim-item'), {
          y: 28,
          opacity: 0,
          duration: 0.85,
          stagger: 0.12,
          ease: 'power3.out',
          clearProps: 'all'
        });
      }


      // 3. Vetting Flow Scroll-Driven Docking Animation (Left & Right Cards join the center line)
      if (vettingRef.current) {
        // Animate central laser line filling down continuously on scroll
        const centerLine = vettingRef.current.querySelector('.vetting-center-line-fill');
        if (centerLine) {
          gsap.fromTo(
            centerLine,
            { scaleY: 0 },
            {
              scaleY: 1,
              transformOrigin: 'top center',
              ease: 'none',
              scrollTrigger: {
                trigger: vettingRef.current,
                start: 'top 70%',
                end: 'bottom 85%',
                scrub: 1
              }
            }
          );
        }

        // Each row has its own scrubbed scroll animation:
        // Card flies in from far left/right, glides toward center and joins the line!
        const rows = vettingRef.current.querySelectorAll('.vetting-step-row');
        rows.forEach((row, idx) => {
          const isLeft = idx % 2 === 0;
          const card = row.querySelector(isLeft ? '.vetting-card-left' : '.vetting-card-right');
          const connector = row.querySelector('.vetting-connector-line');
          const node = row.querySelector('.vetting-node-center');

          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: row,
              start: 'top 88%',
              end: 'top 48%',
              scrub: 1.2
            }
          });

          // Card floats in from deep left/right and docks into the center line
          if (isLeft && card) {
            tl.fromTo(
              card,
              { x: -280, opacity: 0, scale: 0.9 },
              { x: 0, opacity: 1, scale: 1, ease: 'power2.out' },
              0
            );
          } else if (!isLeft && card) {
            tl.fromTo(
              card,
              { x: 280, opacity: 0, scale: 0.9 },
              { x: 0, opacity: 1, scale: 1, ease: 'power2.out' },
              0
            );
          }

          // Connector line grows outward from card to join the center node
          if (connector) {
            tl.fromTo(
              connector,
              { scaleX: 0, opacity: 0 },
              { scaleX: 1, opacity: 1, ease: 'power1.out' },
              0.25
            );
          }

          // Center node illuminates as the card connects
          if (node) {
            tl.fromTo(
              node,
              { scale: 0.4, opacity: 0.3 },
              { scale: 1, opacity: 1, ease: 'back.out(2)' },
              0.2
            );
          }
        });
      }

      // 4. Capabilities Spectrum: Kinetic Text Reveal + Staggered Card Float
      if (capabilityRef.current) {
        // Line-by-line heading reveal
        const titleLines = capabilityRef.current.querySelectorAll('.capability-title-line');
        if (titleLines.length > 0) {
          gsap.from(titleLines, {
            scrollTrigger: {
              trigger: capabilityRef.current,
              start: 'top 82%',
              once: true
            },
            y: 40,
            opacity: 0,
            duration: 0.85,
            stagger: 0.12,
            ease: 'power3.out',
            clearProps: 'all'
          });
        }

        // Subtitle smooth entrance
        const subtitle = capabilityRef.current.querySelector('.capability-subtitle');
        if (subtitle) {
          gsap.from(subtitle, {
            scrollTrigger: {
              trigger: capabilityRef.current,
              start: 'top 80%',
              once: true
            },
            y: 20,
            opacity: 0,
            duration: 0.75,
            delay: 0.18,
            ease: 'power2.out',
            clearProps: 'all'
          });
        }

        // Staggered card reveal with upward movement and depth
        gsap.from(capabilityRef.current.querySelectorAll('.capability-card'), {
          scrollTrigger: {
            trigger: capabilityRef.current,
            start: 'top 75%',
            once: true
          },
          y: 45,
          opacity: 0,
          scale: 0.97,
          stagger: 0.14,
          duration: 0.85,
          ease: 'power3.out',
          clearProps: 'all'
        });
      }

      // 5. Engagement Models (PINNED SCROLL: Section Sticks in place while Center Card holds, then 2 cards fan out from behind to Left & Right)
      if (engagementRef.current) {
        const leftCard = engagementRef.current.querySelector('.engagement-card-left');
        const centerCard = engagementRef.current.querySelector('.engagement-card-center');
        const rightCard = engagementRef.current.querySelector('.engagement-card-right');

        if (centerCard && leftCard && rightCard) {
          const isDesktop = typeof window !== 'undefined' && window.innerWidth >= 1024;

          if (isDesktop) {
            const tl = gsap.timeline({
              scrollTrigger: {
                id: 'engagement-pinned-fanout',
                trigger: engagementRef.current,
                start: 'top top',
                end: '+=1100',
                pin: true,
                scrub: 1.2,
                anticipatePin: 1,
                invalidateOnRefresh: true,
              }
            });

            // 1. Initial State: Center card is prominently visible, Left and Right cards are tucked directly behind it
            tl.fromTo(
              leftCard,
              {
                xPercent: 105,
                scale: 0.72,
                opacity: 0,
                zIndex: 10,
              },
              {
                xPercent: 0,
                scale: 1,
                opacity: 1,
                zIndex: 20,
                duration: 1,
                ease: 'power2.out',
              },
              0.15
            );

            tl.fromTo(
              rightCard,
              {
                xPercent: -105,
                scale: 0.72,
                opacity: 0,
                zIndex: 10,
              },
              {
                xPercent: 0,
                scale: 1,
                opacity: 1,
                zIndex: 20,
                duration: 1,
                ease: 'power2.out',
              },
              0.15
            );

            // 2. Center card focus elevation
            tl.fromTo(
              centerCard,
              { scale: 0.95, zIndex: 30 },
              { scale: 1, zIndex: 30, duration: 1, ease: 'power2.out' },
              0.15
            );

            // 3. Resting hold so user can read cards while still pinned before scroll unpins
            tl.to({}, { duration: 0.35 });
          } else {
            // Mobile vertical cascade
            gsap.from([centerCard, leftCard, rightCard], {
              scrollTrigger: {
                trigger: engagementRef.current,
                start: 'top 80%',
                end: 'bottom 20%',
                scrub: 1,
              },
              y: 40,
              opacity: 0,
              stagger: 0.15,
              duration: 0.8,
              ease: 'power3.out',
              clearProps: 'all',
            });
          }
        }
      }

      // 6. Metrics & Stats Counter GSAP (Bidirectional)
      if (statsRef.current) {
        gsap.from(statsRef.current.querySelectorAll('.stat-item'), {
          scrollTrigger: {
            trigger: statsRef.current,
            start: 'top 80%',
            end: 'bottom 20%',
            toggleActions: 'play reverse play reverse'
          },
          scale: 0.95,
          opacity: 0,
          stagger: 0.1,
          duration: 0.7,
          ease: 'back.out(1.4)',
          clearProps: 'all'
        });
      }

      // 7. FAQ Accordion Cards GSAP Reveal (Bidirectional)
      if (faqSectionRef.current) {
        gsap.from(faqSectionRef.current.querySelectorAll('.faq-item-card'), {
          scrollTrigger: {
            trigger: faqSectionRef.current,
            start: 'top 80%',
            end: 'bottom 15%',
            toggleActions: 'play reverse play reverse'
          },
          y: 35,
          opacity: 0,
          stagger: 0.08,
          duration: 0.75,
          ease: 'power3.out',
          clearProps: 'all'
        });
      }
    }, containerRef);

    return () => ctx.revert();
  }, [roleData]);

  // FAQ window logic (Proven 4-item window with smooth wheel and stepper control)
  const currentFaqs = roleData.faqs || [];
  const maxVisibleFaqs = 4;
  const canScrollFaqs = currentFaqs.length > maxVisibleFaqs;
  const maxFaqStartIndex = Math.max(0, currentFaqs.length - maxVisibleFaqs);

  const handleFaqPrev = () => {
    setFaqStartIndex(prev => Math.max(0, prev - 1));
  };

  const handleFaqNext = () => {
    setFaqStartIndex(prev => Math.min(maxFaqStartIndex, prev + 1));
  };

  const visibleFaqs = currentFaqs.slice(faqStartIndex, faqStartIndex + maxVisibleFaqs);

  // Wheel interaction for FAQ window
  useEffect(() => {
    const listEl = faqListRef.current;
    if (!listEl || !canScrollFaqs) return;

    let wheelAccumulator = 0;
    const threshold = 60;

    const handleWheel = (e) => {
      if (
        (e.deltaY > 0 && faqStartIndex < maxFaqStartIndex) ||
        (e.deltaY < 0 && faqStartIndex > 0)
      ) {
        e.preventDefault();
        wheelAccumulator += e.deltaY;

        if (wheelAccumulator > threshold) {
          setFaqStartIndex(prev => Math.min(maxFaqStartIndex, prev + 1));
          wheelAccumulator = 0;
        } else if (wheelAccumulator < -threshold) {
          setFaqStartIndex(prev => Math.max(0, prev - 1));
          wheelAccumulator = 0;
        }
      }
    };

    listEl.addEventListener('wheel', handleWheel, { passive: false });
    return () => listEl.removeEventListener('wheel', handleWheel);
  }, [faqStartIndex, maxFaqStartIndex, canScrollFaqs]);

  return (
    <div ref={containerRef} className="min-h-screen bg-[#06070a] text-slate-100 selection:bg-white selection:text-black overflow-x-hidden font-sans">
      <Navbar />

      {/* ========================================================================= */}
      {/* 1. CINEMATIC HERO SECTION (Full-Bleed Panoramic Banner, Silver & White) */}
      {/* ========================================================================= */}
      <section ref={heroRef} className="relative pt-36 sm:pt-44 lg:pt-48 pb-20 sm:pb-28 lg:pb-36 px-4 sm:px-6 lg:px-12 bg-[#06070a] text-white overflow-hidden border-b border-white/10 flex items-center min-h-[580px] lg:min-h-[680px]">
        {/* Full-Bleed 3D Panoramic Hero Banner Image with Obsidian Fades */}
        {roleData.heroImage && (
          <div className="absolute inset-0 pointer-events-none select-none z-0 overflow-hidden">
            <img
              src={roleData.heroImage}
              alt={roleData.title}
              className="hero-bg-banner w-full h-full object-cover object-right sm:object-[center_right] opacity-40 scale-105"
            />
            {/* Deep Obsidian Left & Subtle Bottom Gradients for Text Contrast */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#06070a] via-[#06070a]/95 sm:via-[#06070a]/85 lg:via-[#06070a]/45 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#06070a] via-transparent to-black/40" />
            <div className="absolute inset-0 bg-gradient-to-b from-[#06070a]/60 via-transparent to-[#06070a]" />
          </div>
        )}

        {/* Ambient Cosmic Radial Glows */}
        <div className="absolute inset-0 pointer-events-none select-none overflow-hidden" aria-hidden="true">
          <div 
            className="absolute top-10 left-1/4 w-[650px] h-[450px] rounded-full blur-[130px] opacity-15"
            style={{ background: `radial-gradient(circle, ${roleData.glowColor || 'rgba(200, 205, 212, 0.25)'} 0%, transparent 70%)` }}
          />
          <div className="absolute top-1/3 right-10 w-[500px] h-[500px] bg-gradient-to-br from-white/5 via-slate-500/5 to-transparent rounded-full blur-[120px] pointer-events-none" />
          <div 
            className="absolute inset-0 opacity-[0.035]" 
            style={{ 
              backgroundImage: 'radial-gradient(rgba(255, 255, 255, 0.7) 1px, transparent 1px)', 
              backgroundSize: '36px 36px' 
            }} 
          />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto w-full">
          {/* Hero Content (Clean, Spacious Full-Bleed Showcase) */}
          <div className="max-w-4xl">
            <h1 className="hero-anim-item text-4xl sm:text-6xl lg:text-[64px] font-extrabold tracking-tight text-white leading-[1.08]">
              <span className="block text-white">Hire Dedicated</span>
              <span className="block bg-gradient-to-b from-white via-[#C8CDD4] to-[#7E8896] bg-clip-text text-transparent drop-shadow-sm">
                {roleData.title}
              </span>
              <span className="block text-xl sm:text-2xl lg:text-3xl font-bold text-[#89919D] mt-2 font-mono tracking-tight">
                Scale Engineering on Demand.
              </span>
            </h1>

            <p className="hero-anim-item mt-6 text-base sm:text-lg lg:text-xl text-[#C8CDD4] leading-relaxed font-normal max-w-2xl">
              {roleData.heroTagline}
            </p>

            {/* Action Buttons */}
            <div className="hero-anim-item mt-8 flex flex-wrap items-center gap-4 sm:gap-6">
              <AnimatedButton href="/contact" size="lg" showArrow={true}>
                Hire {roleData.title.split(' ')[0]} Now
              </AnimatedButton>

              <Link
                href="#vetting-process"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white/[0.05] hover:bg-white/[0.1] border border-[rgba(200,205,212,0.2)] text-sm font-semibold text-[#C8CDD4] hover:text-white transition-all duration-200"
              >
                <span>Explore Vetting Pipeline</span>
                <ArrowRight className="w-4 h-4 text-[#C8CDD4]" />
              </Link>
            </div>

            {/* Telemetry Strip (Brand Silver & White Metallic Counters) */}
            <div className="hero-anim-item mt-10 pt-8 border-t border-white/[0.08] grid grid-cols-2 sm:grid-cols-4 gap-6 max-w-3xl">
              <div>
                <div className="text-2xl sm:text-3xl font-extrabold text-white font-mono tracking-tight">
                  Top 1%
                </div>
                <div className="text-xs text-[#89919D] mt-0.5 uppercase tracking-wider font-semibold font-mono">
                  Acceptance Rate
                </div>
              </div>

              <div>
                <div className="text-2xl sm:text-3xl font-extrabold text-white font-mono tracking-tight">
                  48 Hrs
                </div>
                <div className="text-xs text-[#89919D] mt-0.5 uppercase tracking-wider font-semibold font-mono">
                  Rapid Onboarding
                </div>
              </div>

              <div>
                <div className="text-2xl sm:text-3xl font-extrabold text-[#C8CDD4] font-mono tracking-tight">
                  100%
                </div>
                <div className="text-xs text-[#89919D] mt-0.5 uppercase tracking-wider font-semibold font-mono">
                  Code Ownership
                </div>
              </div>

              <div>
                <div className="text-2xl sm:text-3xl font-extrabold text-white font-mono tracking-tight">
                  98.4%
                </div>
                <div className="text-xs text-[#89919D] mt-0.5 uppercase tracking-wider font-semibold font-mono">
                  Client Retention
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 2. INFINITE KINETIC TECH MARQUEE (Dynamic Tooling Horizon) */}
      {/* ========================================================================= */}
      <section className="py-6 border-y border-white/[0.08] bg-[#070a10] overflow-hidden relative">
        <div className="flex items-center gap-8 animate-client-marquee whitespace-nowrap">
          {[...roleData.stack, ...roleData.stack, ...roleData.stack].map((item, idx) => (
            <div 
              key={idx} 
              className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full bg-white/[0.03] border border-white/[0.08] hover:border-white/30 transition-colors"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#C8CDD4]" />
              <span className="text-sm font-semibold text-white tracking-wide">{item.name}</span>
              <span className="text-[11px] font-mono text-slate-400 uppercase tracking-wider pl-1 border-l border-white/10">
                {item.category}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 3. CAPABILITY SPECTRUM (Balanced Enterprise Grid with Pure Motion & Light Effects) */}
      {/* ========================================================================= */}
      <section ref={capabilityRef} className="py-20 sm:py-28 px-4 sm:px-6 lg:px-12 relative overflow-hidden bg-gradient-to-b from-[#06070a] via-[#090d16] to-[#06070a]">
        {/* Flowing Light Animation (Thin Metallic Light Trails across empty background - Pure CSS, No Images) */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
          {/* Soft Ambient Shifting Glow */}
          <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] bg-white/[0.015] rounded-full blur-[140px] animate-pulse [animation-duration:8s]" />
          
          {/* Flowing Horizontal Light Trail 1 */}
          <div className="absolute top-1/4 -left-[25%] w-[65%] h-[1px] bg-gradient-to-r from-transparent via-[#C8CDD4]/25 to-transparent blur-[0.5px] animate-beam-flow" />

          {/* Flowing Horizontal Light Trail 2 (Opposite direction with offset) */}
          <div className="absolute top-2/3 -right-[25%] w-[60%] h-[1px] bg-gradient-to-r from-transparent via-[#C8CDD4]/20 to-transparent blur-[0.5px] animate-beam-flow-reverse" />
        </div>

        <div className="max-w-7xl mx-auto relative z-10">
          {/* Header with Kinetic Line-by-Line Reveal */}
          <div className="max-w-3xl mb-12 sm:mb-16">
            <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight">
              <span className="block overflow-hidden">
                <span className="capability-title-line inline-block">Engineering Capabilities</span>
              </span>
              <span className="block overflow-hidden mt-1">
                <span className="capability-title-line inline-block bg-gradient-to-b from-white via-[#C8CDD4] to-[#7E8896] bg-clip-text text-transparent">
                  of Our {roleData.title}
                </span>
              </span>
            </h2>
            <p className="capability-subtitle mt-3 text-base sm:text-lg text-slate-400 font-normal">
              Senior practitioners who architect scalable, maintainable, resilient enterprise systems.
            </p>
          </div>

          {/* Clean Responsive Capabilities Grid with Traveling Light Border on Hover */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
            {roleData.capabilities.map((cap, idx) => (
              <div
                key={cap.id || idx}
                className="capability-card group relative p-6 sm:p-7 rounded-2xl bg-[#0d1017] border border-white/10 hover:border-white/30 shadow-[0_15px_35px_rgba(0,0,0,0.4)] hover:shadow-[0_25px_50px_rgba(255,255,255,0.06)] transition-all duration-500 hover:-translate-y-1.5 flex flex-col justify-between overflow-hidden will-change-transform"
              >
                {/* Traveling Light Border Beam on Hover (Does not change shape) */}
                <div className="absolute inset-0 rounded-2xl pointer-events-none overflow-hidden opacity-0 group-hover:opacity-100 transition-opacity duration-700">
                  <div className="absolute -inset-[150%] bg-[conic-gradient(from_0deg,transparent_0_340deg,rgba(200,205,212,0.45)_360deg)] animate-spin [animation-duration:5s]" />
                </div>

                {/* Inner background layer to keep card surface obsidian */}
                <div className="absolute inset-[1px] rounded-2xl bg-gradient-to-b from-[#141822] via-[#0f121a] to-[#0a0d13] pointer-events-none" />

                {/* Soft Ambient Glow shifting inside on hover */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-b from-white/[0.05] via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

                <div className="relative z-10">
                  <div className="flex items-center justify-between gap-4 mb-4">
                    <span className="text-xs font-mono font-bold text-[#89919D] px-2.5 py-1 rounded-md bg-white/[0.04] border border-white/[0.08]">
                      0{idx + 1}
                    </span>
                    <div className="w-8 h-8 rounded-lg bg-white/[0.04] border border-white/10 group-hover:border-white/30 flex items-center justify-center text-[#C8CDD4] transition-colors">
                      <Cpu className="w-4 h-4" />
                    </div>
                  </div>

                  <h3 className="text-lg sm:text-xl font-bold text-white tracking-tight mb-2.5 group-hover:text-[#E2E6EB] transition-colors">
                    {cap.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-normal mb-4">
                    {cap.shortDesc}
                  </p>

                  {cap.details && (
                    <p className="text-xs text-[#89919D] leading-relaxed font-normal pt-3 border-t border-white/[0.06] mb-4">
                      {cap.details}
                    </p>
                  )}
                </div>

                <div className="relative z-10 pt-3 border-t border-white/[0.06] flex items-center gap-2 text-xs text-[#C8CDD4]">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span>Production-verified architecture</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 4. THE 5-STAGE VETTING PIPELINE (Center Laser Line with Floating Alternating Cards) */}
      {/* ========================================================================= */}
      <section id="vetting-process" ref={vettingRef} className="py-24 sm:py-36 px-4 sm:px-6 lg:px-12 bg-[#040609] relative overflow-hidden">
        {/* Subtle Cyber Grid Background */}
        <div className="absolute inset-0 opacity-[0.035]" style={{ backgroundImage: 'linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)', backgroundSize: '40px 40px' }} />

        {/* Ambient Glows */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[700px] h-[700px] bg-white/[0.03] rounded-full blur-[140px] pointer-events-none" />

        <div className="max-w-6xl mx-auto relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
              Only The Top 1% Make The Cut
            </h2>
            <p className="mt-4 text-slate-400 text-base sm:text-lg">
              We vet hundreds of engineers each month through our rigorous multi-stage engineering pipeline so you only meet battle-tested talent.
            </p>
          </div>

          {/* Central Vertical Timeline with Alternating Floating Cards */}
          <div className="relative py-8">
            {/* Center Background Track Line */}
            <div className="absolute left-6 md:left-1/2 top-4 bottom-4 w-[2px] -translate-x-1/2 bg-white/[0.08] pointer-events-none" />

            {/* Glowing Active Center Laser Line */}
            <div className="vetting-center-line-fill absolute left-6 md:left-1/2 top-4 bottom-4 w-[2px] -translate-x-1/2 bg-gradient-to-b from-white via-[#C8CDD4] to-[#7E8896] shadow-[0_0_12px_rgba(255,255,255,0.4)] pointer-events-none" />

            {/* Alternating Step Rows */}
            <div className="space-y-8 sm:space-y-10">
              {VETTING_STAGES.map((stage, idx) => {
                const isLeft = idx % 2 === 0;
                const IconComp = stage.icon;

                return (
                  <div 
                    key={idx} 
                    className="vetting-step-row relative flex flex-col md:flex-row items-center w-full"
                  >
                    {/* Center Node / Milestone Pin */}
                    <div className="vetting-node-center absolute left-6 md:left-1/2 -translate-x-1/2 top-0 md:top-1/2 md:-translate-y-1/2 z-20 flex items-center justify-center">
                      <div className="relative flex items-center justify-center">
                        {/* Pulsing Outer Halo */}
                        <div className="absolute w-12 h-12 rounded-full bg-white/20 animate-ping opacity-50 pointer-events-none" />
                        {/* Core Circle */}
                        <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#0d1017] border-2 border-white/80 shadow-[0_0_15px_rgba(255,255,255,0.3)] flex items-center justify-center text-white font-mono font-bold text-xs sm:text-sm">
                          {stage.step}
                        </div>
                      </div>
                    </div>

                    {/* Left Slot (Desktop) */}
                    <div className="w-full md:w-1/2 md:pr-10 pl-14 md:pl-0 flex justify-end">
                      {isLeft ? (
                        <div className="vetting-card-left relative w-full max-w-[390px] p-5 sm:p-6 rounded-2xl bg-gradient-to-br from-[#12161f]/95 via-[#0e1118]/95 to-[#090b10]/95 border border-white/[0.12] hover:border-white/30 shadow-[0_15px_35px_rgba(0,0,0,0.5)] backdrop-blur-2xl transition-shadow duration-300 group hover:-translate-y-1.5 will-change-transform">
                          {/* Horizontal Connector Line to Center Node */}
                          <div className="vetting-connector-line origin-right hidden md:block absolute top-1/2 -right-10 w-10 h-[2px] bg-gradient-to-r from-white/10 via-white/30 to-white pointer-events-none" />

                          <div className="flex items-center justify-between gap-3 mb-2.5">
                            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white/[0.06] border border-white/15 text-[10.5px] font-mono font-semibold text-[#C8CDD4]">
                              <span className="w-1.5 h-1.5 rounded-full bg-white" />
                              {stage.rate}
                            </span>
                            <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-white/[0.04] group-hover:bg-white/10 border border-white/10 group-hover:border-white/30 flex items-center justify-center text-slate-400 group-hover:text-white transition-colors">
                              <IconComp className="w-3.5 h-3.5" />
                            </div>
                          </div>

                          <h3 className="text-base sm:text-lg font-bold text-white tracking-tight mb-2 group-hover:text-[#E2E6EB] transition-colors">
                            {stage.title}
                          </h3>

                          <p className="text-xs sm:text-[13px] text-slate-300 leading-relaxed font-normal mb-3">
                            {stage.desc}
                          </p>

                          <div className="inline-flex items-center gap-1.5 text-[11px] font-mono text-[#C8CDD4] pt-2.5 border-t border-white/[0.06]">
                            <Sparkles className="w-3 h-3 text-[#C8CDD4]" />
                            <span>{stage.highlight}</span>
                          </div>
                        </div>
                      ) : (
                        <div className="hidden md:block w-full" />
                      )}
                    </div>

                    {/* Right Slot (Desktop) */}
                    <div className="w-full md:w-1/2 md:pl-10 pl-14 md:pl-0 flex justify-start mt-4 md:mt-0">
                      {!isLeft ? (
                        <div className="vetting-card-right relative w-full max-w-[390px] p-5 sm:p-6 rounded-2xl bg-gradient-to-br from-[#12161f]/95 via-[#0e1118]/95 to-[#090b10]/95 border border-white/[0.12] hover:border-white/30 shadow-[0_15px_35px_rgba(0,0,0,0.5)] backdrop-blur-2xl transition-shadow duration-300 group hover:-translate-y-1.5 will-change-transform">
                          {/* Horizontal Connector Line to Center Node */}
                          <div className="vetting-connector-line origin-left hidden md:block absolute top-1/2 -left-10 w-10 h-[2px] bg-gradient-to-r from-white via-white/30 to-white/10 pointer-events-none" />

                          <div className="flex items-center justify-between gap-3 mb-2.5">
                            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white/[0.06] border border-white/15 text-[10.5px] font-mono font-semibold text-[#C8CDD4]">
                              <span className="w-1.5 h-1.5 rounded-full bg-white" />
                              {stage.rate}
                            </span>
                            <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-white/[0.04] group-hover:bg-white/10 border border-white/10 group-hover:border-white/30 flex items-center justify-center text-slate-400 group-hover:text-white transition-colors">
                              <IconComp className="w-3.5 h-3.5" />
                            </div>
                          </div>

                          <h3 className="text-base sm:text-lg font-bold text-white tracking-tight mb-2 group-hover:text-[#E2E6EB] transition-colors">
                            {stage.title}
                          </h3>

                          <p className="text-xs sm:text-[13px] text-slate-300 leading-relaxed font-normal mb-3">
                            {stage.desc}
                          </p>

                          <div className="inline-flex items-center gap-1.5 text-[11px] font-mono text-[#C8CDD4] pt-2.5 border-t border-white/[0.06]">
                            <Sparkles className="w-3 h-3 text-[#C8CDD4]" />
                            <span>{stage.highlight}</span>
                          </div>
                        </div>
                      ) : (
                        <div className="hidden md:block w-full" />
                      )}
                    </div>

                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 5. FLEXIBLE ENGAGEMENT SPECTRUM (1 Center Card, 2 Fan Out From Back) */}
      {/* ========================================================================= */}
      <section 
        ref={engagementRef} 
        className="min-h-screen py-8 sm:py-12 px-4 sm:px-6 lg:px-12 bg-gradient-to-b from-[#040609] via-[#070b13] to-[#040609] relative flex flex-col justify-center overflow-hidden"
      >
        {/* Subtle Ambient Backdrop Glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-white/[0.02] rounded-full blur-[140px] pointer-events-none" />

        <div className="max-w-7xl mx-auto relative z-10 w-full">
          <div className="max-w-2xl mx-auto mb-5 sm:mb-7 text-center">
            <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-black text-white tracking-tight leading-tight">
              Scale Your Team{' '}
              <span className="bg-gradient-to-b from-white via-[#C8CDD4] to-[#7E8896] bg-clip-text text-transparent">
                Without The Overhead
              </span>
            </h2>
            <p className="mt-1.5 text-[#C8CDD4] text-xs sm:text-[13px] max-w-xl mx-auto font-normal leading-relaxed">
              Transparent, flexible hiring structures tailored for startups, scaleups, and enterprise engineering departments.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 lg:gap-5 items-stretch max-w-5xl mx-auto relative overflow-visible">
            {ENGAGEMENT_TIERS.map((tier, idx) => {
              const isPopular = tier.isPopular;
              const cardPositionClass = idx === 0 
                ? 'engagement-card-left' 
                : idx === 1 
                  ? 'engagement-card-center' 
                  : 'engagement-card-right';

              return (
                <div
                  key={tier.id}
                  className={`${cardPositionClass} group relative w-full max-w-[310px] sm:max-w-[325px] mx-auto rounded-2xl p-4 sm:p-5 flex flex-col justify-between transition-all duration-300 will-change-transform ${
                    isPopular
                      ? 'bg-gradient-to-b from-[#181d26]/95 via-[#12161f]/95 to-[#0b0e14]/95 border-2 border-white/40 shadow-[0_20px_50px_-10px_rgba(255,255,255,0.08)] lg:z-30'
                      : 'bg-gradient-to-b from-[#11141a]/85 via-[#0d0f14]/90 to-[#080a0e]/95 border border-white/[0.1] hover:border-white/25 shadow-[0_15px_35px_rgba(0,0,0,0.5)] lg:z-20'
                  }`}
                >
                  {/* Ambient Hover Glow behind card */}
                  <div className="absolute inset-0 rounded-2xl bg-gradient-to-b from-white/[0.05] via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

                  {isPopular && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-0.5 rounded-full bg-gradient-to-r from-white via-[#C8CDD4] to-[#A2A9B5] text-[9.5px] font-mono font-black tracking-widest text-[#090A0D] uppercase shadow-[0_0_15px_rgba(255,255,255,0.25)] flex items-center gap-1 z-10 whitespace-nowrap">
                      <Sparkles className="w-2.5 h-2.5 text-[#090A0D]" />
                      <span>MOST POPULAR</span>
                    </div>
                  )}

                  <div className="relative z-10">
                    <div className="mb-1">
                      <h3 className="text-base sm:text-[19px] font-bold text-white tracking-tight group-hover:text-white transition-colors">
                        {tier.title}
                      </h3>
                    </div>

                    <p className="text-[11px] text-[#89919D] mb-3 font-normal leading-relaxed line-clamp-1">
                      {tier.tagline}
                    </p>

                    {/* Dedicated Metric Mini-Cards */}
                    <div className="grid grid-cols-2 gap-2 mb-3.5">
                      <div className="p-2 sm:p-2.5 rounded-xl bg-white/[0.03] border border-white/[0.08] flex flex-col justify-between">
                        <span className="text-[9px] uppercase font-mono tracking-wider text-[#89919D] flex items-center gap-1 mb-0.5">
                          <Users className="w-2.5 h-2.5 text-[#C8CDD4]" />
                          Capacity
                        </span>
                        <span className="text-[11px] font-bold text-white font-mono leading-tight">
                          {tier.hours}
                        </span>
                      </div>
                      <div className="p-2 sm:p-2.5 rounded-xl bg-white/[0.03] border border-white/[0.08] flex flex-col justify-between">
                        <span className="text-[9px] uppercase font-mono tracking-wider text-[#89919D] flex items-center gap-1 mb-0.5">
                          <Zap className="w-2.5 h-2.5 text-[#C8CDD4]" />
                          Deployment
                        </span>
                        <span className="text-[11px] font-bold text-white font-mono leading-tight">
                          {tier.turnaround}
                        </span>
                      </div>
                    </div>

                    {/* Feature Checkpoints */}
                    <div className="space-y-1.5 mb-4">
                      {tier.features.map((feature, fIdx) => (
                        <div key={fIdx} className="flex items-start gap-2 text-[11px] sm:text-[11.5px] text-slate-300">
                          <div className="w-3.5 h-3.5 rounded-full bg-white/[0.06] border border-white/15 flex items-center justify-center shrink-0 mt-0.5 group-hover:border-white/30 transition-colors">
                            <Check className="w-2 h-2 text-[#C8CDD4]" />
                          </div>
                          <span className="leading-snug">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="pt-3 border-t border-white/[0.08] relative z-10">
                    <AnimatedButton 
                      href="/contact" 
                      variant={isPopular ? 'primary' : 'outline'} 
                      size="sm" 
                      showArrow={true}
                      className="w-full text-xs py-2"
                    >
                      Choose {tier.title.split(' ')[0]}
                    </AnimatedButton>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 7. CINEMATIC FAQS SECTION (With Video Background Loop & Stepper Window) */}
      {/* ========================================================================= */}
      <section 
        ref={faqSectionRef} 
        className="relative pt-24 pb-20 sm:pt-28 sm:pb-24 px-4 sm:px-6 lg:px-12 bg-[#06070a] border-b border-white/10 overflow-hidden"
      >
        {/* Seamless Ambient Muted Video Background - Vivid and Clearly Visible */}
        <div className="absolute inset-0 pointer-events-none select-none z-0 overflow-hidden" aria-hidden="true">
          <video
            ref={faqVideoRef}
            src="/bg/faq-background.mp4"
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            className="w-full h-full object-cover opacity-85 brightness-110 contrast-105 scale-105"
          />
          {/* Subtle Top & Bottom Soft Feathering */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#06070a] via-transparent to-[#06070a] opacity-55" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto w-full">
          {/* Header with counter and Up/Down navigation (matching reference screenshot) */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-8 sm:mb-10">
            <div className="text-center sm:text-left">
              <span className="text-[11px] font-mono font-bold tracking-[0.2em] uppercase text-[#C8CDD4] mb-2 block">
                COMMON QUESTIONS &amp; ANSWERS
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
                <span>{roleData.title.split(' ')[0]} Engineering </span>
                <span className="bg-gradient-to-b from-white via-[#C8CDD4] to-[#7E8896] bg-clip-text text-transparent">
                  FAQs
                </span>
              </h2>
            </div>

            {/* Stepper Controls Header */}
            {canScrollFaqs && (
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/[0.06] border border-white/15 backdrop-blur-md shadow-xl">
                <span className="text-xs font-mono text-slate-300">
                  Questions {faqStartIndex + 1}–{Math.min(faqStartIndex + maxVisibleFaqs, currentFaqs.length)} of {currentFaqs.length}
                </span>
                <div className="flex items-center gap-1 border-l border-white/10 pl-2">
                  <button
                    type="button"
                    onClick={handleFaqPrev}
                    disabled={faqStartIndex === 0}
                    className="p-1 rounded-lg text-slate-300 hover:text-white disabled:opacity-30 disabled:cursor-not-allowed transition-colors cursor-pointer"
                    aria-label="Previous FAQs"
                  >
                    <ChevronUp className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={handleFaqNext}
                    disabled={faqStartIndex >= maxFaqStartIndex}
                    className="p-1 rounded-lg text-slate-300 hover:text-white disabled:opacity-30 disabled:cursor-not-allowed transition-colors cursor-pointer"
                    aria-label="Next FAQs"
                  >
                    <ChevronDown className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* FAQ Window */}
          <div ref={faqListRef} className="space-y-3.5">
            {visibleFaqs.map((faq, relativeIdx) => {
              const actualIdx = faqStartIndex + relativeIdx;
              const isOpen = openFaq === actualIdx;
              return (
                <div
                  key={actualIdx}
                  className={`faq-item-card rounded-2xl transition-all duration-300 overflow-hidden border backdrop-blur-xl ${
                    isOpen
                      ? 'bg-gradient-to-r from-white/[0.1] to-white/[0.05] border-white/30 shadow-[0_10px_30px_rgba(0,0,0,0.5)]'
                      : 'bg-white/[0.03] hover:bg-white/[0.06] border-white/[0.08] hover:border-white/20'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : actualIdx)}
                    className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 font-bold text-white text-base sm:text-lg cursor-pointer"
                  >
                    <span className="leading-snug">{faq.question}</span>
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 border transition-all duration-300 ${
                      isOpen 
                        ? 'bg-white text-black border-white rotate-45' 
                        : 'bg-white/[0.06] text-white border-white/10 hover:border-white/30'
                    }`}>
                      <span className="text-lg font-light leading-none">+</span>
                    </div>
                  </button>

                  {isOpen && (
                    <div className="px-5 sm:px-6 pb-6 text-slate-300 text-sm sm:text-base leading-relaxed font-normal border-t border-white/[0.06] pt-4">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 8. HIGH-VELOCITY DISPATCH BANNER (Obsidian Glass CTA) */}
      {/* ========================================================================= */}
      <section className="py-20 sm:py-28 px-4 sm:px-6 lg:px-12 bg-[#040609] relative overflow-hidden">
        <div className="max-w-6xl mx-auto rounded-3xl p-10 sm:p-14 bg-gradient-to-br from-[#161a22] via-[#111318] to-[#090A0D] border border-white/15 relative shadow-2xl overflow-hidden">
          {/* Subtle Ambient Radial Glow */}
          <div className="absolute -top-20 -right-20 w-96 h-96 bg-white/[0.03] rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 max-w-3xl">
            <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight">
              Ready to Accelerate Your Product Roadmap?
            </h2>
            <p className="mt-4 text-base sm:text-lg text-slate-300">
              Get matched with senior, pre-vetted {roleData.title} tailored to your exact stack in less than 48 hours. Zero recruitment fee, 100% code ownership.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4 sm:gap-6">
              <AnimatedButton href="/contact" size="lg" showArrow={true}>
                Schedule Developer Interview
              </AnimatedButton>
              <div className="flex items-center gap-2 text-sm text-slate-400 font-mono">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>100% Direct Code &amp; IP Ownership</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <ContactSection />
      <Footer />
    </div>
  );
}
