'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { 
  Sparkles, 
  Bot, 
  Cpu, 
  Database, 
  Zap, 
  ShieldCheck, 
  CheckCircle2, 
  Plus, 
  Minus, 
  Layers, 
  FileText, 
  BrainCircuit, 
  Binary,
  ArrowRight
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
    icon: Bot,
    title: 'Generative AI & LLM Fine-Tuning',
    subtitle: 'Custom Domain Models',
    description: 'Fine-tune open-source large language models (Llama 3, Mistral, Qwen) on proprietary enterprise data with strict safety guardrails and real-time streaming tokens.'
  },
  {
    icon: Database,
    title: 'RAG As A Service & Vector Search',
    subtitle: 'Hallucination-Free Enterprise Knowledge',
    description: 'Connect internal business documents, PDFs, and databases to LLMs via Qdrant vector databases and hybrid semantic search for accurate, verifiable AI answers.'
  },
  {
    icon: BrainCircuit,
    title: 'Autonomous AI Agents & Workflows',
    subtitle: 'Multi-Agent Swarm Orchestration',
    description: 'Deploy autonomous agents built with LangChain, LlamaIndex, and AutoGen that plan multi-step tasks, call software APIs, execute database transactions, and request human verification.'
  },
  {
    icon: Binary,
    title: 'Computer Vision & Document Intelligence',
    subtitle: 'OCR & Visual Analytics',
    description: 'Automate document parsing, invoice processing, identity verification, object detection, and visual inspection using custom PyTorch/TensorFlow deep learning models.'
  }
];

const CAPABILITIES = [
  {
    number: '01',
    title: 'Custom RAG Knowledge Bases',
    description: 'Automated document ingestion pipelines for PDFs, DOCX, and SQL stores with Qdrant vector indexing and semantic re-ranking.',
    icon: FileText
  },
  {
    number: '02',
    title: 'Autonomous Tool-Calling Agents',
    description: 'Multi-agent orchestration engines capable of querying live APIs, generating SQL reports, and performing background workflows.',
    icon: Bot
  },
  {
    number: '03',
    title: 'Local & On-Premise LLM Hosting',
    description: 'Deploy zero-data-leakage open-source LLMs inside your AWS/Azure VPC or private data center with vLLM/Ollama acceleration.',
    icon: Cpu
  },
  {
    number: '04',
    title: 'Prompt Security & Guardrails',
    description: 'Enforce real-time prompt injection filtering, PII redaction, output validation, and hallucination safeguards.',
    icon: ShieldCheck
  }
];

const FAQS = [
  {
    question: 'How does RAG (Retrieval-Augmented Generation) prevent LLM hallucinations?',
    answer: 'RAG anchors LLM responses strictly to your verified internal enterprise documents by retrieving exact context matches from vector databases before generating a response with citation links.'
  },
  {
    question: 'Can AI models be hosted inside our secure private cloud infrastructure?',
    answer: 'Yes. We deploy open-source models (such as Llama 3 and DeepSeek) directly within your isolated AWS/Azure VPC or on-premise hardware, guaranteeing 100% data privacy and compliance.'
  },
  {
    question: 'What is the difference between custom LLM fine-tuning and prompt engineering?',
    answer: 'Prompt engineering formats instructions for existing general models, while fine-tuning modifies the internal weights of an LLM on your domain dataset to master specialized jargon and formatting.'
  },
  {
    question: 'How quickly can an enterprise AI solution be deployed?',
    answer: 'Initial RAG proofs-of-concept are deployed within 2 to 3 weeks, followed by enterprise multi-agent production integrations within 6 to 8 weeks.'
  }
];

export default function AISolutionsContent() {
  const [openFaq, setOpenFaq] = useState(0);

  const pageRef = useRef(null);
  const heroRef = useRef(null);
  const pillarsSectionRef = useRef(null);
  const pillarsGridRef = useRef(null);
  const capabilitiesSectionRef = useRef(null);
  const capabilitiesGridRef = useRef(null);
  const faqsSectionRef = useRef(null);
  const faqsListRef = useRef(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      // 1. Hero Page Entrance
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

      // 2. Pillars Section Reveal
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

      // 3. Capabilities Section Reveal
      gsap.from('.capabilities-header', {
        scrollTrigger: {
          trigger: capabilitiesSectionRef.current,
          start: 'top 82%',
          once: true,
        },
        y: 32,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
      });

      gsap.from('.capability-card', {
        scrollTrigger: {
          trigger: capabilitiesGridRef.current,
          start: 'top 85%',
          once: true,
        },
        y: 36,
        opacity: 0,
        duration: 0.75,
        stagger: 0.08,
        ease: 'power3.out',
      });

      // 4. FAQs Section Reveal
      gsap.from('.faq-header', {
        scrollTrigger: {
          trigger: faqsSectionRef.current,
          start: 'top 82%',
          once: true,
        },
        y: 32,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
      });

      gsap.from('.faq-item', {
        scrollTrigger: {
          trigger: faqsListRef.current,
          start: 'top 85%',
          once: true,
        },
        y: 26,
        opacity: 0,
        duration: 0.65,
        stagger: 0.08,
        ease: 'power3.out',
      });
    }, pageRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={pageRef} className="min-h-screen bg-[#06070a] text-slate-900 selection:bg-slate-900 selection:text-white">
      <Navbar />

      {/* Hero Section with Unified Infotech Full-Bleed Sweep Light Banner */}
      <section ref={heroRef} className="relative pt-36 pb-24 sm:pt-44 sm:pb-32 px-4 sm:px-6 lg:px-12 bg-[#06070a] text-white overflow-hidden min-h-[640px] flex items-center">
        
        {/* FULL-BLEED BACKGROUND BANNER - EXACT UNIFIED INFOTECH AESTHETIC */}
        <div className="absolute inset-0 pointer-events-none select-none z-0">
          <img
            src="/bg/service-hero-banner.jpg"
            alt="AI Solutions Hero Background"
            className="hero-bg-banner w-full h-full object-cover object-right sm:object-[center_right] opacity-90 scale-105"
          />
          {/* Deep Obsidian Left & Bottom Gradients for Text Contrast */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#06070a] via-[#06070a]/90 sm:via-[#06070a]/75 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#06070a] via-transparent to-black/40" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto w-full">
          <div className="max-w-3xl">
            
            {/* Breadcrumb matching Unified Infotech */}
            <div className="hero-anim-item flex items-center gap-2 text-xs sm:text-[13px] text-slate-400 font-medium tracking-normal mb-8">
              <Link href="/" className="hover:text-white transition-colors">Home</Link>
              <span>/</span>
              <Link href="/services" className="hover:text-white transition-colors">Services</Link>
              <span>/</span>
              <span className="text-slate-200">Artificial intelligence &amp; machine learning</span>
            </div>

            {/* Display H1 with Dual-Color Highlight */}
            <h1 className="hero-anim-item text-4xl sm:text-6xl lg:text-[68px] font-black tracking-tight text-white leading-[1.08] mb-6">
              <span>Production-Grade </span>
              <span className="text-[#c084fc] font-black">AI</span>
              <br />
              <span className="text-[#fde68a] font-black">&amp; Autonomous</span>
              <br />
              <span>Architectures</span>
            </h1>

            {/* Lead Paragraph */}
            <p className="hero-anim-item text-base sm:text-lg md:text-xl text-slate-300 leading-relaxed max-w-2xl font-normal mb-10">
              Empower your enterprise with custom generative AI models, hallucination-free RAG knowledge bases, autonomous task agents, and intelligent predictive pipelines.
            </p>

            {/* Action Button & SLA Badge */}
            <div className="hero-anim-item flex flex-wrap items-center gap-5 sm:gap-7">
              <Link
                href="/contact"
                className="inline-flex items-center gap-3 px-8 py-4 rounded-full border border-white/40 hover:border-white bg-black/40 hover:bg-white text-white hover:text-black font-bold text-sm sm:text-base backdrop-blur-md transition-all duration-300 shadow-[0_10px_30px_rgba(0,0,0,0.5)] group"
              >
                <span>Schedule an AI Consultation</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              <div className="flex items-center gap-2 text-xs sm:text-sm text-slate-300 font-medium">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>100% Private &amp; Compliant AI Deployments</span>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Pillars Section */}
      <section ref={pillarsSectionRef} className="py-16 sm:py-24 px-4 sm:px-6 lg:px-10 bg-[#f8fafc] border-t border-slate-200/80">
        <div className="max-w-7xl mx-auto">
          <div className="pillars-header max-w-3xl mb-14">
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-950">
              <span>Enterprise AI Built for </span>
              <span className="bg-gradient-to-r from-slate-950 via-slate-700 to-slate-400 bg-clip-text text-transparent">
                Real-World Operational Impact
              </span>
            </h2>
          </div>

          <div ref={pillarsGridRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {PILLARS.map((pillar, idx) => {
              const IconComp = pillar.icon;
              return (
                <div 
                  key={idx}
                  className="pillar-card group p-8 rounded-3xl bg-white border border-slate-200/90 shadow-[0_4px_20px_rgba(0,0,0,0.03)] hover:shadow-[0_16px_36px_-10px_rgba(0,0,0,0.08)] hover:border-slate-300 transition-all duration-300"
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

      {/* Capabilities Dark Grid */}
      <section ref={capabilitiesSectionRef} className="py-20 sm:py-28 px-4 sm:px-6 lg:px-10 bg-[#090d14] text-white border-t border-white/10">
        <div className="max-w-7xl mx-auto">
          <div className="capabilities-header max-w-3xl mb-16">
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-tight">
              Core Artificial Intelligence Capabilities
            </h2>
          </div>

          <div ref={capabilitiesGridRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {CAPABILITIES.map((item) => {
              const IconComponent = item.icon;
              return (
                <div 
                  key={item.number}
                  className="capability-card p-8 rounded-[26px] bg-[#0d121d] border border-white/15 hover:border-white/30 transition-all duration-300 group"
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
      <section ref={faqsSectionRef} className="py-20 sm:py-28 px-4 sm:px-6 lg:px-10 bg-[#f8fafc] border-t border-slate-200">
        <div className="max-w-4xl mx-auto">
          <div className="faq-header text-center mb-16">
            <h2 className="text-3xl sm:text-5xl font-extrabold text-slate-950 tracking-tight">
              Artificial Intelligence FAQs
            </h2>
          </div>

          <div ref={faqsListRef} className="space-y-4">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div 
                  key={idx}
                  className={`faq-item rounded-2xl border transition-all duration-200 overflow-hidden ${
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
