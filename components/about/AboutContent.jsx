'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import Navbar from '../Navbar';
import Footer from '../Footer';
import IndustriesSection from '../IndustriesSection';
import HelloVideoAnimation from './HelloVideoAnimation';
import AnimatedButton from '../ui/AnimatedButton';
import AnimatedCounter from '../ui/AnimatedCounter';
import { 
  ArrowRight, 
  ChevronRight, 
  ChevronDown, 
  ShieldCheck, 
  Globe, 
  Clock, 
  Lock, 
  CheckCircle2, 
  Sparkles, 
  Camera,
  Layers, 
  Terminal, 
  Cpu, 
  Code2, 
  Database, 
  Smartphone, 
  Cloud, 
  TrendingUp, 
  User,
  Users, 
  Lightbulb, 
  Workflow, 
  Award,
  Compass,
  Briefcase,
  MapPin,
  Mail,
  Phone,
  MessageSquare,
  Quote,
  Play,
  Pause
} from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

// =========================================================================
// VERIFIED COMPANY DATA & REPOSITORY CONSTANTS
// =========================================================================

const CULTURE_CLUSTERS = [
  { id: 'cluster-1' },
  { id: 'cluster-2' },
  { id: 'cluster-3' },
  { id: 'cluster-4' }
];

const PHOTO_CORE_VALUES = [
  {
    title: 'Collaborative',
    subtitle: 'Shared Ownership & Trust',
    desc: 'We work as one—with our teams, our clients, and our partners. Great digital outcomes are built on trust, transparency and shared ownership.',
    image: '/images/about_val_collaborative.jpg'
  },
  {
    title: 'Driven',
    subtitle: 'Relentless Engineering Craft',
    desc: 'Relentless pursuit of engineering excellence, user-centric precision, and clean code that elevates user engagement and business longevity.',
    image: '/images/about_val_driven.jpg'
  },
  {
    title: 'Strategic',
    subtitle: 'Business-Aligned Architecture',
    desc: 'Translating complex business requirements and operational hurdles into high-impact, future-ready digital architectures.',
    image: '/images/about_val_strategic.jpg'
  },
  {
    title: 'Reliable',
    subtitle: 'Enterprise Security & SLAs',
    desc: 'Uncompromising accountability, robust security governance, and guaranteed SLAs that enterprises depend on day after day.',
    image: '/images/about_val_reliable.jpg'
  }
];

const CORE_CAPABILITIES = [
  {
    title: 'Website Design & Development',
    desc: 'Bespoke, high-speed corporate websites, editorial publications, and marketing portals engineered for maximum organic visibility and conversion.',
    icon: Globe,
    href: '/services/web-development'
  },
  {
    title: 'React & Frontend Engineering',
    desc: 'Ultra-fast Next.js and React web applications built with server-side rendering, strict TypeScript types, and sub-second interaction speed.',
    icon: Code2,
    href: '/services/full-stack-development'
  },
  {
    title: 'eCommerce Architecture',
    desc: 'Custom headless storefronts, scalable multi-vendor marketplaces, and high-concurrency checkout pipelines engineered for zero downtime.',
    icon: TrendingUp,
    href: '/services/ecommerce'
  },
  {
    title: 'Custom Enterprise Software',
    desc: 'Bespoke software platforms, automated workflow engines, and distributed microservices tailored to unique business operations.',
    icon: Layers,
    href: '/services/custom-software-development'
  },
  {
    title: 'Cloud & DevOps Infrastructure',
    desc: 'Resilient AWS and GCP cloud architectures, automated CI/CD pipelines, containerized Kubernetes deployments, and FinOps cost optimization.',
    icon: Cloud,
    href: '/services/cloud-engineering'
  },
  {
    title: 'AI & Emerging Technologies',
    desc: 'Production RAG knowledge pipelines, autonomous agentic workflows, custom LLM fine-tuning, and deterministic enterprise AI microservices.',
    icon: Cpu,
    href: '/ai/agentic-ai'
  }
];



const CORE_VALUES = [
  {
    title: 'Integrity',
    shortDesc: 'Be clear, honest, and accountable.',
    desc: 'We provide transparent timelines, realistic technical assessments, and honest cost estimates. No hidden scope, no inflated promises — just reliable execution.',
    icon: ShieldCheck
  },
  {
    title: 'Collaboration',
    shortDesc: 'Build better outcomes through shared understanding.',
    desc: 'Great software requires genuine partnership. We integrate seamlessly with your internal stakeholders, product owners, and engineering teams.',
    icon: Users
  },
  {
    title: 'Innovation',
    shortDesc: 'Explore technology where it creates genuine value.',
    desc: 'We adopt cutting-edge frameworks, frontier AI models, and cloud-native patterns only when they deliver measurable speed, efficiency, and business advantages.',
    icon: Lightbulb
  },
  {
    title: 'Quality',
    shortDesc: 'Relentless attention to maintainability and precision.',
    desc: 'Zero-tolerance for careless shortcuts. Every system undergoes strict peer review, automated testing, accessibility auditing, and security hardening.',
    icon: Award
  },
  {
    title: 'Reliability',
    shortDesc: 'Approach commitments and SLAs with responsibility.',
    desc: 'We treat enterprise uptime and deployment stability as sacred. Systems are architected with automated failovers, circuit breakers, and 24/7 monitoring.',
    icon: Lock
  },
  {
    title: 'Continuous Learning',
    shortDesc: 'Adapt as technology and business needs evolve.',
    desc: 'Technology never stands still. Our engineering team continuously refines methodologies across distributed systems, agentic AI, and cloud architectures.',
    icon: Compass
  }
];

const CLIENT_COLUMNS = [
  {
    top: (
      <div className="flex items-center gap-1">
        <span className="font-extrabold text-2xl sm:text-3xl text-white tracking-tight">oneshipping</span>
      </div>
    ),
    bottom: (
      <div className="flex flex-col text-left">
        <span className="font-serif italic text-xs text-white/80 leading-none">Council for</span>
        <span className="font-black text-sm sm:text-base tracking-wider text-white uppercase leading-tight mt-0.5">
          INCLUSIVE<br />CAPITALISM
        </span>
      </div>
    )
  },
  {
    top: (
      <div className="flex items-center">
        <span className="font-light tracking-[0.22em] text-2xl sm:text-3xl text-white">SUNTR</span>
        <span className="font-light tracking-[0.22em] text-2xl sm:text-3xl text-white relative">I</span>
        <span className="font-light tracking-[0.22em] text-2xl sm:text-3xl text-white relative">
          A
          <svg className="absolute -top-3.5 -right-3 w-7 h-6" viewBox="0 0 28 24" fill="none">
            <path d="M4 18 C12 6 22 8 26 12" stroke="white" strokeWidth="1.6" strokeLinecap="round" />
          </svg>
        </span>
      </div>
    ),
    bottom: (
      <div className="flex items-center gap-2.5 sm:gap-3">
        <div className="font-black text-2xl sm:text-3xl tracking-tighter text-white border-y-2 border-white leading-none py-1">
          EFF
        </div>
        <div className="flex flex-col text-left">
          <span className="font-black text-xs sm:text-sm text-white tracking-wider leading-none">EXPRESS</span>
          <span className="font-semibold text-[8px] sm:text-[9px] text-white/90 tracking-wider leading-tight">FUNERAL FUNDING</span>
          <span className="text-[6px] text-white/60 tracking-widest uppercase">A MESSENGER FAMILY CO.</span>
        </div>
      </div>
    )
  },
  {
    top: (
      <div className="flex flex-col items-center">
        <div className="flex items-center gap-1.5 sm:gap-2">
          <span className="font-black text-lg sm:text-2xl text-white tracking-wider">RUBBER KING</span>
          <span className="text-[10px] text-white self-start font-bold">®</span>
          <svg className="w-5 h-5 sm:w-6 sm:h-6 text-white" viewBox="0 0 24 24" fill="currentColor">
            <path d="M4 4 L12 12 L4 20 L7 20 L15 12 L7 4 Z" />
            <path d="M11 4 L19 12 L11 20 L14 20 L22 12 L14 4 Z" />
          </svg>
        </div>
        <span className="text-[7px] sm:text-[8px] font-bold tracking-[0.16em] text-white/80 uppercase mt-1">
          RELIABILITY MEANS EVERYTHING!
        </span>
      </div>
    ),
    bottom: (
      <div className="flex flex-col text-center">
        <span className="font-black text-2xl sm:text-3xl text-white tracking-tight uppercase leading-none">
          INSURENT
        </span>
        <span className="text-[9px] sm:text-[10px] text-white/80 font-medium tracking-wide mt-1.5">
          from MRI Software
        </span>
      </div>
    )
  },
  {
    top: (
      <div className="flex items-center gap-2.5 sm:gap-3">
        <div className="w-8 h-8 rounded-full border-2 border-white flex items-center justify-center flex-shrink-0">
          <div className="w-0 h-0 border-y-[5px] border-y-transparent border-l-[9px] border-l-white ml-0.5" />
        </div>
        <span className="font-bold text-2xl sm:text-3xl text-white tracking-tight">openreel</span>
      </div>
    ),
    bottom: (
      <div className="flex items-center gap-2.5">
        <svg className="w-8 h-8 text-white flex-shrink-0" viewBox="0 0 32 32" fill="currentColor">
          <path d="M16 2 C8.27 2 2 8.27 2 16 C2 23.73 8.27 30 16 30 C23.73 30 30 23.73 30 16 C30 8.27 23.73 2 16 2 Z M16 6 C20 6 23 9 23 13 C23 17 19 20 16 23 C13 20 9 17 9 13 C9 9 12 6 16 6 Z" />
          <circle cx="16" cy="13" r="3" fill="#060709" />
        </svg>
        <span className="font-bold text-2xl sm:text-3xl text-white tracking-tight">
          sofy<span className="text-base font-normal text-white/80">.tv</span>
        </span>
      </div>
    )
  },
  {
    top: (
      <div className="flex items-center gap-2">
        <span className="font-mono text-xs text-[#59B0C2]">{'{AI}'}</span>
        <span className="font-bold text-2xl sm:text-3xl text-white tracking-tight">Ripik.AI</span>
      </div>
    ),
    bottom: (
      <div className="flex items-center gap-2">
        <span className="font-extrabold text-2xl sm:text-3xl text-white tracking-tight">Curo</span>
        <span className="text-xs font-mono px-2 py-0.5 rounded bg-white/10 text-white">GENS</span>
      </div>
    )
  },
  {
    top: (
      <div className="flex items-center">
        <span className="font-bold text-2xl sm:text-3xl text-white tracking-tight">SIEMENS</span>
      </div>
    ),
    bottom: (
      <div className="flex items-center gap-2">
        <div className="w-6 h-6 rounded-full border border-white/40 flex items-center justify-center">
          <div className="w-2 h-2 rounded-full bg-white" />
        </div>
        <span className="font-semibold text-2xl sm:text-3xl text-white tracking-wider">NEXUS</span>
      </div>
    )
  },
  {
    top: (
      <div className="flex items-center gap-2">
        <div className="w-2.5 h-2.5 rounded-full bg-[#E2C784]" />
        <span className="font-light tracking-[0.25em] text-2xl sm:text-3xl text-white">LUMINA</span>
      </div>
    ),
    bottom: (
      <div className="flex items-center gap-2">
        <span className="font-mono text-sm text-[#E2C784] font-bold">[TERRA]</span>
        <span className="text-xl sm:text-2xl font-bold text-white">.ai</span>
      </div>
    )
  },
  {
    top: (
      <div className="flex items-center gap-1.5">
        <span className="font-mono text-xs text-white/60">//</span>
        <span className="font-bold text-2xl sm:text-3xl text-white tracking-widest">KINETIC</span>
      </div>
    ),
    bottom: (
      <div className="flex flex-col items-center">
        <div className="flex items-center gap-1.5">
          <div className="w-0 h-0 border-x-[7px] border-x-transparent border-b-[12px] border-b-white" />
          <span className="font-black text-2xl sm:text-3xl text-white tracking-wider">APEX</span>
        </div>
        <span className="text-[8px] font-mono tracking-widest text-white/70">LOGISTICS GLOBAL</span>
      </div>
    )
  },
  {
    top: (
      <div className="flex items-center gap-2">
        <div className="w-7 h-7 rounded-md bg-[#59B0C2]/20 border border-[#59B0C2]/50 flex items-center justify-center font-bold text-xs text-[#59B0C2]">
          S
        </div>
        <span className="font-extrabold text-2xl sm:text-3xl text-white tracking-tight">STRATOS</span>
      </div>
    ),
    bottom: (
      <div className="flex items-center gap-2">
        <span className="font-black text-2xl sm:text-3xl text-white tracking-tight">ELEVATE</span>
      </div>
    )
  },
  {
    top: (
      <div className="flex flex-col items-center">
        <span className="font-black text-2xl sm:text-3xl text-white tracking-wider uppercase">VANGUARD</span>
        <span className="text-[8px] font-mono tracking-widest text-[#E2C784] uppercase">CAPITAL PARTNERS</span>
      </div>
    ),
    bottom: (
      <div className="flex items-center gap-1">
        <span className="font-mono text-lg text-white/70">&lt;</span>
        <span className="font-mono font-bold text-2xl sm:text-3xl text-white">QUANTUM/</span>
        <span className="font-mono text-lg text-white/70">&gt;</span>
      </div>
    )
  },
  {
    top: (
      <div className="flex items-center gap-2.5">
        <div className="w-6 h-6 rounded-full border-2 border-white/60 border-dashed flex items-center justify-center">
          <div className="w-2 h-2 rounded-full bg-white" />
        </div>
        <span className="font-bold text-2xl sm:text-3xl text-white lowercase tracking-tight">omni</span>
      </div>
    ),
    bottom: (
      <div className="flex items-center gap-2">
        <div className="w-6 h-6 rotate-45 border border-[#E2C784] flex items-center justify-center">
          <div className="w-2 h-2 bg-[#E2C784]" />
        </div>
        <span className="font-bold text-2xl sm:text-3xl text-white tracking-widest uppercase">AURA</span>
      </div>
    )
  },
  {
    top: (
      <div className="flex flex-col text-left">
        <span className="font-black text-2xl sm:text-3xl text-white tracking-tight uppercase">CORE</span>
        <span className="text-[8px] font-mono tracking-widest text-white/70 uppercase">VENTURES</span>
      </div>
    ),
    bottom: (
      <div className="flex flex-col text-left">
        <span className="font-black text-2xl sm:text-3xl text-white tracking-tight uppercase">SYNAPSE</span>
        <span className="text-[8px] font-mono tracking-widest text-[#59B0C2] uppercase">ENERGY NETWORKS</span>
      </div>
    )
  },
  {
    top: (
      <div className="flex flex-col items-center">
        <span className="font-black text-2xl sm:text-3xl text-white tracking-widest uppercase">HYPERION</span>
        <span className="text-[8px] tracking-[0.25em] text-white/70 uppercase">VIRTUAL PRODUCTIONS</span>
      </div>
    ),
    bottom: (
      <div className="flex items-center gap-2">
        <div className="w-7 h-7 rounded-full bg-white/10 border border-white/20 flex items-center justify-center font-bold text-xs text-white">
          +
        </div>
        <span className="font-bold text-2xl sm:text-3xl text-white tracking-tight">ACCORD</span>
      </div>
    )
  },
  {
    top: (
      <div className="flex items-center gap-2">
        <div className="w-6 h-6 rounded-full border border-white/30 flex items-center justify-center">
          <div className="w-3 h-3 rounded-full border border-white" />
        </div>
        <span className="font-bold text-2xl sm:text-3xl text-white tracking-wider">ORBITAL</span>
      </div>
    ),
    bottom: (
      <div className="flex flex-col text-center">
        <span className="font-black text-2xl sm:text-3xl text-white tracking-widest uppercase">TITAN</span>
        <span className="text-[8px] font-mono tracking-widest text-white/70 uppercase">AUTONOMOUS FLEETS</span>
      </div>
    )
  },
  {
    top: (
      <div className="flex items-center gap-2">
        <span className="font-mono text-sm text-[#E2C784]">~</span>
        <span className="font-light tracking-[0.2em] text-2xl sm:text-3xl text-white">ZEPHYR</span>
      </div>
    ),
    bottom: (
      <div className="flex items-center gap-2.5">
        <div className="w-6 h-6 rounded-full border-2 border-[#E2C784] flex items-center justify-center">
          <div className="w-2.5 h-2.5 rounded-full bg-[#E2C784]" />
        </div>
        <span className="font-bold text-2xl sm:text-3xl text-white tracking-wider">BEACON</span>
      </div>
    )
  },
  {
    top: (
      <div className="flex flex-col text-left">
        <span className="font-black text-2xl sm:text-3xl text-white tracking-tight uppercase">POLARIS</span>
        <span className="text-[9px] font-mono tracking-widest text-[#59B0C2] uppercase">CLOUD MESH</span>
      </div>
    ),
    bottom: (
      <div className="flex items-center gap-2">
        <div className="w-7 h-7 border border-[#59B0C2] rotate-12 flex items-center justify-center">
          <div className="w-2.5 h-2.5 bg-[#59B0C2]" />
        </div>
        <span className="font-black text-2xl sm:text-3xl text-white tracking-tight">PRISM.bi</span>
      </div>
    )
  }
];

const CUSTOMER_TESTIMONIALS = [
  {
    id: 'spotlight',
    type: 'spotlight',
    title: 'Client Success Story',
    subtitle: 'Openreel & Enterprise Modernization',
    image: '/images/software-story-developer.jpg'
  },
  {
    id: 'anthea',
    type: 'quote',
    name: 'Anthea Strezza',
    role: 'Project Manager',
    company: 'McGraw Hill',
    quote: 'Emperor has consistently delivered exceptional performance and has been a reliable partner for Openreel for the last 8 years. Their proficiency in identifying and addressing unforeseen challenges in development is remarkable. The consulting and recommendations provided by them have been transformative, significantly enhancing our product. Their work exemplifies top-tier quality and professionalism.'
  },
  {
    id: 'rich',
    type: 'quote',
    name: 'Rich Bricker',
    role: 'COO',
    company: 'Luxury Lease Partners',
    quote: 'Our experience with Emperor over the past two years has been marked by professionalism and exceptional quality. The team consistently demonstrates high intelligence and strict adherence to industry best practices across all aspects of their work. Their exemplary documentation skills and consulting expertise are particularly commendable and difficult to find. We look forward to engaging them in numerous future projects.'
  },
  {
    id: 'william',
    type: 'quote',
    name: 'William Lively',
    role: 'CEO',
    company: 'EXtrance',
    quote: 'They are a prime example of technical depth and true professionalism. When we initiated our enterprise digital transformation roadmap, Emperor\'s engineers were instrumental in delivering scalable solutions that drove strong customer adoption. Their team is remarkably adaptable and communicative. I enthusiastically recommend them and look forward to our continued partnership.'
  },
  {
    id: 'brett',
    type: 'quote',
    name: 'Brett Susan',
    role: 'Managing Director',
    company: 'Global Commerce Corp',
    quote: 'I sincerely thank Emperor Smart Solutions and the team for the wonderful application they have developed for me. Their technical depth, precision, and reliable communication made them an indispensable long-term engineering partner for our global commerce roadmap.'
  },
  {
    id: 'marcus',
    type: 'quote',
    name: 'Marcus Vance',
    role: 'Chief Technology Officer',
    company: 'Apex Capital & Algorithms',
    quote: 'The algorithmic trading platform engineered by Emperor delivered ultra-low latency and 99.99% uptime. Their technical depth, architectural precision, and senior talent were pivotal to our institutional roadmap.'
  },
  {
    id: 'elena',
    type: 'quote',
    name: 'Elena Rostova',
    role: 'VP of Product Engineering',
    company: 'NovaTech Solutions',
    quote: 'Working with Emperor transformed our enterprise software. They delivered complex cloud microservices ahead of schedule with flawless reliability and real performance gains. Their documentation and engineering discipline are rare to find.'
  }
];

export default function AboutContent() {
  const [clientIndex, setClientIndex] = useState(0);
  const [isClientTransition, setIsClientTransition] = useState(true);
  const [isClientPaused, setIsClientPaused] = useState(false);

  const [customerIndex, setCustomerIndex] = useState(0);
  const [isCustomerTransition, setIsCustomerTransition] = useState(true);
  const [isCustomerPaused, setIsCustomerPaused] = useState(false);
  const [isCulturePaused, setIsCulturePaused] = useState(false);

  // Auto-scroll Client Logos forward every 3.5s in seamless loop
  useEffect(() => {
    if (isClientPaused) return;
    const timer = setInterval(() => {
      setIsClientTransition(true);
      setClientIndex((prev) => prev + 1);
    }, 3500);
    return () => clearInterval(timer);
  }, [isClientPaused]);

  const handleClientTransitionEnd = () => {
    if (clientIndex >= 4) {
      setIsClientTransition(false);
      setClientIndex(0);
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setIsClientTransition(true);
        });
      });
    }
  };

  // Auto-scroll Testimonials forward every 4s in seamless loop
  useEffect(() => {
    if (isCustomerPaused) return;
    const timer = setInterval(() => {
      setIsCustomerTransition(true);
      setCustomerIndex((prev) => prev + 1);
    }, 4000);
    return () => clearInterval(timer);
  }, [isCustomerPaused]);

  const handleCustomerTransitionEnd = () => {
    if (customerIndex >= 6) {
      setIsCustomerTransition(false);
      setCustomerIndex(0);
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setIsCustomerTransition(true);
        });
      });
    }
  };

  const heroRef = useRef(null);
  const titleLine1Ref = useRef(null);
  const titleLine2Ref = useRef(null);
  const subtitleRef = useRef(null);
  const ctaRef = useRef(null);

  useEffect(() => {
    // Subtle, high-performance entrance animation for Hero section
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      tl.fromTo(
        '.hero-breadcrumb',
        { opacity: 0, y: 15 },
        { opacity: 1, y: 0, duration: 0.5 }
      )
      .fromTo(
        '.hero-title-line',
        { opacity: 0, y: 25 },
        { opacity: 1, y: 0, duration: 0.75, stagger: 0.1 },
        '-=0.2'
      )
      .fromTo(
        subtitleRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.65 },
        '-=0.3'
      )
      .fromTo(
        ctaRef.current,
        { opacity: 0, y: 15 },
        { opacity: 1, y: 0, duration: 0.6 },
        '-=0.3'
      )
      .fromTo(
        '.hero-stats-badge',
        { opacity: 0, y: 10 },
        { opacity: 1, y: 0, duration: 0.5, stagger: 0.08 },
        '-=0.2'
      );
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <div className="min-h-screen bg-[#08090D] text-[#FFFFFF] selection:bg-[#C8CDD4] selection:text-[#08090D]">
      <Navbar />

      {/* =========================================================================
          SECTION 01: ARCHITECTURAL HERO BANNER (MATCHING UNIFIED INFOTECH STYLE)
          ========================================================================= */}
      {/* =========================================================================
          SECTION 01: ARCHITECTURAL HERO BANNER (FULL-BLEED CINEMATIC BANNER)
          ========================================================================= */}
      <section 
        ref={heroRef}
        className="relative min-h-screen lg:h-screen lg:max-h-screen flex flex-col justify-between pt-24 sm:pt-28 pb-6 sm:pb-8 px-4 sm:px-6 lg:px-12 bg-[#08090D] overflow-hidden border-b border-[rgba(200,205,212,0.1)]"
      >
        {/* Full-bleed Architectural Corporate Banner Background */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <img
            src="/images/about_hero_building.jpg"
            alt="Emperor Smart Solutions Corporate Architecture"
            className="w-full h-full object-cover object-[80%_center] lg:object-right opacity-75 lg:opacity-85"
          />
          {/* Deep Obsidian Horizontal Gradient Veil for flawless text legibility */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#08090D] via-[#08090D]/90 md:via-[#08090D]/75 lg:via-[#08090D]/50 to-transparent" />
          {/* Top & Bottom smooth blends */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#08090D]/80 via-transparent to-[#08090D]" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto w-full flex-1 flex flex-col justify-between">
          {/* Top/Middle Group: Breadcrumb, 3-Line Heading, Narrative, and CTAs */}
          <div className="max-w-2xl lg:max-w-3xl my-auto pt-4 sm:pt-6">
            {/* Breadcrumb */}
            <nav className="hero-breadcrumb flex items-center gap-2 text-xs sm:text-sm text-[#929BAA] mb-4 font-normal">
              <Link href="/" className="hover:text-white transition-colors">Home</Link>
              <span className="text-white/30">/</span>
              <span className="text-[#C8CDD4] font-medium">About</span>
            </nav>

            {/* Reduced 3-Line Headline with Pure White & Silver Colors */}
            <div className="mb-4">
              <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-[2.5rem] xl:text-[2.85rem] font-black tracking-tight leading-[1.18]">
                <span className="hero-title-line block text-white whitespace-nowrap">
                  We believe in building a Future
                </span>
                <span className="hero-title-line block text-[#C8CDD4] whitespace-nowrap">
                  where People, Process, and
                </span>
                <span className="hero-title-line block bg-gradient-to-r from-white via-[#C8CDD4] to-[#8C94A0] bg-clip-text text-transparent whitespace-nowrap">
                  Technology drive Lasting Change.
                </span>
              </h1>
            </div>

            {/* Reduced Supporting Narrative */}
            <p 
              ref={subtitleRef}
              className="text-xs sm:text-sm md:text-[15px] text-[#C8CDD4] leading-relaxed font-normal max-w-xl"
            >
              At Emperor Smart Solutions we believe that true innovation stems from a deep understanding of the people behind the technology and the processes that guide it. Our mission is simple: to solve the toughest technical challenges by putting people, purposeful process, and engineering precision at the core of everything we build.
            </p>

            {/* CTAs */}
            <div ref={ctaRef} className="flex flex-wrap items-center gap-3 sm:gap-4 mt-6">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-white text-[#08090D] font-bold text-sm hover:bg-[#C8CDD4] transition-all shadow-[0_10px_25px_rgba(255,255,255,0.15)] hover:scale-[1.02]"
              >
                <span>Discuss Your Project</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <a
                href="#capabilities"
                className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-[#11141B]/80 text-[#C8CDD4] border border-[rgba(200,205,212,0.2)] font-semibold text-sm hover:bg-[#171B25] hover:text-white transition-all backdrop-blur-sm"
              >
                <span>Explore Our Services</span>
                <ChevronDown className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Bottom Trust Metrics Strip (fits inside the 1-screen viewport) */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 pt-4 sm:pt-6 border-t border-[rgba(200,205,212,0.1)] mt-auto">
            <div className="hero-stats-badge p-3.5 sm:p-4 rounded-xl bg-[#11141B]/80 border border-[rgba(200,205,212,0.1)] backdrop-blur-sm">
              <div className="text-xl sm:text-2xl font-black text-white">100+</div>
              <div className="text-[11px] text-[#929BAA] mt-0.5 font-mono uppercase tracking-wider">Projects Delivered</div>
            </div>
            <div className="hero-stats-badge p-3.5 sm:p-4 rounded-xl bg-[#11141B]/80 border border-[rgba(200,205,212,0.1)] backdrop-blur-sm">
              <div className="text-xl sm:text-2xl font-black text-white">100+</div>
              <div className="text-[11px] text-[#929BAA] mt-0.5 font-mono uppercase tracking-wider">Global Clients</div>
            </div>
            <div className="hero-stats-badge p-3.5 sm:p-4 rounded-xl bg-[#11141B]/80 border border-[rgba(200,205,212,0.1)] backdrop-blur-sm">
              <div className="text-xl sm:text-2xl font-black text-white">20+</div>
              <div className="text-[11px] text-[#929BAA] mt-0.5 font-mono uppercase tracking-wider">Core Tech Stacks</div>
            </div>
            <div className="hero-stats-badge p-3.5 sm:p-4 rounded-xl bg-[#11141B]/80 border border-[rgba(200,205,212,0.1)] backdrop-blur-sm">
              <div className="text-xl sm:text-2xl font-black text-white">ISO</div>
              <div className="text-[11px] text-[#929BAA] mt-0.5 font-mono uppercase tracking-wider">27001 & 9001 Certified</div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          CINEMATIC "HELLO!" VIDEO-MASKED TYPOGRAPHY (AFTER HERO BANNER)
          ========================================================================= */}
      <HelloVideoAnimation />

      {/* =========================================================================
          SECTION 02: ABOUT US (EDITORIAL WHITE SECTION WITH ANIMATED METRICS)
          ========================================================================= */}
      {/* =========================================================================
          SECTION 02: ABOUT US (EDITORIAL WHITE SECTION WITH COMPACT ANIMATED METRICS)
          ========================================================================= */}
      <section className="py-24 sm:py-32 px-6 lg:px-16 bg-white text-[#111318] relative z-20">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            
            {/* Left Column: Eyebrow, Gradient Headline & Compact Inline Stats with Counters */}
            <div className="lg:col-span-6 flex flex-col justify-between">
              <div>
                <h3 className="text-base sm:text-lg font-bold tracking-[0.15em] text-[#111318] mb-6">
                  About Us
                </h3>

                <h2 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-bold tracking-tight text-[#111318] leading-[1.15] mb-12">
                  <span className="bg-gradient-to-r from-slate-950 via-slate-800 to-slate-500 bg-clip-text text-transparent">
                    Drive Success
                  </span>
                  <br />
                  with our Digital
                  <br />
                  Transformation Services
                </h2>
              </div>

              {/* Compact Inline Stats with Live Animated Counters & Hairline Dividers */}
              <div className="pt-8 border-t border-neutral-200 flex items-center justify-between sm:justify-start sm:gap-10">
                <div className="space-y-1">
                  <div className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-950 tracking-tight">
                    <AnimatedCounter end={1} suffix="+" />
                  </div>
                  <div className="text-xs sm:text-sm font-medium text-neutral-600">
                    Year Experience
                  </div>
                </div>

                <div className="h-12 w-[1px] bg-neutral-200" />

                <div className="space-y-1">
                  <div className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-950 tracking-tight">
                    <AnimatedCounter end={100} suffix="+" />
                  </div>
                  <div className="text-xs sm:text-sm font-medium text-neutral-600">
                    Projects
                  </div>
                </div>

                <div className="h-12 w-[1px] bg-neutral-200" />

                <div className="space-y-1">
                  <div className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-950 tracking-tight">
                    <AnimatedCounter end={100} suffix="+" />
                  </div>
                  <div className="text-xs sm:text-sm font-medium text-neutral-600">
                    Clients
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Narrative Copy with Underlined Service Links */}
            <div className="lg:col-span-6 space-y-6 text-base sm:text-lg text-neutral-700 leading-relaxed pt-2">
              <p>
                Emperor Smart Solutions is a trusted partner for IT and software solutions dedicated to empowering businesses. Since our inception, we've been a trusted engineering partner for startups, SMEs, and enterprises. We harness new technologies to craft end-to-end solutions that propel growth and optimize efficiency.
              </p>
              <p>
                We're a team of passionate minds united by a relentless pursuit of excellence. We specialize in cutting-edge solutions that help enterprises with transformative digital experiences. Our{' '}
                <Link 
                  href="/services" 
                  className="text-[#6D4C91] underline decoration-[#6D4C91]/40 underline-offset-4 hover:decoration-[#6D4C91] font-medium transition-colors"
                >
                  software development and digital transformation services
                </Link>{' '}
                span from bespoke website design, web development, to{' '}
                <Link 
                  href="/services" 
                  className="text-[#6D4C91] underline decoration-[#6D4C91]/40 underline-offset-4 hover:decoration-[#6D4C91] font-medium transition-colors"
                >
                  scalable mobile applications
                </Link>{' '}
                and robust SaaS platforms.
              </p>
            </div>

          </div>
        </div>
      </section>





      {/* =========================================================================
          SECTION 05: OUR CORE VALUES (IMAGE TILES WITH HOVER NARRATIVE REVEAL)
          ========================================================================= */}
      <section className="py-20 sm:py-28 px-4 sm:px-6 lg:px-12 bg-[#08090D] border-b border-[rgba(200,205,212,0.08)]">
        <div className="max-w-7xl mx-auto">
          {/* Header matching font and size of What We Do */}
          <div className="mb-8 sm:mb-12">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">
              Our Core Values
            </h2>
          </div>

          {/* 2x2 Photo Grid with Interactive Hover Transition matching screenshots 1 & 2 */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-white/10 rounded-2xl overflow-hidden border border-white/10">
            {PHOTO_CORE_VALUES.map((val, idx) => (
              <div 
                key={idx}
                className="group relative aspect-[16/10] sm:aspect-[16/9] overflow-hidden bg-[#0B0D12] cursor-pointer"
              >
                {/* Background Image */}
                <img
                  src={val.image}
                  alt={val.title}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                
                {/* Dark Dimmer Overlay: 50% in default state, 85% deep black on hover */}
                <div className="absolute inset-0 bg-black/50 group-hover:bg-black/85 transition-colors duration-500 ease-out" />

                {/* Content Container: Aligned to center-left */}
                <div className="relative z-10 w-full h-full p-8 sm:p-12 lg:p-16 flex flex-col justify-center items-start text-left">
                  <h3 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white tracking-tight transition-all duration-500 ease-out group-hover:text-2xl sm:group-hover:text-3xl lg:group-hover:text-4xl">
                    {val.title}
                  </h3>

                  {/* Description smoothly unfolds on hover */}
                  <div className="grid grid-rows-[0fr] group-hover:grid-rows-[1fr] transition-all duration-500 ease-out">
                    <div className="overflow-hidden">
                      <p className="text-sm sm:text-base lg:text-lg text-neutral-200 leading-relaxed max-w-lg font-normal pt-3 sm:pt-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100 ease-out">
                        {val.desc}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>


      {/* =========================================================================
          SECTION 06: WHAT WE DO? (EXACT MATCH TO USER REFERENCE ICONS & CARDS)
          ========================================================================= */}
      <section id="what-we-do" className="py-24 sm:py-32 px-6 lg:px-16 bg-white text-[#111318]">
        <div className="max-w-7xl mx-auto">
          {/* Section Heading matching screenshot */}
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#111318] tracking-tight mb-12 sm:mb-16">
            What We Do?
          </h2>

          {/* 3x2 Grid matching reference design */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            
            {/* Card 1: Software Product Engineering */}
            <Link
              href="/services/custom-software-development"
              className="p-8 sm:p-10 rounded-2xl bg-white border border-neutral-200 hover:border-[#3B8296] hover:shadow-[0_12px_32px_rgba(59,130,150,0.12)] transition-all duration-300 flex items-center justify-between group"
            >
              <h3 className="text-xl sm:text-2xl font-bold text-[#111318] group-hover:text-[#3B8296] leading-snug max-w-[200px] transition-colors">
                Software Product Engineering
              </h3>
              <div className="group-hover:scale-105 transition-transform duration-300">
                <svg className="w-16 h-16 sm:w-20 sm:h-20 flex-shrink-0" viewBox="0 0 68 68" fill="none">
                  <defs>
                    <linearGradient id="wwd-icon-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#06B6D4" />
                      <stop offset="50%" stopColor="#6366F1" />
                      <stop offset="100%" stopColor="#A855F7" />
                    </linearGradient>
                  </defs>
                  {/* Browser Window */}
                  <rect x="6" y="10" width="50" height="40" rx="4" stroke="url(#wwd-icon-grad)" strokeWidth="2.2" fill="white" />
                  <line x1="6" y1="20" x2="56" y2="20" stroke="url(#wwd-icon-grad)" strokeWidth="2.2" />
                  <circle cx="13" cy="15" r="1.6" fill="url(#wwd-icon-grad)" />
                  <circle cx="19" cy="15" r="1.6" fill="url(#wwd-icon-grad)" />
                  <circle cx="25" cy="15" r="1.6" fill="url(#wwd-icon-grad)" />
                  {/* Window Content Lines */}
                  <line x1="12" y1="28" x2="34" y2="28" stroke="url(#wwd-icon-grad)" strokeWidth="2" strokeLinecap="round" />
                  <line x1="12" y1="35" x2="28" y2="35" stroke="url(#wwd-icon-grad)" strokeWidth="2" strokeLinecap="round" />
                  <line x1="12" y1="42" x2="22" y2="42" stroke="url(#wwd-icon-grad)" strokeWidth="2" strokeLinecap="round" />
                  {/* Angled Paintbrush / Stylus Overlay */}
                  <path d="M30 42 L48 24 C49.5 22.5 52 22.5 53.5 24 L55.5 26 C57 27.5 57 30 55.5 31.5 L37 50 L28 53 L30 42 Z" stroke="url(#wwd-icon-grad)" strokeWidth="2.2" strokeLinejoin="round" fill="white" />
                  <line x1="34" y1="46" x2="40" y2="40" stroke="url(#wwd-icon-grad)" strokeWidth="2" />
                  <line x1="28" y1="53" x2="24" y2="57" stroke="url(#wwd-icon-grad)" strokeWidth="2.2" strokeLinecap="round" />
                </svg>
              </div>
            </Link>

            {/* Card 2: Advisory & Consulting */}
            <Link
              href="/services/cloud-engineering"
              className="p-8 sm:p-10 rounded-2xl bg-white border border-neutral-200 hover:border-[#3B8296] hover:shadow-[0_12px_32px_rgba(59,130,150,0.12)] transition-all duration-300 flex items-center justify-between group"
            >
              <h3 className="text-xl sm:text-2xl font-bold text-[#111318] group-hover:text-[#3B8296] leading-snug max-w-[200px] transition-colors">
                Advisory & Consulting
              </h3>
              <div className="group-hover:scale-105 transition-transform duration-300">
                <svg className="w-16 h-16 sm:w-20 sm:h-20 flex-shrink-0" viewBox="0 0 68 68" fill="none">
                  {/* Top-left speech bubble */}
                  <rect x="10" y="10" width="20" height="14" rx="3.5" stroke="url(#wwd-icon-grad)" strokeWidth="2.2" fill="white" />
                  <path d="M14 24 L14 29 L20 24" stroke="url(#wwd-icon-grad)" strokeWidth="2" strokeLinejoin="round" fill="white" />
                  {/* Top-right person */}
                  <circle cx="50" cy="16" r="5" stroke="url(#wwd-icon-grad)" strokeWidth="2.2" fill="white" />
                  <path d="M40 31 C40 26 44 24 50 24 C56 24 60 26 60 31" stroke="url(#wwd-icon-grad)" strokeWidth="2.2" strokeLinecap="round" />
                  {/* Bottom-left person */}
                  <circle cx="22" cy="40" r="5" stroke="url(#wwd-icon-grad)" strokeWidth="2.2" fill="white" />
                  <path d="M12 55 C12 50 16 48 22 48 C28 48 32 50 32 55" stroke="url(#wwd-icon-grad)" strokeWidth="2.2" strokeLinecap="round" />
                  {/* Bottom-right speech bubble */}
                  <rect x="36" y="36" width="20" height="14" rx="3.5" stroke="url(#wwd-icon-grad)" strokeWidth="2.2" fill="white" />
                  <path d="M42 36 L40 31 L48 36" stroke="url(#wwd-icon-grad)" strokeWidth="2" strokeLinejoin="round" fill="white" />
                </svg>
              </div>
            </Link>

            {/* Card 3: Digital Experience */}
            <Link
              href="/services/web-development"
              className="p-8 sm:p-10 rounded-2xl bg-white border border-neutral-200 hover:border-[#3B8296] hover:shadow-[0_12px_32px_rgba(59,130,150,0.12)] transition-all duration-300 flex items-center justify-between group"
            >
              <h3 className="text-xl sm:text-2xl font-bold text-[#111318] group-hover:text-[#3B8296] leading-snug max-w-[200px] transition-colors">
                Digital Experience
              </h3>
              <div className="group-hover:scale-105 transition-transform duration-300">
                <svg className="w-16 h-16 sm:w-20 sm:h-20 flex-shrink-0" viewBox="0 0 68 68" fill="none">
                  {/* Megaphone body */}
                  <path d="M16 42 L24 42 L38 52 L38 20 L24 30 L16 30 Z" stroke="url(#wwd-icon-grad)" strokeWidth="2.4" strokeLinejoin="round" fill="white" />
                  {/* Megaphone handle */}
                  <path d="M22 42 L24 54 L29 53 L27 42" stroke="url(#wwd-icon-grad)" strokeWidth="2.2" strokeLinejoin="round" fill="white" />
                  {/* Envelope top-left */}
                  <rect x="34" y="8" width="14" height="10" rx="1.5" stroke="url(#wwd-icon-grad)" strokeWidth="1.8" fill="white" />
                  <path d="M34 10 L41 14.5 L48 10" stroke="url(#wwd-icon-grad)" strokeWidth="1.6" />
                  {/* Speech bubble top-right */}
                  <rect x="52" y="10" width="13" height="9" rx="2.5" stroke="url(#wwd-icon-grad)" strokeWidth="1.8" fill="white" />
                  <path d="M54 19 L53 22 L57 19" stroke="url(#wwd-icon-grad)" strokeWidth="1.5" fill="white" />
                  {/* Floating sparkles & waves */}
                  <path d="M44 26 C47 28 49 32 49 36 C49 40 47 43 44 45" stroke="url(#wwd-icon-grad)" strokeWidth="2" strokeLinecap="round" />
                  <path d="M50 22 C55 26 57 31 57 36 C57 41 55 46 50 50" stroke="url(#wwd-icon-grad)" strokeWidth="2" strokeLinecap="round" />
                  <circle cx="58" cy="18" r="1.2" fill="url(#wwd-icon-grad)" />
                  <path d="M40 8 L40 6 M37 7 L43 7" stroke="url(#wwd-icon-grad)" strokeWidth="1.4" strokeLinecap="round" />
                </svg>
              </div>
            </Link>

            {/* Card 4: Data & Analytics */}
            <Link
              href="/ai/agentic-ai"
              className="p-8 sm:p-10 rounded-2xl bg-white border border-neutral-200 hover:border-[#3B8296] hover:shadow-[0_12px_32px_rgba(59,130,150,0.12)] transition-all duration-300 flex items-center justify-between group"
            >
              <h3 className="text-xl sm:text-2xl font-bold text-[#111318] group-hover:text-[#3B8296] leading-snug max-w-[200px] transition-colors">
                Data & Analytics
              </h3>
              <div className="group-hover:scale-105 transition-transform duration-300">
                <svg className="w-16 h-16 sm:w-20 sm:h-20 flex-shrink-0" viewBox="0 0 68 68" fill="none">
                  {/* Monitor / Speech Screen */}
                  <rect x="8" y="10" width="52" height="40" rx="4" stroke="url(#wwd-icon-grad)" strokeWidth="2.2" fill="white" />
                  <path d="M18 50 L18 57 L27 50" stroke="url(#wwd-icon-grad)" strokeWidth="2.2" strokeLinejoin="round" fill="white" />
                  {/* Left Bullet Lines */}
                  <rect x="14" y="18" width="4" height="2" rx="0.5" fill="url(#wwd-icon-grad)" />
                  <line x1="21" y1="19" x2="30" y2="19" stroke="url(#wwd-icon-grad)" strokeWidth="1.8" strokeLinecap="round" />
                  <rect x="14" y="24" width="4" height="2" rx="0.5" fill="url(#wwd-icon-grad)" />
                  <line x1="21" y1="25" x2="28" y2="25" stroke="url(#wwd-icon-grad)" strokeWidth="1.8" strokeLinecap="round" />
                  <rect x="14" y="30" width="4" height="2" rx="0.5" fill="url(#wwd-icon-grad)" />
                  <line x1="21" y1="31" x2="26" y2="31" stroke="url(#wwd-icon-grad)" strokeWidth="1.8" strokeLinecap="round" />
                  {/* Center Play Button */}
                  <polygon points="34,22 41,26.5 34,31" stroke="url(#wwd-icon-grad)" strokeWidth="1.8" fill="white" strokeLinejoin="round" />
                  {/* Pie Chart Top-Right */}
                  <circle cx="50" cy="22" r="5.5" stroke="url(#wwd-icon-grad)" strokeWidth="1.8" />
                  <path d="M50 16.5 L50 22 L54.5 24" stroke="url(#wwd-icon-grad)" strokeWidth="1.6" strokeLinecap="round" />
                  {/* Dotted Baseline */}
                  <line x1="14" y1="43" x2="54" y2="43" stroke="url(#wwd-icon-grad)" strokeWidth="1.5" strokeDasharray="2 2" />
                  {/* Rising Bar Chart Columns */}
                  <rect x="38" y="35" width="3.5" height="8" rx="0.5" fill="url(#wwd-icon-grad)" />
                  <rect x="43.5" y="30" width="3.5" height="13" rx="0.5" fill="url(#wwd-icon-grad)" />
                  <rect x="49" y="25" width="3.5" height="18" rx="0.5" fill="url(#wwd-icon-grad)" />
                </svg>
              </div>
            </Link>

            {/* Card 5: Cloud Engineering */}
            <Link
              href="/services/cloud-engineering"
              className="p-8 sm:p-10 rounded-2xl bg-white border border-[#3B8296]/50 hover:border-[#3B8296] shadow-[0_4px_20px_rgba(59,130,150,0.08)] hover:shadow-[0_12px_32px_rgba(59,130,150,0.16)] transition-all duration-300 flex items-center justify-between group"
            >
              <h3 className="text-xl sm:text-2xl font-bold text-[#3B8296] leading-snug max-w-[200px] transition-colors">
                Cloud Engineering
              </h3>
              <div className="group-hover:scale-105 transition-transform duration-300">
                <svg className="w-16 h-16 sm:w-20 sm:h-20 flex-shrink-0" viewBox="0 0 68 68" fill="none">
                  {/* Main Microchip Body */}
                  <rect x="18" y="18" width="32" height="32" rx="4" stroke="url(#wwd-icon-grad)" strokeWidth="2.2" fill="white" />
                  {/* Top Pins */}
                  <line x1="26" y1="11" x2="26" y2="18" stroke="url(#wwd-icon-grad)" strokeWidth="2.2" strokeLinecap="round" />
                  <line x1="34" y1="11" x2="34" y2="18" stroke="url(#wwd-icon-grad)" strokeWidth="2.2" strokeLinecap="round" />
                  <line x1="42" y1="11" x2="42" y2="18" stroke="url(#wwd-icon-grad)" strokeWidth="2.2" strokeLinecap="round" />
                  {/* Bottom Pins */}
                  <line x1="26" y1="50" x2="26" y2="57" stroke="url(#wwd-icon-grad)" strokeWidth="2.2" strokeLinecap="round" />
                  <line x1="34" y1="50" x2="34" y2="57" stroke="url(#wwd-icon-grad)" strokeWidth="2.2" strokeLinecap="round" />
                  <line x1="42" y1="50" x2="42" y2="57" stroke="url(#wwd-icon-grad)" strokeWidth="2.2" strokeLinecap="round" />
                  {/* Left Pins */}
                  <line x1="11" y1="26" x2="18" y2="26" stroke="url(#wwd-icon-grad)" strokeWidth="2.2" strokeLinecap="round" />
                  <line x1="11" y1="34" x2="18" y2="34" stroke="url(#wwd-icon-grad)" strokeWidth="2.2" strokeLinecap="round" />
                  <line x1="11" y1="42" x2="18" y2="42" stroke="url(#wwd-icon-grad)" strokeWidth="2.2" strokeLinecap="round" />
                  {/* Right Pins */}
                  <line x1="50" y1="26" x2="57" y2="26" stroke="url(#wwd-icon-grad)" strokeWidth="2.2" strokeLinecap="round" />
                  <line x1="50" y1="34" x2="57" y2="34" stroke="url(#wwd-icon-grad)" strokeWidth="2.2" strokeLinecap="round" />
                  <line x1="50" y1="42" x2="57" y2="42" stroke="url(#wwd-icon-grad)" strokeWidth="2.2" strokeLinecap="round" />
                  {/* 4 Inner Corner Brackets */}
                  <path d="M25 29 L25 25 L29 25" stroke="url(#wwd-icon-grad)" strokeWidth="1.8" />
                  <path d="M43 29 L43 25 L39 25" stroke="url(#wwd-icon-grad)" strokeWidth="1.8" />
                  <path d="M25 39 L25 43 L29 43" stroke="url(#wwd-icon-grad)" strokeWidth="1.8" />
                  <path d="M43 39 L43 43 L39 43" stroke="url(#wwd-icon-grad)" strokeWidth="1.8" />
                  {/* AI Center Text */}
                  <text x="34" y="37.5" textAnchor="middle" fill="url(#wwd-icon-grad)" fontSize="11" fontWeight="bold" fontFamily="system-ui, sans-serif">AI</text>
                </svg>
              </div>
            </Link>

            {/* Card 6: Leading Technology Offerings */}
            <Link
              href="/services/full-stack-development"
              className="p-8 sm:p-10 rounded-2xl bg-white border border-neutral-200 hover:border-[#3B8296] hover:shadow-[0_12px_32px_rgba(59,130,150,0.12)] transition-all duration-300 flex items-center justify-between group"
            >
              <h3 className="text-xl sm:text-2xl font-bold text-[#111318] group-hover:text-[#3B8296] leading-snug max-w-[200px] transition-colors">
                Leading Technology Offerings
              </h3>
              <div className="group-hover:scale-105 transition-transform duration-300">
                <svg className="w-16 h-16 sm:w-20 sm:h-20 flex-shrink-0" viewBox="0 0 68 68" fill="none">
                  {/* Desktop Screen in Background */}
                  <rect x="20" y="14" width="38" height="40" rx="3.5" stroke="url(#wwd-icon-grad)" strokeWidth="2.2" fill="white" />
                  <line x1="20" y1="24" x2="58" y2="24" stroke="url(#wwd-icon-grad)" strokeWidth="2" />
                  {/* Wi-Fi Rounded Badge on Screen */}
                  <rect x="42" y="16" width="13" height="11" rx="2.5" stroke="url(#wwd-icon-grad)" strokeWidth="1.6" fill="white" />
                  <path d="M45.5 22.5 A3 3 0 0 1 51.5 22.5" stroke="url(#wwd-icon-grad)" strokeWidth="1.4" strokeLinecap="round" />
                  <path d="M44 20 A5.5 5.5 0 0 1 53 20" stroke="url(#wwd-icon-grad)" strokeWidth="1.4" strokeLinecap="round" />
                  <circle cx="48.5" cy="24" r="0.7" fill="url(#wwd-icon-grad)" />
                  {/* Screen Content Lines */}
                  <line x1="42" y1="32" x2="52" y2="32" stroke="url(#wwd-icon-grad)" strokeWidth="2" strokeLinecap="round" />
                  <line x1="42" y1="38" x2="52" y2="38" stroke="url(#wwd-icon-grad)" strokeWidth="2" strokeLinecap="round" />
                  <line x1="42" y1="44" x2="49" y2="44" stroke="url(#wwd-icon-grad)" strokeWidth="2" strokeLinecap="round" />
                  {/* Smartphone in Foreground */}
                  <rect x="10" y="24" width="18" height="34" rx="3.5" stroke="url(#wwd-icon-grad)" strokeWidth="2.2" fill="white" />
                  <line x1="15" y1="28" x2="23" y2="28" stroke="url(#wwd-icon-grad)" strokeWidth="1.8" strokeLinecap="round" />
                  <circle cx="19" cy="52" r="1.5" fill="url(#wwd-icon-grad)" />
                </svg>
              </div>
            </Link>

          </div>
        </div>
      </section>


                  {/* =========================================================================
          SECTION 06.5: OUR CLIENTELE (GLOBAL PARTNERS LOGO GRID)
          ========================================================================= */}
      <section className="py-24 sm:py-32 px-4 sm:px-6 lg:px-16 bg-[#060709] border-b border-[rgba(200,205,212,0.08)] text-white overflow-hidden">
        <div className="max-w-7xl mx-auto">
          {/* Eyebrow Label */}
          <div className="text-center font-mono text-xs sm:text-sm tracking-[0.25em] text-[#C8CDD4] uppercase mb-5">
            Our clientele
          </div>

          {/* Heading - Fixed line wrapping so 'our' never breaks alone */}
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-center tracking-tight text-white max-w-5xl mx-auto leading-tight sm:leading-snug mb-16 sm:mb-20">
            <span className="text-[#E2C784]">300+ valued</span>{' '}
            <span className="text-[#59B0C2]">global partners</span>{' '}
            <span className="whitespace-nowrap">who trust our</span>
            <br />
            <span className="whitespace-nowrap">software development services</span>
          </h2>

          {/* Seamless Logo Grid with Glowing Hairline Gradient Lines */}
          <div 
            className="relative overflow-hidden py-4 sm:py-6"
            onMouseEnter={() => setIsClientPaused(true)}
            onMouseLeave={() => setIsClientPaused(false)}
          >
            {/* Center Horizontal Divider Line with Gradient Fade */}
            <div className="absolute top-1/2 left-0 right-0 h-[1px] -translate-y-1/2 bg-gradient-to-r from-transparent via-white/30 to-transparent z-20 pointer-events-none" />

            {/* Vertical Hairline Divider Lines with Gradient Fade */}
            <div className="hidden md:block absolute left-1/4 top-0 bottom-0 w-[1px] -translate-x-1/2 bg-gradient-to-b from-transparent via-white/30 to-transparent z-20 pointer-events-none" />
            <div className="absolute left-1/2 top-0 bottom-0 w-[1px] -translate-x-1/2 bg-gradient-to-b from-transparent via-white/30 to-transparent z-20 pointer-events-none" />
            <div className="hidden md:block absolute left-3/4 top-0 bottom-0 w-[1px] -translate-x-1/2 bg-gradient-to-b from-transparent via-white/30 to-transparent z-20 pointer-events-none" />
            <div className="absolute left-0 top-0 bottom-0 w-[1px] bg-gradient-to-b from-transparent via-white/15 to-transparent z-20 pointer-events-none" />
            <div className="absolute right-0 top-0 bottom-0 w-[1px] bg-gradient-to-b from-transparent via-white/15 to-transparent z-20 pointer-events-none" />

            {/* Forward-Looping Carousel Track */}
            <div 
              onTransitionEnd={handleClientTransitionEnd}
              className={`flex ${isClientTransition ? 'transition-transform duration-700 ease-in-out' : ''}`}
              style={{ transform: `translateX(-${clientIndex * 100}%)` }}
            >
              {[0, 1, 2, 3, 0].map((slideStartIdx, slideIdx) => {
                const cols = CLIENT_COLUMNS.slice(slideStartIdx * 4, slideStartIdx * 4 + 4);
                return (
                  <div key={slideIdx} className="w-full min-w-full flex-shrink-0">
                    <div className="grid grid-cols-2 md:grid-cols-4">
                      {cols.map((col, cIdx) => (
                        <div key={cIdx} className="flex flex-col">
                          <div className="h-36 sm:h-44 flex items-center justify-center p-6 sm:p-8 hover:bg-white/[0.03] transition-colors group">
                            {col.top}
                          </div>
                          <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent pointer-events-none" />
                          <div className="h-36 sm:h-44 flex items-center justify-center p-6 sm:p-8 hover:bg-white/[0.03] transition-colors group">
                            {col.bottom}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Interactive Indicator Pills Matching User Screenshot */}
          <div className="flex justify-center items-center gap-2 sm:gap-2.5 mt-10 sm:mt-14">
            {[0, 1, 2, 3].map((idx) => {
              const isActive = (clientIndex % 4) === idx;
              return (
                <button
                  key={idx}
                  onClick={() => {
                    setIsClientTransition(true);
                    setClientIndex(idx);
                  }}
                  aria-label={`Go to client slide ${idx + 1}`}
                  className={`h-2 sm:h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                    isActive
                      ? 'w-10 bg-[#59B0C2] shadow-[0_0_12px_rgba(89,176,194,0.6)]'
                      : 'w-7 sm:w-8 bg-[#8E939C]/60 hover:bg-[#8E939C]'
                  }`}
                />
              );
            })}
          </div>
        </div>
      </section>


      {/* =========================================================================
          SECTION 10: WHAT OUR CUSTOMERS SAY (AUTO-SCROLLING TESTIMONIALS)
          ========================================================================= */}
      <section className="py-24 sm:py-32 px-4 sm:px-6 lg:px-16 bg-[#161920] border-b border-[rgba(200,205,212,0.08)] text-white overflow-hidden">
        <div className="max-w-7xl mx-auto">
          {/* Section Heading matching screenshot */}
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white mb-12 sm:mb-16">
            What Our Customers Say
          </h2>

          {/* Auto-Scrolling Forward-Looping Carousel Track */}
          <div 
            className="overflow-hidden relative py-2"
            onMouseEnter={() => setIsCustomerPaused(true)}
            onMouseLeave={() => setIsCustomerPaused(false)}
          >
            <div 
              onTransitionEnd={handleCustomerTransitionEnd}
              className={`flex gap-6 sm:gap-8 ${isCustomerTransition ? 'transition-transform duration-700 ease-out' : ''}`}
              style={{ transform: `translateX(calc(-${customerIndex} * (min(85vw, 420px) + 1.5rem)))` }}
            >
              {/* 6 Real Cards + Clones of first 3 cards for seamless loop */}
              {[...CUSTOMER_TESTIMONIALS.filter(t => t.type !== 'spotlight'), ...CUSTOMER_TESTIMONIALS.filter(t => t.type !== 'spotlight').slice(0, 3)].map((t, idx) => (
                <div 
                  key={idx} 
                  className="w-[85vw] sm:w-[380px] lg:w-[420px] shrink-0 rounded-3xl bg-white text-[#111318] p-8 sm:p-10 shadow-2xl flex flex-col justify-between min-h-[480px]"
                >
                  <div>
                    <svg className="w-14 h-14 sm:w-16 sm:h-16 mb-6 flex-shrink-0" viewBox="0 0 64 64" fill="none">
                      <defs>
                        <linearGradient id={`quote-pills-${idx}`} x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor="#E2C784" />
                          <stop offset="60%" stopColor="#88C4B0" />
                          <stop offset="100%" stopColor="#59B0C2" />
                        </linearGradient>
                      </defs>
                      <path 
                        d="M14 36 C14 26 20 20 28 16 L30 20 C24 23 21 27 21 31 C23 31 25 32 27 34 C29 36 30 39 30 42 C30 48 25 52 19 52 C13 52 14 44 14 36 Z M38 36 C38 26 44 20 52 16 L54 20 C48 23 45 27 45 31 C47 31 49 32 51 34 C53 36 54 39 54 42 C54 48 49 52 43 52 C37 52 38 44 38 36 Z" 
                        fill={`url(#quote-pills-${idx})`} 
                      />
                    </svg>

                    <p className="text-sm sm:text-base text-[#2D3139] leading-relaxed mb-6 font-normal">
                      {t.quote}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-neutral-100">
                    <h3 className="text-xl font-bold text-[#111318]">{t.name}</h3>
                    <div className="text-xs text-[#555C68] font-medium mt-0.5">{t.role}</div>
                    <div className="text-xs text-[#555C68] font-medium">{t.company}</div>
                    <div className="flex items-center gap-1 text-[#F5A623] mt-2">
                      {[...Array(5)].map((_, i) => (
                        <svg key={i} className="w-3.5 h-3.5 fill-current" viewBox="0 0 20 20">
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Interactive Indicator Pills Matching User Screenshot (Exactly 6 Pills) */}
          <div className="flex justify-center items-center gap-2 sm:gap-2.5 mt-10 sm:mt-14">
            {[0, 1, 2, 3, 4, 5].map((idx) => {
              const isActive = (customerIndex % 6) === idx;
              return (
                <button
                  key={idx}
                  onClick={() => {
                    setIsCustomerTransition(true);
                    setCustomerIndex(idx);
                  }}
                  aria-label={`Go to testimonial ${idx + 1}`}
                  className={`h-2 sm:h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                    isActive
                      ? 'w-10 bg-[#59B0C2] shadow-[0_0_12px_rgba(89,176,194,0.6)]'
                      : 'w-7 sm:w-8 bg-[#8E939C]/60 hover:bg-[#8E939C]'
                  }`}
                />
              );
            })}
          </div>
        </div>
      </section>


      {/* =========================================================================
          SECTION 10.5: INDUSTRIES WE SERVE (AFTER TESTIMONIALS)
          ========================================================================= */}
      <IndustriesSection />


      {/* =========================================================================
          SECTION 11: DIGITAL WIZARDS & LIFE AT EMPEROR (AUTO-LOOP GALLERY)
          - Matches Screenshot 1 & 2
          - Header: Meet the digital wizards behind our groundbreaking solutions
          - Pill Button: Life at Emperor -> /about/life-at-emperor
          - Infinite continuous auto-loop marquee scroll with fade masks & pause-on-hover
          - Includes authentic photography cards AND dedicated Coming Soon post cards
          ========================================================================= */}
      <section className="py-20 sm:py-28 px-4 sm:px-6 lg:px-12 bg-black text-white border-y border-white/10 overflow-hidden relative">
        <div className="max-w-7xl mx-auto text-center mb-10 sm:mb-12">
          {/* Main Heading */}
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-tight mb-4 max-w-4xl mx-auto">
            Meet the{' '}
            <span className="bg-gradient-to-r from-white via-[#C8CDD4] to-slate-400 bg-clip-text text-transparent">
              digital wizards
            </span>{' '}
            behind our groundbreaking solutions
          </h2>

          {/* Subtitle */}
          <p className="text-base sm:text-lg text-slate-400 max-w-2xl mx-auto leading-relaxed font-normal mb-8">
            Our tech masterminds brainstorm relentlessly to conjure next-level digital experiences and solutions
          </p>

          {/* Pill Button */}
          <div className="flex justify-center">
            <Link
              href="/about/life-at-emperor"
              className="inline-flex items-center justify-center px-8 py-3.5 rounded-full bg-white/10 hover:bg-white/15 text-white font-bold text-sm tracking-wide border border-white/20 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-[1.03]"
            >
              Life at Emperor
            </Link>
          </div>
        </div>

        {/* Continuous Auto-Loop Marquee Gallery (1 BIG IMAGE + 4 SMALL IMAGES (2x2 GRID)) */}
        <div className="relative w-full overflow-hidden py-4">
          {/* Soft Left & Right Fade Edges in PURE BLACK (fixes white blur issue) */}
          <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-20 sm:w-36 bg-gradient-to-r from-black via-black/85 to-transparent z-20" />
          <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-20 sm:w-36 bg-gradient-to-l from-black via-black/85 to-transparent z-20" />

          {/* Infinite Smooth Scroll Marquee Track (Pauses on Hover) */}
          <div 
            className="animate-culture-marquee flex gap-5 sm:gap-6 items-center"
            style={{ animationPlayState: isCulturePaused ? 'paused' : 'running' }}
            onMouseEnter={() => setIsCulturePaused(true)}
            onMouseLeave={() => setIsCulturePaused(false)}
          >
            {[...CULTURE_CLUSTERS, ...CULTURE_CLUSTERS].map((cluster, cIdx) => (
              <div
                key={`${cluster.id}-${cIdx}`}
                className="flex items-center gap-4 sm:gap-5 shrink-0"
                onMouseEnter={() => setIsCulturePaused(true)}
                onMouseLeave={() => setIsCulturePaused(false)}
              >
                {/* 1 BIG CARD (LEFT) - WHITE BOX BG, BLACK COMING SOON TEXT */}
                <div
                  onMouseEnter={() => setIsCulturePaused(true)}
                  onMouseLeave={() => setIsCulturePaused(false)}
                  className="w-[320px] sm:w-[440px] lg:w-[460px] h-[360px] sm:h-[420px] shrink-0 rounded-2xl sm:rounded-3xl bg-white border border-slate-200 relative overflow-hidden flex items-center justify-center group cursor-pointer shadow-2xl transition-all duration-300 hover:border-slate-300"
                >
                  {/* Corner-to-Corner Slanted COMING SOON text in BLACK */}
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden">
                    <span className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-[0.2em] sm:tracking-[0.26em] text-black uppercase -rotate-45 whitespace-nowrap drop-shadow-[0_2px_10px_rgba(0,0,0,0.15)]">
                      COMING SOON
                    </span>
                  </div>
                </div>

                {/* 4 SMALL CARDS (RIGHT - 2x2 GRID) - WHITE BOX BG, BLACK COMING SOON TEXT */}
                <div 
                  className="w-[320px] sm:w-[440px] lg:w-[460px] h-[360px] sm:h-[420px] shrink-0 grid grid-cols-2 grid-rows-2 gap-3 sm:gap-4"
                >
                  {[0, 1, 2, 3].map((sIdx) => (
                    <div
                      key={sIdx}
                      onMouseEnter={() => setIsCulturePaused(true)}
                      onMouseLeave={() => setIsCulturePaused(false)}
                      className="w-full h-full rounded-xl sm:rounded-2xl bg-white border border-slate-200 relative overflow-hidden flex items-center justify-center group cursor-pointer shadow-lg transition-all duration-300 hover:border-slate-300"
                    >
                      {/* Corner-to-Corner Slanted COMING SOON text in BLACK */}
                      <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden">
                        <span className="text-sm sm:text-base lg:text-lg font-black tracking-[0.16em] sm:tracking-[0.2em] text-black uppercase -rotate-45 whitespace-nowrap drop-shadow-[0_1px_6px_rgba(0,0,0,0.15)]">
                          COMING SOON
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Culture Sub-navigation Pills */}
        <div className="max-w-4xl mx-auto mt-12 pt-8 border-t border-white/10 flex flex-wrap items-center justify-center gap-4 sm:gap-6 text-xs sm:text-sm font-semibold text-slate-400">
          <Link href="/about/careers" className="hover:text-white transition-colors flex items-center gap-1.5">
            <span>Careers at Emperor</span>
            <ArrowRight className="w-3.5 h-3.5 text-slate-400" />
          </Link>
          <span className="text-slate-600">•</span>
          <Link href="/about/life-at-emperor" className="hover:text-white transition-colors flex items-center gap-1.5">
            <span>Work Culture & Values</span>
            <ArrowRight className="w-3.5 h-3.5 text-slate-400" />
          </Link>
        </div>
      </section>



      {/* =========================================================================
          SECTION 12: FINAL CALL TO ACTION (DISCUSS YOUR PROJECT)
          ========================================================================= */}
      <section className="py-20 sm:py-28 px-4 sm:px-6 lg:px-12 bg-gradient-to-b from-[#08090D] to-[#0D1017] border-b border-[rgba(200,205,212,0.1)] relative overflow-hidden">
        {/* Soft Ambient Glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-gradient-to-r from-[#34458F]/15 via-[#7660B7]/15 to-transparent blur-[140px] pointer-events-none rounded-full" />

        <div className="relative z-10 max-w-5xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.05] border border-[rgba(200,205,212,0.15)] text-[#C8CDD4] font-mono text-xs uppercase tracking-widest mb-6">
            <span>START A CONVERSATION</span>
          </div>

          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white leading-tight mb-6">
            Have an idea <span className="text-gradient-silver">worth building?</span>
          </h2>

          <p className="max-w-2xl mx-auto text-base sm:text-lg text-[#929BAA] leading-relaxed mb-10">
            Tell us what you are working toward. Let's explore how the right digital solution can help move your business forward.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 mb-12">
            <Link
              href="/contact"
              className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-white text-[#08090D] font-bold text-base hover:bg-[#C8CDD4] transition-all shadow-[0_10px_30px_rgba(255,255,255,0.15)] hover:scale-105"
            >
              <span>Let's Talk</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <a
              href="https://wa.me/916359120081"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 px-8 py-4 rounded-full bg-[#11141B] text-[#C8CDD4] border border-[rgba(200,205,212,0.2)] font-semibold text-base hover:bg-[#171B25] hover:text-white transition-all"
            >
              <MessageSquare className="w-4 h-4 text-[#C8CDD4]" />
              <span>WhatsApp Us (+91 63591 20081)</span>
            </a>
          </div>

          {/* Quick Contact Points */}
          <div className="pt-8 border-t border-[rgba(200,205,212,0.1)] grid grid-cols-1 sm:grid-cols-3 gap-6 text-xs text-[#929BAA] font-mono">
            <div className="flex items-center justify-center gap-2">
              <Mail className="w-3.5 h-3.5 text-[#C8CDD4]" />
              <span>contact@emperorsmartsolutions.com</span>
            </div>
            <div className="flex items-center justify-center gap-2">
              <Phone className="w-3.5 h-3.5 text-[#C8CDD4]" />
              <span>+91 63591 20081</span>
            </div>
            <div className="flex items-center justify-center gap-2">
              <MapPin className="w-3.5 h-3.5 text-[#C8CDD4]" />
              <span>Ahmedabad - 380009, Gujarat, India</span>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 13: GLOBAL FOOTER
          ========================================================================= */}
      <Footer />
    </div>
  );
}
