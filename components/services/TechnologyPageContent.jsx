'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { 
  Sparkles, 
  CheckCircle2, 
  Plus, 
  Minus, 
  ArrowRight,
  ShieldCheck, 
  Zap, 
  RefreshCw, 
  Code2, 
  Server, 
  Layers, 
  Database, 
  Cpu,
  BarChart3,
  Globe,
  Terminal,
  Activity,
  Workflow,
  Check,
  ChevronUp,
  ChevronDown
} from 'lucide-react';
import Navbar from '../Navbar';
import Footer from '../Footer';
import ContactSection from '../ContactSection';
import AnimatedButton from '../ui/AnimatedButton';
import { getTechnologyData } from '../../data/technologyPagesData';
import { 
  PhpLogo, 
  LaravelLogo, 
  SymfonyLogo,
  CodeIgniterLogo, 
  NodeJsLogo, 
  ReactLogo, 
  VueLogo, 
  NextJsLogo, 
  PythonLogo, 
  DjangoLogo, 
  AspNetLogo, 
  AngularLogo, 
  AndroidLogo, 
  AppleLogo, 
  FlutterLogo 
} from '../ui/TechLogos';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const ICON_MAP = {
  Code2,
  RefreshCw,
  Server,
  ShieldCheck,
  Zap,
  Database,
  Cpu,
  Layers,
  BarChart3,
  Globe,
  Terminal,
  Activity,
  Workflow
};

const LOGO_MAP = {
  php: PhpLogo,
  phplogo: PhpLogo,
  laravel: LaravelLogo,
  laravellogo: LaravelLogo,
  symfony: SymfonyLogo,
  symfonylogo: SymfonyLogo,
  codeigniter: CodeIgniterLogo,
  codeigniterlogo: CodeIgniterLogo,
  node: NodeJsLogo,
  nodejs: NodeJsLogo,
  nodejslogo: NodeJsLogo,
  react: ReactLogo,
  reactjs: ReactLogo,
  reactlogo: ReactLogo,
  'react-native': ReactLogo,
  reactnative: ReactLogo,
  vue: VueLogo,
  vuejs: VueLogo,
  vuelogo: VueLogo,
  next: NextJsLogo,
  nextjs: NextJsLogo,
  nextjslogo: NextJsLogo,
  python: PythonLogo,
  pythonlogo: PythonLogo,
  django: DjangoLogo,
  djangologo: DjangoLogo,
  aspnet: AspNetLogo,
  aspnetlogo: AspNetLogo,
  angular: AngularLogo,
  angularlogo: AngularLogo,
  android: AndroidLogo,
  androidlogo: AndroidLogo,
  apple: AppleLogo,
  applelogo: AppleLogo,
  ios: AppleLogo,
  flutter: FlutterLogo,
  flutterlogo: FlutterLogo
};

export default function TechnologyPageContent({
  techName = 'PHP',
  badgeText = null,
  LogoComponent = null,
  bgImage = null,
  heroTitleSpan1 = null,
  heroTitleSpan2 = null,
  heroDescription = null,
  services = [],
  pillars = [],
  combinations = [],
  process = [],
  faqs = []
}) {
  const [openFaq, setOpenFaq] = useState(0);

  const pageRef = useRef(null);
  const heroRef = useRef(null);
  const pillarsRef = useRef(null);
  const servicesRef = useRef(null);
  const processRef = useRef(null);
  const combinationsRef = useRef(null);
  const faqsSectionRef = useRef(null);
  const faqsListRef = useRef(null);
  const faqVideoRef = useRef(null);

  useEffect(() => {
    const v = faqVideoRef.current;
    if (v) {
      v.defaultMuted = true;
      v.muted = true;
      const playPromise = v.play();
      if (playPromise !== undefined) {
        playPromise.catch(() => {
          const handleFirstInteraction = () => {
            if (faqVideoRef.current) {
              faqVideoRef.current.defaultMuted = true;
              faqVideoRef.current.muted = true;
              faqVideoRef.current.play().catch(() => {});
            }
            window.removeEventListener('scroll', handleFirstInteraction);
            window.removeEventListener('click', handleFirstInteraction);
            window.removeEventListener('touchstart', handleFirstInteraction);
          };
          window.addEventListener('scroll', handleFirstInteraction, { passive: true });
          window.addEventListener('click', handleFirstInteraction, { passive: true });
          window.addEventListener('touchstart', handleFirstInteraction, { passive: true });
        });
      }
    }
  }, []);

  // Recalculate ScrollTrigger metrics when FAQ cards expand or collapse
  useEffect(() => {
    ScrollTrigger.refresh();
  }, [openFaq]);

  // Load curated enterprise data defaults for this technology
  const defaultData = getTechnologyData(techName);

  // Active labels and descriptions with fallbacks
  const activeBadgeText = badgeText || defaultData.badgeText;
  const activeHeroSpan1 = heroTitleSpan1 || defaultData.heroTitleSpan1;
  const activeHeroSpan2 = heroTitleSpan2 || defaultData.heroTitleSpan2;
  const activeHeroDesc = heroDescription || defaultData.heroDescription;
  const activeQuoteButtonText = defaultData.quoteButtonText || `Get A Quote for ${techName} Project`;
  const activeCheckText = defaultData.checkText || 'Clean Code & Test-Driven Architecture';

  // Active data arrays with fallbacks
  const activeServices = (services && services.length >= 3) ? services : defaultData.services;
  const activePillars = (pillars && pillars.length >= 3) ? pillars : defaultData.pillars;
  const activeCombinations = (combinations && combinations.length >= 3) ? combinations : defaultData.combinations;
  const activeProcess = (process && process.length >= 3) ? process : defaultData.process;
  const activeFaqs = (faqs && faqs.length >= 3) ? faqs : defaultData.faqs;

  // FAQ 4-Card Progressive Window State & Wheel Handlers (1-4 -> 2-5 -> 3-6)
  const [faqWindowStart, setFaqWindowStart] = useState(0);
  const faqsContainerRef = useRef(null);
  const faqItemRefs = useRef([]);
  const faqWheelLock = useRef(false);
  const maxFaqIndex = Math.max(0, activeFaqs.length - 4);

  const scrollToFaqIndex = (idx) => {
    const safeIdx = Math.max(0, Math.min(idx, maxFaqIndex));
    setFaqWindowStart(safeIdx);
    const container = faqsContainerRef.current;
    const targetItem = faqItemRefs.current[safeIdx];
    if (container && targetItem) {
      container.scrollTo({
        top: targetItem.offsetTop - 12,
        behavior: 'smooth'
      });
    }
  };

  const nextFaq = () => {
    if (faqWindowStart < maxFaqIndex) {
      scrollToFaqIndex(faqWindowStart + 1);
    }
  };

  const prevFaq = () => {
    if (faqWindowStart > 0) {
      scrollToFaqIndex(faqWindowStart - 1);
    }
  };

  const handleFaqWheel = (e) => {
    if (Math.abs(e.deltaY) < 18) return;
    if (faqWheelLock.current) return;

    if (e.deltaY > 0) {
      if (faqWindowStart < maxFaqIndex) {
        e.preventDefault();
        faqWheelLock.current = true;
        scrollToFaqIndex(faqWindowStart + 1);
        setTimeout(() => { faqWheelLock.current = false; }, 260);
      }
    } else {
      if (faqWindowStart > 0) {
        e.preventDefault();
        faqWheelLock.current = true;
        scrollToFaqIndex(faqWindowStart - 1);
        setTimeout(() => { faqWheelLock.current = false; }, 260);
      }
    }
  };

  // Resolve active background image (mapped to each technology's dedicated 3D graphic)
  const TECH_HERO_IMAGES = {
    php: '/images/php_hero.jpg',
    laravel: '/images/laravel_hero.jpg',
    codeigniter: '/images/codeigniter_hero.jpg',
    node: '/images/nodejs_hero.jpg',
    nodejs: '/images/nodejs_hero.jpg',
    react: '/images/react_hero.jpg',
    reactjs: '/images/react_hero.jpg',
    next: '/images/nextjs_hero.jpg',
    nextjs: '/images/nextjs_hero.jpg',
    vue: '/images/vuejs_hero.jpg',
    vuejs: '/images/vuejs_hero.jpg',
    angular: '/images/angular_hero.jpg',
    python: '/images/python_hero.jpg',
    django: '/images/django_hero.jpg',
    aspnet: '/images/aspnet_hero.jpg',
    android: '/images/android_hero.jpg',
    apple: '/images/ios_hero.jpg',
    ios: '/images/ios_hero.jpg',
    reactnative: '/images/reactnative_hero.jpg',
    'react-native': '/images/reactnative_hero.jpg',
    flutter: '/images/flutter_hero.jpg'
  };
  const techKey = techName.toLowerCase().replace(/[\s.-]/g, '');
  const activeBgImage = bgImage || defaultData.bgImage || TECH_HERO_IMAGES[techKey] || TECH_HERO_IMAGES[techName.toLowerCase()] || '/images/php_hero.jpg';

  // Safely resolve LogoComponent whether string or function
  let ActiveLogo = null;
  if (typeof LogoComponent === 'string') {
    ActiveLogo = LOGO_MAP[LogoComponent.toLowerCase()] || LOGO_MAP[techName.toLowerCase()];
  } else if (typeof LogoComponent === 'function') {
    ActiveLogo = LogoComponent;
  } else {
    ActiveLogo = LOGO_MAP[techName.toLowerCase()] || PhpLogo;
  }

  // GSAP Entrance & ScrollTrigger Animations
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const ctx = gsap.context(() => {
      // 1. Hero Content Entrance Animation
      const heroItems = heroRef.current?.querySelectorAll('.hero-anim-item');
      if (heroItems && heroItems.length > 0) {
        gsap.fromTo(
          heroItems,
          { opacity: 0, y: 35 },
          { opacity: 1, y: 0, duration: 0.9, stagger: 0.12, ease: 'power3.out' }
        );
      }

      // Hero Background Banner Subtle Parallax & Zoom In
      const heroBg = heroRef.current?.querySelector('.hero-bg-banner');
      if (heroBg) {
        gsap.fromTo(
          heroBg,
          { scale: 1.15, opacity: 0.8 },
          { scale: 1.05, opacity: 0.95, duration: 1.8, ease: 'power2.out' }
        );
        gsap.to(heroBg, {
          y: 60,
          ease: 'none',
          scrollTrigger: {
            trigger: heroRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: 1.2
          }
        });
      }

      // 2. Architecture Pillars ScrollTrigger Stagger
      const pillarCards = pillarsRef.current?.querySelectorAll('.tech-pillar-card');
      if (pillarCards && pillarCards.length > 0) {
        gsap.fromTo(
          pillarCards,
          { opacity: 0, y: 40, scale: 0.95 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.7,
            stagger: 0.1,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: pillarsRef.current,
              start: 'top 85%',
              end: 'bottom 20%',
              toggleActions: 'play reverse play reverse'
            }
          }
        );
      }

      // 3. Services Cards Staggered ScrollTrigger
      const serviceCards = servicesRef.current?.querySelectorAll('.tech-service-card');
      if (serviceCards && serviceCards.length > 0) {
        gsap.fromTo(
          serviceCards,
          { opacity: 0, y: 45, scale: 0.96 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.7,
            stagger: 0.08,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: servicesRef.current,
              start: 'top 82%',
              end: 'bottom 20%',
              toggleActions: 'play reverse play reverse'
            }
          }
        );
      }

      // 4. Engineering Process Steps ScrollTrigger
      const processSteps = processRef.current?.querySelectorAll('.tech-process-step');
      if (processSteps && processSteps.length > 0) {
        gsap.fromTo(
          processSteps,
          { opacity: 0, x: -30 },
          {
            opacity: 1,
            x: 0,
            duration: 0.75,
            stagger: 0.14,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: processRef.current,
              start: 'top 85%',
              end: 'bottom 20%',
              toggleActions: 'play reverse play reverse'
            }
          }
        );
      }

      // 5. Combinations ScrollTrigger
      const comboCards = combinationsRef.current?.querySelectorAll('.tech-combo-card');
      if (comboCards && comboCards.length > 0) {
        gsap.fromTo(
          comboCards,
          { opacity: 0, y: 35 },
          {
            opacity: 1,
            y: 0,
            duration: 0.65,
            stagger: 0.08,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: combinationsRef.current,
              start: 'top 82%',
              end: 'bottom 20%',
              toggleActions: 'play reverse play reverse'
            }
          }
        );
      }

    }, pageRef);

    return () => ctx.revert();
  }, [techName]);

  return (
    <div ref={pageRef} className="min-h-screen bg-[#090A0D] text-white font-sans antialiased selection:bg-[#3b82f6] selection:text-white">
      <Navbar />

      {/* 1. Hero Section with Full-Bleed 3D Holographic Developer Workstation Banner & GSAP */}
      <section ref={heroRef} className="relative pt-28 sm:pt-36 lg:pt-40 pb-20 sm:pb-28 lg:pb-36 px-4 sm:px-6 lg:px-12 bg-[#06070a] text-white overflow-hidden border-b border-white/10 flex items-center min-h-[580px] lg:min-h-[680px]">
        
        {/* Full-Bleed 3D Panoramic Hero Banner Image */}
        {activeBgImage ? (
          <div className="absolute inset-0 pointer-events-none select-none z-0 overflow-hidden">
            <img
              src={activeBgImage}
              alt={techName}
              className="hero-bg-banner w-full h-full object-cover object-right sm:object-[center_right] opacity-95 scale-105"
            />
            {/* Deep Obsidian Left & Subtle Bottom Gradients for Text Contrast */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#06070a] via-[#06070a]/90 sm:via-[#06070a]/75 lg:via-[#06070a]/35 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#06070a] via-transparent to-black/30" />
            <div className="absolute inset-0 bg-gradient-to-b from-[#06070a]/40 via-transparent to-[#06070a]" />
          </div>
        ) : (
          /* Obsidian Particle Grid & Glowing Radial Spotlights when no banner */
          <div className="absolute inset-0 pointer-events-none select-none" aria-hidden="true">
            <div className="absolute top-1/4 right-1/4 w-[650px] h-[550px] rounded-full blur-[140px] opacity-25 bg-[radial-gradient(circle,#00E5FF,transparent_70%)]" />
            <div className="absolute top-0 right-10 w-[700px] h-[500px] rounded-full blur-[160px] opacity-20 bg-[radial-gradient(circle,#6366F1,transparent_70%)]" />
            <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: `radial-gradient(rgba(255, 255, 255, 0.8) 1px, transparent 1px)`, backgroundSize: '32px 32px' }} />
            <div className="absolute inset-0 bg-gradient-to-b from-[#06070a] via-transparent to-[#06070a]" />
          </div>
        )}

        <div className="relative z-10 max-w-7xl mx-auto w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
            
            {/* Left Column: Copy & Value Proposition (matching reference screenshot) */}
            <div className="lg:col-span-7 xl:col-span-6 max-w-2xl">
              {/* Eyebrow Pill with glowing cyan dot */}
              <div className="hero-anim-item inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/[0.06] border border-white/15 backdrop-blur-md mb-6 shadow-xl">
                <span className="w-2 h-2 rounded-full bg-cyan-400 shadow-[0_0_8px_#00e5ff] animate-pulse" />
                <span className="text-[11px] sm:text-[11.5px] font-mono font-bold tracking-[0.2em] text-[#C8CDD4] uppercase">
                  {activeBadgeText}
                </span>
              </div>

              {/* Main Title: 2 Lines with SS4 Metallic Silver Signature Gradient */}
              <h1 className="hero-anim-item text-4xl sm:text-5xl lg:text-[54px] xl:text-[58px] font-extrabold tracking-tight text-white leading-[1.12]">
                <span className="block text-white">{activeHeroSpan1}</span>
                <span className="block bg-gradient-to-b from-white via-[#C8CDD4] to-[#7E8896] bg-clip-text text-transparent">
                  {activeHeroSpan2}
                </span>
              </h1>

              {/* Subheadline Intro Copy */}
              <p className="hero-anim-item mt-6 text-base sm:text-lg text-slate-300 leading-relaxed font-normal max-w-xl">
                {activeHeroDesc}
              </p>

              {/* CTA & Sub-bullet Tag (Pure white pill button + check icon) */}
              <div className="hero-anim-item mt-8 flex flex-wrap items-center gap-4 sm:gap-6">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-white text-black font-bold text-sm tracking-wide shadow-[0_10px_30px_rgba(255,255,255,0.2)] hover:bg-slate-100 hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 group"
                >
                  <span>{activeQuoteButtonText}</span>
                  <ArrowRight className="w-4 h-4 text-black group-hover:translate-x-1 transition-transform" />
                </Link>

                <div className="flex items-center gap-2 text-sm text-slate-300 font-medium">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>{activeCheckText}</span>
                </div>
              </div>
            </div>

            {/* Right Column: Spacious open area allowing the 3D panoramic graphic to shine through completely unobstructed */}
            <div className="lg:col-span-5 xl:col-span-6 min-h-[300px] lg:min-h-[460px] pointer-events-none" />
          </div>
        </div>
      </section>

      {/* 2. Architecture Pillars & Performance Telemetry (GSAP ScrollTrigger) */}
      <section ref={pillarsRef} className="py-12 sm:py-16 px-4 sm:px-6 lg:px-12 bg-[#090A0D] border-b border-white/10">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {activePillars.map((p, idx) => (
              <div 
                key={idx}
                className="tech-pillar-card p-6 sm:p-7 rounded-2xl bg-[#0B0F17] border border-white/10 hover:border-cyan-500/40 hover:shadow-[0_10px_30px_rgba(0,229,255,0.1)] transition-all duration-300 group shadow-lg"
              >
                <div className="text-3xl sm:text-4xl font-mono font-extrabold text-white mb-2 tracking-tight group-hover:text-cyan-400 transition-colors">
                  {p.metric}
                </div>
                <h4 className="text-base font-bold text-white mb-1.5 tracking-tight">
                  {p.title}
                </h4>
                <p className="text-xs text-slate-400 leading-relaxed font-normal">
                  {p.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Specialized Capabilities / Services Grid Section */}
      <section ref={servicesRef} className="py-16 sm:py-24 px-4 sm:px-6 lg:px-12 bg-[#06070a] border-b border-white/10">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl mb-14">
            <span className="text-xs font-mono font-bold tracking-widest uppercase text-cyan-400 mb-3 block">
              SPECIALIZED CAPABILITIES
            </span>
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
              <span>Leading-Edge </span>
              <span className="bg-gradient-to-b from-white via-[#C8CDD4] to-[#7E8896] bg-clip-text text-transparent">
                {techName} Development Services
              </span>
            </h2>
            <p className="mt-4 text-base sm:text-lg text-slate-300 font-normal">
              With deep enterprise experience across diverse sectors, our {techName} engineers deliver mission-critical web applications, high-throughput APIs, and microservices.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
            {activeServices.map((service, idx) => {
              const IconComp = typeof service.icon === 'string' ? (ICON_MAP[service.icon] || Code2) : (service.icon || Code2);
              return (
                <div 
                  key={idx}
                  className="tech-service-card group p-8 rounded-3xl bg-[#0B0F17] border border-white/15 shadow-[0_20px_50px_rgba(0,0,0,0.5)] hover:border-cyan-500/40 hover:-translate-y-1.5 hover:shadow-[0_25px_60px_rgba(0,229,255,0.12)] transition-all duration-300 relative overflow-hidden"
                >
                  <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/[0.03] rounded-bl-full pointer-events-none group-hover:bg-cyan-500/[0.08] transition-colors" />
                  <div className="w-12 h-12 rounded-2xl bg-white/10 border border-white/15 text-[#C8CDD4] flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-cyan-500/20 group-hover:text-cyan-300 group-hover:border-cyan-500/40 transition-all">
                    <IconComp className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-1 tracking-tight">
                    {service.title}
                  </h3>
                  <span className="inline-block text-xs font-mono font-semibold text-slate-400 uppercase tracking-wider mb-3">
                    {service.subtitle}
                  </span>
                  <p className="text-sm text-slate-300 leading-relaxed font-normal">
                    {service.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Modern Engineering Lifecycle & Architecture Process */}
      {activeProcess && activeProcess.length > 0 && (
        <section ref={processRef} className="py-20 sm:py-28 px-4 sm:px-6 lg:px-12 bg-[#090A0D] border-b border-white/10">
          <div className="max-w-7xl mx-auto">
            <div className="max-w-3xl mb-16">
              <span className="text-xs font-mono font-bold tracking-widest uppercase text-cyan-400 mb-3 block">
                ENGINEERING METHODOLOGY
              </span>
              <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-tight">
                <span>Disciplined, Test-Driven </span>
                <span className="bg-gradient-to-b from-white via-[#C8CDD4] to-[#7E8896] bg-clip-text text-transparent">
                  {techName} Delivery Process
                </span>
              </h2>
              <p className="mt-4 text-base sm:text-lg text-slate-300 font-normal">
                From initial schema normalization to high-concurrency cloud orchestration, every stage is driven by verifiable quality benchmarks.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {activeProcess.map((step, idx) => (
                <div 
                  key={idx}
                  className="tech-process-step p-7 rounded-2xl bg-[#0B0F17] border border-white/15 relative overflow-hidden group hover:border-cyan-500/40 transition-all duration-300"
                >
                  <div className="text-4xl font-mono font-extrabold text-white/20 group-hover:text-cyan-400/40 transition-colors mb-4">
                    {step.step}
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2 tracking-tight">
                    {step.title}
                  </h3>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    {step.description}
                  </p>
                  <div className="w-full h-1 bg-white/10 mt-6 rounded-full overflow-hidden">
                    <div className="w-1/3 group-hover:w-full h-full bg-gradient-to-r from-cyan-400 to-blue-500 transition-all duration-500" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 5. Full-Stack Combinations Section */}
      <section ref={combinationsRef} className="py-20 sm:py-28 px-4 sm:px-6 lg:px-12 bg-[#06070a] text-white border-b border-white/10">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl mb-16">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-[#C8CDD4] text-xs font-mono font-bold uppercase tracking-wider mb-4">
              <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
              <span>FULL-STACK {techName.toUpperCase()} COMBINATIONS</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-tight">
              <span>Powerful Technology Pairings with </span>
              <span className="bg-gradient-to-b from-white via-[#C8CDD4] to-[#7E8896] bg-clip-text text-transparent">
                {techName}
              </span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
            {activeCombinations.map((combo, idx) => (
              <div 
                key={idx}
                className="tech-combo-card p-8 rounded-[26px] bg-[#0B0F17] border border-white/15 hover:border-cyan-500/40 transition-all duration-300 group shadow-lg"
              >
                <span className="inline-block text-[11px] font-mono font-bold uppercase tracking-wider text-cyan-300 bg-cyan-500/10 border border-cyan-500/25 px-2.5 py-1 rounded-md mb-4">
                  {combo.badge}
                </span>
                <h3 className="text-xl font-bold text-white mb-3 tracking-tight">
                  {combo.title}
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed font-normal">
                  {combo.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. FAQs Section (Obsidian Glass Accordion with Vivid Ambient Video Loop & Pinned Progressive Scroll) */}
      <section 
        ref={faqsSectionRef} 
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
          {/* Subtle Top & Bottom Soft Feathering to blend seamlessly into Obsidian layout */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#06070a] via-transparent to-[#06070a] opacity-55" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto w-full">
          {/* Header with counter and Up/Down navigation */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-8 sm:mb-10">
            <div className="text-center sm:text-left">
              <span className="text-xs font-mono font-bold tracking-widest uppercase text-cyan-400 mb-2 block">
                EXPERT ANSWERS
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
                <span>{techName} </span>
                <span className="bg-gradient-to-b from-white via-[#C8CDD4] to-[#7E8896] bg-clip-text text-transparent">
                  Development FAQs
                </span>
              </h2>
            </div>

            {/* Stepper Navigation & Window Counter */}
            <div className="flex items-center gap-3 shrink-0">
              <span className="text-xs font-mono text-cyan-300 bg-cyan-500/10 border border-cyan-500/25 px-3.5 py-1.5 rounded-full backdrop-blur-md">
                Questions {faqWindowStart + 1}–{Math.min(faqWindowStart + 4, activeFaqs.length)} of {activeFaqs.length}
              </span>
              <button
                type="button"
                onClick={prevFaq}
                disabled={faqWindowStart === 0}
                className="w-10 h-10 rounded-full border border-white/20 bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-all disabled:opacity-25 disabled:cursor-not-allowed cursor-pointer shadow-md active:scale-95"
                aria-label="Previous question window"
              >
                <ChevronUp className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={nextFaq}
                disabled={faqWindowStart >= maxFaqIndex}
                className="w-10 h-10 rounded-full border border-white/20 bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-all disabled:opacity-25 disabled:cursor-not-allowed cursor-pointer shadow-md active:scale-95"
                aria-label="Next question window"
              >
                <ChevronDown className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Framed Viewport: Exactly ~4 cards visible; scrolling/wheel smoothly advances 1,2,3,4 -> 2,3,4,5 */}
          <div 
            ref={faqsContainerRef}
            onWheel={handleFaqWheel}
            className="relative overflow-y-auto max-h-[440px] sm:max-h-[470px] lg:max-h-[500px] rounded-3xl space-y-3.5 sm:space-y-4 pr-1 scroll-smooth"
            style={{
              scrollbarWidth: 'none',
              msOverflowStyle: 'none',
              maskImage: 'linear-gradient(to bottom, transparent 0px, black 16px, black calc(100% - 20px), transparent 100%)',
              WebkitMaskImage: 'linear-gradient(to bottom, transparent 0px, black 16px, black calc(100% - 20px), transparent 100%)',
            }}
          >
            {activeFaqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div 
                  key={idx}
                  ref={(el) => (faqItemRefs.current[idx] = el)}
                  className={`rounded-2xl border backdrop-blur-xl transition-all duration-300 overflow-hidden ${
                    isOpen 
                      ? 'bg-[#0B0F17]/90 border-cyan-500/60 shadow-[0_10px_35px_rgba(0,229,255,0.2)]' 
                      : 'bg-[#0B0F17]/55 border-white/15 hover:border-white/30 hover:bg-[#0B0F17]/70'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 font-bold text-white text-base sm:text-lg cursor-pointer"
                  >
                    <span className={isOpen ? 'text-cyan-300' : 'text-white'}>{faq.question}</span>
                    <div className="w-8 h-8 rounded-full bg-white/10 border border-white/15 flex items-center justify-center shrink-0 text-[#C8CDD4]">
                      {isOpen ? <Minus className="w-4 h-4 text-cyan-400" /> : <Plus className="w-4 h-4" />}
                    </div>
                  </button>

                  {isOpen && (
                    <div className="px-5 sm:px-6 pb-5 sm:pb-6 text-slate-300 text-sm sm:text-base leading-relaxed font-normal border-t border-white/10 pt-4">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <ContactSection />
      <Footer />
    </div>
  );
}
