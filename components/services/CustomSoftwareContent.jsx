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
  Target
} from 'lucide-react';
import Navbar from '../Navbar';
import Footer from '../Footer';
import ContactSection from '../ContactSection';
import AnimatedButton from '../ui/AnimatedButton';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const PILLARS = [
  {
    icon: Code2,
    title: 'Custom SaaS & Platform Engineering',
    subtitle: 'Multi-Tenant High-Scale Architectures',
    description: 'Design and develop multi-tenant SaaS platforms, distributed cloud microservices, and web applications engineered with Next.js, React, Node.js, and high-concurrency backends.'
  },
  {
    icon: Boxes,
    title: 'Enterprise ERP & Modernization',
    subtitle: 'Legacy Systems Transformation',
    description: 'Modernize outdated monolithic systems into modular cloud-native architectures. Streamline supply chain, inventory, procurement, and financial operations into unified internal software tools.'
  },
  {
    icon: Cpu,
    title: 'API Microservices & Event Streaming',
    subtitle: 'Ultra-Low Latency Communication',
    description: 'Architect high-throughput REST, GraphQL, and gRPC API gateways integrated with Kafka/RabbitMQ message buses for instant, fault-tolerant enterprise data synchronization.'
  },
  {
    icon: Workflow,
    title: 'Automated Operations & Workflow Tools',
    subtitle: 'Custom Business Process Engine',
    description: 'Eliminate manual bottlenecks with bespoke internal workflow tools, automated audit trails, and role-based operational dashboards tailored to enterprise governance standards.'
  },
  {
    icon: ShieldCheck,
    title: 'DevSecOps & Automated QA Pipelines',
    subtitle: 'Zero-Downtime Deployment Gates',
    description: 'Accelerate release frequency from months to minutes with automated CI/CD deployment pipelines, unit/integration test suites, and continuous security vulnerability scans.'
  }
];

const CAPABILITIES = [
  {
    number: '01',
    title: 'Full-Stack Web & SaaS Platforms',
    description: 'Architect scalable web applications with Next.js 15, TypeScript, Node.js, and PostgreSQL designed for sub-second page loads and global CDN distribution.',
    icon: Globe
  },
  {
    number: '02',
    title: 'Cross-Platform & Native Mobile Apps',
    description: 'Deliver 120Hz fluid mobile experiences across iOS and Android using Flutter, React Native, and Swift with offline-first sync and biometric auth.',
    icon: Terminal
  },
  {
    number: '03',
    title: 'Enterprise API & Gateway Design',
    description: 'Engineered gRPC microservices and GraphQL endpoints handling millions of requests per minute with automated OpenAPI/Swagger documentation.',
    icon: Server
  },
  {
    number: '04',
    title: 'Distributed Database Systems',
    description: 'High-availability SQL and NoSQL clustering with automated failover, read replicas, sharding, Redis caching, and vector indexing.',
    icon: Database
  },
  {
    number: '05',
    title: 'Legacy Monolith Refactoring',
    description: 'Deconstruct complex legacy codebases into decoupled micro-frontends and domain-driven microservices without operational downtime.',
    icon: Layers
  },
  {
    number: '06',
    title: 'Role-Based Security & Compliance',
    description: 'Enforce SAML/OAuth2 Single Sign-On (SSO), granular role-based access control (RBAC), and automated compliance logging (SOC 2, ISO 27001).',
    icon: Settings
  }
];

const FAQS = [
  {
    question: 'What types of custom software can Emperor Smart Solutions develop?',
    answer: 'We build enterprise SaaS platforms, bespoke business operational tools, mobile applications (iOS/Android), microservice backends, cloud API gateways, and custom internal workflow management platforms.'
  },
  {
    question: 'How do you ensure enterprise-grade code quality and security?',
    answer: 'We enforce strict DevSecOps standards, including automated unit/integration test suites, static code analysis, peer code reviews, continuous dependency scans, and OWASP Top 10 security hardening.'
  },
  {
    question: 'Can you modernize our existing legacy software system without downtime?',
    answer: 'Yes. Using strangler-fig migration patterns, we incrementally decouple monolithic legacy backends into modern microservices, ensuring zero business interruption during the upgrade.'
  },
  {
    question: 'What is your technology stack for full-stack software development?',
    answer: 'Our stack includes Next.js, React, TypeScript, Node.js, Python/Django, Nest.js, Flutter, Swift, Kotlin, PostgreSQL, Redis, Docker, Kubernetes, AWS, and Azure.'
  },
  {
    question: 'How long does a custom software development project take?',
    answer: 'Initial MVP releases are typically delivered within 6 to 10 weeks, followed by iterative bi-weekly sprint releases based on prioritized product roadmaps.'
  },
  {
    question: 'Who owns the intellectual property (IP) and source code upon delivery?',
    answer: 'You own 100% of all intellectual property, proprietary code, design assets, and database schemas. Upon completion of each milestone or release, all repository rights and deployment credentials are transferred directly to your organization with zero vendor lock-in.'
  },
  {
    question: 'How do you handle scope adjustments or feature additions during active sprints?',
    answer: 'We work in agile two-week sprints. If new requirements or feature ideas emerge, our technical product managers assess their impact, estimate effort, and prioritize them into the backlog without disrupting the established release cadence.'
  },
  {
    question: 'What post-launch SLA, maintenance, and DevOps support do you offer?',
    answer: 'We provide tiered enterprise SLA packages featuring 24/7 uptime monitoring, automated vulnerability patching, performance load optimization, and dedicated on-call site reliability engineers (SRE) to guarantee mission-critical reliability.'
  },
  {
    question: 'How is project communication, reporting, and transparency managed?',
    answer: 'Every project is steered by a dedicated Delivery Manager. Clients receive direct access to Jira/Linear sprint boards, daily async updates, weekly video sprint demos, shared Slack/Teams channels, and real-time velocity metrics.'
  },
  {
    question: 'Can we scale our engineering engagement model as our product grows?',
    answer: 'Yes, our collaboration models are modular and flexible. You can initiate with an Architecture Discovery or Staff Augmentation sprint, transition into a Dedicated Engineering Squad, and later scale to an evolutionary Retainer SLA as your product scales.'
  }
];

const ENGAGEMENT_MODELS = [
  {
    id: 'staff-augmentation',
    title: 'IT Staff Augmentation',
    icon: Users,
    iconGradient: 'from-blue-600/20 via-indigo-500/20 to-cyan-500/20',
    iconBorder: 'border-blue-500/40',
    iconColor: 'text-blue-500',
    description: 'Businesses can supplement their in-house team with specialized technical resources from Emperor Smart Solutions. Clients gain full agility to scale engineering throughput up or down based on seasonal demands, eliminating the overhead of full-time hiring.',
    linkText: 'Learn More',
    href: '/contact'
  },
  {
    id: 'dedicated-team',
    title: 'Dedicated Team Model',
    icon: ShieldCheck,
    iconGradient: 'from-purple-600/20 via-violet-500/20 to-pink-500/20',
    iconBorder: 'border-purple-500/40',
    iconColor: 'text-purple-500',
    description: "Ideally, this model suits long-term strategic projects requiring ongoing development, testing, and maintenance. The dedicated team operates seamlessly as an extension of your company's in-house team by aligning with goals and processes.",
    linkText: 'Learn More',
    href: '/contact'
  },
  {
    id: 'time-and-material',
    title: 'Time and Material Model',
    icon: Clock,
    iconGradient: 'from-cyan-600/20 via-sky-500/20 to-blue-500/20',
    iconBorder: 'border-cyan-500/40',
    iconColor: 'text-cyan-500',
    description: 'The service provider helps clients with specialized technical experts at agreed hourly or sprint rates. Good for projects requiring a Requirements Analysis Exercise before moving to a Fixed-Price Model based on the outcome analysis.',
    linkText: 'Learn More',
    href: '/contact'
  },
  {
    id: 'fixed-price',
    title: 'Fixed-Price & Milestone Model',
    icon: Target,
    iconGradient: 'from-emerald-600/20 via-teal-500/20 to-cyan-500/20',
    iconBorder: 'border-emerald-500/40',
    iconColor: 'text-emerald-500',
    description: 'Best suited for projects with well-documented scopes, specifications, and strict release dates. Clients benefit from locked project costs, guaranteed delivery timelines, and transparent milestone-based sign-offs.',
    linkText: 'Learn More',
    href: '/contact'
  },
  {
    id: 'general-retainer',
    title: 'General Retainer & SLA Model',
    icon: Boxes,
    iconGradient: 'from-indigo-600/20 via-purple-500/20 to-blue-500/20',
    iconBorder: 'border-indigo-500/40',
    iconColor: 'text-indigo-500',
    description: 'This engagement model provides businesses that need continuous workflow support with dedicated technical assistance to ensure systems operate flawlessly 24/7, for a predictable monthly fee.',
    linkText: 'Learn More',
    href: '/contact'
  }
];

const EXTENDED_MODELS = [...ENGAGEMENT_MODELS, ...ENGAGEMENT_MODELS, ...ENGAGEMENT_MODELS];

const SOFTWARE_SERVICES_STORY = [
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

const SPECIALIZED_SOLUTIONS = [
  {
    id: 'cms',
    title: 'Custom CMS Software',
    description: 'We design user-friendly, scalable content management solutions that streamline editorial workflows, multi-channel publishing, and enhance enterprise collaboration.',
    image: '/images/software-story-developer.jpg',
    gradient: 'from-blue-600 via-indigo-600 to-purple-600'
  },
  {
    id: 'erp',
    title: 'Custom ERP Software',
    description: 'Unified enterprise resource planning architectures integrating financial operations, human capital, procurement, and real-time operational telemetry across distributed business units.',
    image: '/images/industries/healthcare.jpg',
    gradient: 'from-indigo-600 via-purple-600 to-pink-600'
  },
  {
    id: 'hr',
    title: 'HR Management Software',
    description: 'Bespoke HR and talent operations systems automating global payroll, compliance tracking, role-based access, and intelligent employee performance analytics.',
    image: '/images/hire_developers_hero_illustration.jpg',
    gradient: 'from-sky-500 via-blue-600 to-indigo-700'
  },
  {
    id: 'inventory',
    title: 'Inventory Management Software',
    description: 'High-throughput warehouse logistics and inventory systems with barcode scanning, automated reordering, supplier EDI links, and real-time multi-location stock synchronization.',
    image: '/images/industries/logistics.jpg',
    gradient: 'from-blue-700 via-cyan-600 to-teal-600'
  },
  {
    id: 'asset',
    title: 'Asset Management Software',
    description: 'Enterprise capital asset lifecycle tracking, maintenance scheduling, IoT equipment telemetry, and depreciation audits with immutable record keeping.',
    image: '/images/industries/real-estate.jpg',
    gradient: 'from-slate-800 via-indigo-900 to-blue-900'
  },
  {
    id: 'elearning',
    title: 'E-Learning Software',
    description: 'Engaging, scalable learning management systems (LMS) with interactive video streaming, automated grading, SCORM compliance, and student performance tracking.',
    image: '/images/industries/education.jpg',
    gradient: 'from-purple-600 via-indigo-600 to-blue-600'
  },
  {
    id: 'wealth',
    title: 'Wealth Management Solutions',
    description: 'We design secure, data-driven wealth management solutions that streamline financial planning, portfolio management, automated rebalancing, and investment tracking.',
    image: '/images/industries/fintech.jpg',
    gradient: 'from-indigo-500 via-purple-500 to-blue-500'
  },
  {
    id: 'pos',
    title: 'Point-of-Sale / Payment Processing Solutions',
    description: 'PCI-DSS certified cloud POS systems with multi-currency payment gateway integrations, offline transaction sync, and omnichannel checkout workflows.',
    image: '/images/industries/retail.jpg',
    gradient: 'from-cyan-600 via-blue-600 to-indigo-700'
  },
  {
    id: 'cybersecurity',
    title: 'Custom Cybersecurity Software',
    description: 'Automated threat detection, zero-trust perimeter enforcement, SIEM analytics, and continuous vulnerability assessment suites engineered for mission-critical resilience.',
    image: '/images/about_hero_illustration.jpg',
    gradient: 'from-blue-600 via-violet-600 to-purple-800'
  }
];

const EMPEROR_ADVANTAGES = [
  {
    icon: Workflow,
    title: 'Our Process',
    description: 'We reinvent quality with a DevOps-driven software development process, a re-engineered workforce, and an intelligence-driven experience.',
    pillBg: 'from-fuchsia-500/20 via-purple-500/15 to-indigo-500/10',
    pillBorder: 'border-fuchsia-500/50',
    iconColor: 'text-fuchsia-400',
    glowColor: 'rgba(217,70,239,0.3)',
  },
  {
    icon: MessagesSquare,
    title: 'Proactive Consulting',
    description: 'Our consulting capabilities are driven by a dedicated team with expertise in analyzing your business needs and conceptualizing your custom software structure.',
    pillBg: 'from-cyan-500/20 via-sky-500/15 to-blue-500/10',
    pillBorder: 'border-cyan-500/50',
    iconColor: 'text-cyan-400',
    glowColor: 'rgba(6,182,212,0.3)',
  },
  {
    icon: Terminal,
    title: 'Quality Development',
    description: 'Business demands proficiency. As a custom software development agency, we excel in developing software solutions of different complexity levels to ensure your success.',
    pillBg: 'from-violet-500/20 via-purple-500/15 to-indigo-500/10',
    pillBorder: 'border-violet-500/50',
    iconColor: 'text-violet-400',
    glowColor: 'rgba(139,92,246,0.3)',
  },
  {
    icon: ShieldCheck,
    title: 'Top-Tier Testing & Security',
    description: 'We are committed to security and compliance. Our insight-driven, expert-led testing and QA services help us build tailored, bug-free, high-performing custom software solutions that help you operate at the cutting edge of change.',
    pillBg: 'from-emerald-500/20 via-teal-500/15 to-cyan-500/10',
    pillBorder: 'border-emerald-500/50',
    iconColor: 'text-emerald-400',
    glowColor: 'rgba(16,185,129,0.3)',
  },
  {
    icon: Handshake,
    title: 'Post Development Support',
    description: 'As custom software developers, our work does not end with delivering your solutions. We ensure 24*7 optimization and maintenance support to ensure stability and longevity of performance.',
    pillBg: 'from-blue-500/20 via-indigo-500/15 to-purple-500/10',
    pillBorder: 'border-blue-500/50',
    iconColor: 'text-blue-400',
    glowColor: 'rgba(59,130,246,0.3)',
  }
];

const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Discovery Workshop',
    icon: FileSearch,
    description: "We research, collect data, and analyze it to assess the feasibility, practicality, and usability of our client's vision. Further, we also leverage these insights to build the end-user persona and define the scope, risks, and goals of the project accurately.",
    image: '/images/software-story-developer.jpg',
    overlayGradient: 'from-cyan-950/90 via-teal-900/80 to-blue-950/90',
  },
  {
    step: '02',
    title: 'Predictive Planning',
    icon: Network,
    description: 'We develop comprehensive project roadmaps, architecture blueprints, resource allocations, and milestone timelines using agile sprint planning and proactive risk assessment.',
    image: '/images/industries/fintech.jpg',
    overlayGradient: 'from-blue-950/90 via-indigo-900/80 to-slate-950/90',
  },
  {
    step: '03',
    title: 'IA & UX/UI Design',
    icon: Layout,
    description: 'As an innovative custom software design and development company, we align software features and functionality with stakeholder and user needs. Leveraging insights derived from the previous phases helps make our design and UI mock-ups more user-friendly.',
    image: '/images/industries/healthcare.jpg',
    overlayGradient: 'from-[#0d3b43]/90 via-[#134e5a]/85 to-[#09282f]/90',
  },
  {
    step: '04',
    title: 'Development',
    icon: Code2,
    description: 'Our engineering team implements modular frontend and backend architectures, writing clean, well-tested code, microservices, and high-throughput APIs utilizing modern DevOps pipelines.',
    image: '/images/hire_developers_hero_illustration.jpg',
    overlayGradient: 'from-slate-950/90 via-sky-950/80 to-indigo-950/90',
  },
  {
    step: '05',
    title: 'Testing & Deployment',
    icon: FileCheck2,
    description: 'Continuous automated testing, load benchmarks, and penetration testing ensure zero vulnerabilities before automated blue-green zero-downtime deployment to production cloud infrastructure.',
    image: '/images/industries/logistics.jpg',
    overlayGradient: 'from-emerald-950/90 via-teal-950/80 to-slate-950/90',
  },
  {
    step: '06',
    title: 'Support & Maintenance',
    icon: Settings,
    description: '24/7 telemetry monitoring, proactive security updates, performance benchmarking, and evolutionary feature enhancements to guarantee longevity and enterprise uptime.',
    image: '/images/industries/real-estate.jpg',
    overlayGradient: 'from-slate-950/90 via-blue-950/80 to-slate-900/90',
  }
];

const BEST_PRACTICES_DATA = [
  {
    id: 'our-process',
    title: 'Our Process',
    description: "In custom enterprise software development, you cannot opt for a 'one size fits all' approach. We strongly believe that the solutions we develop should be as unique as the clients we serve. By tailoring each solution to fit specific business needs, we ensure maximum effectiveness and relevance in every project.",
    image: '/images/practices/process.jpg',
  },
  {
    id: 'consulting',
    title: 'Consulting',
    description: "Reinvention drives digital transformation. But to ensure its success, it must be backed by a robust plan. We maintain an exclusive team tasked with analyzing your business needs and conducting extensive competitor research to develop the basic structure and framework for your custom software development.",
    image: '/images/practices/consulting.jpg',
  },
  {
    id: 'design',
    title: 'Design',
    description: "Meeting evolving user needs is a priority. We leverage action-led feedback in real time to reimagine experiences for people and purpose. Such customized software development services help you to embrace new opportunities leading to an increase in your business profitability.",
    image: '/images/practices/design.jpg',
  },
  {
    id: 'development',
    title: 'Development',
    description: "Modern custom software development includes managing high data volumes, enhancing privacy and meeting compliances, and expanding its outreach to target more users, among other things. We integrate the latest technologies and tools in our custom enterprise software development to meet them.",
    image: '/images/practices/development.jpg',
  },
  {
    id: 'testing',
    title: 'Testing',
    description: "User experience is an essential differentiator for competitiveness, enabling clients to maximize the benefits of digital transformation. Testing and quality assurance play a critical role in achieving this. Adopting the best testing practices, such as UAT, performance testing, etc., is integral to our custom software engineering process.",
    image: '/images/practices/testing.jpg',
  },
  {
    id: 'devops',
    title: 'DevOps',
    description: "We accelerate release velocity with continuous integration and continuous deployment (CI/CD), infrastructure as code, containerized Kubernetes orchestration, and round-the-clock reliability engineering for high-availability enterprise workloads.",
    image: '/images/practices/devops.jpg',
  },
  {
    id: 'collaboration',
    title: 'Collaboration/Customer',
    description: "Transparent communication is the bedrock of our software delivery. We keep stakeholders actively aligned with real-time sprint dashboards, weekly cadence reviews, and iterative feedback loops.",
    image: '/images/practices/collaboration.jpg',
  }
];

export default function CustomSoftwareContent() {
  const [openFaq, setOpenFaq] = useState(0);
  const [activeStoryIdx, setActiveStoryIdx] = useState(0);
  const [activeProcessStep, setActiveProcessStep] = useState(null);
  const [activePracticeIdx, setActivePracticeIdx] = useState(0);
  const activeStory = SOFTWARE_SERVICES_STORY[activeStoryIdx] || SOFTWARE_SERVICES_STORY[0];
  const [activeProgressIdx, setActiveProgressIdx] = useState(0);
  const carouselTrackRef = useRef(null);
  const carouselIndexRef = useRef(ENGAGEMENT_MODELS.length);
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

    const total = ENGAGEMENT_MODELS.length || 5;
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

  // Continuous smooth auto-slide every 3 seconds (never jerks or jumps)
  useEffect(() => {
    const total = ENGAGEMENT_MODELS.length || 5;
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
  }, [isCarouselHovered]);

  const pageRef = useRef(null);
  const heroRef = useRef(null);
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
  const activePracticeIdxRef = useRef(activePracticeIdx);
  activePracticeIdxRef.current = activePracticeIdx;

  const servicesWheelLock = useRef(false);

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
      const nextIdx = Math.min(SOFTWARE_SERVICES_STORY.length - 1, prev + 1);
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
      if (activeStoryIdx < SOFTWARE_SERVICES_STORY.length - 1) {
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
  const maxFaqIndex = Math.max(0, FAQS.length - 4);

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
    if (faqVideoRef.current) {
      faqVideoRef.current.muted = true;
      faqVideoRef.current.defaultMuted = true;
      faqVideoRef.current.play().catch(() => {});
    }
  }, []);

  // Recalculate ScrollTrigger metrics when FAQ cards expand or collapse
  useEffect(() => {
    ScrollTrigger.refresh();
  }, [openFaq]);



  useEffect(() => {
    // Respect user's reduced motion preference
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    // Clean up any stale ScrollTriggers from previous renders/HMR to prevent duplicate pin spacers
    ScrollTrigger.getAll().forEach((t) => t.kill());

    const ctx = gsap.context(() => {
      // 1. Hero Page Entrance Animations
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

      // 2. Pillars Section Scroll Reveal
      gsap.from('.pillars-header', {
        scrollTrigger: {
          trigger: pillarsSectionRef.current,
          start: 'top 82%',
          once: true,
        },
        y: 32,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
      });

      // Pillars Cards Staggered Cascade
      gsap.from('.pillar-card', {
        scrollTrigger: {
          trigger: pillarsGridRef.current,
          start: 'top 85%',
          once: true,
        },
        y: 36,
        opacity: 0,
        duration: 0.75,
        stagger: 0.1,
        ease: 'power3.out',
      });

      // Solutions We Specialize In: Pinned Scroll Animation (Heading disappears 1st, then cards glide up & scroll through all rows)
      if (solutionsSectionRef.current && solutionsHeaderRef.current && solutionsCardsRef.current) {
        const tl = gsap.timeline({
          scrollTrigger: {
            id: 'solutions-specialize-pin',
            trigger: solutionsSectionRef.current,
            start: 'top top',
            end: '+=2400',
            pin: true,
            scrub: 1.2,
            anticipatePin: 1,
          }
        });

        // 1. Heading scales up & vanishes COMPLETELY first (no ghost text behind cards)
        tl.to(solutionsHeaderRef.current, {
          scale: 2.2,
          autoAlpha: 0,
          duration: 0.8,
          ease: 'power2.in',
        }, 0.1);

        // 2. Cards rise cleanly into screen from below
        tl.fromTo(solutionsCardsRef.current, {
          y: '60vh',
          autoAlpha: 0,
        }, {
          y: 0,
          autoAlpha: 1,
          duration: 1.2,
          ease: 'power1.out',
        }, 0.8);

        // 3. As user continues scrolling, smoothly scroll grid up so all 3 rows (all 9 cards) are visible
        tl.to(solutionsCardsRef.current, {
          y: '-380px',
          duration: 1.6,
          ease: 'power1.inOut',
        }, 2.2);

        // 4. Resting buffer so user can browse the final row before unpinning
        tl.to({}, { duration: 0.8 });
      }

      // 3. The Emperor Advantage: Pinned Main Page Scroll - Right Side Cards Glide Upward
      if (advantageSectionRef.current && advantageCardsListRef.current) {
        const scrollDistance = () => {
          const list = advantageCardsListRef.current;
          if (!list || !list.parentElement) return 500;
          return Math.max(250, list.scrollHeight - list.parentElement.clientHeight + 40);
        };

        gsap.to(advantageCardsListRef.current, {
          y: () => -scrollDistance(),
          ease: 'none',
          scrollTrigger: {
            id: 'emperor-advantage-pin',
            trigger: advantageSectionRef.current,
            start: 'top top',
            end: () => `+=${scrollDistance() * 2}`,
            pin: true,
            scrub: 1.0,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          }
        });
      }


      // 5. Best Practices: Scroll Driven Step Animation (When user scrolls, it advances through steps smoothly)
      if (bestPracticesRef.current) {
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

        // Smooth bidirectional 1->2->3->4->5->6 and 6->5->4->3->2->1 scroll progression (1 scroll per step)
        ScrollTrigger.create({
          id: 'best-practices-scroll-stepper',
          trigger: bestPracticesRef.current,
          start: 'top top',
          end: `+=${BEST_PRACTICES_DATA.length * 120}`,
          pin: true,
          scrub: 0.1,
          anticipatePin: 1,
          onUpdate: (self) => {
            const step = Math.min(
              BEST_PRACTICES_DATA.length - 1,
              Math.max(0, Math.floor(self.progress * BEST_PRACTICES_DATA.length))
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
  }, []);

  return (
    <div ref={pageRef} className="min-h-screen bg-[#06070a] text-slate-900 selection:bg-slate-900 selection:text-white">
      <Navbar />

      {/* Hero Section with Unified Infotech Full-Bleed Sweep Light Banner */}
      <section ref={heroRef} className="relative pt-20 sm:pt-24 lg:pt-28 pb-8 sm:pb-10 lg:pb-12 px-4 sm:px-6 lg:px-12 bg-[#06070a] text-white overflow-hidden">
        
        {/* FULL-BLEED BACKGROUND BANNER - EXACT UNIFIED INFOTECH AESTHETIC */}
        <div className="absolute inset-0 pointer-events-none select-none z-0">
          <img
            src="/logo/sd.png"
            alt="Custom Software Development Hero Background"
            className="hero-bg-banner w-full h-full object-cover object-right sm:object-[center_right] opacity-95 scale-105"
          />
          {/* Deep Obsidian Left & Subtle Bottom Gradients for Text Contrast */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#06070a] via-[#06070a]/80 sm:via-[#06070a]/55 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#06070a]/40 via-transparent to-black/20" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto w-full">
          <div className="max-w-3xl">
            
            {/* Breadcrumb matching Unified Infotech */}
            <div className="hero-anim-item flex items-center gap-2 text-xs sm:text-[13px] text-slate-400 font-medium tracking-normal mb-3 sm:mb-4">
              <Link href="/" className="hover:text-white transition-colors">Home</Link>
              <span>/</span>
              <Link href="/services" className="hover:text-white transition-colors">Services</Link>
              <span>/</span>
              <span className="text-slate-200">Custom software development</span>
            </div>

            {/* Display H1 with Exact Gradient Colors matching Reference */}
            {/* Display H1 with SS4 Metallic Silver Signature Styling */}
            <h1 className="hero-anim-item text-4xl sm:text-5xl lg:text-[60px] xl:text-[64px] font-extrabold tracking-[-0.02em] leading-[1.08] mb-3 sm:mb-4">
              <span className="text-white">
                Custom Software
              </span>
              <br />
              <span className="bg-gradient-to-b from-white via-[#C8CDD4] to-[#7E8896] bg-clip-text text-transparent">
                Development Company
              </span>
            </h1>

            {/* Lead Paragraph */}
            <p className="hero-anim-item text-sm sm:text-base md:text-lg text-slate-300 leading-relaxed max-w-2xl font-normal mb-5 sm:mb-6">
              At Emperor Smart Solutions, we engineer high-performance web platforms, cross-platform mobile apps, distributed microservices, and legacy modernization solutions engineered to scale seamlessly with your business.
            </p>

            {/* Action Button & SLA Badge */}
            <div className="hero-anim-item flex flex-wrap items-center gap-4 sm:gap-6">
              <Link
                href="/contact"
                className="inline-flex items-center gap-3 px-7 sm:px-8 py-3 sm:py-3.5 rounded-full border border-white/40 hover:border-white bg-black/40 hover:bg-white text-white hover:text-black font-bold text-sm sm:text-base backdrop-blur-md transition-all duration-300 shadow-[0_10px_30px_rgba(0,0,0,0.5)] group"
              >
                <span>Discuss Your Software Project</span>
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

      {/* Pinned / Zoom-Through Scroll Section: Custom Software Development Solutions We Specialize In */}
      <section 
        ref={solutionsSectionRef}
        className="relative h-screen min-h-[750px] w-full bg-[#06070a] text-white border-t border-white/10 overflow-hidden flex items-center justify-center"
      >
        {/* Animated Big Heading: Perfectly centered in the viewport */}
        <div 
          ref={solutionsHeaderRef} 
          className="absolute inset-0 z-20 flex items-center justify-center text-center px-4 sm:px-6 pointer-events-none will-change-transform transform-gpu origin-center"
        >
          <h2 className="text-4xl sm:text-6xl lg:text-[70px] xl:text-[76px] font-extrabold tracking-tight leading-[1.08] max-w-5xl mx-auto">
            <span className="text-white">
              Custom Software
            </span>
            <br />
            <span className="bg-gradient-to-b from-white via-[#C8CDD4] to-[#7E8896] bg-clip-text text-transparent">
              Development Solutions
            </span>
            <br />
            <span className="text-white">
              We Specialize In
            </span>
          </h2>
        </div>

        {/* Cards Grid: Cascades & rises up into view smoothly from down to up */}
        <div 
          ref={solutionsCardsRef}
          className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 will-change-transform transform-gpu pt-10 pb-16"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
            {SPECIALIZED_SOLUTIONS.map((sol) => (
              <div
                key={sol.id}
                className="solution-card group relative h-[280px] sm:h-[300px] lg:h-[320px] rounded-3xl overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.8)] border border-white/15 hover:border-[#C8CDD4]/50 cursor-pointer transition-all duration-500 bg-[#090A0D]"
              >
                {/* Default Front View: High-res background image + Title and Silver-bordered Pill Icon */}
                <div className="absolute inset-0 transition-all duration-700 group-hover:scale-105">
                  <img
                    src={sol.image}
                    alt={sol.title}
                    className="w-full h-full object-cover object-center"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
                  
                  {/* Front Title & Icon Pill at bottom */}
                  <div className="absolute bottom-5 left-5 right-5 flex items-center gap-3.5">
                    <div className="w-11 h-11 rounded-xl bg-[#090A0D]/90 border border-[#C8CDD4]/30 backdrop-blur-md flex items-center justify-center text-[#C8CDD4] shrink-0 shadow-lg">
                      <Code2 className="w-5 h-5" />
                    </div>
                    <h3 className="text-lg sm:text-xl font-bold text-white tracking-tight leading-snug">
                      {sol.title}
                    </h3>
                  </div>
                </div>

                {/* Curtain Dropdown Overlay: Rolls down from top like a theatrical curtain covering the card */}
                <div className="absolute inset-0 bg-[#090A0D]/95 p-7 flex flex-col justify-between text-white transform -translate-y-full group-hover:translate-y-0 transition-transform duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] z-10 border border-[#C8CDD4]/30 rounded-3xl backdrop-blur-md shadow-2xl">
                  
                  {/* Curtain Content */}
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
                  </div>

                  {/* Bottom Action Prompt */}
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#C8CDD4]">
                    <span>Explore Solution Architecture</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
                  </div>
                </div>

              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 3-Column Interactive Storytelling Section: Image (Col 1) + Moving Nav List (Col 2) + Active Data Detail (Col 3) */}
      <section ref={pillarsSectionRef} className="py-16 sm:py-24 px-4 sm:px-6 lg:px-12 bg-[#ffffff] text-slate-900 border-t border-slate-200">
        <div className="max-w-7xl mx-auto">
          
          {/* Section Headline matching Unified Infotech */}
          <div className="pillars-header max-w-4xl mb-12 sm:mb-16">
            <h2 className="text-3xl sm:text-5xl lg:text-[52px] font-extrabold tracking-tight text-slate-950 leading-[1.12]">
              <span>Our </span>
              <span className="bg-gradient-to-r from-slate-950 via-slate-700 to-slate-400 bg-clip-text text-transparent">
                Custom Software Development Services
              </span>
            </h2>
          </div>

          {/* 3-Column Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-8 xl:gap-12 items-start">
            
            {/* 1st Column (Left): Developer Photo with Floating Holographic Code Screens */}
            <div className="lg:col-span-4 xl:col-span-4 lg:sticky lg:top-24">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-slate-200/90 bg-slate-900 aspect-[3/4] group">
                <img
                  src="/images/software-story-developer.jpg"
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
                {SOFTWARE_SERVICES_STORY.map((item, idx) => {
                  const isActive = activeStoryIdx === idx;
                  return (
                    <button
                      key={item.id}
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
                key={activeStory.id} 
                className="animate-in fade-in duration-500 ease-out space-y-6"
              >
                <h3 className="text-2xl sm:text-3xl lg:text-[32px] font-bold text-slate-950 tracking-tight leading-[1.2]">
                  {activeStory.heading}
                </h3>
                
                <p className="text-slate-600 text-base sm:text-lg leading-relaxed font-normal">
                  {activeStory.description}
                </p>

                {/* Key Benefits List */}
                <div className="space-y-3 pt-4 border-t border-slate-100">
                  {activeStory.benefits.map((b, bIdx) => (
                    <div key={bIdx} className="flex items-center gap-3 text-sm sm:text-base text-slate-800 font-medium">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                      <span>{b}</span>
                    </div>
                  ))}
                </div>

                {/* CTA Button */}
                <div className="pt-2">
                  <AnimatedButton href={activeStory.ctaHref} size="md" showArrow={true}>
                    {activeStory.ctaText}
                  </AnimatedButton>
                </div>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* The Emperor Advantage Section: Single Screen Fit with Scrollable Right Side Box */}
      <section 
        ref={advantageSectionRef}
        className="relative h-screen max-h-screen py-4 lg:py-6 px-4 sm:px-6 lg:px-12 bg-[#06070a] text-white border-t border-white/10 overflow-hidden flex items-center justify-center"
      >
        {/* Ambient Space 3D Video Loop Running in Section Background - Bright & Clearly Visible */}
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
          {/* Subtle Top & Bottom Gradient to blend seamlessly with adjacent sections */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#06070a]/80 via-transparent to-[#06070a]/85 pointer-events-none" />
          <div className="absolute inset-0 bg-black/20 pointer-events-none" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 xl:gap-12 items-center">
            
            {/* Left Column (Fits cleanly on screen with Glassmorphism - No Cutting) */}
            <div 
              ref={advantageLeftRef} 
              className="lg:col-span-6 space-y-3 lg:space-y-4 backdrop-blur-2xl bg-[#090d16]/40 border border-white/20 rounded-3xl p-5 sm:p-6 lg:p-7 shadow-[0_25px_60px_rgba(0,0,0,0.6),0_0_35px_rgba(255,255,255,0.05)]"
            >
              {/* Monospace Eyebrow */}
              <div className="text-xs font-mono tracking-widest text-[#C8CDD4] uppercase">
                The Emperor Advantage
              </div>

              {/* Editorial Heading */}
              <h2 className="text-2xl sm:text-3xl lg:text-[30px] xl:text-[34px] font-extrabold tracking-tight leading-[1.14]">
                <span className="text-white">
                  What makes us the best
                </span>
                <br />
                <span className="bg-gradient-to-b from-white via-[#C8CDD4] to-[#7E8896] bg-clip-text text-transparent">
                  custom software development company?
                </span>
              </h2>

              {/* Narrative Paragraph */}
              <p className="text-slate-300 text-xs sm:text-sm leading-relaxed font-normal">
                At Emperor Smart Solutions, we believe in pushing boundaries. Our proactive consulting abilities make us a sought-after custom software development company while following an analytics-driven process improves our development speed, quality, and productivity.
              </p>

              {/* Preserved Developer MacBook Coding Photo with Frosted Glassmorphism Frame */}
              <div className="pt-1">
                <div className="relative rounded-2xl overflow-hidden border border-white/20 shadow-xl max-h-[140px] lg:max-h-[150px] aspect-[21/9] group backdrop-blur-md bg-white/[0.04]">
                  <img
                    src="/images/software-story-developer.jpg"
                    alt="Custom Software Development Engineering"
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 opacity-95"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />
                  <div className="absolute inset-0 border border-white/10 rounded-2xl pointer-events-none" />
                </div>
              </div>
            </div>

            {/* Right Column: Cards Track that Glides Upward On Main Page Scroll (Fits in Viewport) */}
            <div className="lg:col-span-6 relative overflow-hidden h-[440px] lg:h-[480px] rounded-3xl">
              {/* Fade Mask at top and bottom */}
              <div 
                className="absolute inset-0 pointer-events-none z-10" 
                style={{
                  background: 'linear-gradient(to bottom, #06070a 0%, transparent 10%, transparent 90%, #06070a 100%)'
                }}
              />

              {/* The Inner Cards Track translated by GSAP on main page scroll */}
              <div 
                ref={advantageCardsListRef} 
                className="space-y-3.5 pt-2 pb-6 will-change-transform"
              >
                {EMPEROR_ADVANTAGES.map((adv, idx) => {
                  const IconComp = adv.icon;
                  return (
                    <div 
                      key={idx} 
                      className="p-4 sm:p-5 rounded-2xl backdrop-blur-2xl bg-[#090d16]/50 border border-white/15 hover:border-[#3b82f6]/60 hover:bg-[#0c1220]/70 flex items-start gap-4 transition-all duration-300 shadow-xl group hover:translate-x-1.5 cursor-default"
                    >
                      {/* Colorful Glowing Outline Icon Pill */}
                      <div 
                        className={`w-11 h-11 rounded-xl bg-gradient-to-br ${adv.pillBg} border ${adv.pillBorder} flex items-center justify-center shrink-0 shadow-lg transition-transform duration-300 group-hover:scale-110`}
                        style={{ boxShadow: `0 0 20px ${adv.glowColor}` }}
                      >
                        <IconComp className={`w-5 h-5 ${adv.iconColor} stroke-[2.2] drop-shadow-[0_0_8px_currentColor]`} />
                      </div>

                      {/* Content */}
                      <div className="space-y-1 pt-0.5">
                        <h3 className="text-lg sm:text-xl font-bold text-white transition-colors tracking-tight">
                          {adv.title}
                        </h3>
                        <p className="text-slate-300 text-xs sm:text-sm leading-relaxed font-normal">
                          {adv.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Our Process Section: Expanding Horizontal Accordion Deck */}
      <section className="py-24 sm:py-32 px-4 sm:px-6 lg:px-12 bg-[#06070a] text-white border-t border-white/10">
        <div className="max-w-7xl mx-auto">
          
          {/* Header matching Screenshot 1 with Emperor Brand Colors */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-baseline mb-14 sm:mb-16">
            <div className="lg:col-span-3">
              <span className="font-mono text-sm tracking-widest text-[#C8CDD4] uppercase">
                Our Process
              </span>
            </div>
            <div className="lg:col-span-9">
              <h2 className="text-3xl sm:text-4xl lg:text-[42px] xl:text-[44px] font-extrabold tracking-tight leading-[1.16] max-w-5xl">
                <span className="text-white block">
                  A closer look at our custom software
                </span>
                <span className="bg-gradient-to-b from-white via-[#C8CDD4] to-[#7E8896] bg-clip-text text-transparent block">
                  development methods and practices
                </span>
              </h2>
            </div>
          </div>

          {/* Interactive Expanding 6-Column Accordion Deck (Equal width by default, expands on hover) */}
          <div 
            onMouseLeave={() => setActiveProcessStep(null)}
            className="hidden lg:flex rounded-3xl overflow-hidden border border-white/30 bg-[#090d14] h-[480px] transition-all duration-500 shadow-[0_20px_60px_rgba(0,0,0,0.8),0_0_35px_rgba(200,205,212,0.1)]"
          >
            {PROCESS_STEPS.map((step, idx) => {
              const isActive = activeProcessStep === idx;
              const StepIcon = step.icon;

              return (
                <div
                  key={step.step}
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
                        src={step.image}
                        alt={step.title}
                        className="w-full h-full object-cover object-center scale-105"
                      />
                      <div className={`absolute inset-0 bg-gradient-to-br ${step.overlayGradient} backdrop-blur-[2px]`} />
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
            {PROCESS_STEPS.map((step) => {
              const StepIcon = step.icon;
              return (
                <div key={step.step} className="p-6 rounded-2xl bg-[#090d14] border border-white/10 space-y-4">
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

          {/* Footer Subtext matching Screenshot 2 */}
          <div className="mt-8 text-xs sm:text-sm text-slate-400 font-mono tracking-wide">
            ** We usually tailor our process based on the project requirements and business goals.
          </div>

        </div>
      </section>

      {/* Best Practices Interactive Showcase: Image + Stepper + Emperor Logo - Full Screen Fit */}
      <section 
        ref={bestPracticesRef} 
        className="relative h-screen max-h-screen py-3 sm:py-4 px-4 sm:px-6 lg:px-12 bg-[#06070a] text-white border-t border-white/10 overflow-hidden flex flex-col justify-center"
      >
        <div className="max-w-7xl mx-auto w-full">
          
          {/* Header matching Screenshot 1 with Emperor Signature SS4 Typography & Scroll Reveal */}
          <div className="practices-header grid grid-cols-1 lg:grid-cols-12 gap-3 lg:gap-6 items-baseline mb-3 sm:mb-4">
            <div className="lg:col-span-2">
              <span className="font-mono text-xs sm:text-sm tracking-widest text-[#C8CDD4] uppercase">
                Best Practices
              </span>
            </div>
            <div className="lg:col-span-10">
              <h2 className="text-xl sm:text-2xl lg:text-[26px] xl:text-[28px] font-extrabold tracking-tight leading-[1.2]">
                <span className="text-white block sm:whitespace-nowrap">
                  What makes Emperor Smart Solutions a premier
                </span>
                <span className="bg-gradient-to-b from-white via-[#C8CDD4] to-[#7E8896] bg-clip-text text-transparent block">
                  custom software development company?
                </span>
              </h2>
            </div>
          </div>

          {/* Interactive Split Showcase Card with Center Emperor Logo */}
          <div 
            ref={practicesCardRef}
            className="relative rounded-3xl overflow-hidden border border-white/20 bg-[#090d16] shadow-[0_25px_60px_rgba(0,0,0,0.8),0_0_35px_rgba(200,205,212,0.08)] h-[calc(100vh-110px)] max-h-[520px] lg:max-h-[550px] min-h-0"
          >
            
            {/* Center Floating Emperor Logo Badge matching Screenshot */}
            <div className="hidden lg:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-18 h-18 lg:w-20 lg:h-20 rounded-full bg-[#070a10] border-2 border-white/35 shadow-[0_0_45px_rgba(0,0,0,0.95),0_0_30px_rgba(200,205,212,0.3)] items-center justify-center z-30 pointer-events-none group">
              <img 
                src="/logo/e-logoicon.webp" 
                alt="Emperor Smart Solutions Logo" 
                className="w-10 h-10 lg:w-11 lg:h-11 object-contain drop-shadow-[0_0_12px_rgba(255,255,255,0.5)]" 
              />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 h-full">
              
              {/* Left Column: Changing Photo with Smooth Cross-Fade */}
              <div className="lg:col-span-6 relative overflow-hidden bg-black h-full min-h-[220px]">
                {BEST_PRACTICES_DATA.map((item, idx) => (
                  <div
                    key={item.id}
                    className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
                      activePracticeIdx === idx ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
                    }`}
                  >
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover object-center scale-105"
                    />
                    {/* Deep Obsidian Gradients for Smooth Emperor Aesthetic */}
                    <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-transparent to-[#090d16]/75" />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#090d16] via-transparent to-transparent lg:hidden" />
                  </div>
                ))}
              </div>

              {/* Right Column: Interactive Vertical Stepper with Smooth Transitions */}
              <div className="lg:col-span-6 relative p-5 sm:p-7 lg:p-9 flex flex-col justify-center h-full bg-gradient-to-br from-[#0c1322] via-[#090d16] to-[#06080e] overflow-hidden">
                
                <div className="relative">
                  {/* Continuous Vertical Connecting Line - Perfect Center Axis */}
                  <div className="absolute left-3.5 -translate-x-1/2 top-3 bottom-3 w-[2px] bg-white/20" />

                  {/* Stepper Items: Stable, non-jumping spacing with smooth accordion reveal */}
                  <div className="space-y-2.5 sm:space-y-3">
                    {BEST_PRACTICES_DATA.map((item, idx) => {
                      const isActive = activePracticeIdx === idx;
                      return (
                        <div
                          key={item.id}
                          onClick={() => setActivePracticeIdx(idx)}
                          className="group relative pl-10 sm:pl-11 cursor-pointer select-none transition-all duration-300"
                        >
                          {/* Timeline Dot - Perfectly Centered on the Line (Emperor Royal Navy Blue) */}
                          <div 
                            className={`absolute left-3.5 -translate-x-1/2 top-1.5 transition-all duration-300 flex items-center justify-center ${
                              isActive 
                                ? 'w-4 h-4 rounded-full bg-[#3b82f6] ring-4 ring-[#3b82f6]/40 shadow-[0_0_20px_rgba(59,130,246,0.95)]' 
                                : 'w-2.5 h-2.5 rounded-full bg-white/40 group-hover:bg-white group-hover:scale-125'
                            }`}
                          >
                            {isActive && <div className="w-1.5 h-1.5 rounded-full bg-white shadow-sm" />}
                          </div>

                          {/* Content with Big, Bold Typography */}
                          <div>
                            <h3 className={`font-extrabold transition-colors duration-300 tracking-tight leading-snug ${
                              isActive 
                                ? 'text-xl sm:text-2xl lg:text-[28px] text-white' 
                                : 'text-base sm:text-lg lg:text-[20px] text-slate-400 group-hover:text-white'
                            }`}>
                              {item.title}
                            </h3>

                            {/* Butter-Smooth Accordion Expansion (No Layout Jump) */}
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

      {/* Engagement Models Section: Rotating Carousel in Loop with 5 Cards */}
      <section className="py-24 sm:py-32 px-4 sm:px-6 lg:px-12 bg-[#06070a] text-white border-t border-white/10 overflow-hidden">
        <div className="max-w-7xl mx-auto">
          
          {/* Header matching Screenshot 3 with Emperor Signature SS4 Typography */}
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

          {/* Carousel Viewport with Infinite Seamless 1-Second Forward Loop */}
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
                const Icon = model.icon;
                return (
                  <div
                    key={`${model.id}-${idx}`}
                    className="w-[86vw] sm:w-[390px] shrink-0 rounded-3xl bg-white text-slate-900 p-8 sm:p-9 shadow-[0_20px_50px_rgba(0,0,0,0.5)] border border-slate-100 flex flex-col justify-between min-h-[400px] group transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_25px_60px_rgba(59,130,246,0.25)]"
                  >
                    <div>
                      {/* Top Row: Icon on left, Title on right side by side matching screenshot */}
                      <div className="flex items-center gap-5 sm:gap-6 mb-6">
                        <div className="w-16 h-16 sm:w-18 sm:h-18 rounded-full bg-gradient-to-br from-[#a78bfa] via-[#818cf8] to-[#38bdf8] flex items-center justify-center text-white shrink-0 shadow-md group-hover:scale-105 transition-transform duration-300">
                          <Icon className="w-8 h-8 text-white stroke-[2.2]" />
                        </div>
                        <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight leading-snug">
                          {model.title}
                        </h3>
                      </div>

                      {/* Horizontal subtle divider line matching screenshot */}
                      <div className="border-b border-slate-100 mb-6" />

                      {/* Description Paragraph matching screenshot */}
                      <p className="text-slate-600 text-[15px] sm:text-base leading-relaxed font-normal mb-6">
                        {model.description}
                      </p>
                    </div>

                    {/* Bottom Action: Underlined Learn More link matching screenshot */}
                    <div className="pt-2">
                      <Link 
                        href={model.href}
                        className="inline-block text-[#8b5cf6] hover:text-[#7c3aed] text-base font-bold underline underline-offset-4 decoration-2 transition-colors cursor-pointer"
                      >
                        {model.linkText}
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Carousel Navigation matching Screenshot 1 */}
          <div className="flex items-center justify-center gap-6 mt-12 sm:mt-16">
            {/* Prev Button */}
            <button 
              type="button"
              onClick={prevModel}
              className="w-12 h-12 rounded-full border border-white/20 hover:border-white hover:bg-white/10 flex items-center justify-center text-white transition-all cursor-pointer shadow-lg active:scale-95"
              aria-label="Previous Engagement Model"
            >
              <ArrowRight className="w-5 h-5 rotate-180" />
            </button>

            {/* Slider Progress Bar Track matching Screenshot 1 */}
            <div className="w-56 sm:w-80 h-[3px] bg-white/20 rounded-full overflow-hidden relative">
              <div 
                className="h-full bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500 rounded-full transition-all duration-500"
                style={{
                  width: `${100 / ENGAGEMENT_MODELS.length}%`,
                  transform: `translateX(${activeProgressIdx * 100}%)`,
                }}
              />
            </div>

            {/* Next Button */}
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

      {/* FAQs Section: Dark Obsidian Enterprise Theme with Ambient Video Loop & Pinned Progressive Scroll */}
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
                <span>Software Engineering </span>
                <span className="bg-gradient-to-b from-white via-[#C8CDD4] to-[#7E8896] bg-clip-text text-transparent">
                  FAQs
                </span>
              </h2>
            </div>

            {/* Stepper Navigation & Window Counter */}
            <div className="flex items-center gap-3 shrink-0">
              <span className="text-xs font-mono text-slate-300 bg-white/10 border border-white/20 px-3.5 py-1.5 rounded-full backdrop-blur-md">
                Questions {faqWindowStart + 1}–{Math.min(faqWindowStart + 4, FAQS.length)} of {FAQS.length}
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
            {FAQS.map((faq, idx) => {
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

      <ContactSection />
      <Footer />
    </div>
  );
}
