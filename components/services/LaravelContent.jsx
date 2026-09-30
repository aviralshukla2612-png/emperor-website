'use client';

import { useState } from 'react';
import Link from 'next/link';
import { 
  Code2, 
  Layers, 
  Server, 
  Workflow, 
  Sparkles, 
  CheckCircle2, 
  Plus, 
  Minus, 
  ArrowRight,
  ShieldCheck,
  Zap,
  RefreshCw,
  ShoppingBag,
  Cpu,
  Boxes,
  Database
} from 'lucide-react';
import Navbar from '../Navbar';
import Footer from '../Footer';
import ContactSection from '../ContactSection';
import AnimatedButton from '../ui/AnimatedButton';
import { LaravelLogo } from '../ui/TechLogos';

const SERVICES = [
  {
    icon: Code2,
    title: 'Customized Laravel Web Apps',
    subtitle: 'Bespoke Enterprise Systems',
    description: 'Optimize backend infrastructure, integrate modern starter kits, and build AI-powered capabilities such as intelligent semantic search, recommendation engines, and personalized dashboards.'
  },
  {
    icon: RefreshCw,
    title: 'Laravel Migration & Upgrade Services',
    subtitle: 'Seamless System Porting',
    description: 'Transition legacy PHP codebases to modern Laravel interfaces seamlessly with minimal breaking changes, zero data loss, and complete process preservation.'
  },
  {
    icon: Server,
    title: 'Laravel API Development & Microservices',
    subtitle: 'High-Speed gRPC & REST Gateways',
    description: 'Effortlessly connect with 3rd-party SaaS systems, AI models, and ML pipelines through high-throughput RESTful and GraphQL APIs.'
  },
  {
    icon: ShoppingBag,
    title: 'Laravel E-commerce Development',
    subtitle: 'High-Conversion Marketplace Platforms',
    description: 'Deliver visually stunning multi-vendor store interfaces, Stripe/PayPal payment integrations, AI recommendation engines, and sub-second checkout speeds.'
  },
  {
    icon: ShieldCheck,
    title: 'Laravel Automated QA & Testing',
    subtitle: 'Test-Driven Development (TDD)',
    description: 'Ensure maximum application reliability with PHPUnit automated testing, Dusk browser automation, and continuous integration security scans.'
  },
  {
    icon: Zap,
    title: '24/7 Laravel App Maintenance & SLA',
    subtitle: 'Continuous Optimization & Support',
    description: 'Round-the-clock technical support, security vulnerability patching, framework version updates, and database query optimization.'
  }
];

const COMBINATIONS = [
  {
    title: 'Laravel + Docker Containerization',
    description: 'Containerized development, staging, and production environments for smooth CI/CD pipelines, instant portability, and zero-downtime rollouts.',
    badge: 'DevOps & IaC'
  },
  {
    title: 'Laravel + React Interactivity',
    description: 'Combine Laravel’s rock-solid backend with React micro-frontends for dynamic real-time user experiences and low-latency API response speeds.',
    badge: 'Full-Stack SPA'
  },
  {
    title: 'Laravel + Neon Serverless Postgres',
    description: 'Scale databases effortlessly with serverless Postgres auto-scaling, branching, and cloud-native database flexibility while optimizing costs.',
    badge: 'Serverless Database'
  },
  {
    title: 'Laravel + Vue.js Reactivity',
    description: 'Lightweight Vue.js reactivity paired with Laravel APIs for ultra-fast single-page web applications (SPAs) with smooth browser rendering.',
    badge: 'Reactive Frontend'
  },
  {
    title: 'Laravel + Angular Enterprise Scale',
    description: 'Modular Angular frontend architecture with structured Laravel REST endpoints engineered for complex enterprise operations.',
    badge: 'Enterprise Architecture'
  },
  {
    title: 'Laravel + Microservices Decoupling',
    description: 'Deconstruct monolithic legacy applications into independent, resilient microservices for independent scaling and rapid deployment.',
    badge: 'Distributed Systems'
  }
];

const FAQS = [
  {
    question: 'Why choose Laravel for enterprise web application development?',
    answer: 'Laravel offers an elegant MVC architecture, built-in Eloquent ORM, secure authentication modules, automated database migrations, and a massive ecosystem of packages designed for fast, secure enterprise scalability.'
  },
  {
    question: 'Can you integrate AI and LLM models into existing Laravel apps?',
    answer: 'Yes! We integrate OpenAI, Claude, and RAG vector databases directly into Laravel backends to enable intelligent search, automated document processing, and predictive analytics.'
  },
  {
    question: 'How do you handle migration from legacy PHP to modern Laravel?',
    answer: 'We utilize strangler-fig migration runbooks, porting legacy database schemas and business logic incrementally into clean Laravel routes without interrupting live business operations.'
  },
  {
    question: 'Do you provide ongoing support and security updates for Laravel?',
    answer: 'Yes. We offer 24/7 SLA maintenance plans that include security patch monitoring, version upgrades, database indexing, and performance tuning.'
  }
];

export default function LaravelContent() {
  const [openFaq, setOpenFaq] = useState(0);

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
                <LaravelLogo className="w-5 h-5" />
                <span className="text-[11.5px] font-bold tracking-[0.22em] text-slate-200 uppercase">
                  LARAVEL DEVELOPMENT SERVICES
                </span>
              </div>

              <h1 className="text-4xl sm:text-6xl lg:text-[62px] font-extrabold tracking-tight text-white leading-[1.1]">
                <span>Scalable, AI-Ready </span>
                <span className="bg-gradient-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-transparent">
                  Laravel Web Applications
                </span>
              </h1>

              <p className="mt-6 text-lg sm:text-xl text-slate-300 leading-relaxed max-w-3xl font-normal">
                Combining the latest Laravel innovations with deep enterprise expertise, we deliver high-performance, secure web applications, AI-powered backends, and microservice architectures.
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-4 sm:gap-6">
                <AnimatedButton href="/contact" size="md" showArrow={true}>
                  Get A Quote for Laravel Project
                </AnimatedButton>
                <div className="flex items-center gap-2 text-sm text-slate-300 font-medium">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>Clean Code &amp; Test-Driven Architecture</span>
                </div>
              </div>
            </div>

            {/* Right Column: Prominent Big Standalone Colorful Laravel Logo */}
            <div className="lg:col-span-5 flex justify-center lg:justify-end items-center relative py-6">
              <div className="absolute w-72 h-72 sm:w-96 sm:h-96 rounded-full bg-gradient-to-tr from-rose-500/10 via-amber-500/5 to-transparent blur-3xl pointer-events-none select-none" />
              <div className="relative z-10 w-64 h-64 sm:w-80 sm:h-80 lg:w-[380px] lg:h-[380px] flex items-center justify-center p-2 drop-shadow-[0_25px_60px_rgba(255,45,32,0.25)] transform hover:scale-105 transition-transform duration-500">
                <LaravelLogo className="w-full h-full object-contain" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 sm:py-24 px-4 sm:px-6 lg:px-10 bg-[#f8fafc] border-t border-slate-200/80">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl mb-14">
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-950">
              <span>Leading-Edge </span>
              <span className="bg-gradient-to-r from-slate-950 via-slate-700 to-slate-400 bg-clip-text text-transparent">
                Laravel Development Capabilities
              </span>
            </h2>
            <p className="mt-4 text-base sm:text-lg text-slate-600 font-normal">
              From custom SaaS platforms to seamless API integrations, our Laravel engineers build robust web applications tailored to your business roadmap.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES.map((service, idx) => {
              const IconComp = service.icon;
              return (
                <div 
                  key={idx}
                  className="group p-8 rounded-3xl bg-white border border-slate-200/90 shadow-[0_4px_20px_rgba(0,0,0,0.03)] hover:shadow-[0_16px_36px_-10px_rgba(0,0,0,0.08)] hover:border-slate-300 transition-all duration-300"
                >
                  <div className="w-12 h-12 rounded-2xl bg-slate-900 text-white flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                    <IconComp className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-950 mb-1 tracking-tight">
                    {service.title}
                  </h3>
                  <span className="inline-block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">
                    {service.subtitle}
                  </span>
                  <p className="text-sm text-slate-600 leading-relaxed font-normal">
                    {service.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Tech Combinations (Dark Section) */}
      <section className="py-20 sm:py-28 px-4 sm:px-6 lg:px-10 bg-[#090d14] text-white border-t border-white/10">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl mb-16">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-slate-200 text-xs font-bold uppercase tracking-wider mb-4">
              <Sparkles className="w-3.5 h-3.5" />
              <span>FULL-STACK LARAVEL COMBINATIONS</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-tight">
              Powerful Technology Pairings with Laravel
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {COMBINATIONS.map((combo, idx) => (
              <div 
                key={idx}
                className="p-8 rounded-[26px] bg-[#0d121d] border border-white/15 hover:border-white/30 transition-all duration-300 group"
              >
                <span className="inline-block text-[11px] font-bold uppercase tracking-wider text-slate-400 bg-white/5 border border-white/10 px-2.5 py-1 rounded-md mb-4">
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

      {/* FAQs */}
      <section className="py-20 sm:py-28 px-4 sm:px-6 lg:px-10 bg-[#f8fafc] border-t border-slate-200">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-5xl font-extrabold text-slate-950 tracking-tight">
              Laravel Development FAQs
            </h2>
          </div>

          <div className="space-y-4">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div 
                  key={idx}
                  className={`rounded-2xl border transition-all duration-200 overflow-hidden ${
                    isOpen ? 'bg-white border-slate-300 shadow-md' : 'bg-white/80 border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full p-6 text-left flex items-center justify-between gap-4 font-bold text-slate-950 text-base sm:text-lg cursor-pointer"
                  >
                    <span>{faq.question}</span>
                    <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center shrink-0 text-slate-700">
                      {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                    </div>
                  </button>

                  {isOpen && (
                    <div className="px-6 pb-6 text-slate-600 text-sm sm:text-base leading-relaxed font-normal border-t border-slate-100 pt-4">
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
