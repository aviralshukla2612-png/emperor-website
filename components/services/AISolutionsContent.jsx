'use client';

import { useState } from 'react';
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
  Binary 
} from 'lucide-react';
import Navbar from '../Navbar';
import Footer from '../Footer';
import ContactSection from '../ContactSection';
import AnimatedButton from '../ui/AnimatedButton';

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

  return (
    <div className="min-h-screen bg-[#ffffff] text-slate-900 selection:bg-slate-900 selection:text-white">
      <Navbar />

      <section className="relative pt-32 pb-20 sm:pt-40 sm:pb-28 px-4 sm:px-6 lg:px-10 bg-[#090d14] text-white overflow-hidden">
        <div className="absolute inset-0 pointer-events-none select-none" aria-hidden="true">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[400px] bg-gradient-to-b from-white/10 via-slate-400/5 to-transparent blur-3xl" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto">
          <div className="max-w-4xl">
            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/10 border border-white/20 backdrop-blur-md mb-6">
              <Sparkles className="w-3.5 h-3.5 text-slate-200 animate-pulse" />
              <span className="text-[11.5px] font-bold tracking-[0.22em] text-slate-200 uppercase">
                ARTIFICIAL INTELLIGENCE &amp; MACHINE LEARNING
              </span>
            </div>

            <h1 className="text-4xl sm:text-6xl lg:text-[62px] font-extrabold tracking-tight text-white leading-[1.1]">
              <span>Production-Grade AI &amp; </span>
              <span className="bg-gradient-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-transparent">
                Autonomous Agent Architectures
              </span>
            </h1>

            <p className="mt-6 text-lg sm:text-xl text-slate-300 leading-relaxed max-w-3xl font-normal">
              Empower your enterprise with custom generative AI models, hallucination-free RAG knowledge bases, autonomous task agents, and intelligent predictive pipelines.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4 sm:gap-6">
              <AnimatedButton href="/contact" size="md" showArrow={true}>
                Schedule an AI Architecture Consultation
              </AnimatedButton>
              <div className="flex items-center gap-2 text-sm text-slate-300 font-medium">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>100% Private &amp; Compliant AI Deployments</span>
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
              <span>Enterprise AI Built for </span>
              <span className="bg-gradient-to-r from-slate-950 via-slate-700 to-slate-400 bg-clip-text text-transparent">
                Real-World Operational Impact
              </span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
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

      {/* Capabilities Dark Grid */}
      <section className="py-20 sm:py-28 px-4 sm:px-6 lg:px-10 bg-[#090d14] text-white border-t border-white/10">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl mb-16">
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-tight">
              Core Artificial Intelligence Capabilities
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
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
              Artificial Intelligence FAQs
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
