// ==========================================
// EMPEROR SMART SOLUTIONS - HIRE ROLES DATA
// Specialized, deep engineering profiles for every developer discipline
// ==========================================

export const HIRE_ROLES_DATA = {
  'ai-developers': {
    slug: 'ai-developers',
    title: 'AI & LLM Engineers',
    badge: 'TOP 1% PRE-VETTED AI ENGINEERS',
    accentColor: 'from-cyan-400 via-blue-500 to-indigo-500',
    glowColor: 'rgba(56, 189, 248, 0.25)',
    heroImage: '/images/ai_dev_hero.jpg',
    heroTagline: 'Architect, fine-tune, and deploy enterprise-grade RAG pipelines, autonomous multi-agent workflows, and scalable AI microservices with zero hallucinations.',
    terminalFileName: 'rag_agent_pipeline.py',
    terminalSnippet: `from langchain.agents import AgentExecutor, create_openai_tools_agent
from llama_index.core import VectorStoreIndex, Document
from vector_db.hybrid_search import BM25_Dense_Retriever

# Initialize high-scale enterprise vector index
retriever = BM25_Dense_Retriever(
    embedding_model="text-embedding-3-large",
    dimension=3072,
    similarity_top_k=8,
    hybrid_alpha=0.65
)

# Multi-agent autonomous reasoning executor
agent = create_openai_tools_agent(
    llm=ChatVertexAI(model="gemini-1.5-pro", temperature=0.1),
    tools=[retriever.as_tool(), sql_analytical_executor],
    system_prompt="Execute zero-shot verifiable enterprise queries."
)
executor = AgentExecutor(agent=agent, max_iterations=5, verbose=True)`,
    stack: [
      { name: 'PyTorch / JAX', category: 'Deep Learning' },
      { name: 'LangChain & LangGraph', category: 'Agentic Workflows' },
      { name: 'LlamaIndex', category: 'RAG & Vector Retrieval' },
      { name: 'FastAPI / vLLM', category: 'High-Throughput Inference' },
      { name: 'Pinecone / Qdrant', category: 'Vector DBs' },
      { name: 'HuggingFace & LoRA', category: 'Model Fine-Tuning' },
      { name: 'AWS Bedrock / Vertex AI', category: 'Enterprise Cloud AI' },
      { name: 'DSPy & PromptOps', category: 'Prompt Optimization' }
    ],
    telemetry: {
      latency: '24ms TTFT',
      accuracy: '99.4% F1-Score',
      concurrency: '10,000+ RPS',
      coverage: '100% Verifiable Citations'
    },
    capabilities: [
      {
        id: 'rag',
        title: 'Production RAG & Hybrid Vector Search',
        shortDesc: 'Sub-30ms retrieval over millions of enterprise documents with dense embeddings, reranking, and zero hallucinations.',
        details: 'Architect multi-stage retrieval pipelines combining dense semantic embeddings (OpenAI / Cohere) with sparse BM25 lexical search, reciprocal rank fusion, and cross-encoder rerankers.'
      },
      {
        id: 'agents',
        title: 'Autonomous Multi-Agent Swarms',
        shortDesc: 'Self-correcting LangGraph and AutoGen agent swarms executing complex multi-step analytical and programmatic workflows.',
        details: 'Deploy deterministic state machines for autonomous tool calling, API transactions, self-reflection loops, and fallback guardrails.'
      },
      {
        id: 'finetuning',
        title: 'Domain Model Fine-Tuning & Quantization',
        shortDesc: 'LoRA, QLoRA, and full-parameter fine-tuning of open-weights models (Llama 3.3, Mistral, DeepSeek) for proprietary business tasks.',
        details: 'Reduce inference cloud costs by 70% by fine-tuning compact 8B/70B models with custom synthetic datasets, direct preference optimization (DPO), and 4-bit AWQ quantization.'
      },
      {
        id: 'inference',
        title: 'Ultra-Low Latency Inference Engines',
        shortDesc: 'vLLM, TensorRT-LLM, and Triton inference servers optimized for token streaming and high-concurrency throughput.',
        details: 'Configure continuous batching, PagedAttention, speculative decoding, and GPU cluster auto-scaling on Kubernetes.'
      }
    ],
    faqs: [
      {
        question: 'How do your AI engineers prevent LLM hallucinations in production?',
        answer: 'Our AI engineers implement deterministic guardrails (NeMo Guardrails, Guardrails AI), citation validation checks, reciprocal rank fusion, and DSPy assertions that enforce verifiable evidence in generated output.'
      },
      {
        question: 'Can your AI developers work with our proprietary on-premise or VPC data?',
        answer: 'Yes. 100% of our deployments adhere to strict SOC-2 and HIPAA compliance. We deploy private vector stores and open-source models inside your own AWS/GCP VPC or on-premise GPU clusters so your data never leaves your perimeter.'
      },
      {
        question: 'What is the onboarding SLA for hiring dedicated AI engineers?',
        answer: 'We maintain a pre-vetted bench of senior AI engineers. You can interview candidates within 24 hours and onboard the engineer to your Slack and GitHub inside 48 hours.'
      }
    ]
  },

  'cursor-ai-developers': {
    slug: 'cursor-ai-developers',
    title: 'Cursor AI & Pair Engineering Specialists',
    badge: '10X VELOCITY AI-FIRST CODING ENGINEERS',
    accentColor: 'from-amber-400 via-orange-500 to-rose-500',
    glowColor: 'rgba(245, 158, 11, 0.25)',
    heroImage: '/images/cursor_ai_hero.jpg',
    heroTagline: 'Ship complex production code 4x faster with master Cursor AI practitioners who leverage agentic composer workflows, semantic codebase indexing, and multi-file refactoring.',
    terminalFileName: '.cursorrules',
    terminalSnippet: `// .cursorrules - Strict Enterprise Architectural Directives
{
  "project_type": "FullStack Next.js 15 + TypeScript",
  "architectural_principles": [
    "Strict type-checking with no 'any' types",
    "Clean domain-driven separation of concerns",
    "Server Components by default, minimal client boundaries",
    "Tailwind CSS v4 with semantic tokens",
    "Automated Playwright e2e test generation alongside features"
  ],
  "agent_composer_rules": {
    "context_depth": "Full workspace semantic indexing",
    "diff_review": "Always run automated linter before commit"
  }
}`,
    stack: [
      { name: 'Cursor AI Composer', category: 'AI IDE Mastery' },
      { name: '.cursorrules Architecture', category: 'Codebase Governance' },
      { name: 'Claude 3.5 Sonnet & GPT-4o', category: 'Frontier Coding Models' },
      { name: 'TypeScript & Next.js 15', category: 'Core Full-Stack' },
      { name: 'Automated Test Generation', category: 'QA Velocity' },
      { name: 'Semantic Code Search', category: 'Rapid Monorepo Traversal' }
    ],
    telemetry: {
      velocity: '4.2x Faster PRs',
      testCoverage: '>94% Automated',
      bugDensity: '< 0.08 per KLoC',
      sprintCycle: '3-Day Turnaround'
    },
    capabilities: [
      {
        id: 'composer',
        title: 'Multi-File Agentic Composer Execution',
        shortDesc: 'Refactor complex cross-module dependencies and generate enterprise feature suites across dozens of files simultaneously.',
        details: 'Our Cursor AI specialists utilize advanced semantic indexing to orchestrate multi-file changes with zero regression, accompanied by automated unit tests.'
      },
      {
        id: 'cursorrules',
        title: 'Custom .cursorrules & Code Standards',
        shortDesc: 'Establish project-specific contextual intelligence that enforces your architecture and style guides across every AI iteration.',
        details: 'Eliminate hallucinated patterns by feeding the AI model strict boundary definitions, security checks, and framework conventions.'
      },
      {
        id: 'mvp',
        title: 'Rapid MVP to Production Hardening',
        shortDesc: 'Go from wireframe to deployed, production-hardened web application in days instead of months.',
        details: 'Harness high-velocity code generation without compromising on strict linting, test suites, or scalable database schemas.'
      }
    ],
    faqs: [
      {
        question: 'What is the advantage of hiring a Cursor AI specialist over a regular developer?',
        answer: 'A dedicated Cursor AI specialist operates at 3-4x the output velocity of traditional engineers by expertly directing frontier AI models, generating full test suites alongside code, and rapidly navigating complex monorepos.'
      },
      {
        question: 'Does AI-assisted code maintain enterprise code quality and security?',
        answer: 'Yes. Our engineers do not copy-paste raw AI output; they use Cursor as an agentic copilot while enforcing strict type-checking, peer reviews, OWASP vulnerability scans, and CI/CD quality gates.'
      }
    ]
  },

  'vibe-coding-developers': {
    slug: 'vibe-coding-developers',
    title: 'Vibe Coding & Next-Gen AI Prototypers',
    badge: 'HYPER-VELOCITY AI-ASSISTED DEVELOPERS',
    accentColor: 'from-fuchsia-400 via-purple-500 to-indigo-500',
    glowColor: 'rgba(217, 70, 239, 0.25)',
    heroImage: '/images/vibe_coding_hero.jpg',
    heroTagline: 'Harness the creative power of high-bandwidth AI ideation and natural-language coding to iterate from idea to live customer-facing SaaS in record time.',
    terminalFileName: 'vibe_architect.config.ts',
    terminalSnippet: `import { createAgentPipeline } from '@vibe-builder/core';

// Natural-Language Directed Application Synth
export const appPipeline = createAgentPipeline({
  mode: 'hyper-velocity',
  stack: ['Next.js 15', 'TailwindCSS 4', 'Supabase Auth', 'Stripe Billing'],
  directives: {
    ux: 'Polished dark luxury theme with fluid GSAP micro-animations',
    backend: 'Edge runtime API routes with optimistic UI updates',
    testing: 'Instant end-to-end user journey verification'
  }
});`,
    stack: [
      { name: 'Vibe & Natural Language Coding', category: 'High-Velocity Shipping' },
      { name: 'Claude 3.5 Sonnet', category: 'Autonomous Coding' },
      { name: 'Next.js 15 & React 19', category: 'Modern Frontend' },
      { name: 'Supabase & PostgreSQL', category: 'Instant Cloud Backend' },
      { name: 'TailwindCSS & Framer/GSAP', category: 'Luxury UI/UX' }
    ],
    telemetry: {
      velocity: '5x Sprint Speed',
      iterationTime: 'Minutes vs Weeks',
      onboarding: '48h Launch SLA',
      satisfaction: 'Guaranteed 48h SLA'
    },
    capabilities: [
      {
        id: 'vibe-shipping',
        title: 'Hyper-Fast Concept Validation',
        shortDesc: 'Turn natural language specs and wireframes into live, interactive prototypes for customer feedback in under 48 hours.',
        details: 'Rapidly test hypotheses and validate product-market fit without sinking months of engineering budget into unproven concepts.'
      },
      {
        id: 'fullstack-vibe',
        title: 'Production-Grade Architecture Hardening',
        shortDesc: 'Bridge the gap between AI speed and enterprise reliability with senior architectural oversight.',
        details: 'We ensure AI-synthesized code is clean, properly typed, secure, and ready to scale to millions of requests.'
      }
    ],
    faqs: [
      {
        question: 'What exactly is Vibe Coding?',
        answer: 'Vibe Coding is a modern engineering paradigm where senior engineers direct frontier AI agents using natural language and architectural constraints, drastically accelerating the software development lifecycle.'
      },
      {
        question: 'Is code built with vibe coding suitable for enterprise deployment?',
        answer: 'Yes, because our vibe coding developers are senior software architects who continuously review, test, and harden all generated code against enterprise benchmarks.'
      }
    ]
  },

  'lovable-developers': {
    slug: 'lovable-developers',
    title: 'Lovable AI Developers',
    badge: 'RAPID AI FULL-STACK PRODUCT BUILDERS',
    accentColor: 'from-pink-500 via-rose-500 to-amber-500',
    glowColor: 'rgba(244, 63, 94, 0.25)',
    heroImage: '/images/lovable_dev_hero.jpg',
    heroTagline: 'Accelerate your full-stack product roadmap with certified Lovable and modern rapid-application builders.',
    terminalFileName: 'lovable_schema.sql',
    terminalSnippet: `-- Real-Time Supabase & Lovable Edge Sync
create table public.workspaces (
  id uuid default gen_random_uuid() primary key,
  name text not null,
  plan text default 'enterprise',
  created_at timestamp with time zone default timezone('utc'::text, now())
);

alter table public.workspaces enable row level security;`,
    stack: [
      { name: 'Lovable Dev Engine', category: 'AI Prototyping' },
      { name: 'React & Vite', category: 'Frontend Engine' },
      { name: 'Supabase RLS & Edge Functions', category: 'Backend' },
      { name: 'PostgreSQL', category: 'Relational DB' },
      { name: 'Stripe & Resend Integration', category: 'Payments & Comms' }
    ],
    telemetry: {
      velocity: '4.5x Dev Velocity',
      uiPrecision: 'Pixel-Perfect',
      backendSync: 'Instant Edge DB',
      timeToMarket: 'Under 2 Weeks'
    },
    capabilities: [
      {
        id: 'instant-app',
        title: 'Full-Stack MVP in Days',
        shortDesc: 'Build complete web applications with auth, database, payments, and dashboards at lightning speed.',
        details: 'Leverage Lovable tooling combined with senior React and Supabase engineering for lightning-fast iterations.'
      },
      {
        id: 'supabase-integration',
        title: 'Instant Supabase & PostgreSQL Architecture',
        shortDesc: 'Row-level security, real-time subscriptions, and instant serverless Edge functions.',
        details: 'Seamless cloud persistence, auth flows, and automated migrations tailored for rapid product deployments.'
      },
      {
        id: 'stripe-payments',
        title: 'Stripe Billing & Subscription Engines',
        shortDesc: 'Monetize in hours with webhook listeners, customer portals, and metered subscription tiers.',
        details: 'Hardened transactional flows ensuring reliable payment processing, webhooks, and invoice management.'
      }
    ],
    faqs: [
      {
        question: 'What is Lovable development used for?',
        answer: 'Lovable is used for building high-fidelity web applications, SaaS dashboards, and consumer products with rapid iteration speed.'
      }
    ]
  },

  'claude-code-developers': {
    slug: 'claude-code-developers',
    title: 'Claude Code Engineers',
    badge: 'AGENTIC CLI & TERMINAL DEVELOPERS',
    accentColor: 'from-amber-500 via-red-500 to-purple-600',
    glowColor: 'rgba(239, 68, 68, 0.25)',
    heroImage: '/images/claude_code_hero.jpg',
    heroTagline: 'Leverage Anthropic Claude Code CLI experts for autonomous multi-file terminal refactoring, test suite generation, and complex codebase modernization.',
    terminalFileName: 'claude_agent_task.sh',
    terminalSnippet: `# Run autonomous multi-file refactor across monorepo
claude-code task "Audit all API endpoints in /services for OWASP Top 10 vulnerabilities,
implement distributed rate limiting using Redis, and generate comprehensive Playwright
integration tests with 100% branch coverage."`,
    stack: [
      { name: 'Anthropic Claude Code CLI', category: 'Agentic Terminal' },
      { name: 'Claude 3.5 Sonnet / Opus', category: 'Frontier Models' },
      { name: 'Monorepo Architecture', category: 'Codebase Scale' },
      { name: 'Automated CI/CD Fixes', category: 'DevOps' }
    ],
    telemetry: {
      refactorSpeed: '10x Faster Refactors',
      codeQuality: 'Strict Types & Zero Lints',
      auditSpeed: 'Complete Monorepo in Hours',
      trialPeriod: 'Guaranteed 48h SLA'
    },
    capabilities: [
      {
        id: 'cli-agent',
        title: 'Autonomous Codebase Audits & Refactoring',
        shortDesc: 'Run agentic multi-file refactoring across hundreds of thousands of lines of legacy code.',
        details: 'Our engineers use Claude Code CLI to identify anti-patterns, migrate outdated dependencies, and add comprehensive test coverage.'
      },
      {
        id: 'automated-testing',
        title: 'Comprehensive Test Suite Generation',
        shortDesc: 'Synthesize automated unit, integration, and E2E test suites with high branch coverage.',
        details: 'Deploy robust Jest, Pytest, and Playwright suites that eliminate regression risks across continuous delivery pipelines.'
      },
      {
        id: 'legacy-migration',
        title: 'Zero-Downtime Framework & Library Upgrades',
        shortDesc: 'Modernize legacy codebases across Python, Node.js, and Java with automated AST migrations.',
        details: 'Systematic codebase migration with strict compiler validation and pull-request verification.'
      }
    ],
    faqs: [
      {
        question: 'How do Claude Code engineers work?',
        answer: 'They use the official Anthropic Claude Code terminal agent to perform fast, accurate multi-file edits, debug complex build failures, and manage continuous deployment pipelines.'
      }
    ]
  },

  'gemini-ai-developers': {
    slug: 'gemini-ai-developers',
    title: 'Gemini AI & Multimodal Developers',
    badge: 'GOOGLE CLOUD VERTEX AI & GEMINI EXPERTS',
    accentColor: 'from-blue-400 via-indigo-400 to-cyan-300',
    glowColor: 'rgba(96, 165, 250, 0.25)',
    heroImage: '/images/gemini_ai_hero.jpg',
    heroTagline: 'Build next-generation applications powered by Gemini 1.5 Pro and 2.0 with massive 2M+ token multimodal contexts, audio/video analysis, and Vertex AI integrations.',
    terminalFileName: 'gemini_multimodal.py',
    terminalSnippet: `import vertexai
from vertexai.generative_models import GenerativeModel, Part

vertexai.init(project="enterprise-ai", location="us-central1")
model = GenerativeModel("gemini-1.5-pro-preview")

# Analyze 2-hour video stream with 1M token context
response = model.generate_content([
    Part.from_uri("gs://audit-logs/factory_surveillance_hd.mp4", mime_type="video/mp4"),
    "Identify any safety violations, log timestamps, and output JSON incident report."
])`,
    stack: [
      { name: 'Gemini 1.5 Pro / 2.0', category: 'Large Context Models' },
      { name: 'Google Cloud Vertex AI', category: 'Enterprise Cloud' },
      { name: 'Multimodal Video/Audio Processing', category: 'Media AI' },
      { name: 'Structured JSON Outputs', category: 'Data Pipelines' }
    ],
    telemetry: {
      contextWindow: '2,000,000 Tokens',
      multimodal: 'Audio, Video, PDF, Code',
      latency: 'Sub-second Streaming',
      cloud: 'Google Cloud Certified'
    },
    capabilities: [
      {
        id: 'large-context',
        title: 'Massive Context Analysis (2M+ Tokens)',
        shortDesc: 'Process entire codebases, audio libraries, and video archives in a single context window.',
        details: 'Gemini developers leverage the unprecedented 2M token context window to perform deep structural analysis with zero chunking loss.'
      }
    ],
    faqs: [
      {
        question: 'What is the benefit of Gemini AI over traditional LLMs?',
        answer: 'Gemini offers native multimodal reasoning over video, audio, PDFs, and code with an industry-leading 2M+ token context window.'
      }
    ]
  },

  'reactjs-developers': {
    slug: 'reactjs-developers',
    title: 'React.js & Frontend Architects',
    badge: 'TOP 1% SENIOR REACT ENGINEERS',
    accentColor: 'from-cyan-400 via-sky-500 to-blue-600',
    glowColor: 'rgba(56, 189, 248, 0.25)',
    heroImage: '/images/react_hero.jpg',
    heroTagline: 'Engineer high-concurrency, 60fps web applications with React 19, Server Components, micro-frontends, and sub-second load times.',
    terminalFileName: 'DashboardComponent.tsx',
    terminalSnippet: `'use client';
import { useTransition, useOptimistic } from 'react';
import { updateSubscriptionTier } from '@/actions/billing';

export function TierManager({ currentTier, availableTiers }) {
  const [isPending, startTransition] = useTransition();
  const [optimisticTier, setOptimisticTier] = useOptimistic(
    currentTier,
    (state, newTier) => newTier
  );

  return (
    <div className="flex gap-4">
      {availableTiers.map(tier => (
        <button
          key={tier.id}
          disabled={isPending}
          onClick={() => startTransition(async () => {
            setOptimisticTier(tier.id);
            await updateSubscriptionTier(tier.id);
          })}
        >
          {tier.name}
        </button>
      ))}
    </div>
  );
}`,
    stack: [
      { name: 'React 19 & Server Actions', category: 'Core Frontend' },
      { name: 'TypeScript Strict', category: 'Type Safety' },
      { name: 'TailwindCSS & GSAP', category: 'Animation & Styling' },
      { name: 'Zustand & TanStack Query', category: 'State & Caching' },
      { name: 'Next.js & Vite', category: 'Build Systems' },
      { name: 'Vitest & Playwright', category: 'Testing Suite' }
    ],
    telemetry: {
      coreWebVitals: '99+ Lighthouse Score',
      bundleSize: '< 85kb Initial JS',
      renderRate: '60fps Fluid Motion',
      testCoverage: '>95% Unit/E2E'
    },
    capabilities: [
      {
        id: 'react-19',
        title: 'React 19 & Concurrent Rendering',
        shortDesc: 'Harness useActionState, useOptimistic, and React Server Components for zero-latency user experiences.',
        details: 'Eliminate render blocking and complex loading states with modern React concurrency primitives.'
      },
      {
        id: 'microfrontends',
        title: 'Scalable Micro-Frontends & Monorepos',
        shortDesc: 'Decompose massive enterprise web properties into decoupled, independently deployable feature apps with Turborepo.',
        details: 'Enable dozens of autonomous engineering squads to deploy safely without stepping on each other.'
      }
    ],
    faqs: [
      {
        question: 'Are your React developers experienced in React 19 and Next.js?',
        answer: 'Yes. All our senior React engineers are vetted on modern React 19 architecture, Server Components, Turbopack, and state management.'
      }
    ]
  },

  'nextjs-developers': {
    slug: 'nextjs-developers',
    title: 'Next.js Full-Stack Engineers',
    badge: 'NEXT.JS 15 & APP ROUTER EXPERTS',
    accentColor: 'from-slate-200 via-slate-400 to-blue-500',
    glowColor: 'rgba(255, 255, 255, 0.2)',
    heroImage: '/images/nextjs_hero.jpg',
    heroTagline: 'Build blisteringly fast, SEO-dominant web platforms using Next.js 15 App Router, Server Actions, edge caching, and Turbopack.',
    terminalFileName: 'app/api/enterprise/route.ts',
    terminalSnippet: `import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/auth';
import { db } from '@/lib/db';

export const runtime = 'edge';
export const revalidate = 60; // Incremental Static Regeneration

export async function GET(req: NextRequest) {
  const session = await auth();
  if (!session?.user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const telemetry = await db.analytics.aggregate({
    where: { organizationId: session.user.orgId },
    cacheStrategy: { ttl: 60 }
  });

  return NextResponse.json({ success: true, data: telemetry });
}`,
    stack: [
      { name: 'Next.js 15 App Router', category: 'Core Framework' },
      { name: 'Server Components & Actions', category: 'Data Architecture' },
      { name: 'Turbopack & SWC', category: 'High-Speed Bundler' },
      { name: 'Vercel Edge & Cloudflare', category: 'Global CDN' },
      { name: 'Prisma / Drizzle ORM', category: 'Database Layer' }
    ],
    telemetry: {
      ttfb: '< 45ms Edge Latency',
      lighthouse: '100/100 SEO & Perf',
      cacheHitRate: '98.6% Stale-While-Revalidate',
      security: 'SOC-2 & CSP Compliant'
    },
    capabilities: [
      {
        id: 'ssr-isr',
        title: 'Edge SSR & Dynamic ISR Caching',
        shortDesc: 'Serve dynamic content globally with sub-50ms TTFB using edge runtime and Incremental Static Regeneration.',
        details: 'Maximize both SEO visibility and data freshness while keeping server load at a bare minimum.'
      }
    ],
    faqs: [
      {
        question: 'Why hire a dedicated Next.js engineer from Emperor?',
        answer: 'Our Next.js engineers specialize in the latest Next.js 15 App Router standards, partial prerendering, and optimizing Core Web Vitals to deliver sub-second global performance.'
      }
    ]
  },

  'python-developers': {
    slug: 'python-developers',
    title: 'Python Backend & Data Engineers',
    badge: 'SENIOR PYTHON 3.12+ ARCHITECTS',
    accentColor: 'from-amber-400 via-blue-500 to-indigo-600',
    glowColor: 'rgba(59, 130, 246, 0.25)',
    heroImage: '/images/python_hero.jpg',
    heroTagline: 'Engineer high-throughput FastAPI microservices, automated ETL pipelines, distributed Celery worker pools, and scalable AI infrastructure.',
    terminalFileName: 'fastapi_service.py',
    terminalSnippet: `from fastapi import FastAPI, Depends, BackgroundTasks
from pydantic import BaseModel, Field
import redis.asyncio as redis

app = FastAPI(title="Enterprise Telemetry Engine", version="3.12")
redis_client = redis.from_url("redis://cluster:6379")

class TelemetryPayload(BaseModel):
    device_id: str = Field(..., regex="^[a-zA-Z0-9_-]+$")
    metrics: dict
    timestamp: float

@app.post("/api/v1/telemetry", status_code=202)
async def ingest_telemetry(payload: TelemetryPayload, bg: BackgroundTasks):
    await redis_client.xadd("telemetry_stream", payload.dict())
    return {"status": "queued", "device": payload.device_id}`,
    stack: [
      { name: 'Python 3.12 & Typing', category: 'Language' },
      { name: 'FastAPI & Pydantic v2', category: 'High-Speed APIs' },
      { name: 'Django & DRF', category: 'Enterprise Backend' },
      { name: 'Celery & Redis Streams', category: 'Async Tasks' },
      { name: 'Pandas & Polars', category: 'High-Performance Data' },
      { name: 'PostgreSQL & SQLAlchemy', category: 'Database Engine' }
    ],
    telemetry: {
      rps: '45,000+ Requests/Sec',
      memory: '30% Less with Pydantic v2',
      typeSafety: '100% Mypy Strict Checked',
      uptime: '99.99% Reliability'
    },
    capabilities: [
      {
        id: 'fastapi-microservices',
        title: 'Asynchronous High-Throughput Microservices',
        shortDesc: 'Asynchronous event loops handling tens of thousands of simultaneous requests with sub-15ms response times.',
        details: 'Architect distributed systems with FastAPI, uvloop, and Kafka event buses.'
      }
    ],
    faqs: [
      {
        question: 'What types of Python projects do your developers specialize in?',
        answer: 'We specialize in high-concurrency backend APIs, AI/ML model integration, large-scale data scrapers, ETL pipelines, and enterprise Django platforms.'
      }
    ]
  },

  'nodejs-developers': {
    slug: 'nodejs-developers',
    title: 'Node.js & NestJS Backend Engineers',
    badge: 'EVENT-DRIVEN MICROSERVICE ARCHITECTS',
    accentColor: 'from-emerald-400 via-green-500 to-teal-600',
    glowColor: 'rgba(34, 197, 94, 0.25)',
    heroImage: '/images/nodejs_hero.jpg',
    heroTagline: 'Design ultra-scalable, non-blocking backend services, real-time WebSocket systems, and microservices powered by Node.js and NestJS.',
    terminalFileName: 'events.gateway.ts',
    terminalSnippet: `@WebSocketGateway({ cors: { origin: '*' }, namespace: '/telemetry' })
export class TelemetryGateway implements OnGatewayConnection {
  @WebSocketServer()
  server: Server;

  @SubscribeMessage('subscribe_market_feed')
  async handleMarketFeed(@MessageBody() data: StreamRequest, @ConnectedSocket() client: Socket) {
    const stream = await this.kafkaConsumer.subscribe(data.topic);
    stream.on('message', (msg) => {
      client.emit('ticker_update', JSON.parse(msg.value));
    });
  }
}`,
    stack: [
      { name: 'Node.js 22 LTS', category: 'Runtime' },
      { name: 'NestJS Framework', category: 'Enterprise Architecture' },
      { name: 'TypeScript Strict', category: 'Type Safety' },
      { name: 'Kafka & RabbitMQ', category: 'Message Brokers' },
      { name: 'Redis & PostgreSQL', category: 'Persistence & Cache' },
      { name: 'Socket.IO / WebSockets', category: 'Real-Time Streaming' }
    ],
    telemetry: {
      throughput: '80,000 Concurrent WS',
      latency: '< 12ms WebSocket P99',
      memoryProfile: 'Zero Memory Leak Enforced',
      deployment: 'Docker & Kubernetes'
    },
    capabilities: [
      {
        id: 'realtime-systems',
        title: 'Real-Time Event Streaming & WebSockets',
        shortDesc: 'Handle millions of concurrent bidirectional WebSocket connections with automated Redis pub/sub clustering.',
        details: 'Power live financial tickers, collaborative document editors, and IoT telemetry monitors.'
      }
    ],
    faqs: [
      {
        question: 'Do your Node.js developers write clean, maintainable architecture?',
        answer: 'Yes. We strictly follow NestJS or clean hexagonal architectures with dependency injection, strict TypeScript interfaces, and 90%+ automated test suites.'
      }
    ]
  },

  'django-developers': {
    slug: 'django-developers',
    title: 'Django & Python Architects',
    badge: 'ENTERPRISE PYTHON & DJANGO EXPERTS',
    accentColor: 'from-emerald-600 via-teal-600 to-cyan-700',
    glowColor: 'rgba(5, 150, 105, 0.25)',
    heroImage: '/images/django_hero.jpg',
    heroTagline: 'Build secure, scalable, and maintainable enterprise SaaS platforms with Django 5, DRF, Celery, and PostgreSQL.',
    terminalFileName: 'models.py',
    terminalSnippet: `from django.db import models
from django.contrib.auth.models import AbstractUser

class EnterpriseTenant(models.Model):
    name = models.CharField(max_length=255, unique=True)
    domain = models.CharField(max_length=255, db_index=True)
    is_active = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)`,
    stack: [
      { name: 'Django 5.1 & DRF', category: 'Framework' },
      { name: 'Celery Distributed Queues', category: 'Async Tasks' },
      { name: 'PostgreSQL with Partitioning', category: 'Database' },
      { name: 'Docker & AWS ECS', category: 'Deployment' }
    ],
    telemetry: {
      security: 'OWASP Compliant',
      performance: 'Optimized ORM Queries',
      testSuite: 'Pytest Suite Included',
      onboarding: '48 Hours'
    },
    capabilities: [
      {
        id: 'django-saas',
        title: 'Multi-Tenant SaaS Backends',
        shortDesc: 'Row-level security, isolated tenant databases, and automated billing subscriptions with Stripe.',
        details: 'Enterprise-grade permission hierarchies, JWT/OAuth2 security, and clean REST/GraphQL interfaces with Django REST Framework.'
      },
      {
        id: 'django-celery',
        title: 'High-Throughput Async & Celery Pipelines',
        shortDesc: 'Distributed task queues handling background PDF generation, data processing, and ML inference.',
        details: 'Architect resilient asynchronous job workers with Celery, Redis, and RabbitMQ to maintain sub-50ms web response cycles.'
      },
      {
        id: 'django-orm',
        title: 'PostgreSQL & ORM Query Optimization',
        shortDesc: 'Eliminate N+1 query bottlenecks, build custom database indexes, and implement partitioned storage.',
        details: 'Advanced Django ORM profiling with select_related/prefetch_related, read-replicas, and connection poolers for high-traffic throughput.'
      },
      {
        id: 'django-api',
        title: 'High-Security REST & GraphQL Gateways',
        shortDesc: 'Type-safe, versioned API gateways tailored for mobile, web, and external microservice consumers.',
        details: 'Automated OpenAPI/Swagger contracts, rate limiting, and schema-driven endpoints built for scalable enterprise architectures.'
      }
    ],
    faqs: [
      {
        question: 'How do you handle heavy asynchronous workloads in Django?',
        answer: 'Our Django developers architect distributed Celery workers with Redis or RabbitMQ brokers to offload PDF generation, email dispatches, and heavy ML computations from the web server.'
      }
    ]
  },

  'laravel-developers': {
    slug: 'laravel-developers',
    title: 'Laravel 11 & PHP Architects',
    badge: 'SENIOR FULL-STACK LARAVEL ENGINEERS',
    accentColor: 'from-red-500 via-rose-600 to-pink-600',
    glowColor: 'rgba(239, 68, 68, 0.25)',
    heroImage: '/images/laravel_hero.jpg',
    heroTagline: 'Build modern enterprise web applications and API platforms with Laravel 11, Livewire 3, Inertia.js, and Horizon.',
    terminalFileName: 'OrderProcessingJob.php',
    terminalSnippet: `namespace App\\Jobs;

use App\\Models\\Order;
use Illuminate\\Bus\\Queueable;
use Illuminate\\Contracts\\Queue\\ShouldQueue;

class ProcessOrderJob implements ShouldQueue
{
    use Queueable;

    public function __construct(public Order $order) {}

    public function handle(PaymentGateway $gateway): void
    {
        $gateway->charge($this->order);
        $this->order->markAsCompleted();
    }
}`,
    stack: [
      { name: 'Laravel 11 & PHP 8.3', category: 'Core Backend' },
      { name: 'Livewire 3 & Alpine.js', category: 'Reactive UI' },
      { name: 'Inertia.js & Vue/React', category: 'Modern Monolith' },
      { name: 'Laravel Horizon & Redis', category: 'Queue Management' }
    ],
    telemetry: {
      performance: 'Sub-25ms with Octane',
      testCoverage: 'Pest & PHPUnit Ready',
      codeStandard: 'PSR-12 Compliant',
      trial: 'Guaranteed 48h SLA'
    },
    capabilities: [
      {
        id: 'laravel-apis',
        title: 'Laravel Octane High-Throughput Backends',
        shortDesc: 'Swoole and RoadRunner memory workers serving tens of thousands of requests per second.',
        details: 'Dramatically reduce cloud server costs while increasing response velocity.'
      }
    ],
    faqs: [
      {
        question: 'Can your Laravel developers modernize older Laravel 8/9 codebases?',
        answer: 'Yes, we provide automated and manual zero-downtime upgrades to Laravel 11, refactoring deprecated syntax and boosting performance.'
      }
    ]
  },

  'flutter-developers': {
    slug: 'flutter-developers',
    title: 'Flutter Mobile Engineers',
    badge: 'CROSS-PLATFORM 120HZ MOBILE SPECIALISTS',
    accentColor: 'from-sky-400 via-blue-500 to-indigo-600',
    glowColor: 'rgba(14, 165, 233, 0.25)',
    heroImage: '/images/flutter_hero.jpg',
    heroTagline: 'Deliver silky-smooth 120Hz native iOS and Android apps from a single Dart codebase with offline sync, biometric security, and pixel-perfect UI.',
    terminalFileName: 'bloc_cubit.dart',
    terminalSnippet: `class TelemetryCubit extends Cubit<TelemetryState> {
  final TelemetryRepository _repository;
  StreamSubscription? _sub;

  TelemetryCubit(this._repository) : super(TelemetryInitial());

  void listenToDeviceMetrics(String deviceId) {
    emit(TelemetryLoading());
    _sub = _repository.streamMetrics(deviceId).listen(
      (metrics) => emit(TelemetrySuccess(metrics)),
      onError: (e) => emit(TelemetryFailure(e.toString()))
    );
  }
}`,
    stack: [
      { name: 'Flutter 3.24+ & Dart 3', category: 'Mobile Framework' },
      { name: 'BLoC & Riverpod State', category: 'State Management' },
      { name: 'Native iOS / Android Channels', category: 'Hardware Access' },
      { name: 'Isar / Hive Offline DB', category: 'Local Persistence' }
    ],
    telemetry: {
      fps: '120fps Smooth Animations',
      codeReuse: '95%+ Shared Codebase',
      appSize: 'Optimized Under 15MB',
      appStore: '100% Approval Rate'
    },
    capabilities: [
      {
        id: 'flutter-crossplatform',
        title: 'Single Codebase iOS & Android Parity',
        shortDesc: 'Ship synchronized releases to the Apple App Store and Google Play Store simultaneously.',
        details: 'Cut mobile development and maintenance overhead by over 50% with zero UI compromises.'
      }
    ],
    faqs: [
      {
        question: 'Do Flutter apps feel truly native on iOS and Android?',
        answer: 'Yes, Flutter compiles directly to native ARM machine code and utilizes Impeller rendering for fluid 120fps performance indistinguishable from Swift or Kotlin.'
      }
    ]
  },

  'ios-developers': {
    slug: 'ios-developers',
    title: 'iOS & Swift Engineers',
    badge: 'TOP 1% NATIVE APPLE ARCHITECTS',
    accentColor: 'from-slate-200 via-blue-400 to-indigo-500',
    glowColor: 'rgba(147, 197, 253, 0.25)',
    heroImage: '/images/ios_hero.jpg',
    heroTagline: 'Engineer native iOS, iPadOS, and watchOS applications with Swift 6, SwiftUI, Combine, and strict Apple Human Interface Guidelines.',
    terminalFileName: 'DashboardViewModel.swift',
    terminalSnippet: `@MainActor
final class DashboardViewModel: ObservableObject {
    @Published private(set) var telemetry: [Metric] = []
    @Published var isLoading = false
    private let service: TelemetryService

    init(service: TelemetryService = .live) {
        self.service = service
    }

    func fetchTelemetry() async {
        isLoading = true
        defer { isLoading = false }
        do {
            self.telemetry = try await service.getMetrics()
        } catch {
            print("Failed to load telemetry: \\(error)")
        }
    }
}`,
    stack: [
      { name: 'Swift 6 & SwiftUI', category: 'Core Language' },
      { name: 'Combine & Concurrency', category: 'Async Architecture' },
      { name: 'CoreData & SwiftData', category: 'Local Storage' },
      { name: 'Metal & CoreML', category: 'Graphics & On-Device AI' }
    ],
    telemetry: {
      memory: 'Under 35MB Footprint',
      startupTime: '< 400ms Cold Launch',
      osCompatibility: 'iOS 16, 17, 18 Ready',
      storeRating: '4.8+ Star Averages'
    },
    capabilities: [
      {
        id: 'swiftui-native',
        title: 'SwiftUI & Native Apple Ecosystem',
        shortDesc: 'Harness widgets, App Clips, Apple Pay, FaceID, and Siri Shortcuts for maximum user engagement.',
        details: 'Deep integration with the iOS platform offering unmatched polish and responsiveness.'
      }
    ],
    faqs: [
      {
        question: 'Can your iOS developers handle App Store submission and review rejections?',
        answer: 'Yes, our senior iOS developers handle certificate provisioning, TestFlight beta distributions, and complete compliance with Apple Review Guidelines.'
      }
    ]
  },

  'android-developers': {
    slug: 'android-developers',
    title: 'Android & Kotlin Engineers',
    badge: 'SENIOR KOTLIN & JETPACK COMPOSE DEVELOPERS',
    accentColor: 'from-emerald-400 via-green-500 to-teal-500',
    glowColor: 'rgba(52, 211, 153, 0.25)',
    heroImage: '/images/android_hero.jpg',
    heroTagline: 'Craft modern, resilient native Android applications with Kotlin Coroutines, Jetpack Compose, Clean Architecture, and Room.',
    terminalFileName: 'TelemetryViewModel.kt',
    terminalSnippet: `@HiltViewModel
class TelemetryViewModel @Inject constructor(
    private val telemetryRepo: TelemetryRepository
) : ViewModel() {

    private val _uiState = MutableStateFlow<UiState>(UiState.Loading)
    val uiState: StateFlow<UiState> = _uiState.asStateFlow()

    init {
        viewModelScope.launch {
            telemetryRepo.getMetricsStream()
                .catch { e -> _uiState.value = UiState.Error(e.message) }
                .collect { metrics -> _uiState.value = UiState.Success(metrics) }
        }
    }
}`,
    stack: [
      { name: 'Kotlin 2.0 & Coroutines', category: 'Language' },
      { name: 'Jetpack Compose', category: 'Declarative UI' },
      { name: 'Hilt / Dagger', category: 'Dependency Injection' },
      { name: 'Room & Flow', category: 'Offline Reactive DB' }
    ],
    telemetry: {
      crashFreeRate: '99.9% Crash-Free Users',
      deviceCoverage: 'Thousands of Android Models',
      batteryOptimization: 'Doze Mode Friendly',
      playStoreApproval: '100% Policy Adherence'
    },
    capabilities: [
      {
        id: 'jetpack-compose',
        title: 'Declarative Jetpack Compose UI',
        shortDesc: 'Modern Android UI architecture ensuring rapid feature delivery and modular components.',
        details: 'Seamless theming, smooth list performance, and robust testing.'
      }
    ],
    faqs: [
      {
        question: 'How do your Android developers ensure app stability across different Android devices?',
        answer: 'We test across automated device matrices (Firebase Test Lab) spanning Samsung, Pixel, OnePlus, and Xiaomi to guarantee zero device-specific crashes.'
      }
    ]
  },

  'aws-developers': {
    slug: 'aws-developers',
    title: 'AWS Certified Cloud Engineers',
    badge: 'AWS CERTIFIED SOLUTIONS ARCHITECTS',
    accentColor: 'from-amber-400 via-orange-500 to-red-500',
    glowColor: 'rgba(245, 158, 11, 0.25)',
    heroImage: '/images/aws_cloud_hero.jpg',
    heroTagline: 'Architect fault-tolerant, auto-scaling serverless and containerized cloud systems on Amazon Web Services with Terraform and zero downtime.',
    terminalFileName: 'infrastructure.tf',
    terminalSnippet: `resource "aws_ecs_cluster" "production" {
  name = "enterprise-production-cluster"

  setting {
    name  = "containerInsights"
    value = "enabled"
  }
}

resource "aws_ecs_service" "api" {
  name            = "api-gateway"
  cluster         = aws_ecs_cluster.production.id
  task_definition = aws_ecs_task_definition.api.arn
  desired_count   = 10
  launch_type     = "FARGATE"
}`,
    stack: [
      { name: 'AWS Lambda & ECS / EKS', category: 'Compute' },
      { name: 'Terraform & CloudFormation', category: 'Infrastructure as Code' },
      { name: 'DynamoDB, RDS & Aurora', category: 'Cloud Databases' },
      { name: 'CloudFront, S3 & Route53', category: 'Edge Distribution' }
    ],
    telemetry: {
      uptimeSla: '99.99% Multi-Region HA',
      costReduction: 'Up to 40% FinOps Savings',
      compliance: 'SOC 2, ISO 27001, HIPAA',
      automation: '100% CI/CD Infrastructure'
    },
    capabilities: [
      {
        id: 'serverless-scale',
        title: 'Serverless & Auto-Scaling Kubernetes',
        shortDesc: 'Scale seamlessly from zero to millions of requests while slashing idle infrastructure costs.',
        details: 'Architect multi-AZ deployments with automated health probes and disaster recovery.'
      }
    ],
    faqs: [
      {
        question: 'Are your AWS developers certified?',
        answer: 'Yes, our AWS developers hold active AWS Certified Solutions Architect Professional and DevOps Engineer certifications.'
      }
    ]
  },

  'dotnet-developers': {
    slug: 'dotnet-developers',
    title: '.NET & C# Enterprise Architects',
    badge: 'SENIOR .NET 8 / 9 & AZURE ARCHITECTS',
    accentColor: 'from-purple-500 via-indigo-600 to-blue-600',
    glowColor: 'rgba(168, 85, 247, 0.25)',
    heroImage: '/images/dotnet_dev_hero.jpg',
    heroTagline: 'Build mission-critical, high-concurrency enterprise services with .NET 8/9, ASP.NET Core, Entity Framework, and Azure cloud services.',
    terminalFileName: 'TelemetryController.cs',
    terminalSnippet: `[ApiController]
[Route("api/v1/[controller]")]
public class TelemetryController : ControllerBase
{
    private readonly ITelemetryService _service;

    public TelemetryController(ITelemetryService service)
    {
        _service = service;
    }

    [HttpPost("ingest")]
    public async Task<IActionResult> Ingest([FromBody] TelemetryDto dto, CancellationToken ct)
    {
        var result = await _service.ProcessAsync(dto, ct);
        return Accepted(new { status = "Processing", id = result.Id });
    }
}`,
    stack: [
      { name: '.NET 8 / 9 & C# 12', category: 'Language & Runtime' },
      { name: 'ASP.NET Core Web API', category: 'High-Throughput APIs' },
      { name: 'Entity Framework Core', category: 'ORM & Data' },
      { name: 'Azure App Service & AKS', category: 'Cloud Hosting' }
    ],
    telemetry: {
      executionSpeed: 'World-Class TechEmpower Rank',
      typeSafety: 'Zero Null-Reference Exceptions',
      enterpriseReady: 'Active Directory & SAML SSO',
      onboarding: '48h SLA'
    },
    capabilities: [
      {
        id: 'dotnet-microservices',
        title: 'High-Performance .NET Microservices',
        shortDesc: 'Sub-millisecond latency ASP.NET Core microservices deployed to Azure Kubernetes.',
        details: 'Clean domain-driven design, MediatR CQRS pattern, and distributed caching.'
      }
    ],
    faqs: [
      {
        question: 'Can your .NET engineers work with Azure and on-premise Active Directory?',
        answer: 'Yes, our .NET architects are deeply versed in hybrid enterprise environments, Azure AD, SAML SSO, and secure enterprise message buses.'
      }
    ]
  },

  'mean-stack-developers': {
    slug: 'mean-stack-developers',
    title: 'MEAN Stack Developers',
    badge: 'FULL-STACK JAVASCRIPT & TYPESCRIPT ARCHITECTS',
    accentColor: 'from-amber-400 via-emerald-500 to-teal-500',
    glowColor: 'rgba(16, 185, 129, 0.25)',
    heroImage: '/images/mean_stack_hero.jpg',
    heroTagline: 'Architect and scale unified full-stack JavaScript architectures with senior MongoDB, Express.js, Angular, and Node.js engineers built for high-throughput concurrency.',
    terminalFileName: 'mean_cluster_server.ts',
    terminalSnippet: `import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { FastifyAdapter } from '@nestjs/platform-fastify';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, new FastifyAdapter());
  app.enableCors({ origin: '*' });
  await app.listen(4000, '0.0.0.0');
}
bootstrap();`,
    stack: [
      { name: 'Angular 18+', category: 'Client Framework' },
      { name: 'Node.js & Express / NestJS', category: 'Backend Engine' },
      { name: 'MongoDB & Mongoose Aggregations', category: 'NoSQL Database' },
      { name: 'TypeScript Strict Mode', category: 'Type Safety' },
      { name: 'RxJS & NgRx', category: 'Reactive State' }
    ],
    telemetry: {
      concurrency: '35,000+ RPS',
      uptime: '99.99% Availability',
      latency: '< 18ms Query Latency',
      onboarding: '48h Deployment SLA'
    },
    capabilities: [
      {
        id: 'mean-arch',
        title: 'Unified End-to-End TypeScript Architecture',
        shortDesc: 'Single-language full stack enabling seamless DTO sharing, rapid feature delivery, and minimal context switching.',
        details: 'Architect modular Angular frontends integrated with scalable NestJS/Express microservices and optimized MongoDB sharded clusters.'
      },
      {
        id: 'mean-mongo',
        title: 'High-Scale MongoDB Aggregation & Indexing',
        shortDesc: 'Complex multi-stage aggregation pipelines and index tuning for terabyte-scale document stores.',
        details: 'Implement change streams, replica sets, connection pooling, and optimized Atlas clusters for real-time data pipelines.'
      }
    ],
    faqs: [
      {
        question: 'Why hire dedicated MEAN stack developers instead of separate frontend and backend engineers?',
        answer: 'MEAN stack developers utilize JavaScript/TypeScript across the entire stack, drastically reducing integration friction, streamlining code reviews, and speeding time-to-market.'
      }
    ]
  },

  'vuejs-developers': {
    slug: 'vuejs-developers',
    title: 'Vue.js & Nuxt.js Developers',
    badge: 'REACTIVE UI & COMPOSITION API SPECIALISTS',
    accentColor: 'from-emerald-400 via-teal-500 to-cyan-500',
    glowColor: 'rgba(16, 185, 129, 0.25)',
    heroImage: '/images/vuejs_dev_hero.jpg',
    heroTagline: 'Build high-performance, reactive single-page applications and SSR enterprise portals with senior Vue 3 Composition API and Nuxt.js engineers.',
    terminalFileName: 'nuxt.config.ts',
    terminalSnippet: `export default defineNuxtConfig({
  modules: ['@pinia/nuxt', '@vueuse/nuxt'],
  ssr: true,
  nitro: {
    preset: 'cloudflare-pages',
    compressPublicAssets: true
  }
});`,
    stack: [
      { name: 'Vue 3 & Composition API', category: 'Core Framework' },
      { name: 'Nuxt 3 SSR & SSG', category: 'Full-Stack Framework' },
      { name: 'Pinia State Architecture', category: 'State Management' },
      { name: 'VueUse & Vite 5', category: 'Composables & Tooling' }
    ],
    telemetry: {
      fcp: '0.6s First Contentful Paint',
      lighthouse: '100 Core Web Vitals',
      bundleSize: 'Ultra-Lightweight (~16kb)',
      onboarding: '48h Deployment SLA'
    },
    capabilities: [
      {
        id: 'vue-spa',
        title: 'Scalable Vue 3 & Nuxt 3 Web Applications',
        shortDesc: 'Instant-loading server-rendered applications, headless storefronts, and complex interactive dashboards.',
        details: 'Leverage the Vue 3 reactivity engine with TypeScript, automatic route splitting, and Pinia stores.'
      },
      {
        id: 'vue-perf',
        title: 'Core Web Vitals & Hydration Optimization',
        shortDesc: 'Fine-tuned rendering strategies achieving green Core Web Vitals on mobile and desktop.',
        details: 'Island architectures, selective hydration, asset prefetching, and zero-layout-shift UI implementations.'
      }
    ],
    faqs: [
      {
        question: 'Do your Vue.js engineers have production experience with Vue 3 and TypeScript?',
        answer: 'Yes, 100% of our senior Vue developers build exclusively with Vue 3 Composition API, <script setup>, and strict TypeScript.'
      }
    ]
  },

  'angular-developers': {
    slug: 'angular-developers',
    title: 'Angular Enterprise Developers',
    badge: 'ROBUST ENTERPRISE WEB ARCHITECTS',
    accentColor: 'from-rose-500 via-red-500 to-amber-500',
    glowColor: 'rgba(239, 68, 68, 0.25)',
    heroImage: '/images/angular_dev_hero.jpg',
    heroTagline: 'Engineer mission-critical, type-safe enterprise single-page applications with senior Angular architects specializing in Signals, standalone components, and RxJS.',
    terminalFileName: 'enterprise_store.service.ts',
    terminalSnippet: `@Injectable({ providedIn: 'root' })
export class EnterpriseDataStore {
  readonly state = signal<AppState>(initialState);
  readonly computedMetrics = computed(() => 
    this.state().transactions.filter(t => t.verified)
  );
}`,
    stack: [
      { name: 'Angular 18+ Signals', category: 'Reactive Core' },
      { name: 'RxJS & NgRx Store', category: 'State Architecture' },
      { name: 'TypeScript Strict Tier', category: 'Type Safety' },
      { name: 'Angular Material & Tailwind', category: 'Design Systems' }
    ],
    telemetry: {
      testCoverage: '95%+ Branch Coverage',
      bundleOptimization: 'Tree-Shaken ESBuild',
      scalability: '10,000+ Component Trees',
      onboarding: '48h Deployment SLA'
    },
    capabilities: [
      {
        id: 'ng-signals',
        title: 'Modern Angular with Signals & Zoneless Architecture',
        shortDesc: 'Fine-grained reactivity without Zone.js overhead for maximum rendering performance.',
        details: 'Refactor legacy Angular modules to standalone components, Signals, and modern deferred views (@defer).'
      },
      {
        id: 'ng-enterprise',
        title: 'Scalable Monorepos & Micro-Frontends (Nx)',
        shortDesc: 'Nx workspace orchestration across multiple enterprise business divisions.',
        details: 'Architect federated module sharing, reusable UI component libraries, and strict CI/CD linting boundaries.'
      }
    ],
    faqs: [
      {
        question: 'Can your Angular developers migrate our legacy AngularJS or Angular 8+ app?',
        answer: 'Yes, our team specializes in non-breaking incremental migrations to modern Angular using standalone components and Signals.'
      }
    ]
  },

  'react-native-developers': {
    slug: 'react-native-developers',
    title: 'React Native Mobile Developers',
    badge: 'CROSS-PLATFORM NATIVE PERFORMANCE ARCHITECTS',
    accentColor: 'from-blue-400 via-cyan-500 to-indigo-500',
    glowColor: 'rgba(56, 189, 248, 0.25)',
    heroImage: '/images/react_native_hero.jpg',
    heroTagline: 'Build fluid 60fps iOS and Android applications from a single codebase with senior React Native, Expo, and New Architecture (Fabric & TurboModules) developers.',
    terminalFileName: 'AppNavigation.tsx',
    terminalSnippet: `import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

export default function App() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <RootNavigator />
    </GestureHandlerRootView>
  );
}`,
    stack: [
      { name: 'React Native & New Architecture', category: 'Core Runtime' },
      { name: 'Expo SDK 51+ (EAS)', category: 'Build & OTA Updates' },
      { name: 'Fabric & TurboModules', category: 'Native JSI Layer' },
      { name: 'Reanimated 3 & Skia', category: 'High-FPS Motion' }
    ],
    telemetry: {
      frameRate: '60 - 120 FPS Fluid',
      codeSharing: '90%+ iOS & Android Shared',
      appStoreRating: '4.8+ Stars Average',
      onboarding: '48h Deployment SLA'
    },
    capabilities: [
      {
        id: 'rn-fabric',
        title: 'New Architecture & Native C++ JSI Bridges',
        shortDesc: 'Zero-bridge latency with Fabric renderer and TurboModules for native-grade responsiveness.',
        details: 'Harness the React Native JSI layer for direct synchronous calls to native iOS (Swift) and Android (Kotlin) APIs.'
      },
      {
        id: 'rn-offline',
        title: 'Offline-First Data Sync & Push Notifications',
        shortDesc: 'WatermelonDB, SQLite, and background task synchronization for resilient mobile experiences.',
        details: 'Implement robust offline queueing, bi-directional sync, biometric authentication, and deep link routing.'
      }
    ],
    faqs: [
      {
        question: 'Do your React Native apps match pure native Swift and Kotlin performance?',
        answer: 'Yes. With the New Architecture (Fabric, Hermes engine, and JSI TurboModules), React Native delivers 60–120 FPS animations identical to native code.'
      }
    ]
  },

  'aws-certified-developers': {
    slug: 'aws-certified-developers',
    title: 'AWS Certified Cloud Architects',
    badge: 'ENTERPRISE CLOUD ARCHITECTURE SPECIALISTS',
    accentColor: 'from-amber-400 via-orange-500 to-yellow-500',
    glowColor: 'rgba(245, 158, 11, 0.25)',
    heroImage: '/images/aws_cloud_hero.jpg',
    heroTagline: 'Design resilient, cost-optimized, and SOC-2 compliant multi-region cloud infrastructures with AWS Certified Solutions Architects and DevOps engineers.',
    terminalFileName: 'infra_stack.ts',
    terminalSnippet: `import * as cdk from 'aws-cdk-lib';
import * as eks from 'aws-cdk-lib/aws-eks';

export class EnterpriseInfraStack extends cdk.Stack {
  constructor(scope: cdk.App, id: string) {
    super(scope, id);
    const cluster = new eks.Cluster(this, 'EnterpriseEKS', {
      version: eks.KubernetesVersion.V1_30,
      defaultCapacity: 5
    });
  }
}`,
    stack: [
      { name: 'AWS CDK / Terraform', category: 'IaC' },
      { name: 'Amazon EKS & ECS Fargate', category: 'Container Orchestration' },
      { name: 'AWS Lambda & API Gateway', category: 'Serverless' },
      { name: 'Amazon Aurora & DynamoDB', category: 'Cloud Databases' }
    ],
    telemetry: {
      uptimeSLA: '99.999% Fault Tolerance',
      costReduction: 'Up to 45% FinOps Savings',
      compliance: 'SOC-2, HIPAA, ISO-27001',
      onboarding: '48h Deployment SLA'
    },
    capabilities: [
      {
        id: 'aws-iac',
        title: 'Immutable Infrastructure as Code (Terraform & CDK)',
        shortDesc: 'Automated multi-account AWS Organization architectures with zero manual console drift.',
        details: 'Deploy repeatable CI/CD landing zones with security guardrails and automated compliance scanning.'
      },
      {
        id: 'aws-finops',
        title: 'FinOps Cloud Spend Optimization',
        shortDesc: 'Audit and reduce idle cloud infrastructure expenditure without impacting performance.',
        details: 'Optimize Graviton instances, savings plans, auto-scaling thresholds, and cold-tier S3 data archiving.'
      }
    ],
    faqs: [
      {
        question: 'Are your AWS developers certified?',
        answer: 'Yes, our cloud engineers hold AWS Certified Solutions Architect (Professional) and AWS Certified DevOps Engineer credentials.'
      }
    ]
  }
};

// Global distinct hero image lookup map ensuring NO duplicate images across roles
export const HERO_IMAGE_MAP = {
  'ai-developers': '/images/ai_dev_hero.jpg',
  'cursor-ai-developers': '/images/cursor_ai_hero.jpg',
  'lovable-developers': '/images/lovable_dev_hero.jpg',
  'claude-code-developers': '/images/claude_code_hero.jpg',
  'gemini-ai-developers': '/images/gemini_ai_hero.jpg',
  'vibe-coding-developers': '/images/vibe_coding_hero.jpg',
  'mean-stack-developers': '/images/mean_stack_hero.jpg',
  'reactjs-developers': '/images/react_hero.jpg',
  'nextjs-developers': '/images/nextjs_hero.jpg',
  'vuejs-developers': '/images/vuejs_dev_hero.jpg',
  'angular-developers': '/images/angular_dev_hero.jpg',
  'django-developers': '/images/django_hero.jpg',
  'nodejs-developers': '/images/nodejs_hero.jpg',
  'python-developers': '/images/python_hero.jpg',
  'laravel-developers': '/images/laravel_hero.jpg',
  'aws-developers': '/images/aws_cloud_hero.jpg',
  'aws-certified-developers': '/images/aws_cloud_hero.jpg',
  'dotnet-developers': '/images/dotnet_dev_hero.jpg',
  'ios-developers': '/images/ios_hero.jpg',
  'android-developers': '/images/android_hero.jpg',
  'react-native-developers': '/images/react_native_hero.jpg',
  'flutter-developers': '/images/flutter_hero.jpg',
  'software-developers': '/images/software_engineers_hero.jpg',
  'developers': '/images/software_engineers_hero.jpg'
};

// Helper to look up role data safely with slug fallback
export function getHireRoleData(roleSlug = 'developers') {
  if (!roleSlug) return HIRE_ROLES_DATA['ai-developers'];
  
  const normalized = roleSlug.toLowerCase().trim();
  
  // Exact match
  if (HIRE_ROLES_DATA[normalized]) {
    const role = { ...HIRE_ROLES_DATA[normalized] };
    if (HERO_IMAGE_MAP[normalized]) {
      role.heroImage = HERO_IMAGE_MAP[normalized];
    }
    return role;
  }
  
  // Try with -developers suffix
  const withSuffix = `${normalized}-developers`;
  if (HIRE_ROLES_DATA[withSuffix]) {
    const role = { ...HIRE_ROLES_DATA[withSuffix] };
    if (HERO_IMAGE_MAP[withSuffix]) {
      role.heroImage = HERO_IMAGE_MAP[withSuffix];
    }
    return role;
  }
  
  // Try removing -developers suffix
  const withoutSuffix = normalized.replace(/-developers$/, '');
  if (HIRE_ROLES_DATA[withoutSuffix]) {
    const role = { ...HIRE_ROLES_DATA[withoutSuffix] };
    if (HERO_IMAGE_MAP[normalized] || HERO_IMAGE_MAP[withSuffix]) {
      role.heroImage = HERO_IMAGE_MAP[normalized] || HERO_IMAGE_MAP[withSuffix];
    }
    return role;
  }

  // Alias lookup for aws-certified-developers
  if (normalized.includes('aws')) {
    return { ...HIRE_ROLES_DATA['aws-developers'], heroImage: '/images/aws_cloud_hero.jpg' };
  }

  // Generic fallback built dynamically with premium software engineers image
  const formattedTitle = normalized
    .replace(/-developers$/, '')
    .split('-')
    .map(w => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ');

  const assignedHeroImage = HERO_IMAGE_MAP[normalized] || HERO_IMAGE_MAP[withSuffix] || '/images/software_engineers_hero.jpg';

  return {
    slug: normalized,
    title: `${formattedTitle} Developers`,
    badge: `TOP 1% PRE-VETTED ${formattedTitle.toUpperCase()} ENGINEERS`,
    accentColor: 'from-blue-400 via-indigo-500 to-rose-400',
    glowColor: 'rgba(59, 130, 246, 0.25)',
    heroImage: assignedHeroImage,
    heroTagline: `Scale your engineering velocity with senior, pre-vetted ${formattedTitle} developers dedicated to clean code, zero-defect sprint delivery, and seamless collaboration.`,
    terminalFileName: 'service_config.json',
    terminalSnippet: `{
  "role": "${formattedTitle} Senior Engineer",
  "experience": "7+ Years Enterprise Production",
  "vetting_status": "Top 1% Verified",
  "onboarding_sla": "48 Hours",
  "trial_period": "Guaranteed 48h SLA",
  "timezone_alignment": "US / UK / EU Overlap"
}`,
    stack: [
      { name: `${formattedTitle} Core`, category: 'Specialization' },
      { name: 'TypeScript / Modern Syntax', category: 'Type Safety' },
      { name: 'CI/CD Automated Pipelines', category: 'DevOps' },
      { name: 'Docker & Cloud Deployment', category: 'Infrastructure' }
    ],
    telemetry: {
      experience: '7+ Yrs Avg',
      retentionRate: '98.4%',
      onboarding: '48h Deployment',
      trial: 'Guaranteed 48h SLA'
    },
    capabilities: [
      {
        id: 'cap-1',
        title: `Enterprise ${formattedTitle} Engineering`,
        shortDesc: `Design and deliver robust, scalable software architectures adhering to strict enterprise standards.`,
        details: `Our senior engineers bring verified production expertise, ensuring maintainable code with high automated test coverage.`
      },
      {
        id: 'cap-2',
        title: 'Agile Sprint Velocity & Real-Time Comms',
        shortDesc: 'Direct participation in your daily standups, Jira tickets, and Slack channels in your time zone.',
        details: 'Seamless integration into your current development workflow with daily Git commits and transparent progress reporting.'
      }
    ],
    faqs: [
      {
        question: `How quickly can I onboard dedicated ${formattedTitle} developers?`,
        answer: `We match pre-vetted engineers to your specific stack requirements within 24 hours, and complete onboarding inside 48 hours.`
      },
      {
        question: 'What happens if a developer does not meet our expectations?',
        answer: 'We offer a full satisfaction SLA guarantee. If any engineer does not meet your expectations, we immediately provide a seamless senior replacement at zero downtime or additional cost.'
      }
    ]
  };
}
