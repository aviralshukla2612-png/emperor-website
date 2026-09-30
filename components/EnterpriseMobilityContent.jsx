'use client';

import { useState } from 'react';
import Link from 'next/link';
import { 
  ShieldCheck, 
  Smartphone, 
  UserCheck, 
  Lock, 
  Laptop, 
  Sparkles, 
  CheckCircle2, 
  Plus, 
  Minus, 
  ArrowRight,
  Layers,
  Settings,
  AppWindow,
  Users,
  MonitorCheck,
  Building,
  GraduationCap,
  HeartHandshake,
  Headphones,
  FileCheck
} from 'lucide-react';
import Navbar from './Navbar';
import Footer from './Footer';
import ContactSection from './ContactSection';
import AnimatedButton from './ui/AnimatedButton';

const PILLARS = [
  {
    icon: Smartphone,
    title: 'Personalized User Experiences',
    subtitle: 'Regardless of Device, Time, and Place',
    description: 'Integrate mobile devices seamlessly with your traditional office environment around fixed workstations. Build a modern digital workplace that enables on-demand access to enterprise capabilities anytime, anywhere.'
  },
  {
    icon: ShieldCheck,
    title: 'Identity-Driven Security',
    subtitle: 'Comprehensive Threat Defense',
    description: 'Protect enterprise assets against advanced cyber attacks with single sign-on (SSO) authentication spanning mobile endpoints, on-premise data centers, and multi-cloud architectures.'
  },
  {
    icon: UserCheck,
    title: 'End-User Accountability',
    subtitle: 'Audit Telemetry & Risk Prevention',
    description: 'Maintain strict operational governance. Track user activities, eliminate compliance mistakes, and ensure employees adhere to enterprise security policies across distributed workforces.'
  },
  {
    icon: Lock,
    title: 'Data Loss Prevention (DLP)',
    subtitle: 'Zero Data Leakage Assurance',
    description: 'Ensure critical corporate data and customer records never leak outside your protected corporate network—whether by accidental mishandling or malicious intent.'
  },
  {
    icon: Laptop,
    title: 'BYOD Friendly Architecture',
    subtitle: 'Bring Your Own Device Ecosystem',
    description: 'Encourage employees to utilize personal smartphones, tablets, and laptops securely while maximizing productivity, satisfaction, and operational flexibility.'
  }
];

const CAPABILITIES = [
  {
    number: '01',
    title: 'Assets Management',
    description: 'Single-pane-of-glass visibility for all corporate-owned and BYOD mobile assets, tracking hardware health, specs, and status from a unified dashboard.',
    icon: Layers
  },
  {
    number: '02',
    title: 'Mobile Group Policies',
    description: 'Enforce remote password complexity rules, automated data backup/restore routines, Exchange ActiveSync, VPN access, and Wi-Fi security configurations.',
    icon: Settings
  },
  {
    number: '03',
    title: 'Mobile Application Management (MAM)',
    description: 'Define mandatory software applications, deploy enterprise app stores, containerize sensitive data, and blacklist unauthorized third-party apps.',
    icon: AppWindow
  },
  {
    number: '04',
    title: 'Mobile Groups Creation',
    description: 'Group mobile endpoints based on organizational hierarchies, department roles, or geographic regions for streamlined policy pushes.',
    icon: Users
  },
  {
    number: '05',
    title: 'Remote Device Control & Access',
    description: 'Enable IT administrators to remotely diagnose, troubleshoot, and control enterprise mobile devices to eliminate employee downtime.',
    icon: MonitorCheck
  },
  {
    number: '06',
    title: 'Identity & Remote Data Protection',
    description: 'Geolocate endpoints on live maps, lock compromised hardware remotely, trigger alarm sirens, and execute instant remote device wipes.',
    icon: ShieldCheck
  }
];

const INDUSTRIES = [
  {
    icon: Building,
    title: 'Business Process Outsourcing (BPO)',
    description: 'Track and optimize outsourced operational parameters with real-time mobile reporting and secure workforce telemetry.'
  },
  {
    icon: Users,
    title: 'Human Resource Management (HRM)',
    description: 'Simplify device onboarding under BYOD policies, enforce data privacy compliance, and streamline distributed employee management.'
  },
  {
    icon: FileCheck,
    title: 'Audit & Compliance Agencies',
    description: 'Equip remote auditors with encrypted mobile tools that uphold strict regulatory standards and secure field data capture.'
  },
  {
    icon: GraduationCap,
    title: 'Educational Institutes',
    description: 'Deploy managed tablet/laptop ecosystems for campus learning within strict administrative and content control frameworks.'
  },
  {
    icon: HeartHandshake,
    title: 'Non-Governmental Organizations (NGOs)',
    description: 'Empower field workers operating in remote regions with centralized mobile management, offline syncing, and emergency alerts.'
  },
  {
    icon: Headphones,
    title: 'Helpdesks & Field Service Centers',
    description: 'Accelerate technician dispatching, ticket updates, and client sign-offs with real-time mobile field service management.'
  }
];

const FAQS = [
  {
    question: 'What is enterprise mobility?',
    answer: 'Enterprise mobility refers to enabling employees to access business systems, data, and tools securely through mobile devices like smartphones, tablets, and laptops. It allows teams to work from anywhere while remaining connected to core enterprise operations.'
  },
  {
    question: 'What are the key benefits of enterprise mobility solutions?',
    answer: 'Enterprise mobility dramatically improves workforce productivity, enables real-time data access, enhances cross-departmental collaboration, reduces operational bottlenecks, and accelerates customer response times.'
  },
  {
    question: 'What types of enterprise mobility solutions can Emperor Smart Solutions build?',
    answer: 'We build custom employee portals, field service management apps, mobile CRMs, mobile BI dashboards, secure internal communication tools, and containerized BYOD applications tailored to your business.'
  },
  {
    question: 'How does enterprise mobility improve workforce productivity?',
    answer: 'By giving employees instant access to cloud data and workflow tools on their mobile devices, enterprise mobility eliminates location delays, manual paperwork, and desk-bound dependencies.'
  },
  {
    question: 'Is enterprise mobility secure for corporate data?',
    answer: 'Yes. When implemented with robust mobile device management (MDM), zero-trust access, end-to-end encryption, and remote wipe capabilities, mobile endpoints remain completely secure against cyber threats.'
  },
  {
    question: 'Can enterprise mobility integrate with existing enterprise systems?',
    answer: 'Absolutely. Our mobility solutions integrate seamlessly with existing ERPs (SAP, Odoo), CRMs (Salesforce), cloud databases (AWS, Azure), and custom legacy backends via secure REST/gRPC APIs.'
  },
  {
    question: 'Which industries benefit the most from enterprise mobility?',
    answer: 'Industries with field operations or distributed teams—such as logistics, healthcare, retail, field services, BPO, NGOs, and finance—experience massive efficiency gains from mobility.'
  },
  {
    question: 'How do you approach building an enterprise mobility solution?',
    answer: 'We analyze your operational workflows, design intuitive mobile interfaces, implement strict security guardrails, integrate back-end systems, and provide end-to-end testing and deployment.'
  },
  {
    question: 'What challenges should I consider before adopting enterprise mobility?',
    answer: 'Key considerations include multi-device OS compatibility, BYOD data privacy, mobile security compliance, and legacy system integration—all of which our architects handle proactively.'
  },
  {
    question: 'Why choose Emperor Smart Solutions for enterprise mobility services?',
    answer: 'Emperor Smart Solutions builds connected mobility ecosystems rather than simple standalone apps. We combine cloud infrastructure, mobile security, AI automation, and scalable architectures engineered for enterprise growth.'
  }
];

export default function EnterpriseMobilityContent() {
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <div className="min-h-screen bg-[#ffffff] text-slate-900 selection:bg-slate-900 selection:text-white">
      <Navbar />

      {/* ===================================================
          HERO SECTION (Dark Obsidian & Silver Metallic Theme)
         =================================================== */}
      <section className="relative pt-32 pb-20 sm:pt-40 sm:pb-28 px-4 sm:px-6 lg:px-10 bg-[#090d14] text-white overflow-hidden">
        {/* Ambient Lighting */}
        <div className="absolute inset-0 pointer-events-none select-none" aria-hidden="true">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[400px] bg-gradient-to-b from-white/10 via-slate-400/5 to-transparent blur-3xl" />
          <div className="absolute inset-0 opacity-[0.04]" style={{ backgroundImage: `radial-gradient(rgba(255, 255, 255, 0.7) 1px, transparent 1px)`, backgroundSize: '28px 28px' }} />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto">
          <div className="max-w-4xl">
            {/* Eyebrow Badge */}
            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/10 border border-white/20 backdrop-blur-md mb-6">
              <Sparkles className="w-3.5 h-3.5 text-slate-200 animate-pulse" />
              <span className="text-[11.5px] font-bold tracking-[0.22em] text-slate-200 uppercase">
                ENTERPRISE MOBILITY SOLUTIONS
              </span>
            </div>

            {/* Title */}
            <h1 className="text-4xl sm:text-6xl lg:text-[62px] font-extrabold tracking-tight text-white leading-[1.1]">
              <span>Secure Workforce Apps &amp; </span>
              <span className="bg-gradient-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-transparent">
                Connected Mobile Ecosystems
              </span>
            </h1>

            {/* Description */}
            <p className="mt-6 text-lg sm:text-xl text-slate-300 leading-relaxed max-w-3xl font-normal">
              Grow your business with our expertise in Cloud, data analytics, mobility solutions, AI, and ML to drive cost efficiency, operational excellence, and customer satisfaction as a total enterprise reinvention.
            </p>

            {/* CTA & Sub-bullet Tags */}
            <div className="mt-9 flex flex-wrap items-center gap-4 sm:gap-6">
              <AnimatedButton href="/contact" size="md" showArrow={true}>
                Discuss Your Mobility Project
              </AnimatedButton>
              <div className="flex items-center gap-2 text-sm text-slate-300 font-medium">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>Zero-Trust Endpoint Security</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================
          5 PILLARS OF MOBILITY (Light Theme Cards)
         =================================================== */}
      <section className="py-16 sm:py-24 px-4 sm:px-6 lg:px-10 bg-[#f8fafc] border-t border-slate-200/80">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl mb-14">
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-950">
              <span>Personalized User Experiences </span>
              <span className="bg-gradient-to-r from-slate-950 via-slate-700 to-slate-400 bg-clip-text text-transparent">
                Regardless of Device &amp; Place
              </span>
            </h2>
            <p className="mt-4 text-base sm:text-lg text-slate-600 font-normal">
              Enterprise Mobility solutions by Emperor Smart Solutions integrate smartphones with your traditional office environment around fixed workstations, creating an agile, on-demand workforce.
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

      {/* ===================================================
          BUILD A MODERN DIGITAL WORKPLACE (01 to 06 Dark Section)
         =================================================== */}
      <section className="py-20 sm:py-28 px-4 sm:px-6 lg:px-10 bg-[#090d14] text-white border-t border-white/10 overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl mb-16">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-slate-200 text-xs font-bold uppercase tracking-wider mb-4">
              <Sparkles className="w-3.5 h-3.5" />
              <span>ENTERPRISE MOBILITY CAPABILITIES</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-tight">
              Build a Modern Digital Workplace with Our Mobility Solutions
            </h2>
            <p className="mt-4 text-slate-300 text-base sm:text-lg">
              Increase employee productivity, empower mobile workers to collaborate in real time, reduce IT overhead, and deliver secure endpoint governance.
            </p>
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

      {/* ===================================================
          INDUSTRIES WE SERVE (Light Cards Grid)
         =================================================== */}
      <section className="py-20 sm:py-28 px-4 sm:px-6 lg:px-10 bg-white border-t border-slate-100">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl mb-16">
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-950">
              <span>Mobility Solutions Tailored for </span>
              <span className="bg-gradient-to-r from-slate-950 via-slate-700 to-slate-400 bg-clip-text text-transparent">
                Diverse Industries
              </span>
            </h2>
            <p className="mt-4 text-slate-600 text-base sm:text-lg">
              From global BPO centers to field logistics, our mobility architectures adapt to complex regulatory and operational workflows.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {INDUSTRIES.map((ind, idx) => {
              const IndIcon = ind.icon;
              return (
                <div 
                  key={idx}
                  className="p-7 rounded-2xl bg-slate-50 border border-slate-200/80 hover:bg-white hover:shadow-xl hover:border-slate-300 transition-all duration-300"
                >
                  <div className="w-10 h-10 rounded-xl bg-slate-900 text-white flex items-center justify-center mb-5">
                    <IndIcon className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-950 mb-2">
                    {ind.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed font-normal">
                    {ind.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ===================================================
          FREQUENTLY ASKED QUESTIONS (Accordion)
         =================================================== */}
      <section className="py-20 sm:py-28 px-4 sm:px-6 lg:px-10 bg-[#f8fafc] border-t border-slate-200">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-200/80 text-slate-800 text-xs font-bold uppercase tracking-wider mb-4">
              <Sparkles className="w-3.5 h-3.5" />
              <span>FREQUENTLY ASKED QUESTIONS</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-slate-950 tracking-tight">
              Enterprise Mobility FAQs
            </h2>
            <p className="mt-3 text-slate-600 text-base">
              Got questions about securing your remote mobile workforce? We have answers.
            </p>
          </div>

          <div className="space-y-4">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div 
                  key={idx}
                  className={`rounded-2xl border transition-all duration-200 overflow-hidden ${
                    isOpen 
                      ? 'bg-white border-slate-300 shadow-md' 
                      : 'bg-white/80 border-slate-200 hover:border-slate-300'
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

      {/* ===================================================
          MASTER CTA SECTION
         =================================================== */}
      <section className="py-16 sm:py-24 px-4 sm:px-6 lg:px-10 bg-[#090d14] text-white border-t border-white/10 text-center relative overflow-hidden">
        <div className="relative z-10 max-w-3xl mx-auto">
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight mb-6">
            Ready to Mobilize &amp; Secure Your Enterprise Workforce?
          </h2>
          <p className="text-slate-300 text-base sm:text-lg mb-8 max-w-2xl mx-auto font-normal">
            Connect with Emperor Smart Solutions specialists to get a scoped estimate and custom mobile architecture plan within 48 hours.
          </p>
          <div className="flex justify-center">
            <AnimatedButton href="/contact" size="lg" showArrow={true}>
              Book a Mobility Consultation
            </AnimatedButton>
          </div>
        </div>
      </section>

      {/* Embedded Contact Form */}
      <ContactSection />

      <Footer />
    </div>
  );
}
