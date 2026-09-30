'use client';

import { useState } from 'react';
import Link from 'next/link';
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
  Settings
} from 'lucide-react';
import Navbar from '../Navbar';
import Footer from '../Footer';
import ContactSection from '../ContactSection';
import AnimatedButton from '../ui/AnimatedButton';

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
  }
];

export default function CustomSoftwareContent() {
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
          <div className="max-w-4xl">
            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/10 border border-white/20 backdrop-blur-md mb-6">
              <Sparkles className="w-3.5 h-3.5 text-slate-200 animate-pulse" />
              <span className="text-[11.5px] font-bold tracking-[0.22em] text-slate-200 uppercase">
                CUSTOM SOFTWARE ENGINEERING
              </span>
            </div>

            <h1 className="text-4xl sm:text-6xl lg:text-[62px] font-extrabold tracking-tight text-white leading-[1.1]">
              <span>Enterprise Software &amp; </span>
              <span className="bg-gradient-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-transparent">
                Scalable SaaS Architecture
              </span>
            </h1>

            <p className="mt-6 text-lg sm:text-xl text-slate-300 leading-relaxed max-w-3xl font-normal">
              At Emperor Smart Solutions, we engineer high-performance web platforms, cross-platform mobile apps, distributed microservices, and legacy modernization solutions engineered to scale seamlessly with your business.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4 sm:gap-6">
              <AnimatedButton href="/contact" size="md" showArrow={true}>
                Discuss Your Software Project
              </AnimatedButton>
              <div className="flex items-center gap-2 text-sm text-slate-300 font-medium">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>99.99% Guaranteed SLA Uptime Architecture</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pillars Section */}
      <section className="py-16 sm:py-24 px-4 sm:px-6 lg:px-10 bg-[#f8fafc] border-t border-slate-200/80">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl mb-14">
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-950">
              <span>Bespoke Solutions Built for </span>
              <span className="bg-gradient-to-r from-slate-950 via-slate-700 to-slate-400 bg-clip-text text-transparent">
                Extreme Scale &amp; Performance
              </span>
            </h2>
            <p className="mt-4 text-base sm:text-lg text-slate-600 font-normal">
              We combine modern frontend frameworks, high-throughput backends, cloud-native containerization, and rigorous QA engineering to solve complex software challenges.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {PILLARS.map((pillar, idx) => {
              const IconComp = pillar.icon;
              return (
                <div 
                  key={idx}
                  className="group p-8 rounded-3xl bg-white border border-slate-200/90 shadow-[0_4px_20px_rgba(0,0,0,0.03)] hover:shadow-[0_16px_36px_-10px_rgba(0,0,0,0.08)] hover:border-slate-300 transition-all duration-300"
                >
                  <div className="w-12 h-12 rounded-2xl bg-slate-900 text-white flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                    <IconComp className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-950 mb-1 tracking-tight">
                    {pillar.title}
                  </h3>
                  <span className="inline-block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">
                    {pillar.subtitle}
                  </span>
                  <p className="text-sm text-slate-600 leading-relaxed font-normal">
                    {pillar.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Capabilities Section */}
      <section className="py-20 sm:py-28 px-4 sm:px-6 lg:px-10 bg-[#090d14] text-white border-t border-white/10">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl mb-16">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-slate-200 text-xs font-bold uppercase tracking-wider mb-4">
              <Sparkles className="w-3.5 h-3.5" />
              <span>CORE SOFTWARE CAPABILITIES</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-tight">
              Full-Stack Software Engineering Capabilities
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {CAPABILITIES.map((item) => {
              const IconComponent = item.icon;
              return (
                <div 
                  key={item.number}
                  className="p-8 rounded-[26px] bg-[#0d121d] border border-white/15 hover:border-white/30 transition-all duration-300 group"
                >
                  <div className="flex items-center justify-between mb-6">
                    <span className="font-mono text-3xl font-extrabold text-slate-500 group-hover:text-white transition-colors">
                      {item.number}
                    </span>
                    <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white">
                      <IconComponent className="w-5 h-5" />
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3 tracking-tight">
                    {item.title}
                  </h3>
                  <p className="text-sm text-slate-300 leading-relaxed font-normal">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* FAQs Section */}
      <section className="py-20 sm:py-28 px-4 sm:px-6 lg:px-10 bg-[#f8fafc] border-t border-slate-200">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-5xl font-extrabold text-slate-950 tracking-tight">
              Software Engineering FAQs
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
