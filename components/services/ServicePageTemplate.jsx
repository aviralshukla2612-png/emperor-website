'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { 
  Code2, 
  Cpu, 
  Boxes, 
  Zap, 
  Sparkles, 
  CheckCircle2, 
  Plus, 
  Minus, 
  ArrowRight,
  Server,
  Layers,
  Database,
  Terminal,
  ShieldCheck,
  Workflow,
  Globe,
  Settings,
  ChevronRight,
  ChevronUp,
  ChevronDown,
  MessagesSquare,
  Handshake,
  FileSearch,
  FileCheck2,
  Layout,
  Network,
  Users,
  Clock,
  Target,
  Bot,
  Binary,
  BrainCircuit,
  Search,
  Cloud,
  Lock,
  GitBranch,
  Activity,
  Compass,
  Building,
  GraduationCap,
  ShoppingBag,
  CreditCard,
  Truck,
  HeartPulse,
  Heart,
  MapPin,
  Smartphone,
  Tv,
  Video,
  DollarSign,
  Play
} from 'lucide-react';
import Navbar from '../Navbar';
import Footer from '../Footer';
import ContactSection from '../ContactSection';
import AnimatedButton from '../ui/AnimatedButton';

const ICON_MAP = {
  Code2, 
  Cpu, 
  Boxes, 
  Zap, 
  Sparkles, 
  CheckCircle2, 
  Server,
  Layers,
  Database,
  Terminal,
  ShieldCheck,
  Workflow,
  Globe,
  Settings,
  Layout,
  Network,
  Users,
  Clock,
  Target,
  Bot,
  Binary,
  BrainCircuit,
  Search,
  Cloud,
  FileCheck2,
  FileSearch,
  Lock,
  GitBranch,
  Activity,
  Compass,
  Building,
  GraduationCap,
  ShoppingBag,
  CreditCard,
  Truck,
  HeartPulse,
  Heart,
  MapPin,
  Smartphone,
  MessagesSquare,
  Handshake,
  Tv,
  Video,
  DollarSign,
  Play
};

const resolveIcon = (icon) => {
  if (!icon) return Code2;
  if (typeof icon === 'string') return ICON_MAP[icon] || Code2;
  return icon;
};

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const DEFAULT_ENGAGEMENT_MODELS = [
  {
    id: 'staff-augmentation',
    title: 'IT Staff Augmentation',
    icon: Users,
    description: 'Businesses can supplement their in-house team with specialized technical resources from Emperor Smart Solutions. Clients gain full agility to scale engineering throughput up or down based on seasonal demands, eliminating the overhead of full-time hiring.',
    linkText: 'Learn More',
    href: '/contact'
  },
  {
    id: 'dedicated-team',
    title: 'Dedicated Team Model',
    icon: ShieldCheck,
    description: "Ideally, this model suits long-term strategic projects requiring ongoing development, testing, and maintenance. The dedicated team operates seamlessly as an extension of your company's in-house team by aligning with goals and processes.",
    linkText: 'Learn More',
    href: '/contact'
  },
  {
    id: 'time-and-material',
    title: 'Time and Material Model',
    icon: Clock,
    description: 'The service provider helps clients with specialized technical experts at agreed hourly or sprint rates. Good for projects requiring a Requirements Analysis Exercise before moving to a Fixed-Price Model based on the outcome analysis.',
    linkText: 'Learn More',
    href: '/contact'
  },
  {
    id: 'fixed-price',
    title: 'Fixed-Price & Milestone Model',
    icon: Target,
    description: 'Best suited for projects with well-documented scopes, specifications, and strict release dates. Clients benefit from locked project costs, guaranteed delivery timelines, and transparent milestone-based sign-offs.',
    linkText: 'Learn More',
    href: '/contact'
  },
  {
    id: 'general-retainer',
    title: 'General Retainer & SLA Model',
    icon: Boxes,
    description: 'This engagement model provides businesses that need continuous workflow support with dedicated technical assistance to ensure systems operate flawlessly 24/7, for a predictable monthly fee.',
    linkText: 'Learn More',
    href: '/contact'
  }
];

const DEFAULT_SERVICE_STORIES = [
  {
    id: 'consulting',
    title: 'Software Consulting',
    heading: "Got an idea but unsure if it'll fly? Let's validate it and make it happen",
    description: "Navigating the world of tech can be tricky, but our software development and consultancy services are all about helping you figure out what works best for your business. By sharing software advisory and consulting services, backed by market research and competitive analysis, we create a solid strategy that aligns with your goals.",
    benefits: [
      'Technology Stack Evaluation & TCO Audit',
      'High-Concurrency Architecture Blueprinting',
      'Rapid Proof-of-Concept & Risk Mitigation'
    ],
    ctaText: 'Start with Software Consulting',
    ctaHref: '/contact'
  },
  {
    id: 'product-dev',
    title: 'Custom Software Product Development',
    heading: 'Build scalable digital products that users love and competitors envy',
    description: 'From initial MVP conception to enterprise-scale SaaS deployment, we turn complex market requirements into intuitive, reliable software products engineered with Next.js, React, Node.js, and high-throughput databases.',
    benefits: [
      'Full Lifecycle Product Engineering',
      'Multi-Tenant SaaS Architectures',
      'Automated CI/CD Delivery Gates'
    ],
    ctaText: 'Build Your Software Product',
    ctaHref: '/contact'
  },
  {
    id: 'enterprise-software',
    title: 'Custom Enterprise Software Development',
    heading: 'Modernize legacy systems and streamline complex business operations',
    description: 'Eliminate operational bottlenecks by replacing outdated monolithic legacy software with modular, cloud-native enterprise workflows, automated governance pipelines, and bespoke internal ERP tools.',
    benefits: [
      'Zero-Downtime Strangler Migration',
      'Granular Role-Based Access Control (RBAC)',
      'Enterprise Data Synchronization & Audits'
    ],
    ctaText: 'Modernize Enterprise Systems',
    ctaHref: '/contact'
  },
  {
    id: 'web-apps',
    title: 'Custom Web App Development',
    heading: 'High-performance, secure web applications with sub-second responsiveness',
    description: 'We engineer responsive web apps using modern frontend architectures and resilient backends designed for global CDN distribution, SEO optimization, and sub-second load times under high traffic spikes.',
    benefits: [
      'Progressive Web Applications (PWA)',
      'Real-Time WebSocket & Push Notifications',
      'SOC 2 & OWASP Top 10 Security Hardened'
    ],
    ctaText: 'Develop Custom Web App',
    ctaHref: '/contact'
  },
  {
    id: 'mobile-apps',
    title: 'Custom Mobile App Development',
    heading: 'Fluid 120Hz native and cross-platform experiences on iOS & Android',
    description: 'Delight your customers with mobile applications engineered in Flutter, React Native, and Swift featuring offline-first data caching, smooth hardware integrations, biometric security, and native device performance.',
    benefits: [
      'Single Codebase iOS & Android Parity',
      'Offline-First Local Sync Architecture',
      'App Store Optimization & Biometric Auth'
    ],
    ctaText: 'Launch Mobile Application',
    ctaHref: '/contact'
  },
  {
    id: 'api-engineering',
    title: 'API Engineering and Integration',
    heading: 'Ultra-low latency microservices and seamless third-party connectivity',
    description: 'Architect high-throughput REST, GraphQL, and gRPC API gateways integrated with Kafka/RabbitMQ message buses for instant, fault-tolerant enterprise data synchronization across distributed services.',
    benefits: [
      'Microservice Event-Driven Streaming',
      'Automated OpenAPI / Swagger Documentation',
      'High-Throughput Gateway Rate Limiting'
    ],
    ctaText: 'Engineer Custom APIs',
    ctaHref: '/contact'
  },
  {
    id: 'modernization',
    title: 'Legacy Software & App Modernization',
    heading: 'Transform legacy applications into cloud-native, high-velocity software systems',
    description: 'Deconstruct monolithic systems, eliminate technical debt, and migrate legacy workloads to scalable microservices with zero operational downtime and continuous compliance.',
    benefits: [
      'Microservice Decoupling & Cloud Migration',
      'Automated Refactoring & Performance Tuning',
      'Continuous Security & Zero Downtime'
    ],
    ctaText: 'Modernize Your Legacy App',
    ctaHref: '/contact'
  }
];

const DEFAULT_PROCESS_STEPS = [
  {
    step: '01',
    title: 'Discovery Workshop',
    icon: 'FileSearch',
    description: "We research, collect data, and analyze it to assess the feasibility, practicality, and usability of our client's vision. Further, we also leverage these insights to build the end-user persona and define the scope, risks, and goals of the project accurately.",
    image: '/images/software-story-developer.jpg',
    overlayGradient: 'from-cyan-950/90 via-teal-900/80 to-blue-950/90',
  },
  {
    step: '02',
    title: 'Predictive Planning',
    icon: 'Network',
    description: 'We develop comprehensive project roadmaps, architecture blueprints, resource allocations, and milestone timelines using agile sprint planning and proactive risk assessment.',
    image: '/images/industries/fintech.jpg',
    overlayGradient: 'from-blue-950/90 via-indigo-900/80 to-slate-950/90',
  },
  {
    step: '03',
    title: 'IA & UX/UI Design',
    icon: 'Layout',
    description: 'As an innovative custom software design and development company, we align software features and functionality with stakeholder and user needs. Leveraging insights derived from the previous phases helps make our design and UI mock-ups more user-friendly.',
    image: '/images/industries/healthcare.jpg',
    overlayGradient: 'from-[#0d3b43]/90 via-[#134e5a]/85 to-[#09282f]/90',
  },
  {
    step: '04',
    title: 'Development',
    icon: 'Code2',
    description: 'Our engineering team implements modular frontend and backend architectures, writing clean, well-tested code, microservices, and high-throughput APIs utilizing modern DevOps pipelines.',
    image: '/images/hire_developers_hero_illustration.jpg',
    overlayGradient: 'from-slate-950/90 via-sky-950/80 to-indigo-950/90',
  },
  {
    step: '05',
    title: 'Testing & Deployment',
    icon: 'FileCheck2',
    description: 'Continuous automated testing, load benchmarks, and penetration testing ensure zero vulnerabilities before automated blue-green zero-downtime deployment to production cloud infrastructure.',
    image: '/images/industries/logistics.jpg',
    overlayGradient: 'from-emerald-950/90 via-teal-950/80 to-slate-950/90',
  },
  {
    step: '06',
    title: 'Support & Maintenance',
    icon: 'Settings',
    description: '24/7 telemetry monitoring, proactive security updates, performance benchmarking, and evolutionary feature enhancements to guarantee longevity and enterprise uptime.',
    image: '/images/industries/real-estate.jpg',
    overlayGradient: 'from-slate-950/90 via-blue-950/80 to-slate-900/90',
  }
];

const DEFAULT_ADVANTAGE_STORIES = [
  {
    id: 'consulting',
    icon: 'MessagesSquare',
    title: 'PROACTIVE ARCHITECTURAL CONSULTING',
    heading: 'Strategic Blueprints Aligned to Business Objectives',
    description: 'Our senior consulting pod analyzes your existing data systems, workflows, and performance bottlenecks to architect high-reliability digital solutions.',
    benefits: ['Comprehensive system audit & TCO estimation', 'Target state cloud & microservice architecture', 'Zero-lock-in technology selection']
  },
  {
    id: 'engineering',
    icon: 'Code2',
    title: 'ELITE SOFTWARE ENGINEERING',
    heading: 'High-Concurrency Systems Built for Longevity',
    description: 'We build scalable, modular architectures with strict type safety, clean abstractions, and automated continuous delivery pipelines.',
    benefits: ['Sub-50ms p99 endpoint latency benchmarks', 'Automated blue-green zero-downtime deployment', 'Modular domain-driven design']
  },
  {
    id: 'security',
    icon: 'ShieldCheck',
    title: 'ENTERPRISE-GRADE SECURITY & COMPLIANCE',
    heading: 'Zero-Trust Architecture & Continuous Auditing',
    description: 'Every endpoint, data pipeline, and database is hardened with strict RBAC, automated vulnerability scans, and end-to-end encryption.',
    benefits: ['SOC-2 Type II, HIPAA & GDPR compliance', 'Automated static analysis & penetration testing', 'Role-based fine-grained access control']
  },
  {
    id: 'support',
    icon: 'Handshake',
    title: '24/7 RELIABILITY & SLA GUARANTEE',
    heading: 'Proactive Telemetry & Evolutionary Maintenance',
    description: 'Our engineering engagement does not stop at deployment. We provide around-the-clock monitoring, telemetry observability, and feature iterations.',
    benefits: ['99.99% guaranteed uptime SLA architecture', 'Automated incident alerting & self-healing', 'Dedicated senior engineering pods']
  }
];

const DEFAULT_ADVANTAGE_STYLES = [
  {
    icon: 'ShieldCheck',
    pillBg: 'from-cyan-500/20 via-sky-500/15 to-blue-500/10',
    pillBorder: 'border-cyan-500/50',
    iconColor: 'text-cyan-400',
    glowColor: 'rgba(6,182,212,0.3)',
  },
  {
    icon: 'Zap',
    pillBg: 'from-violet-500/20 via-purple-500/15 to-indigo-500/10',
    pillBorder: 'border-violet-500/50',
    iconColor: 'text-violet-400',
    glowColor: 'rgba(139,92,246,0.3)',
  },
  {
    icon: 'Lock',
    pillBg: 'from-emerald-500/20 via-teal-500/15 to-cyan-500/10',
    pillBorder: 'border-emerald-500/50',
    iconColor: 'text-emerald-400',
    glowColor: 'rgba(16,185,129,0.3)',
  },
  {
    icon: 'BrainCircuit',
    pillBg: 'from-blue-500/20 via-indigo-500/15 to-purple-500/10',
    pillBorder: 'border-blue-500/50',
    iconColor: 'text-blue-400',
    glowColor: 'rgba(59,130,246,0.3)',
  },
  {
    icon: 'Workflow',
    pillBg: 'from-fuchsia-500/20 via-purple-500/15 to-indigo-500/10',
    pillBorder: 'border-fuchsia-500/50',
    iconColor: 'text-fuchsia-400',
    glowColor: 'rgba(217,70,239,0.3)',
  }
];

const DEFAULT_BEST_PRACTICES = [
  {
    id: 'our-process',
    title: 'Our Process',
    description: "In custom enterprise software engineering, you cannot opt for a 'one size fits all' approach. We tailor every architecture based on domain complexity, regulatory compliance, and peak concurrency thresholds to ensure verifiable software reliability.",
    image: '/images/practices/process.jpg',
  },
  {
    id: 'consulting',
    title: 'Consulting',
    description: "Reinvention drives digital transformation. We audit legacy systems, design cloud-native system topologies, and roadmap strategic architecture to guarantee maximum return on technology investments.",
    image: '/images/practices/consulting.jpg',
  },
  {
    id: 'design',
    title: 'Design',
    description: "Human-centric UI/UX and design system engineering aligned with enterprise accessibility, responsive ergonomics, and frictionless user flows.",
    image: '/images/practices/design.jpg',
  },
  {
    id: 'development',
    title: 'Development',
    description: "Modern type-safe engineering utilizing Next.js, TypeScript, Python, and microservices with strict unit test coverage, CI/CD gates, and clean architecture patterns.",
    image: '/images/practices/development.jpg',
  },
  {
    id: 'testing',
    title: 'Testing',
    description: "End-to-end automated testing suites covering unit, integration, stress, and security vulnerability scans to guarantee zero runtime regressions.",
    image: '/images/practices/testing.jpg',
  },
  {
    id: 'devops',
    title: 'DevOps',
    description: "Automated CI/CD deployment pipelines, infrastructure as code, containerized Kubernetes orchestration, and round-the-clock reliability engineering.",
    image: '/images/practices/devops.jpg',
  },
  {
    id: 'collaboration',
    title: 'Collaboration/Customer',
    description: "Transparent Agile sprints with sprint demos, milestone sign-offs, and dedicated project managers keeping all stakeholders aligned.",
    image: '/images/practices/collaboration.jpg',
  }
];

export default function ServicePageTemplate({ config = {} }) {
  const {
    hero = {},
    pillars = [],
    serviceStories,
    serviceStoriesTitlePrefix,
    serviceStoriesTitle,
    serviceStoriesImage,
    solutions = {},
    advantage = {},
    process = {},
    processSteps,
    bestPractices = [],
    engagementModels = DEFAULT_ENGAGEMENT_MODELS,
    faqs = []
  } = config;

  const PRACTICES = (bestPractices && bestPractices.length > 0) ? bestPractices : DEFAULT_BEST_PRACTICES;
  const STORIES = serviceStories || DEFAULT_SERVICE_STORIES;
  const EXTENDED_MODELS = [...engagementModels, ...engagementModels, ...engagementModels];
  const customAdvantage = advantage.stories || [];
  const ADVANTAGE_STORIES = customAdvantage.length >= 4 
    ? customAdvantage 
    : (customAdvantage.length > 0 
        ? [...customAdvantage, ...DEFAULT_ADVANTAGE_STORIES.slice(customAdvantage.length)]
        : DEFAULT_ADVANTAGE_STORIES);
  const PROCESS_STEPS_DATA = processSteps || process.steps || DEFAULT_PROCESS_STEPS;

  const [openFaq, setOpenFaq] = useState(0);
  const [activeStoryIdx, setActiveStoryIdx] = useState(0);
  const [activeProcessStep, setActiveProcessStep] = useState(null);
  const [activePracticeIdx, setActivePracticeIdx] = useState(0);
  const [activeProgressIdx, setActiveProgressIdx] = useState(0);

  const activeStory = STORIES[activeStoryIdx] || STORIES[0];

  const carouselTrackRef = useRef(null);
  const carouselIndexRef = useRef(engagementModels.length);
  const [isCarouselHovered, setIsCarouselHovered] = useState(false);

  const getStepWidth = () => {
    const track = carouselTrackRef.current;
    if (track && track.children && track.children.length >= 2) {
      const c0 = track.children[0];
      const c1 = track.children[1];
      const diff = c1.offsetLeft - c0.offsetLeft;
      if (diff > 100) return diff;
    }
    if (typeof window !== 'undefined') {
      return window.innerWidth < 640 ? window.innerWidth * 0.86 + 24 : 422;
    }
    return 422;
  };

  const slideTo = (targetIdx, duration = 0.65) => {
    const track = carouselTrackRef.current;
    if (!track) return;

    const total = engagementModels.length || 5;
    let safeIdx = targetIdx;
    const stepWidth = getStepWidth();

    // Prevent runaway indices when browser throttles background tabs
    if (safeIdx >= total * 2) {
      safeIdx = total;
      gsap.set(track, { x: -total * stepWidth });
      safeIdx = total + 1;
    } else if (safeIdx < 0) {
      safeIdx = total;
      gsap.set(track, { x: -total * stepWidth });
      safeIdx = total - 1;
    }

    carouselIndexRef.current = safeIdx;
    setActiveProgressIdx(((safeIdx % total) + total) % total);

    gsap.to(track, {
      x: -safeIdx * stepWidth,
      duration: duration,
      ease: 'power2.inOut',
      overwrite: 'auto',
      onComplete: () => {
        if (!carouselTrackRef.current) return;
        const currentW = getStepWidth();
        if (carouselIndexRef.current >= total * 2) {
          carouselIndexRef.current -= total;
          gsap.set(carouselTrackRef.current, { x: -carouselIndexRef.current * currentW });
        } else if (carouselIndexRef.current < total) {
          carouselIndexRef.current += total;
          gsap.set(carouselTrackRef.current, { x: -carouselIndexRef.current * currentW });
        }
      }
    });
  };

  const nextModel = () => {
    slideTo(carouselIndexRef.current + 1, 0.65);
  };

  const prevModel = () => {
    slideTo(carouselIndexRef.current - 1, 0.65);
  };

  useEffect(() => {
    const total = engagementModels.length || 5;
    const track = carouselTrackRef.current;
    if (track) {
      const stepWidth = getStepWidth();
      carouselIndexRef.current = total;
      gsap.set(track, { x: -total * stepWidth });
    }

    const timer = setInterval(() => {
      if (document.visibilityState === 'visible' && !isCarouselHovered) {
        slideTo(carouselIndexRef.current + 1, 0.65);
      }
    }, 3000);

    const handleVisibility = () => {
      if (document.visibilityState === 'visible' && carouselTrackRef.current) {
        const stepWidth = getStepWidth();
        carouselIndexRef.current = total;
        gsap.set(carouselTrackRef.current, { x: -total * stepWidth });
      }
    };

    const handleResize = () => {
      if (carouselTrackRef.current) {
        const stepWidth = getStepWidth();
        gsap.set(carouselTrackRef.current, { x: -carouselIndexRef.current * stepWidth });
      }
    };

    window.addEventListener('resize', handleResize);
    document.addEventListener('visibilitychange', handleVisibility);

    return () => {
      clearInterval(timer);
      window.removeEventListener('resize', handleResize);
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, [engagementModels.length, isCarouselHovered]);

  const pageRef = useRef(null);
  const heroRef = useRef(null);
  const heroVideoRef = useRef(null);
  const pillarsSectionRef = useRef(null);
  const pillarsGridRef = useRef(null);
  const solutionsSectionRef = useRef(null);
  const solutionsHeaderRef = useRef(null);
  const solutionsCardsRef = useRef(null);
  const advantageSectionRef = useRef(null);
  const advantageLeftRef = useRef(null);
  const advantageVideoRef = useRef(null);
  const advantageCardsListRef = useRef(null);
  const faqsSectionRef = useRef(null);
  const faqsListRef = useRef(null);
  const faqVideoRef = useRef(null);
  const scrollListRef = useRef(null);
  const itemRefs = useRef([]);
  const bestPracticesRef = useRef(null);
  const practicesCardRef = useRef(null);

  const servicesWheelLock = useRef(false);

  // Slow down hero video playback to 0.55x speed for cinematic luxury feel
  useEffect(() => {
    if (heroVideoRef.current) {
      heroVideoRef.current.playbackRate = 0.55;
    }
  }, []);

  const smoothCenterItem = (idx) => {
    const container = scrollListRef.current;
    const item = itemRefs.current[idx];
    if (!container || !item) return;

    const containerHeight = container.clientHeight;
    const itemOffset = item.offsetTop;
    const itemHeight = item.clientHeight;
    const targetScroll = itemOffset - (containerHeight / 2) + (itemHeight / 2);

    container.scrollTo({
      top: Math.max(0, targetScroll),
      behavior: 'smooth',
    });
  };

  const scrollUp = () => {
    setActiveStoryIdx((prev) => {
      const nextIdx = Math.max(0, prev - 1);
      smoothCenterItem(nextIdx);
      return nextIdx;
    });
  };

  const scrollDown = () => {
    setActiveStoryIdx((prev) => {
      const nextIdx = Math.min(STORIES.length - 1, prev + 1);
      smoothCenterItem(nextIdx);
      return nextIdx;
    });
  };

  const selectStory = (idx) => {
    setActiveStoryIdx(idx);
    smoothCenterItem(idx);
  };

  const handleServicesWheel = (e) => {
    if (Math.abs(e.deltaY) < 15) return;
    if (servicesWheelLock.current) return;

    if (e.deltaY > 0) {
      if (activeStoryIdx < STORIES.length - 1) {
        servicesWheelLock.current = true;
        scrollDown();
        setTimeout(() => { servicesWheelLock.current = false; }, 320);
      }
    } else {
      if (activeStoryIdx > 0) {
        servicesWheelLock.current = true;
        scrollUp();
        setTimeout(() => { servicesWheelLock.current = false; }, 320);
      }
    }
  };

  // FAQ 4-Card Progressive Window State & Wheel Handlers (1-4 -> 2-5 -> 3-6)
  const [faqWindowStart, setFaqWindowStart] = useState(0);
  const faqsContainerRef = useRef(null);
  const faqItemRefs = useRef([]);
  const faqWheelLock = useRef(false);
  const maxFaqIndex = Math.max(0, faqs.length - 4);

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

  useEffect(() => {
    if (advantageVideoRef.current) {
      advantageVideoRef.current.muted = true;
      advantageVideoRef.current.defaultMuted = true;
      advantageVideoRef.current.play().catch(() => {});
    }
  }, []);

  // Recalculate ScrollTrigger metrics when FAQ cards expand or collapse
  useEffect(() => {
    ScrollTrigger.refresh();
  }, [openFaq]);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    ScrollTrigger.getAll().forEach((t) => t.kill());

    const ctx = gsap.context(() => {
      gsap.from('.hero-bg-banner', {
        scale: 1.15,
        opacity: 0.5,
        duration: 1.4,
        ease: 'power2.out',
      });

      gsap.from('.hero-anim-item', {
        y: 28,
        opacity: 0,
        duration: 0.85,
        stagger: 0.12,
        ease: 'power3.out',
      });



      if (solutionsSectionRef.current && solutionsHeaderRef.current && solutionsCardsRef.current) {
        const cardsEl = solutionsCardsRef.current;
        const sectionEl = solutionsSectionRef.current;

        const getCardOverflow = () => {
          if (!cardsEl || !sectionEl) return 0;
          const overflow = cardsEl.scrollHeight - (sectionEl.clientHeight - 80);
          return Math.max(0, overflow);
        };

        const overflow = getCardOverflow();
        const hasMoreThanSix = (solutions.cards && solutions.cards.length > 6);
        const needsScroll = hasMoreThanSix || overflow > 60;
        const scrollDist = needsScroll ? Math.max(120, overflow) : 0;
        const pinEndDistance = needsScroll ? 1800 : 1000;

        const tl = gsap.timeline({
          scrollTrigger: {
            id: 'solutions-specialize-pin',
            trigger: solutionsSectionRef.current,
            start: 'top top',
            end: `+=${pinEndDistance}`,
            pin: true,
            scrub: 1.0,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          }
        });

        // 1. Heading scales up & vanishes smoothly
        tl.to(solutionsHeaderRef.current, {
          scale: 2.0,
          autoAlpha: 0,
          duration: 0.8,
          ease: 'power2.in',
        }, 0.1);

        // 2. Cards rise cleanly into screen from below and settle centered
        tl.fromTo(solutionsCardsRef.current, {
          y: '50vh',
          autoAlpha: 0,
        }, {
          y: 0,
          autoAlpha: 1,
          duration: 1.1,
          ease: 'power1.out',
        }, 0.7);

        // 3. ONLY if cards overflow (e.g. 9 cards / 3 rows), scroll by exact overflow to reveal last row
        if (needsScroll) {
          tl.to(solutionsCardsRef.current, {
            y: -scrollDist,
            duration: 1.3,
            ease: 'power1.inOut',
          }, 1.9);
          tl.to({}, { duration: 0.6 });
        } else {
          // Cards fit on screen: comfortable reading pause with zero negative shift, zero black gap!
          tl.to({}, { duration: 0.8 });
        }
      }

      if (advantageSectionRef.current && advantageCardsListRef.current) {
        const getAdvantageScroll = () => {
          const list = advantageCardsListRef.current;
          if (!list || !list.parentElement) return 0;
          const overflow = list.scrollHeight - list.parentElement.clientHeight + 40;
          return Math.max(0, overflow);
        };

        const scrollDist = getAdvantageScroll();

        // Only pin and scroll if the cards list actually overflows its container
        if (scrollDist > 20) {
          gsap.to(advantageCardsListRef.current, {
            y: () => -getAdvantageScroll(),
            ease: 'none',
            scrollTrigger: {
              id: 'emperor-advantage-pin',
              trigger: advantageSectionRef.current,
              start: 'top top',
              end: () => `+=${Math.max(700, getAdvantageScroll() * 1.6)}`,
              pin: true,
              scrub: 1.0,
              anticipatePin: 1,
              invalidateOnRefresh: true,
            }
          });
        }
      }


      if (bestPracticesRef.current && bestPractices.length > 0) {
        gsap.from('.practices-header', {
          scrollTrigger: {
            trigger: bestPracticesRef.current,
            start: 'top 80%',
            once: true,
          },
          y: 28,
          opacity: 0,
          duration: 0.85,
          ease: 'power3.out',
        });

        let currentStep = -1;

        ScrollTrigger.create({
          id: 'best-practices-scroll-stepper',
          trigger: bestPracticesRef.current,
          start: 'top top',
          end: `+=${PRACTICES.length * 120}`,
          pin: true,
          scrub: 0.1,
          anticipatePin: 1,
          onUpdate: (self) => {
            const step = Math.min(
              PRACTICES.length - 1,
              Math.max(0, Math.floor(self.progress * PRACTICES.length))
            );
            if (step !== currentStep) {
              currentStep = step;
              setActivePracticeIdx(step);
            }
          },
        });
      }
    }, pageRef);

    return () => {
      ctx.revert();
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, [PRACTICES.length]);

  return (
    <div ref={pageRef} className="bg-[#090A0D] min-h-screen text-white font-sans antialiased selection:bg-[#3b82f6] selection:text-white">
      <Navbar />

      {/* 1. Hero Section with Unified Infotech Full-Bleed Sweep Light Banner */}
      <section ref={heroRef} className="relative pt-20 sm:pt-24 lg:pt-28 pb-10 sm:pb-12 lg:pb-16 px-4 sm:px-6 lg:px-12 bg-[#06070a] text-white overflow-hidden border-b border-white/10">
        
        {/* FULL-BLEED BACKGROUND BANNER - EXACT UNIFIED INFOTECH AESTHETIC */}
        <div className="absolute inset-0 pointer-events-none select-none z-0">
          {hero.bgImage ? (
            <img
              src={hero.bgImage}
              alt={hero.titleLine1 || "Hero Background"}
              className="hero-bg-banner w-full h-full object-cover object-right sm:object-[center_right] opacity-95 scale-105"
            />
          ) : (
            <video
              ref={heroVideoRef}
              autoPlay
              loop
              muted
              playsInline
              className="hero-bg-banner w-full h-full object-cover object-center opacity-65"
            >
              <source src={hero.videoSrc || "/bg/hero-animation.mp4"} type="video/mp4" />
            </video>
          )}
          {/* Deep Obsidian Left & Subtle Bottom Gradients for Text Contrast */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#06070a] via-[#06070a]/85 sm:via-[#06070a]/60 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#06070a]/40 via-transparent to-black/20" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto w-full">
          <div className="max-w-3xl lg:max-w-4xl xl:max-w-5xl">
            
            {/* Breadcrumb matching Unified Infotech */}
            <div className="hero-anim-item flex items-center gap-2 text-xs sm:text-[13px] text-slate-400 font-medium tracking-normal mb-3 sm:mb-4">
              <Link href="/" className="hover:text-white transition-colors">Home</Link>
              <span>/</span>
              <span className="hover:text-white transition-colors">
                {hero.breadcrumb ? (hero.breadcrumb.includes('/') ? hero.breadcrumb.split('/')[0].trim() : 'Services') : 'Services'}
              </span>
              <span>/</span>
              <span className="text-slate-200">
                {hero.breadcrumb ? (hero.breadcrumb.includes('/') ? hero.breadcrumb.split('/')[1].trim() : hero.breadcrumb) : (hero.titleLine1 || 'Custom software development')}
              </span>
            </div>

            {/* Display H1 in Exactly 2 Lines with SS4 Metallic Silver Signature Styling */}
            <h1 className="hero-anim-item text-3xl sm:text-4xl md:text-[44px] lg:text-[50px] xl:text-[56px] font-extrabold tracking-[-0.02em] leading-[1.1] mb-3 sm:mb-4">
              <span className="text-white block sm:whitespace-nowrap">
                {hero.titleLine1 || "Custom Software"}
              </span>
              <span className="bg-gradient-to-b from-white via-[#C8CDD4] to-[#7E8896] bg-clip-text text-transparent block sm:whitespace-nowrap">
                {hero.titleLine2Gradient || "Development Company"}
              </span>
            </h1>

            {/* Lead Paragraph */}
            <p className="hero-anim-item text-sm sm:text-base md:text-lg text-slate-300 leading-relaxed max-w-2xl font-normal mb-5 sm:mb-6">
              {hero.subheadline || "At Emperor Smart Solutions, we engineer high-performance web platforms, cross-platform mobile apps, distributed microservices, and legacy modernization solutions engineered to scale seamlessly with your business."}
            </p>

            {/* Action Button & SLA Badge */}
            <div className="hero-anim-item flex flex-wrap items-center gap-4 sm:gap-6">
              <Link
                href="/contact"
                className="inline-flex items-center gap-3 px-7 sm:px-8 py-3 sm:py-3.5 rounded-full border border-white/40 hover:border-white bg-black/40 hover:bg-white text-white hover:text-black font-bold text-sm sm:text-base backdrop-blur-md transition-all duration-300 shadow-[0_10px_30px_rgba(0,0,0,0.5)] group"
              >
                <span>{hero.ctaPrimary || "Discuss Your Software Project"}</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              <div className="flex items-center gap-2 text-xs sm:text-sm text-slate-300 font-medium">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>99.99% Guaranteed SLA Uptime Architecture</span>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 3. Pinned / Zoom-Through Scroll Section: Solutions We Specialize In */}
      {solutions.cards && solutions.cards.length > 0 && (
        <section 
          ref={solutionsSectionRef}
          className="relative h-screen min-h-[750px] w-full bg-[#06070a] text-white border-t border-white/10 overflow-hidden flex items-center justify-center pt-14"
        >
          {/* Animated Big Heading: Perfectly centered in the viewport */}
          <div 
            ref={solutionsHeaderRef} 
            className="absolute inset-0 z-20 flex items-center justify-center text-center px-4 sm:px-6 pointer-events-none will-change-transform transform-gpu origin-center"
          >
            <h2 className="text-3xl sm:text-5xl lg:text-[58px] xl:text-[64px] font-extrabold tracking-tight leading-[1.14] max-w-5xl mx-auto">
              <span className="text-white">
                {solutions.titleLine1 || "Custom Software"}
              </span>
              {solutions.titleLine2Gradient ? (
                <>
                  <br />
                  <span className="bg-gradient-to-b from-white via-[#C8CDD4] to-[#7E8896] bg-clip-text text-transparent">
                    {solutions.titleLine2Gradient}
                  </span>
                </>
              ) : null}
              {solutions.titleLine3 ? (
                <>
                  <br />
                  <span className="text-white">
                    {solutions.titleLine3}
                  </span>
                </>
              ) : null}
            </h2>
          </div>

          {/* Cards Grid: Cascades & rises up into view smoothly from down to up */}
          <div 
            ref={solutionsCardsRef}
            className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 will-change-transform transform-gpu pt-10 pb-16"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
              {solutions.cards.map((sol, idx) => {
                const Icon = resolveIcon(sol.icon);
                return (
                  <div
                    key={idx}
                    className="solution-card group relative h-[280px] sm:h-[300px] lg:h-[320px] rounded-3xl overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.8)] border border-white/15 hover:border-[#C8CDD4]/50 cursor-pointer transition-all duration-500 bg-[#090A0D]"
                  >
                    {/* Default Front View */}
                    <div className="absolute inset-0 transition-all duration-700 group-hover:scale-105">
                      {sol.image ? (
                        <img
                          src={sol.image}
                          alt={sol.title}
                          className="w-full h-full object-cover object-center"
                        />
                      ) : (
                        <div className="w-full h-full bg-[#0B0F17] flex items-center justify-center p-6 relative">
                          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(59,130,246,0.15),transparent_70%)]" />
                          <div className="absolute inset-0 bg-gradient-to-br from-white/5 via-transparent to-black/80" />
                          {sol.number && (
                            <span className="absolute top-5 right-5 text-4xl font-mono font-extrabold text-white/10 select-none">
                              {sol.number}
                            </span>
                          )}
                          <p className="text-xs text-slate-400 line-clamp-3 leading-relaxed relative z-10 max-w-[85%]">
                            {sol.description}
                          </p>
                        </div>
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/50 to-transparent" />
                      
                      {/* Front Title & Icon Pill at bottom */}
                      <div className="absolute bottom-5 left-5 right-5 flex items-center gap-3.5">
                        <div className="w-11 h-11 rounded-xl bg-[#090A0D]/90 border border-[#C8CDD4]/30 backdrop-blur-md flex items-center justify-center text-[#C8CDD4] shrink-0 shadow-lg">
                          <Icon className="w-5 h-5" />
                        </div>
                        <h3 className="text-lg sm:text-xl font-bold text-white tracking-tight leading-snug">
                          {sol.title}
                        </h3>
                      </div>
                    </div>

                    {/* Curtain Dropdown Overlay */}
                    <div className="absolute inset-0 bg-[#090A0D]/95 p-7 flex flex-col justify-between text-white transform -translate-y-full group-hover:translate-y-0 transition-transform duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] z-10 border border-[#C8CDD4]/30 rounded-3xl backdrop-blur-md shadow-2xl">
                      <div>
                        <span className="text-xs font-mono font-bold tracking-widest uppercase text-[#C8CDD4] mb-2 block">
                          Enterprise Specialized
                        </span>
                        <h4 className="text-xl font-bold mb-3 tracking-tight text-white">
                          {sol.title}
                        </h4>
                        <p className="text-sm sm:text-[15px] leading-relaxed text-slate-300 font-normal">
                          {sol.description}
                        </p>
                        {sol.stack && sol.stack.length > 0 && (
                          <div className="pt-3 flex flex-wrap gap-1.5 mt-2">
                            {sol.stack.map((t, ti) => (
                              <span key={ti} className="px-2 py-0.5 rounded bg-white/10 text-[10px] font-mono text-[#C8CDD4]">
                                {t}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>

                      <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#C8CDD4]">
                        <span>Explore Architecture</span>
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* 3-Column Interactive Storytelling Section: Image (Col 1) + Moving Nav List (Col 2) + Active Data Detail (Col 3) */}
      <section ref={pillarsSectionRef} className="py-16 sm:py-24 px-4 sm:px-6 lg:px-12 bg-[#ffffff] text-slate-900 border-t border-slate-200">
        <div className="max-w-7xl mx-auto">
          
          {/* Section Headline matching Unified Infotech */}
          <div className="pillars-header max-w-4xl mb-12 sm:mb-16">
            <h2 className="text-3xl sm:text-5xl lg:text-[52px] font-extrabold tracking-tight text-slate-950 leading-[1.12]">
              <span>{serviceStoriesTitlePrefix || "Our "}</span>
              <span className="bg-gradient-to-r from-slate-950 via-slate-700 to-slate-400 bg-clip-text text-transparent">
                {serviceStoriesTitle || (hero.titleLine1 ? `${hero.titleLine1} Services` : "Custom Software Development Services")}
              </span>
            </h2>
          </div>

          {/* 3-Column Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-8 xl:gap-12 items-start">
            
            {/* 1st Column (Left): Developer Photo with Floating Holographic Code Screens */}
            <div className="lg:col-span-4 xl:col-span-4 lg:sticky lg:top-24">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-slate-200/90 bg-slate-900 aspect-[3/4] group">
                <img
                  src={serviceStoriesImage || "/images/software-story-developer.jpg"}
                  alt="Software Engineer Development"
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                />
              </div>
            </div>

            {/* 2nd Column (Middle): Scrollable Vertical Service List with Chevron Arrows & Smooth Scroll Animation */}
            <div className="lg:col-span-4 xl:col-span-4 flex flex-col items-center">
              
              {/* Up Scroll Arrow matching Screenshot 2 */}
              <button
                type="button"
                onClick={scrollUp}
                className="w-full flex items-center justify-center py-3 text-slate-400 hover:text-slate-900 transition-colors cursor-pointer group"
                aria-label="Scroll up services"
              >
                <ChevronUp className="w-8 h-8 stroke-[2.2] group-hover:-translate-y-1 transition-transform" />
              </button>

              {/* Scrollable List Container (No box, enlarged typography with butter-smooth auto-centering & edge gradient fade) */}
              <div 
                ref={scrollListRef}
                onWheel={handleServicesWheel}
                className="w-full overflow-y-auto max-h-[380px] scroll-smooth space-y-7 py-6 px-2"
                style={{ 
                  scrollbarWidth: 'none', 
                  msOverflowStyle: 'none',
                  maskImage: 'linear-gradient(to bottom, transparent 0%, black 15%, black 85%, transparent 100%)',
                  WebkitMaskImage: 'linear-gradient(to bottom, transparent 0%, black 15%, black 85%, transparent 100%)'
                }}
              >
                {STORIES.map((item, idx) => {
                  const isActive = activeStoryIdx === idx;
                  return (
                    <button
                      key={`${item.id || 'service-story'}-${idx}`}
                      ref={(el) => (itemRefs.current[idx] = el)}
                      type="button"
                      onClick={() => selectStory(idx)}
                      className={`w-full text-left transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] block cursor-pointer border-none bg-transparent p-0 ${
                        isActive 
                          ? 'text-slate-950 font-extrabold text-2xl sm:text-[26px] lg:text-[28px] leading-[1.22] tracking-tight translate-x-2 opacity-100 scale-100' 
                          : 'text-slate-400 hover:text-slate-700 font-semibold text-xl sm:text-[22px] lg:text-[24px] leading-[1.22] tracking-tight opacity-40 hover:opacity-75 translate-x-0 scale-[0.98]'
                      }`}
                    >
                      {item.title}
                    </button>
                  );
                })}
              </div>

              {/* Down Scroll Arrow matching Screenshot 2 */}
              <button
                type="button"
                onClick={scrollDown}
                className="w-full flex items-center justify-center py-3 text-slate-400 hover:text-slate-900 transition-colors cursor-pointer group"
                aria-label="Scroll down services"
              >
                <ChevronDown className="w-8 h-8 stroke-[2.2] group-hover:translate-y-1 transition-transform" />
              </button>
            </div>

            {/* 3rd Column (Right): Active Service Detail Pane with Butter-Smooth Content Fade */}
            <div className="lg:col-span-4 xl:col-span-4 lg:border-l lg:border-slate-900 lg:pl-8 xl:pl-10 pt-2 min-h-[380px]">
              <div 
                key={activeStory?.id || activeStoryIdx} 
                className="animate-in fade-in duration-500 ease-out space-y-6"
              >
                <h3 className="text-2xl sm:text-3xl lg:text-[32px] font-bold text-slate-950 tracking-tight leading-[1.2]">
                  {activeStory?.heading}
                </h3>
                
                <p className="text-slate-600 text-base sm:text-lg leading-relaxed font-normal">
                  {activeStory?.description}
                </p>

                {/* Key Benefits List */}
                {activeStory?.benefits && activeStory.benefits.length > 0 && (
                  <div className="space-y-3 pt-4 border-t border-slate-100">
                    {activeStory.benefits.map((b, bIdx) => (
                      <div key={bIdx} className="flex items-center gap-3 text-sm sm:text-base text-slate-800 font-medium">
                        <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                        <span>{b}</span>
                      </div>
                    ))}
                  </div>
                )}

                {/* CTA Button */}
                <div className="pt-2">
                  <AnimatedButton href={activeStory?.ctaHref || "/contact"} size="md" showArrow={true}>
                    {activeStory?.ctaText || "Discuss This Service"}
                  </AnimatedButton>
                </div>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* 4. The Emperor Advantage (Pinned Viewport with Space / Metallic Background) */}
      {ADVANTAGE_STORIES.length > 0 && (
        <section 
          ref={advantageSectionRef} 
          className="relative min-h-screen pt-20 sm:pt-24 pb-12 sm:pb-16 px-4 sm:px-6 lg:px-12 bg-[#06070a] border-b border-white/10 overflow-hidden flex items-center justify-center"
        >
          {/* Ambient Space 3D Video Loop Running in Section Background */}
          <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
            <video
              ref={advantageVideoRef}
              autoPlay
              loop
              muted
              playsInline
              preload="auto"
              className="w-full h-full object-cover object-center opacity-85 scale-105"
            >
              <source src="/logo/Digital_ecosystem_forming_in_space_20261023182203_gwr_video_mvp_2K_upscaled.mp4" type="video/mp4" />
            </video>
            <div className="absolute inset-0 bg-gradient-to-b from-[#06070a]/80 via-transparent to-[#06070a]/85 pointer-events-none" />
            <div className="absolute inset-0 bg-black/25 pointer-events-none" />
          </div>

          <div className="relative z-10 max-w-7xl mx-auto w-full">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              
              {/* Left Column: Glassmorphism Card with Generated Topic Illustration */}
              <div 
                ref={advantageLeftRef} 
                className="lg:col-span-5 space-y-4 backdrop-blur-2xl bg-[#090d16]/50 border border-white/20 rounded-3xl p-6 sm:p-8 shadow-[0_25px_60px_rgba(0,0,0,0.6),0_0_35px_rgba(255,255,255,0.05)]"
              >
                <div className="text-xs font-mono tracking-widest text-[#C8CDD4] uppercase">
                  {advantage.tag || "The Emperor Advantage"}
                </div>

                <h2 className="text-2xl sm:text-3xl lg:text-[32px] font-extrabold tracking-tight leading-[1.15]">
                  <span className="text-white">
                    {advantage.titleLine1 || "Why Leading Enterprises "}
                  </span>
                  <br />
                  <span className="bg-gradient-to-b from-white via-[#C8CDD4] to-[#7E8896] bg-clip-text text-transparent">
                    {advantage.titleLine2Gradient || "Choose Emperor"}
                  </span>
                </h2>

                <p className="text-slate-300 text-xs sm:text-sm leading-relaxed font-normal">
                  {advantage.subtitle || "We blend elite senior engineering talent with automated delivery gates and transparent governance to ship enterprise-grade digital platforms on time and on budget."}
                </p>

                {/* Custom Generated Domain Illustration with Frosted Frame */}
                <div className="pt-2">
                  <div className="relative rounded-2xl overflow-hidden border border-white/20 shadow-2xl aspect-[16/9] group backdrop-blur-md bg-white/[0.04]">
                    <img
                      src={advantage.image || "/images/software-story-developer.jpg"}
                      alt={advantage.titleLine1 || "Emperor Advantage"}
                      className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 opacity-95"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />
                    <div className="absolute inset-0 border border-white/10 rounded-2xl pointer-events-none" />
                  </div>
                </div>

                <div className="pt-2">
                  <AnimatedButton href="/contact" variant="primary" className="w-full justify-center">
                    Book a Technical Consultation
                  </AnimatedButton>
                </div>
              </div>

              {/* Right Column: Interactive Gliding Cards Track */}
              <div className="lg:col-span-7 relative h-[560px] sm:h-[600px] lg:h-[620px] xl:h-[640px] overflow-hidden rounded-3xl border border-white/15 bg-[#090d16]/70 backdrop-blur-xl p-5 sm:p-7 shadow-2xl">
                <div 
                  className="absolute inset-0 pointer-events-none z-10" 
                  style={{
                    background: 'linear-gradient(to bottom, #090d16 0%, transparent 8%, transparent 92%, #090d16 100%)'
                  }}
                />
                <div ref={advantageCardsListRef} className="space-y-4 pt-1 pb-6 will-change-transform">
                  {ADVANTAGE_STORIES.map((story, idx) => {
                    const style = DEFAULT_ADVANTAGE_STYLES[idx % DEFAULT_ADVANTAGE_STYLES.length];
                    const StoryIcon = resolveIcon(story.icon || style.icon);
                    const pillBg = story.pillBg || style.pillBg;
                    const pillBorder = story.pillBorder || style.pillBorder;
                    const iconColor = story.iconColor || style.iconColor;
                    const glowColor = story.glowColor || style.glowColor;

                    return (
                      <div 
                        key={`${story.id || 'advantage'}-${idx}`}
                        className="p-5 sm:p-6 rounded-2xl bg-[#0B0F17]/90 border border-white/10 hover:border-[#3b82f6]/40 transition-all duration-300 shadow-lg group hover:translate-x-1 flex items-start gap-4 sm:gap-5"
                      >
                        {/* Glowing Outline Icon Pill matching Emperor signature design */}
                        <div 
                          className={`w-11 h-11 rounded-xl bg-gradient-to-br ${pillBg} border ${pillBorder} flex items-center justify-center shrink-0 shadow-lg transition-transform duration-300 group-hover:scale-110 mt-1`}
                          style={{ boxShadow: `0 0 20px ${glowColor}` }}
                        >
                          <StoryIcon className={`w-5 h-5 ${iconColor} stroke-[2.2] drop-shadow-[0_0_8px_currentColor]`} />
                        </div>

                        <div className="flex-1 min-w-0">
                          <span className="text-xs font-mono text-[#3b82f6] uppercase tracking-wider block mb-1.5">
                            {story.title}
                          </span>
                          <h3 className="text-lg sm:text-xl lg:text-2xl font-bold text-white mb-2 leading-snug">
                            {story.heading}
                          </h3>
                          <p className="text-xs sm:text-sm text-[#89919D] leading-relaxed mb-3.5">
                            {story.description}
                          </p>
                          {story.benefits && (
                            <ul className="space-y-1.5 mb-1">
                              {story.benefits.map((benefit, bIdx) => (
                                <li key={bIdx} className="flex items-center gap-2 text-xs sm:text-sm text-[#C8CDD4]">
                                  <CheckCircle2 className="w-3.5 h-3.5 text-[#3b82f6] shrink-0" />
                                  <span>{benefit}</span>
                                </li>
                              ))}
                            </ul>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

            </div>
          </div>
        </section>
      )}

      {/* 5. Our Process: Expanding Horizontal Accordion Deck */}
      {PROCESS_STEPS_DATA.length > 0 && (
        <section className="py-24 sm:py-32 px-4 sm:px-6 lg:px-12 bg-[#06070a] text-white border-t border-white/10">
          <div className="max-w-7xl mx-auto">
            
            {/* Header matching Screenshot with Emperor Brand Colors */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-baseline mb-14 sm:mb-16">
              <div className="lg:col-span-3">
                <span className="font-mono text-sm tracking-widest text-[#C8CDD4] uppercase">
                  {process.tag || "Our Process"}
                </span>
              </div>
              <div className="lg:col-span-9">
                <h2 className="text-3xl sm:text-4xl lg:text-[42px] xl:text-[44px] font-extrabold tracking-tight leading-[1.16] max-w-5xl">
                  <span className="text-white block">
                    {process.titleLine1 || "A closer look at our custom software"}
                  </span>
                  <span className="bg-gradient-to-b from-white via-[#C8CDD4] to-[#7E8896] bg-clip-text text-transparent block">
                    {process.titleLine2Gradient || "development methods and practices"}
                  </span>
                </h2>
              </div>
            </div>

            {/* Interactive Expanding 6-Column Accordion Deck (Equal width by default, expands on hover) */}
            <div 
              onMouseLeave={() => setActiveProcessStep(null)}
              className="hidden lg:flex rounded-3xl overflow-hidden border border-white/30 bg-[#090d14] h-[480px] transition-all duration-500 shadow-[0_20px_60px_rgba(0,0,0,0.8),0_0_35px_rgba(200,205,212,0.1)]"
            >
              {PROCESS_STEPS_DATA.map((step, idx) => {
                const isActive = activeProcessStep === idx;
                const StepIcon = resolveIcon(step.icon);

                return (
                  <div
                    key={`${step.number || step.step || 'process-step'}-${idx}`}
                    onMouseEnter={() => setActiveProcessStep(idx)}
                    onClick={() => setActiveProcessStep(idx)}
                    className={`relative cursor-pointer transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] overflow-hidden flex flex-col justify-between ${
                      isActive 
                        ? 'flex-[3.2] bg-[#0c121e] border-2 border-[#3b82f6] shadow-[0_0_30px_rgba(59,130,246,0.35)] z-10' 
                        : 'flex-1 border-r border-white/20 last:border-r-0 hover:bg-white/[0.03]'
                    }`}
                  >
                    {/* Active Card: High-res Background Image with Duotone Overlay */}
                    {isActive && (
                      <div className="absolute inset-0 z-0 animate-in fade-in duration-700">
                        <img
                          src={step.image || '/images/software-story-developer.jpg'}
                          alt={step.title}
                          className="w-full h-full object-cover object-center scale-105"
                        />
                        <div className={`absolute inset-0 bg-gradient-to-br ${step.overlayGradient || 'from-cyan-950/90 via-teal-900/80 to-blue-950/90'} backdrop-blur-[2px]`} />
                      </div>
                    )}

                    {/* Card Content Wrapper */}
                    <div className="relative z-10 p-7 sm:p-8 h-full flex flex-col justify-between">
                      
                      {/* Top Content */}
                      {isActive ? (
                        <div className="space-y-6">
                          <div className="flex items-center justify-between">
                            <span className="font-mono text-3xl font-extrabold text-white tracking-tight">
                              {step.step}
                            </span>
                            <div className="text-white">
                              <StepIcon className="w-10 h-10 stroke-[1.4]" />
                            </div>
                          </div>

                          <div className="space-y-4 pr-4">
                            <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight leading-snug">
                              {step.title}
                            </h3>
                            <p className="text-slate-200 text-sm sm:text-base leading-relaxed font-normal">
                              {step.description}
                            </p>
                          </div>
                        </div>
                      ) : (
                        <div className="space-y-5">
                          {/* Pure White Outline Icon floating cleanly without box */}
                          <div className="text-white">
                            <StepIcon className="w-10 h-10 stroke-[1.4]" />
                          </div>
                          
                          {/* Muted Slate Number matching screenshot */}
                          <div className="font-mono text-3xl font-extrabold text-[#717d91] tracking-tight">
                            {step.step}
                          </div>

                          {/* Crisp White Title matching screenshot */}
                          <h3 className="text-[17px] font-bold text-white tracking-tight leading-snug">
                            {step.title}
                          </h3>
                        </div>
                      )}

                      {/* Bottom Action Circle Button matching screenshot */}
                      <div className="pt-4 flex justify-end">
                        <div className="w-10 h-10 rounded-full bg-white text-black shadow-lg flex items-center justify-center hover:scale-105 transition-transform">
                          <ArrowRight className="w-4 h-4 stroke-[2.2]" />
                        </div>
                      </div>

                    </div>
                  </div>
                );
              })}
            </div>

            {/* Mobile/Tablet Fallback Grid */}
            <div className="lg:hidden grid grid-cols-1 sm:grid-cols-2 gap-4">
              {PROCESS_STEPS_DATA.map((step, idx) => {
                const StepIcon = resolveIcon(step.icon);
                return (
                  <div key={step.step || idx} className="p-6 rounded-2xl bg-[#090d14] border border-white/10 space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-2xl font-bold text-slate-400">{step.step}</span>
                      <StepIcon className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="text-lg font-bold text-white">{step.title}</h3>
                    <p className="text-sm text-slate-400 leading-relaxed font-normal">{step.description}</p>
                  </div>
                );
              })}
            </div>

            {/* Footer Subtext matching Screenshot */}
            <div className="mt-8 text-xs sm:text-sm text-slate-400 font-mono tracking-wide">
              {process.note || "** We usually tailor our process based on the project requirements and business goals."}
            </div>

          </div>
        </section>
      )}

      {/* 6. Best Practices: Interactive Stepper with Synced Image & 1-Scroll Transitions */}
      {PRACTICES.length > 0 && (
        <section 
          ref={bestPracticesRef} 
          className="relative h-screen max-h-screen pt-20 sm:pt-24 pb-4 sm:pb-6 px-4 sm:px-6 lg:px-12 bg-[#06070a] text-white border-t border-white/10 overflow-hidden flex flex-col justify-center"
        >
          <div className="max-w-7xl mx-auto w-full">
            <div className="practices-header grid grid-cols-1 lg:grid-cols-12 gap-3 lg:gap-6 items-baseline mb-3 sm:mb-4">
              <div className="lg:col-span-2">
                <span className="font-mono text-xs sm:text-sm tracking-widest text-[#C8CDD4] uppercase">
                  Best Practices
                </span>
              </div>
              <div className="lg:col-span-10">
                <h2 className="text-xl sm:text-2xl lg:text-[26px] xl:text-[28px] font-extrabold tracking-tight leading-[1.2]">
                  <span className="text-white block sm:whitespace-nowrap">
                    Engineered with rigorous industry standards
                  </span>
                  <span className="bg-gradient-to-b from-white via-[#C8CDD4] to-[#7E8896] bg-clip-text text-transparent block">
                    to ensure zero-failure deployments
                  </span>
                </h2>
              </div>
            </div>

            <div 
              ref={practicesCardRef}
              className="relative rounded-3xl overflow-hidden border border-white/20 bg-[#090d16] shadow-[0_25px_60px_rgba(0,0,0,0.8),0_0_35px_rgba(200,205,212,0.08)] h-[calc(100vh-110px)] max-h-[520px] lg:max-h-[550px] min-h-0"
            >
              <div className="hidden lg:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-18 h-18 lg:w-20 lg:h-20 rounded-full bg-[#070a10] border-2 border-white/35 shadow-[0_0_45px_rgba(0,0,0,0.95),0_0_30px_rgba(200,205,212,0.3)] items-center justify-center z-30 pointer-events-none group">
                <img 
                  src="/logo/e-logoicon.webp" 
                  alt="Emperor Smart Solutions Logo" 
                  className="w-10 h-10 lg:w-11 lg:h-11 object-contain drop-shadow-[0_0_12px_rgba(255,255,255,0.5)]" 
                />
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 h-full">
                <div className="lg:col-span-6 relative overflow-hidden bg-black h-full min-h-[220px]">
                  {PRACTICES.map((item, idx) => (
                    <div
                      key={`${item.id || 'practice-img'}-${idx}`}
                      className={`absolute inset-0 transition-opacity duration-500 ease-in-out ${
                        activePracticeIdx === idx ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
                      }`}
                    >
                      <img
                        src={item.image}
                        alt={item.title}
                        className="w-full h-full object-cover object-center scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-transparent to-[#090d16]/75" />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#090d16] via-transparent to-transparent lg:hidden" />
                    </div>
                  ))}
                </div>

                <div className="lg:col-span-6 relative p-5 sm:p-7 lg:p-9 flex flex-col justify-center h-full bg-gradient-to-br from-[#0c1322] via-[#090d16] to-[#06080e] overflow-hidden">
                  <div className="relative">
                    <div className="absolute left-3.5 -translate-x-1/2 top-3 bottom-3 w-[2px] bg-white/20" />

                    <div className="space-y-2.5 sm:space-y-3">
                      {PRACTICES.map((item, idx) => {
                        const isActive = activePracticeIdx === idx;
                        return (
                          <div
                            key={`${item.id || 'practice-item'}-${idx}`}
                            onClick={() => setActivePracticeIdx(idx)}
                            className="group relative pl-10 sm:pl-11 cursor-pointer select-none transition-all duration-300"
                          >
                            <div 
                              className={`absolute left-3.5 -translate-x-1/2 top-1.5 transition-all duration-300 flex items-center justify-center ${
                                isActive 
                                  ? 'w-4 h-4 rounded-full bg-[#3b82f6] ring-4 ring-[#3b82f6]/40 shadow-[0_0_20px_rgba(59,130,246,0.95)]' 
                                  : 'w-2.5 h-2.5 rounded-full bg-white/40 group-hover:bg-white group-hover:scale-125'
                              }`}
                            >
                              {isActive && <div className="w-1.5 h-1.5 rounded-full bg-white shadow-sm" />}
                            </div>

                            <div>
                              <h3 className={`font-extrabold transition-colors duration-300 tracking-tight leading-snug ${
                                isActive 
                                  ? 'text-xl sm:text-2xl lg:text-[28px] text-white' 
                                  : 'text-base sm:text-lg lg:text-[20px] text-slate-400 group-hover:text-white'
                              }`}>
                                {item.title}
                              </h3>

                              <div className={`grid transition-all duration-300 ease-out overflow-hidden ${
                                isActive 
                                  ? 'grid-rows-[1fr] opacity-100 mt-1.5' 
                                  : 'grid-rows-[0fr] opacity-0 mt-0 pointer-events-none'
                              }`}>
                                <div className="overflow-hidden">
                                  <p className="text-slate-300 text-xs sm:text-sm lg:text-[14px] leading-relaxed font-normal w-full max-w-xl">
                                    {item.description}
                                  </p>
                                </div>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 6. Engagement Models: 3-Second Seamless GSAP Auto-Rotating Carousel */}
      <section className="py-24 sm:py-32 px-4 sm:px-6 lg:px-12 bg-[#06070a] text-white border-t border-white/10 overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-baseline mb-14 sm:mb-16">
            <div className="lg:col-span-3">
              <span className="font-mono text-sm tracking-widest text-[#C8CDD4] uppercase">
                Engagement / Models
              </span>
            </div>
            <div className="lg:col-span-9">
              <h2 className="text-2xl sm:text-3xl lg:text-[34px] xl:text-[38px] font-extrabold tracking-tight leading-[1.2]">
                <span className="text-white block">
                  Flexible, personalized collaboration approaches
                </span>
                <span className="bg-gradient-to-b from-white via-[#C8CDD4] to-[#7E8896] bg-clip-text text-transparent block">
                  that align with your project goals
                </span>
              </h2>
            </div>
          </div>

          <div 
            className="relative overflow-hidden py-4 -my-4"
            onMouseEnter={() => setIsCarouselHovered(true)}
            onMouseLeave={() => setIsCarouselHovered(false)}
          >
            <div 
              ref={carouselTrackRef}
              className="flex gap-6 sm:gap-8 will-change-transform"
            >
              {EXTENDED_MODELS.map((model, idx) => {
                const Icon = model.icon || Users;
                return (
                  <div
                    key={`${model.id}-${idx}`}
                    className="w-[86vw] sm:w-[390px] shrink-0 rounded-3xl bg-white text-slate-900 p-8 sm:p-9 shadow-[0_20px_50px_rgba(0,0,0,0.5)] border border-slate-100 flex flex-col justify-between min-h-[400px] group transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_25px_60px_rgba(59,130,246,0.25)]"
                  >
                    <div>
                      <div className="flex items-center gap-5 sm:gap-6 mb-6">
                        <div className="w-16 h-16 sm:w-18 sm:h-18 rounded-full bg-gradient-to-br from-[#a78bfa] via-[#818cf8] to-[#38bdf8] flex items-center justify-center text-white shrink-0 shadow-md group-hover:scale-105 transition-transform duration-300">
                          <Icon className="w-8 h-8 text-white stroke-[2.2]" />
                        </div>
                        <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight leading-snug">
                          {model.title}
                        </h3>
                      </div>
                      <div className="border-b border-slate-100 mb-6" />
                      <p className="text-slate-600 text-[15px] sm:text-base leading-relaxed font-normal mb-6">
                        {model.description}
                      </p>
                    </div>
                    <div className="pt-2">
                      <Link 
                        href={model.href || "/contact"}
                        className="inline-block text-[#8b5cf6] hover:text-[#7c3aed] text-base font-bold underline underline-offset-4 decoration-2 transition-colors cursor-pointer"
                      >
                        {model.linkText || "Learn More"}
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="flex items-center justify-center gap-6 mt-12 sm:mt-16">
            <button 
              type="button"
              onClick={prevModel}
              className="w-12 h-12 rounded-full border border-white/20 hover:border-white hover:bg-white/10 flex items-center justify-center text-white transition-all cursor-pointer shadow-lg active:scale-95"
              aria-label="Previous Engagement Model"
            >
              <ArrowRight className="w-5 h-5 rotate-180" />
            </button>
            <div className="w-56 sm:w-80 h-[3px] bg-white/20 rounded-full overflow-hidden relative">
              <div 
                className="h-full bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500 rounded-full transition-all duration-500"
                style={{
                  width: `${100 / engagementModels.length}%`,
                  transform: `translateX(${activeProgressIdx * 100}%)`,
                }}
              />
            </div>
            <button 
              type="button"
              onClick={nextModel}
              className="w-12 h-12 rounded-full border border-white/20 hover:border-white hover:bg-white/10 flex items-center justify-center text-white transition-all cursor-pointer shadow-lg active:scale-95"
              aria-label="Next Engagement Model"
            >
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </section>

      {/* 7. FAQs Section: Accordion with Muted Ambient Video Loop */}
      {faqs.length > 0 && (
        <section 
          ref={faqsSectionRef} 
          className="relative pt-24 pb-20 sm:pt-28 sm:pb-24 px-4 sm:px-6 lg:px-12 bg-[#06070a] text-white border-t border-white/10 overflow-hidden"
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
                <span className="font-mono text-xs sm:text-sm tracking-widest text-[#C8CDD4] uppercase block mb-2">
                  Common Questions & Answers
                </span>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
                  <span>Frequently Asked </span>
                  <span className="bg-gradient-to-b from-white via-[#C8CDD4] to-[#7E8896] bg-clip-text text-transparent">
                    Questions
                  </span>
                </h2>
              </div>

              {/* Stepper Navigation & Window Counter */}
              <div className="flex items-center gap-3 shrink-0">
                <span className="text-xs font-mono text-slate-300 bg-white/10 border border-white/20 px-3.5 py-1.5 rounded-full backdrop-blur-md">
                  Questions {faqWindowStart + 1}–{Math.min(faqWindowStart + 4, faqs.length)} of {faqs.length}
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
              {faqs.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div 
                    key={idx}
                    ref={(el) => (faqItemRefs.current[idx] = el)}
                    className={`faq-item rounded-2xl border backdrop-blur-xl transition-all duration-300 overflow-hidden ${
                      isOpen 
                        ? 'bg-[#0F1420]/90 border-[#3b82f6]/70 shadow-[0_0_25px_rgba(59,130,246,0.2)]' 
                        : 'bg-[#0B0F17]/55 border-white/15 hover:border-white/30 hover:bg-[#0B0F17]/70'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 font-bold text-white text-base sm:text-lg cursor-pointer"
                    >
                      <span className={isOpen ? 'text-[#60a5fa]' : 'text-white'}>{faq.question}</span>
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                        isOpen ? 'bg-[#3b82f6] text-white' : 'bg-white/10 text-slate-300'
                      }`}>
                        {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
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
      )}

      <ContactSection />
      <Footer />
    </div>
  );
}
