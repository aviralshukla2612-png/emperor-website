'use client';

import { useState } from 'react';
import Link from 'next/link';
import { 
  Sparkles, 
  Database, 
  Search, 
  ShieldCheck, 
  FileText, 
  Bot, 
  CheckCircle2, 
  Plus, 
  Minus, 
  Layers, 
  Cpu, 
  Lock, 
  Zap, 
  RefreshCw,
  Server,
  Code2
} from 'lucide-react';
import Navbar from '../Navbar';
import Footer from '../Footer';
import ContactSection from '../ContactSection';
import AnimatedButton from '../ui/AnimatedButton';

const PILLARS = [
  {
    icon: Search,
    title: 'Improved Data Accessibility',
    subtitle: 'Instant Data Retrieval',
    description: 'RAG enables LLMs to query live external sources and proprietary business documents, allowing users to instantly retrieve contextually accurate answers without manual navigation.'
  },
  {
    icon: Database,
    title: 'Enhanced Contextualization',
    subtitle: 'Proprietary Knowledge Integration',
    description: 'Connect internal PDFs, HR handbooks, SQL databases, and support tickets to pre-trained LLMs so responses reflect your exact enterprise domain and operational context.'
  },
  {
    icon: ShieldCheck,
    title: 'Prevents AI Model Hallucinations',
    subtitle: 'Anchored Real-World Data',
    description: 'By anchoring model outputs directly to verified vector embeddings, RAG eliminates outdated or fabricated answers and guarantees 100% factual accuracy.'
  },
  {
    icon: FileText,
    title: 'Authentic Source Citations',
    subtitle: 'Verifiable Document Links',
    description: 'Every generated response includes exact document source citations, page numbers, and reference links—essential for audit reports, legal review, and data compliance.'
  },
  {
    icon: RefreshCw,
    title: 'Automatic Real-Time Updates',
    subtitle: 'Zero Retraining Overhead',
    description: 'Update vector index stores as soon as new files are uploaded. Your AI models automatically utilize fresh information without costly model re-training.'
  }
];

const STEPS = [
  {
    number: '01',
    title: 'Requirement Identification',
    description: 'Map enterprise data sources, privacy compliance limits, and target user query workflows.'
  },
  {
    number: '02',
    title: 'Data Preparation & Chunking',
    description: 'Parse raw PDFs, DOCX files, Markdown, and SQL records into semantic chunks optimized for vector embedding.'
  },
  {
    number: '03',
    title: 'Vector Embedding & Indexing',
    description: 'Generate high-dimensional embeddings using OpenAI or Hugging Face and store them inside Qdrant or Pinecone vector DBs.'
  },
  {
    number: '04',
    title: 'Hybrid Semantic Retrieval',
    description: 'Execute hybrid dense-sparse vector search to retrieve relevant context snippets based on user prompt queries.'
  },
  {
    number: '05',
    title: 'Context Injection & Generation',
    description: 'Inject retrieved context into GPT-4o, Claude 3.5, or local Llama 3 models with prompt guardrails and source attribution.'
  },
  {
    number: '06',
    title: 'Continuous Refinement & Monitoring',
    description: 'Track query latency, citation fidelity, user feedback, and vector similarity scores via real-time telemetry dashboards.'
  }
];

const MODELS_COMPARE = [
  {
    title: 'Active RAG Model',
    subtitle: 'Dynamic Live Data Retrieval',
    description: 'Retrieves live data from external APIs, web feeds, and streaming databases during query execution for time-sensitive enterprise applications.',
    icon: Zap
  },
  {
    title: 'Passive RAG Model',
    subtitle: 'Pre-Compiled Knowledge Base',
    description: 'Queries curated, indexed internal vector databases—ideal for HR policies, internal documentation, legal archives, and static knowledge stores.',
    icon: Lock
  }
];

const FAQS = [
  {
    question: 'What is Retrieval-Augmented Generation (RAG)?',
    answer: 'RAG is an AI architecture that combines pre-trained Large Language Models (LLMs) with custom vector database search. Instead of relying solely on generic pre-training, RAG retrieves relevant excerpts from your private enterprise documents to generate accurate, context-aware answers.'
  },
  {
    question: 'How does RAG keep company data secure and confidential?',
    answer: 'With RAG, your documents are converted into mathematical vector embeddings stored within your isolated VPC or local database. Your data is never sent to public LLM training sets, ensuring 100% data privacy and compliance.'
  },
  {
    question: 'Do we need to re-train or fine-tune the AI model when adding new files?',
    answer: 'No! That is the core advantage of RAG. When new documents or database records are added, they are automatically chunked and indexed into the vector database. The LLM immediately accesses the new data without model re-training.'
  },
  {
    question: 'Which LLMs and Vector Databases do you support?',
    answer: 'We build with OpenAI GPT-4o, Anthropic Claude 3.5, Llama 3, Mistral, Qdrant, Pinecone, Milvus, PostgreSQL pgvector, and LangChain/LlamaIndex frameworks.'
  }
];

export default function RagAsAServiceContent() {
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
                RETRIEVAL-AUGMENTED GENERATION (RAG)
              </span>
            </div>

            <h1 className="text-4xl sm:text-6xl lg:text-[62px] font-extrabold tracking-tight text-white leading-[1.1]">
              <span>RAG As A Service &amp; </span>
              <span className="bg-gradient-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-transparent">
                Enterprise Knowledge AI
              </span>
            </h1>

            <p className="mt-6 text-lg sm:text-xl text-slate-300 leading-relaxed max-w-3xl font-normal">
              Generate contextually accurate, verifiable AI responses with authentic data source citations by integrating LLMs with your proprietary enterprise documents—without expensive model re-training.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4 sm:gap-6">
              <AnimatedButton href="/contact" size="md" showArrow={true}>
                Consult Our AI RAG Experts
              </AnimatedButton>
              <div className="flex items-center gap-2 text-sm text-slate-300 font-medium">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>Zero Hallucinations &amp; Verifiable Citations</span>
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
              <span>Transform Enterprise Documents into </span>
              <span className="bg-gradient-to-r from-slate-950 via-slate-700 to-slate-400 bg-clip-text text-transparent">
                Interactive Intelligent AI
              </span>
            </h2>
            <p className="mt-4 text-base sm:text-lg text-slate-600 font-normal">
              Our RAG solutions connect your internal PDFs, databases, and knowledge bases directly to advanced LLMs, ensuring fast, confidential, and accurate answers.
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

      {/* Systematic Implementation Steps (Dark Grid) */}
      <section className="py-20 sm:py-28 px-4 sm:px-6 lg:px-10 bg-[#090d14] text-white border-t border-white/10">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl mb-16">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-slate-200 text-xs font-bold uppercase tracking-wider mb-4">
              <Sparkles className="w-3.5 h-3.5" />
              <span>SYSTEMATIC RAG ARCHITECTURE</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-tight">
              Systematic RAG Implementation Pipeline
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {STEPS.map((step) => (
              <div 
                key={step.number}
                className="p-8 rounded-[26px] bg-[#0d121d] border border-white/15 hover:border-white/30 transition-all duration-300 group"
              >
                <span className="font-mono text-3xl font-extrabold text-slate-500 group-hover:text-white transition-colors block mb-4">
                  {step.number}
                </span>
                <h3 className="text-xl font-bold text-white mb-3 tracking-tight">
                  {step.title}
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed font-normal">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Active vs Passive RAG Models */}
      <section className="py-20 sm:py-28 px-4 sm:px-6 lg:px-10 bg-white border-t border-slate-100">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl mb-14">
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-950">
              RAG Architectures Tailored to Your Business Requirements
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {MODELS_COMPARE.map((model, idx) => {
              const IconComp = model.icon;
              return (
                <div 
                  key={idx}
                  className="p-8 rounded-3xl bg-slate-50 border border-slate-200 hover:bg-white hover:shadow-xl transition-all duration-300"
                >
                  <div className="w-12 h-12 rounded-2xl bg-slate-900 text-white flex items-center justify-center mb-6">
                    <IconComp className="w-6 h-6" />
                  </div>
                  <h3 className="text-2xl font-bold text-slate-950 mb-1">
                    {model.title}
                  </h3>
                  <span className="inline-block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-4">
                    {model.subtitle}
                  </span>
                  <p className="text-slate-600 text-base leading-relaxed font-normal">
                    {model.description}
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
              RAG As A Service FAQs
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
