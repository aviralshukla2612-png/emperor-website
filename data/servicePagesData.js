// ==========================================
// EMPEROR SMART SOLUTIONS - SERVICE PAGES DATA
// Fully serializable across Next.js RSC Boundaries
// ==========================================

const COMMON_BEST_PRACTICES = [
  {
    id: 'our-process',
    title: 'Our Process',
    description: 'We tailor every architecture based on domain complexity, regulatory compliance, and peak concurrency thresholds to ensure verifiable software reliability.',
    image: '/images/practices/process.jpg'
  },
  {
    id: 'consulting',
    title: 'Consulting',
    description: 'We audit legacy codebases, design cloud-native system topologies, and roadmap AI workflows to guarantee maximum return on technology investments.',
    image: '/images/practices/consulting.jpg'
  },
  {
    id: 'design',
    title: 'Design',
    description: 'Human-centric UI/UX and design system engineering aligned with enterprise accessibility, responsive ergonomics, and frictionless user flows.',
    image: '/images/practices/design.jpg'
  },
  {
    id: 'development',
    title: 'Development',
    description: 'Modern type-safe engineering utilizing Next.js, TypeScript, Python, and microservices with strict unit test coverage and clean architecture patterns.',
    image: '/images/practices/development.jpg'
  },
  {
    id: 'testing',
    title: 'Testing',
    description: 'End-to-end automated testing suites covering unit, integration, stress, and security vulnerability scans to guarantee zero runtime regressions.',
    image: '/images/practices/testing.jpg'
  },
  {
    id: 'devops',
    title: 'DevOps',
    description: 'Automated CI/CD deployment pipelines, infrastructure as code, containerized Kubernetes orchestration, and round-the-clock reliability engineering.',
    image: '/images/practices/devops.jpg'
  },
  {
    id: 'collaboration',
    title: 'Collaboration/Customer',
    description: 'Transparent Agile sprints with sprint demos, milestone sign-offs, and dedicated project managers keeping all stakeholders aligned.',
    image: '/images/practices/collaboration.jpg'
  }
];

// ==========================================
// 1. AI SOLUTIONS
// ==========================================

export const ragAsAServiceConfig = {
  hero: {
    bgImage: '/logo/rag.png',
    breadcrumb: 'AI Solutions / RAG As A Service',
    titleLine1: 'Enterprise RAG As A Service',
    titleLine2Gradient: '& Vector Search Intelligence',
    subheadline: 'Eliminate LLM hallucinations by connecting your proprietary documentation, CRM data, and databases to real-time vector embeddings with hybrid semantic search.',
    ctaPrimary: 'Discuss Your AI Project',
    ctaSecondary: 'View AI Case Studies'
  },
  serviceStoriesTitlePrefix: 'Our ',
  serviceStoriesTitle: 'Enterprise RAG AI Services',
  serviceStoriesImage: '/images/software-story-developer.jpg',
  serviceStories: [
    {
      id: 'rag-consulting',
      title: 'RAG Architecture & Strategy Consulting',
      heading: "Evaluating your enterprise data pipelines for zero hallucination risk",
      description: "Navigating vector databases, embedding models, and contextual retrieval can be challenging. Our RAG advisory and architectural consulting services evaluate your document repositories, query patterns, and compliance requirements to build a bulletproof knowledge retrieval strategy.",
      benefits: [
        'Vector Database Evaluation & TCO Audit',
        'Hybrid Semantic Search & Reranking Architecture',
        'Document Parsing & Chunking Feasibility Analysis'
      ],
      ctaText: 'Start with RAG Consulting',
      ctaHref: '/contact'
    },
    {
      id: 'vector-engineering',
      title: 'Custom Vector Database Engineering',
      heading: 'Sub-50ms hybrid dense-sparse vector recall over tens of millions of documents',
      description: 'Deploy enterprise-grade Qdrant, Pinecone, or pgvector clusters optimized with HNSW indexing, quantization, and hybrid BM25 lexical search designed for high-concurrency production throughput.',
      benefits: [
        'Multi-Tenant Isolated Vector Namespaces',
        'HNSW Graph Indexing with Scalar Quantization',
        'Sub-30ms P99 Vector Search Recall SLA'
      ],
      ctaText: 'Deploy Vector Cluster',
      ctaHref: '/contact'
    },
    {
      id: 'document-parsing',
      title: 'Intelligent Document & PDF Pipelines',
      heading: 'Parse complex multi-column PDFs, tables, and scans without losing hierarchy',
      description: 'Transform messy corporate PDFs, Excel sheets, scanned receipts, and technical manuals into clean markdown representations with semantic hierarchy intact for optimal chunking and retrieval.',
      benefits: [
        'Layout-Aware Table & Form OCR Extraction',
        'Recursive Semantic Chunking Algorithms',
        'Automated Metadata Tagging & Provenance Tracking'
      ],
      ctaText: 'Build Parsing Pipeline',
      ctaHref: '/contact'
    },
    {
      id: 'reranking-guardrails',
      title: 'Reranking & Hallucination Guardrails',
      heading: 'Cross-encoder reranking that compresses context and eliminates hallucinations',
      description: 'Filter noise and re-order vector chunks with cross-encoder rerankers before feeding context into the LLM, coupled with real-time Ragas faithfulness scoring and deterministic fallback handlers.',
      benefits: [
        'Cohere & BGE Cross-Encoder Integration',
        'Automated Faithfulness & Relevance Scoring',
        'Fallback Handlers for Ungrounded User Prompts'
      ],
      ctaText: 'Implement Guardrails',
      ctaHref: '/contact'
    },
    {
      id: 'enterprise-rbac',
      title: 'Enterprise RBAC & Document Security',
      heading: 'Strict user-level permission filters at the embedding retrieval layer',
      description: 'Ensure employees and customers only retrieve answers from documents they are authorized to view with embedding-level Access Control Lists (ACLs) and SSO group synchronization.',
      benefits: [
        'Active Directory & Okta SSO Group Sync',
        'Row-Level Vector Security Filters',
        'SOC-2 & HIPAA Auditable Query Logs'
      ],
      ctaText: 'Secure Your Knowledge Base',
      ctaHref: '/contact'
    },
    {
      id: 'private-cloud',
      title: 'Private VPC & Air-Gapped Hosting',
      heading: 'Host open-weight models within your own private cloud or on-premises GPU cluster',
      description: 'Keep 100% of proprietary company data within your own perimeter by deploying vLLM, TensorRT-LLM, and Llama 3 on dedicated GPU infrastructure with zero data leakage.',
      benefits: [
        'Zero Third-Party Model Training or Retention',
        'Air-Gapped On-Premises GPU Topologies',
        'Full HIPAA, GDPR & Financial Compliance'
      ],
      ctaText: 'Deploy in Private Cloud',
      ctaHref: '/contact'
    },
    {
      id: 'streaming-ui',
      title: 'Streaming Citations UI & Enterprise Chat',
      heading: 'Full-stack enterprise chat interface with verifiable clickable source citations',
      description: 'Deliver consumer-grade conversational search experiences with real-time token streaming, clickable page references, feedback analytics, and customizable enterprise white-label themes.',
      benefits: [
        'Exact Page & Paragraph Footnote Deep-Links',
        'Real-Time WebSocket Token Streaming',
        'Customizable White-Label Dark/Light Design'
      ],
      ctaText: 'Launch RAG Chat Interface',
      ctaHref: '/contact'
    }
  ],
  pillars: [
    {
      icon: 'Database',
      title: 'Vector Database Topologies',
      subtitle: 'Hybrid Semantic Retrieval',
      description: 'Deploy Qdrant, Pinecone, and pgvector clusters tuned for sub-50ms hybrid dense-sparse vector recall over tens of millions of documents.'
    },
    {
      icon: 'Search',
      title: 'Contextual Document Chunking',
      subtitle: 'Recursive Semantic Splitting',
      description: 'Intelligent document processing pipelines for complex PDFs, spreadsheets, scans, and tables using layout-aware parser models.'
    },
    {
      icon: 'ShieldCheck',
      title: 'Enterprise RBAC & Guardrails',
      subtitle: 'Zero Data Leakage',
      description: 'Strict role-based access control filters at the embedding level ensuring users only receive answers they are authorized to view.'
    }
  ],
  solutions: {
    titleLine1: 'Enterprise RAG AI',
    titleLine2Gradient: 'Retrieval Solutions',
    titleLine3: 'We Specialize In',
    cards: [
      { number: '01', title: 'Hybrid Dense/Sparse Search', description: 'Combines BM25 keyword matching with OpenAI / Cohere embeddings for maximum semantic accuracy.', icon: 'Database', image: '/images/rag_ai_advantage.jpg', stack: ['Qdrant', 'Pinecone', 'pgvector'] },
      { number: '02', title: 'Reranking & Context Compression', description: 'Integrates Cohere Rerank and cross-encoders to eliminate noise before feeding context into LLM context windows.', icon: 'Cpu', image: '/images/agentic_ai_advantage.jpg', stack: ['Cohere', 'BGE', 'Cross-Encoder'] },
      { number: '03', title: 'Document Parsing Pipelines', description: 'Handles complex multi-column PDFs, financial tables, and scanned receipts with OCR and structural preservation.', icon: 'Binary', image: '/images/practices/process.jpg', stack: ['Unstructured', 'PyMuPDF', 'LlamaParse'] },
      { number: '04', title: 'Guardrails & Hallucination Checks', description: 'Automated evaluation pipelines measuring context recall, precision, and faithfulness before streaming responses.', icon: 'ShieldCheck', image: '/images/practices/testing.jpg', stack: ['Ragas', 'TruLens', 'NeMo Guardrails'] },
      { number: '05', title: 'Streaming Citations UI', description: 'Real-time WebSocket streaming with clickable footnote citations pointing directly to exact source document pages.', icon: 'Globe', image: '/images/practices/development.jpg', stack: ['Next.js', 'FastAPI', 'WebSockets'] },
      { number: '06', title: 'Private VPC LLM Hosting', description: 'Host open-weight models (Llama 3, Mistral) on dedicated GPU clusters for full HIPAA and SOC-2 data isolation.', icon: 'Server', image: '/images/practices/devops.jpg', stack: ['vLLM', 'Ollama', 'AWS Bedrock'] }
    ]
  },
  advantage: {
    tag: 'WHY EMPEROR RAG',
    titleLine1: 'The Emperor RAG Advantage: ',
    titleLine2Gradient: 'Zero Hallucinations',
    subtitle: 'We engineer verifiable enterprise knowledge systems that cite sources, enforce data security, and scale cost-effectively.',
    image: '/images/rag_ai_advantage.jpg',
    stories: [
      {
        id: 'accuracy',
        icon: 'ShieldCheck',
        title: '99.4% VERIFIABLE ACCURACY',
        heading: 'Source-Attributed Answers with Zero Hallucination Risk',
        description: 'Our proprietary retrieval-rerank pipelines ensure every token generated by the LLM is mathematically grounded in your verified documents.',
        benefits: ['Exact page number & paragraph citations', 'Automated hallucination metric scoring', 'Deterministic fallbacks for ungrounded queries']
      },
      {
        id: 'privacy',
        icon: 'Lock',
        title: 'DATA SOVEREIGNTY',
        heading: 'Air-Gapped and Private Cloud Deployments',
        description: 'Your enterprise knowledge never trains public models. We deploy within your AWS, Azure, or on-premises GPU environments.',
        benefits: ['HIPAA, GDPR & SOC-2 compliance', 'Zero data retention agreements with model providers', 'End-to-end vector encryption at rest']
      },
      {
        id: 'latency',
        icon: 'Zap',
        title: 'SUB-SECOND LATENCY & CACHING',
        heading: 'Semantic Caching & High-Throughput Ingestion',
        description: 'Intelligent multi-tier vector caching and distributed embedding workers deliver sub-800ms end-to-end question answering over millions of enterprise records.',
        benefits: ['Redis & pgvector semantic caching', 'Batch embedding pipelines with auto-retry', 'Multi-tenant isolation and rate limiting']
      },
      {
        id: 'hybrid',
        icon: 'BrainCircuit',
        title: 'HYBRID RE-RANKING AT SCALE',
        heading: 'Cross-Encoder Precision Over Massive Corpora',
        description: 'Combines BM25 lexical keyword search with dense Cohere and BGE embeddings, re-ranked dynamically to eliminate false positives and compress context.',
        benefits: ['Dense & sparse hybrid reciprocal rank fusion (RRF)', 'Layout-aware chunking for complex tables & scans', 'Context compression reducing token overhead by up to 60%']
      }
    ]
  },
  process: {
    tag: 'Our Process',
    titleLine1: 'A closer look at our custom software',
    titleLine2Gradient: 'development methods and practices',
    note: '** We usually tailor our process based on the project requirements and business goals.'
  },
  bestPractices: COMMON_BEST_PRACTICES,
  faqs: [
    { question: 'What is RAG and how does it prevent hallucinations?', answer: 'Retrieval-Augmented Generation (RAG) fetches exact relevant snippets from your verified documents before asking the LLM to generate an answer, grounding the output in factual sources rather than relying on memorized training data.' },
    { question: 'Can RAG handle complex PDFs, tables, and charts?', answer: 'Yes. We utilize layout-aware document parsers that convert tabular data into markdown tables and preserve parent-child document hierarchies so numerical accuracy is maintained.' },
    { question: 'Where is our company data hosted?', answer: 'We deploy RAG pipelines entirely within your private cloud (AWS, Azure, GCP) or on-premises infrastructure. Your data is never exposed to public LLM training sets.' }
  ]
};

export const agenticAiConfig = {
  hero: {
    bgImage: '/logo/agai.png',
    breadcrumb: 'AI Solutions / Agentic AI',
    titleLine1: 'Autonomous Multi-Agent Swarms',
    titleLine2Gradient: '& Enterprise AI Orchestration',
    subheadline: 'Deploy goal-oriented AI agents capable of planning complex multi-step workflows, executing software APIs, querying databases, and requesting human verification.',
    ctaPrimary: 'Discuss Your AI Project',
    ctaSecondary: 'Explore AI Stacks'
  },
  pillars: [
    {
      icon: 'BrainCircuit',
      title: 'Multi-Agent Swarm Architectures',
      subtitle: 'Collaborative Task Solving',
      description: 'Orchestrate teams of specialized agents (Researcher, Coder, Critic, Validator) that break down enterprise objectives into verifiable steps.'
    },
    {
      icon: 'Terminal',
      title: 'Tool Calling & API Execution',
      subtitle: 'Deterministic Real-World Action',
      description: 'Empower agents to interact with Jira, Salesforce, Stripe, PostgreSQL, and custom REST APIs safely using sandboxed runtime environments.'
    },
    {
      icon: 'ShieldCheck',
      title: 'Human-in-the-Loop Governance',
      subtitle: 'Critical Decision Gates',
      description: 'Built-in approval breakpoints requiring manager sign-off for financial transactions, data mutations, and public-facing communications.'
    }
  ],
  solutions: {
    titleLine1: 'Autonomous Agentic AI',
    titleLine2Gradient: 'Workflow Solutions',
    titleLine3: 'We Specialize In',
    cards: [
      { number: '01', title: 'Task Decomposition & Planning', description: 'Agents formulate dynamic multi-step plans with self-reflection and re-planning upon encountering execution errors.', icon: 'BrainCircuit', image: '/images/agentic_ai_advantage.jpg', stack: ['LangGraph', 'CrewAI', 'AutoGen'] },
      { number: '02', title: 'Sandboxed Tool Calling', description: 'Secure execution of Python code, SQL queries, and third-party SaaS integrations inside isolated container runtimes.', icon: 'Terminal', image: '/images/practices/development.jpg', stack: ['Docker', 'E2B', 'OpenAPI'] },
      { number: '03', title: 'Long-Term Memory Systems', description: 'Episodic and semantic memory systems storing previous conversations, preferences, and task outcomes.', icon: 'Database', image: '/images/rag_ai_advantage.jpg', stack: ['MemGPT', 'Zep', 'Qdrant'] },
      { number: '04', title: 'Multi-Agent Consensus Swarms', description: 'Coordinated agent networks where draft outputs are reviewed, debated, and approved before final delivery.', icon: 'Layers', image: '/images/practices/process.jpg', stack: ['LlamaIndex', 'LangChain', 'Pydantic'] },
      { number: '05', title: 'Human-in-the-Loop Interfaces', description: 'Interactive dashboard showing agent reasoning steps with one-click approve, modify, or reject controls.', icon: 'CheckCircle2', image: '/images/practices/design.jpg', stack: ['Next.js 15', 'Tailwind', 'WebSockets'] },
      { number: '06', title: 'Observability & Cost Tracking', description: 'Real-time trace visualization of LLM tokens, latency, tool calls, and error rates across all agent runs.', icon: 'Activity', image: '/images/practices/devops.jpg', stack: ['LangSmith', 'Langfuse', 'OpenTelemetry'] }
    ]
  },
  advantage: {
    tag: 'AUTONOMOUS IMPACT',
    titleLine1: 'Why Enterprise Swarms ',
    titleLine2Gradient: 'Outperform Single Prompts',
    subtitle: 'Autonomous agents move beyond passive chat by taking real actions, validating results, and self-correcting mistakes.',
    image: '/images/agentic_ai_advantage.jpg',
    stories: [
      {
        id: 'efficiency',
        icon: 'Zap',
        title: '10X OPERATIONAL VELOCITY',
        heading: 'Automate Complex Multi-Department Workflows',
        description: 'From invoice reconciliation to security log analysis, agents operate 24/7 with zero latency and full audit logs.',
        benefits: ['Self-healing workflow retry logic', 'Auditable reasoning step trace', 'Drastic reduction in manual backlog']
      },
      {
        id: 'tool-calling',
        icon: 'Workflow',
        title: 'DETERMINISTIC TOOL EXECUTION',
        heading: 'Sandboxed Code & Secure API Orchestration',
        description: 'Agents interface directly with internal databases, ERP systems, and cloud infrastructure within isolated execution sandboxes.',
        benefits: ['Granular RBAC tool execution permissions', 'Automated rollbacks on transaction failures', 'Comprehensive execution telemetry & metrics']
      },
      {
        id: 'governance',
        icon: 'ShieldCheck',
        title: 'HUMAN-IN-THE-LOOP SAFEGUARDS',
        heading: 'Critical Approval Breakpoints & Policy Gates',
        description: 'Ensure mission-critical decisions require explicit managerial sign-off while routine operations execute at autonomous machine speed.',
        benefits: ['Configurable supervisor approval thresholds', 'Real-time WebSocket review queues', 'Full regulatory compliance audit trails']
      },
      {
        id: 'swarms',
        icon: 'Bot',
        title: 'MULTI-AGENT COLLABORATION',
        heading: 'Specialized Agent Pods with Cross-Verification',
        description: 'Deploy swarms of specialized planner, coder, critic, and verifier agents that review and validate each other’s work before finalizing output.',
        benefits: ['Consensus-driven output validation', 'Dynamic task re-planning on edge cases', 'Lower error rates than monolithic prompts']
      }
    ]
  },
  bestPractices: COMMON_BEST_PRACTICES,
  faqs: [
    { question: 'How do agents differ from standard chatbots?', answer: 'Chatbots only respond with text. Autonomous agents can plan multi-step workflows, execute code, call external APIs, query live databases, and verify their own results.' },
    { question: 'How do you ensure agents do not perform unauthorized actions?', answer: 'We implement strict tool permission schemas, sandbox environments, and mandatory Human-in-the-Loop checkpoints for critical mutations.' }
  ]
};

export const generativeAiConfig = {
  hero: {
    bgImage: '/logo/gai.png',
    breadcrumb: 'AI Solutions / Generative AI',
    titleLine1: 'Custom Generative AI Platforms',
    titleLine2Gradient: '& Fine-Tuned Domain LLMs',
    subheadline: 'Train, fine-tune, and deploy proprietary large language and diffusion models customized for your enterprise domain data with production latency and safety guardrails.',
    ctaPrimary: 'Discuss Your AI Project',
    ctaSecondary: 'Explore Capabilities'
  },
  pillars: [
    {
      icon: 'Cpu',
      title: 'Domain LLM Fine-Tuning',
      subtitle: 'LoRA, QLoRA & Full Tuning',
      description: 'Specialize Llama 3, Mistral, and Qwen models on legal, financial, or medical datasets to master domain terminology and formatting.'
    },
    {
      icon: 'Zap',
      title: 'High-Throughput Inference',
      subtitle: 'Sub-Second Token Streaming',
      description: 'Deploy optimized inference servers using vLLM, TensorRT-LLM, and speculative decoding to achieve 150+ tokens per second.'
    },
    {
      icon: 'ShieldCheck',
      title: 'Safety, Alignment & RLHF',
      subtitle: 'Enterprise Content Guardrails',
      description: 'Implement Reinforcement Learning with Human Feedback (RLHF) and direct preference optimization (DPO) for ethical and compliant AI.'
    }
  ],
  solutions: {
    titleLine1: 'Enterprise Generative AI',
    titleLine2Gradient: 'Foundation Model Solutions',
    titleLine3: 'We Specialize In',
    cards: [
      { number: '01', title: 'Proprietary LLM Fine-Tuning', description: 'Transform general open-source models into industry-leading domain experts with customized LoRA adapters.', icon: 'Cpu', image: '/images/rag_ai_advantage.jpg', stack: ['Unsloth', 'Axolotl', 'PyTorch'] },
      { number: '02', title: 'Ultra-Low Latency Inference', description: 'Serve models with vLLM and Triton Inference Server supporting continuous batching and multi-GPU parallelism.', icon: 'Zap', image: '/images/practices/devops.jpg', stack: ['vLLM', 'Triton', 'TensorRT-LLM'] },
      { number: '03', title: 'Synthetic Data Generation', description: 'Curate high-quality synthetic training datasets with automated deduplication and quality scoring.', icon: 'Database', image: '/images/practices/process.jpg', stack: ['DSPy', 'Pandas', 'HuggingFace'] },
      { number: '04', title: 'Multi-Modal Generation', description: 'Engineer multi-modal systems combining vision, voice synthesis, and text understanding in unified pipelines.', icon: 'Sparkles', image: '/images/agentic_ai_advantage.jpg', stack: ['Whisper', 'Stable Diffusion', 'CLIP'] },
      { number: '05', title: 'Content Safety Guardrails', description: 'Real-time filtering of PII, toxic content, and prompt injection attacks prior to model execution.', icon: 'ShieldCheck', image: '/images/practices/testing.jpg', stack: ['Llama Guard', 'Guardrails AI', 'NeMo'] },
      { number: '06', title: 'Private Cloud Deployment', description: 'Host LLMs on AWS, Azure, GCP or bare-metal Kubernetes GPU clusters with zero external API dependencies.', icon: 'Server', image: '/images/practices/development.jpg', stack: ['Kubernetes', 'RunPod', 'AWS EC2'] }
    ]
  },
  advantage: {
    tag: 'PROPRIETARY IP',
    titleLine1: 'Own Your Model IP, ',
    titleLine2Gradient: 'Control Your AI Destiny',
    subtitle: 'Relying solely on external closed-source APIs exposes your business to pricing spikes and model deprecation. We build models you own forever.',
    stories: [
      {
        id: 'ownership',
        icon: 'Lock',
        title: 'FULL INTELLECTUAL PROPERTY',
        heading: 'Weights and Code Owned 100% by You',
        description: 'All training pipelines, checkpoints, and quantized weights belong entirely to your enterprise.',
        benefits: ['Zero recurring API cost per token', 'Complete protection of proprietary training data', 'Immunity to external vendor policy shifts']
      },
      {
        id: 'cost-reduction',
        icon: 'Zap',
        title: '90% TOKEN COST REDUCTION',
        heading: 'Self-Hosted Inference Clusters & Quantization',
        description: 'Eliminate runaway per-token billing with dedicated vLLM and TensorRT GPU instances, running FP8 and AWQ quantized models at peak throughput.',
        benefits: ['Predictable fixed cloud/on-prem infrastructure costs', 'High-throughput continuous batching', 'Zero rate limits or external downtime']
      },
      {
        id: 'privacy',
        icon: 'ShieldCheck',
        title: 'AIR-GAPPED DATA PRIVACY',
        heading: 'Zero Data Retention & On-Premises Isolation',
        description: 'Train models on sensitive customer records, financial ledgers, and healthcare charts in fully private VPC or air-gapped server environments.',
        benefits: ['HIPAA, GDPR & SOC-2 compliance', 'No training telemetry sent to third-party providers', 'Hardware-level encrypted memory isolation']
      },
      {
        id: 'domain-accuracy',
        icon: 'BrainCircuit',
        title: 'DOMAIN-SPECIFIC PRECISION',
        heading: 'Custom LoRA & Fine-Tuned Domain Reasoning',
        description: 'Fine-tune open-weight foundation models to master your company jargon, proprietary document schemas, and exact output formats with zero hallucination.',
        benefits: ['Tailored LoRA and QLoRA adapter checkpoints', 'Direct Preference Optimization (DPO) alignment', 'Automated benchmark evaluation gates']
      }
    ]
  },
  bestPractices: COMMON_BEST_PRACTICES,
  faqs: [
    { question: 'When should a company fine-tune an LLM vs using RAG?', answer: 'RAG is best for injecting constantly updating factual knowledge. Fine-tuning is best when you need the model to learn a specific tone, jargon, complex formatting style, or domain logic.' }
  ]
};

export const appliedAiConfig = {
  hero: {
    bgImage: '/logo/aai.png',
    breadcrumb: 'AI Solutions / Applied AI',
    titleLine1: 'Applied AI & Machine Learning',
    titleLine2Gradient: '& Predictive Enterprise Systems',
    subheadline: 'Harness predictive machine learning, deep learning computer vision, and real-time anomaly detection to automate core business operations at scale.',
    ctaPrimary: 'Discuss Your AI Project',
    ctaSecondary: 'View Solutions'
  },
  pillars: [
    {
      icon: 'Activity',
      title: 'Predictive Analytics & Forecasting',
      subtitle: 'Data-Driven Future Insights',
      description: 'Train XGBoost, LightGBM, and neural forecasting models on historical time-series data to predict demand, churn, and revenue.'
    },
    {
      icon: 'Binary',
      title: 'Computer Vision & Visual AI',
      subtitle: 'Automated Image & Video Analytics',
      description: 'YOLO and transformer-based vision architectures for defect detection, facial verification, document OCR, and automated surveillance.'
    },
    {
      icon: 'ShieldCheck',
      title: 'Real-Time Anomaly Detection',
      subtitle: 'Fraud & Security Monitoring',
      description: 'Detect fraudulent transactions, network intrusions, and machinery anomalies in milliseconds with unsupervised learning.'
    }
  ],
  solutions: {
    titleLine1: 'Applied Machine Learning',
    titleLine2Gradient: 'Predictive Solutions',
    titleLine3: 'We Specialize In',
    cards: [
      { number: '01', title: 'Time-Series Demand Forecasting', description: 'Predict supply chain demand, inventory cycles, and resource requirements with high confidence intervals.', icon: 'Activity', image: '/images/practices/process.jpg', stack: ['Prophet', 'XGBoost', 'PyTorch'] },
      { number: '02', title: 'Automated Document OCR & Extraction', description: 'Extract key-value pairs from receipts, invoices, and IDs with sub-second latency and automated validation.', icon: 'Binary', image: '/images/rag_ai_advantage.jpg', stack: ['Tesseract', 'LayoutLM', 'OpenCV'] },
      { number: '03', title: 'Predictive Maintenance IoT', description: 'Analyze real-time sensor telematics to predict equipment failure before catastrophic downtime occurs.', icon: 'Cpu', image: '/images/practices/devops.jpg', stack: ['Kafka', 'TensorFlow', 'TimescaleDB'] },
      { number: '04', title: 'Recommendation Engines', description: 'Personalized product and content recommendation systems utilizing collaborative filtering and vector similarity.', icon: 'Sparkles', image: '/images/agentic_ai_advantage.jpg', stack: ['Surprise', 'FastAPI', 'Redis'] },
      { number: '05', title: 'Fraud & Risk Scoring', description: 'Evaluate transaction risk profiles in under 30ms to prevent chargebacks and payment fraud.', icon: 'ShieldCheck', image: '/images/fintech_advantage.jpg', stack: ['Scikit-Learn', 'AWS SageMaker', 'Go'] },
      { number: '06', title: 'MLOps & Model Monitoring', description: 'Continuous data drift tracking, automated re-training triggers, and canary model deployment pipelines.', icon: 'Workflow', image: '/images/practices/testing.jpg', stack: ['MLflow', 'Kubeflow', 'DVC'] }
    ]
  },
  advantage: {
    tag: 'REAL-WORLD IMPACT',
    titleLine1: 'From Lab Experiments to ',
    titleLine2Gradient: 'High-Availability Production',
    subtitle: 'We bridge the gap between data science prototypes and high-throughput production microservices.',
    stories: [
      {
        id: 'production-ml',
        icon: 'Activity',
        title: 'PRODUCTION-GRADE MLOPS',
        heading: 'Zero-Downtime Model Serving at Scale',
        description: 'Every model we build is containerized with automated CI/CD deployment, drift detection, and sub-50ms p99 latency.',
        benefits: ['Automated model retraining loops', 'Sub-30ms REST/gRPC endpoints', 'Continuous drift and accuracy monitoring']
      },
      {
        id: 'real-time-vision',
        icon: 'Zap',
        title: 'EDGE & EMBEDDED COMPUTER VISION',
        heading: 'Sub-Millisecond Object Detection & Telemetry',
        description: 'Deploy lightweight TensorRT and ONNX models directly onto edge devices, IoT sensors, and factory line cameras with zero cloud latency.',
        benefits: ['YOLOv10 & RT-DETR edge optimization', 'Hardware-accelerated CUDA pipelines', 'High-accuracy defect & safety detection']
      },
      {
        id: 'governance',
        icon: 'ShieldCheck',
        title: 'EXPLAINABLE AI & COMPLIANCE',
        heading: 'Transparent SHAP/LIME Feature Attribution',
        description: 'Ensure critical predictive algorithms in finance, risk, and healthcare are fully auditable, bias-tested, and compliant with regulatory standards.',
        benefits: ['SHAP value interpretability dashboards', 'Automated algorithmic bias mitigation', 'SOC-2 & Fair Lending audit logs']
      },
      {
        id: 'forecasting',
        icon: 'BrainCircuit',
        title: 'PREDICTIVE REVENUE & CHURN INTELLIGENCE',
        heading: 'Deep Neural Time-Series & Anomaly Detection',
        description: 'Transform historical transaction streams and operational metrics into accurate demand forecasts, inventory optimizations, and real-time fraud flags.',
        benefits: ['Temporal Fusion Transformer architectures', 'Real-time multi-dimensional outlier detection', 'Seamless ERP and CRM synchronization']
      }
    ]
  },
  bestPractices: COMMON_BEST_PRACTICES,
  faqs: [
    { question: 'How do you handle model drift over time?', answer: 'We configure automated MLOps pipelines using MLflow and Prometheus that track inference distributions and trigger automated retraining when accuracy thresholds drop.' }
  ]
};

export const vibeCodingConfig = {
  hero: {
    bgImage: '/logo/rag.png',
    breadcrumb: 'AI Solutions / Vibe Coding',
    titleLine1: 'AI-Native "Vibe Coding"',
    titleLine2Gradient: '& Hyper-Speed Development',
    subheadline: 'Leverage cutting-edge AI code orchestrators, Cursor workflows, and Claude 3.5 Sonnet to design, scaffold, and deploy full-stack platforms 5x faster with senior architectural governance.',
    ctaPrimary: 'Discuss Your AI Project',
    ctaSecondary: 'Explore Workflows'
  },
  pillars: [
    {
      icon: 'Terminal',
      title: 'AI-Accelerated Engineering',
      subtitle: '5x Faster Feature Velocity',
      description: 'Senior architects utilizing Claude 3.5, Cursor, and Lovable to scaffold production Next.js and Node.js architectures in record time.'
    },
    {
      icon: 'ShieldCheck',
      title: 'Human Architectural Verification',
      subtitle: 'Zero Technical Debt',
      description: 'Every AI-generated module is thoroughly reviewed by human senior engineers for security, type safety, and scalability.'
    },
    {
      icon: 'Zap',
      title: 'Instant MVP Prototyping',
      subtitle: 'From Concept to Staging in Days',
      description: 'Ship functional, full-stack prototypes with authentication, database schemas, and live payments in 48 to 72 hours.'
    }
  ],
  solutions: {
    titleLine1: 'AI-Native Vibe Coding',
    titleLine2Gradient: 'Rapid Engineering Solutions',
    titleLine3: 'We Specialize In',
    cards: [
      { number: '01', title: 'Rapid Full-Stack Scaffolding', description: 'Scaffold production-ready Next.js 15, Tailwind, and Prisma applications with comprehensive CRUD operations.', icon: 'Code2', image: '/images/practices/development.jpg', stack: ['Next.js 15', 'Cursor', 'TypeScript'] },
      { number: '02', title: 'AI-Assisted Test Generation', description: 'Generate comprehensive Jest and Playwright test suites covering edge cases and regression scenarios.', icon: 'FileCheck2', image: '/images/practices/testing.jpg', stack: ['Playwright', 'Jest', 'Claude 3.5'] },
      { number: '03', title: 'Automated Migration & Refactoring', description: 'Migrate legacy JavaScript to TypeScript or modernize older frameworks with automated AI refactoring agents.', icon: 'Workflow', image: '/images/practices/process.jpg', stack: ['TypeScript', 'AST Grep', 'Cursor'] },
      { number: '04', title: 'Real-Time Schema Optimization', description: 'Synthesize optimal PostgreSQL indices and database schemas from high-level domain specifications.', icon: 'Database', image: '/images/rag_ai_advantage.jpg', stack: ['PostgreSQL', 'Prisma', 'Drizzle'] },
      { number: '05', title: 'Component Library Synthesis', description: 'Generate polished, accessible UI design systems adhering to TailwindCSS and Radix UI primitives.', icon: 'Layout', image: '/images/practices/design.jpg', stack: ['TailwindCSS', 'Radix UI', 'shadcn'] },
      { number: '06', title: 'Continuous Security Audits', description: 'Automated AI vulnerability scanning checking for OWASP Top 10 flaws, hardcoded credentials, and SQL injection.', icon: 'ShieldCheck', image: '/images/practices/devops.jpg', stack: ['Snyk', 'GitHub Actions', 'SonarQube'] }
    ]
  },
  advantage: {
    tag: 'SPEED & QUALITY',
    titleLine1: 'Why AI-Native Velocity ',
    titleLine2Gradient: 'Wins The Market',
    subtitle: 'Ship 5x faster without sacrificing code quality, enterprise security, or architectural elegance.',
    stories: [
      {
        id: 'speed',
        title: 'UNRIVALED TIME-TO-MARKET',
        heading: 'Turn Months of Development into Sprints',
        description: 'Our senior engineers paired with custom AI harnesses eliminate repetitive boilerplate, allowing 100% focus on core business logic.',
        benefits: ['Drastic reduction in engineering hours', 'Zero sacrifice in code cleanliness or type safety', 'Faster user feedback loops']
      }
    ]
  },
  bestPractices: COMMON_BEST_PRACTICES,
  faqs: [
    { question: 'What is Vibe Coding?', answer: 'Vibe coding is the modern practice of using advanced AI coding models (Claude 3.5 Sonnet, Cursor) to rapidly synthesize code while experienced senior engineers steer system architecture and security.' }
  ]
};

// ==========================================
// 2. CORE SERVICES
// ==========================================

export const mobileAppConfig = {
  hero: {
    bgImage: '/logo/md.png',
    breadcrumb: 'Services / Mobile Application Development',
    titleLine1: 'Mobile Application',
    titleLine2Gradient: 'Development Company',
    subheadline: 'We design and engineer high-performance native (Swift, Kotlin) and cross-platform (Flutter, React Native) mobile applications with 120Hz smooth animations, offline-first sync, and biometric security.',
    ctaPrimary: 'Discuss Your Mobile Project',
    ctaSecondary: 'View App Portfolio'
  },
  pillars: [
    {
      icon: 'Smartphone',
      title: 'Native iOS & Android Engineering',
      subtitle: 'Swift, SwiftUI & Kotlin',
      description: 'Leverage hardware-accelerated graphics, CoreML, and platform-specific APIs to build silky-smooth 120fps flagship mobile experiences.'
    },
    {
      icon: 'Globe',
      title: 'Flutter & React Native Cross-Platform',
      subtitle: 'Single Codebase, Native Performance',
      description: 'Reduce time-to-market and maintenance costs by 40% with a unified codebase running natively on both iOS and Android.'
    },
    {
      icon: 'Database',
      title: 'Offline-First Synchronization',
      subtitle: 'Local SQLite & Background Queue',
      description: 'Ensure your app functions flawlessly without cellular connectivity, automatically resolving merge conflicts upon reconnection.'
    }
  ],
  solutions: {
    titleLine1: 'Mobile Application',
    titleLine2Gradient: 'Engineering Solutions',
    titleLine3: 'We Specialize In',
    cards: [
      { number: '01', title: 'iOS Native Development', description: 'Bespoke apps crafted in Swift and SwiftUI optimized for Apple Vision Pro, Apple Watch, and iPadOS ecosystem.', icon: 'Smartphone', image: '/images/mobile_app_advantage.jpg', stack: ['Swift', 'SwiftUI', 'CoreData'] },
      { number: '02', title: 'Android Native Engineering', description: 'Engineered with Kotlin and Jetpack Compose following Google Material Design guidelines and strict battery optimization.', icon: 'Smartphone', image: '/images/practices/development.jpg', stack: ['Kotlin', 'Jetpack Compose', 'Room'] },
      { number: '03', title: 'Flutter Multiplatform Apps', description: 'High-performance applications with custom 60fps Skia/Impeller renderers for enterprise and consumer brands.', icon: 'Layers', image: '/images/practices/process.jpg', stack: ['Flutter', 'Dart', 'Bloc'] },
      { number: '04', title: 'React Native & Expo Apps', description: 'Shared React component architectures with native bridge integrations for rapid mobile and web parity.', icon: 'Code2', image: '/images/practices/design.jpg', stack: ['React Native', 'Expo', 'TypeScript'] },
      { number: '05', title: 'Mobile Security & Biometrics', description: 'Encrypted Keychain storage, certificate pinning, and FaceID/Fingerprint authentication for fintech apps.', icon: 'ShieldCheck', image: '/images/fintech_advantage.jpg', stack: ['Biometrics', 'SSL Pinning', 'AES-256'] },
      { number: '06', title: 'App Store Optimization & CI/CD', description: 'Automated Fastlane deployment pipelines managing App Store and Google Play submissions with 100% approval rate.', icon: 'Workflow', image: '/images/practices/devops.jpg', stack: ['Fastlane', 'App Store', 'Google Play'] }
    ]
  },
  advantage: {
    tag: 'MOBILE EXCELLENCE',
    titleLine1: 'Built for 5-Star ',
    titleLine2Gradient: 'User Engagement',
    subtitle: 'From offline-first resilience to instantaneous load times, we build mobile experiences that users love.',
    image: '/images/mobile_app_advantage.jpg',
    stories: [
      {
        id: 'perf',
        title: '120FPS FLUIDITY',
        heading: 'Zero Stutter, Sub-Second Startup Time',
        description: 'Our mobile apps undergo rigorous frame rate profiling, memory leak detection, and network throttling tests.',
        benefits: ['Under 800ms cold startup times', 'Full offline data cache and background sync', 'Battery and memory conservation standards']
      }
    ]
  },
  bestPractices: COMMON_BEST_PRACTICES,
  faqs: [
    { question: 'Should we build native or cross-platform (Flutter / React Native)?', answer: 'If your app requires heavy hardware access, 3D AR, or platform-specific widgets, Native is best. For 90% of business and consumer apps, Flutter or React Native achieves native performance at 40% lower cost.' }
  ]
};

export const webDevConfig = {
  hero: {
    bgImage: '/logo/web.png',
    breadcrumb: 'Services / Web Development',
    titleLine1: 'Custom Web Application',
    titleLine2Gradient: 'Development Company',
    subheadline: 'We architect lightning-fast, SEO-optimized web platforms, headless frontends, and progressive web apps engineered with Next.js, React, TypeScript, and distributed edge computing.',
    ctaPrimary: 'Discuss Your Web Project',
    ctaSecondary: 'View Web Work'
  },
  pillars: [
    {
      icon: 'Globe',
      title: 'Server-Side Rendered Next.js 15',
      subtitle: 'Sub-Second Page Loads',
      description: 'Leverage React Server Components, Streaming SSR, and edge caching to achieve perfect 100 Google Core Web Vitals.'
    },
    {
      icon: 'Terminal',
      title: 'Headless CMS & API Architecture',
      subtitle: 'Contentful, Sanity & Strapi',
      description: 'Empower marketing teams to manage content effortlessly while developers retain full control over performance and UX.'
    },
    {
      icon: 'ShieldCheck',
      title: 'Enterprise Web Security',
      subtitle: 'DDoS & WAF Protection',
      description: 'Zero-trust architecture with Content Security Policies, strict CORS, automated bot mitigation, and SSL/TLS encryption.'
    }
  ],
  solutions: {
    titleLine1: 'Modern Web Application',
    titleLine2Gradient: 'Development Solutions',
    titleLine3: 'We Specialize In',
    cards: [
      { number: '01', title: 'Next.js 15 App Router Platforms', description: 'Enterprise web applications with streaming server components, dynamic OG image generation, and edge routing.', icon: 'Globe', image: '/images/practices/development.jpg', stack: ['Next.js 15', 'React 19', 'TypeScript'] },
      { number: '02', title: 'Headless eCommerce Frontends', description: 'Supercharged Shopify and custom storefronts with instantaneous cart updates and sub-second checkout flows.', icon: 'ShoppingBag', image: '/images/industries/retail.jpg', stack: ['Shopify', 'Next.js', 'Stripe'] },
      { number: '03', title: 'Progressive Web Apps (PWA)', description: 'Installable web experiences with service worker caching, background synchronization, and native push notifications.', icon: 'Layers', image: '/images/mobile_app_advantage.jpg', stack: ['Workbox', 'Web Manifest', 'Service Workers'] },
      { number: '04', title: 'Design System & Component Kits', description: 'Modular, WCAG 2.1 AA accessible React component libraries documented with Storybook and Tailwind CSS.', icon: 'Layout', image: '/images/practices/design.jpg', stack: ['TailwindCSS', 'Radix UI', 'Storybook'] },
      { number: '05', title: 'Real-Time Collaboration Dashboards', description: 'Collaborative canvases and live multi-user analytics driven by WebSockets, Server-Sent Events, and Redis Pub/Sub.', icon: 'Activity', image: '/images/practices/consulting.jpg', stack: ['WebSockets', 'Redis', 'Node.js'] },
      { number: '06', title: 'API Gateway & GraphQL Federation', description: 'Unified GraphQL schemas aggregating data across legacy REST backends, databases, and microservices.', icon: 'Network', image: '/images/practices/process.jpg', stack: ['GraphQL', 'Apollo', 'FastAPI'] }
    ]
  },
  advantage: {
    tag: 'WEB LEADERSHIP',
    titleLine1: 'Speed Equals Revenue: ',
    titleLine2Gradient: 'Core Web Vitals Perfection',
    subtitle: 'Every 100ms of latency reduction drives conversions. We engineer web experiences that load instantly globally.',
    stories: [
      {
        id: 'speed',
        icon: 'Globe',
        title: 'PERFECT 100 LIGHTHOUSE',
        heading: 'Edge Cached Across 300+ Global PoPs',
        description: 'Your web platform is distributed globally via Cloudflare and Vercel edge networks for instant response times everywhere.',
        benefits: ['Zero layout shift (CLS: 0.0)', 'Sub-800ms First Contentful Paint', 'Complete semantic accessibility compliance']
      },
      {
        id: 'seo',
        icon: 'Sparkles',
        title: 'SEARCH & AI DISCOVERABILITY',
        heading: 'Dynamic OpenGraph & Structured Schema',
        description: 'Automated JSON-LD schemas and dynamic server-rendered metadata ensure top rankings on Google Search and AI answer engines.',
        benefits: ['Automated dynamic social share cards', 'Deep JSON-LD structured microdata', 'Clean semantic HTML5 hierarchy']
      },
      {
        id: 'accessibility',
        icon: 'ShieldCheck',
        title: 'WCAG 2.1 AA COMPLIANT',
        heading: 'Universally Accessible Web Interfaces',
        description: 'Every component is audited for screen readers, keyboard navigation, and color contrast to ensure total legal compliance and inclusivity.',
        benefits: ['100% keyboard navigable flows', 'ARIA landmark & live region support', 'High-contrast dark & light modes']
      },
      {
        id: 'scalability',
        icon: 'Zap',
        title: 'EDGE COMPUTE HYPER-SCALE',
        heading: 'Surge-Proof Serverless Edge Middleware',
        description: 'Handle viral product launches and millions of concurrent page requests without server slowdowns or cold start latency.',
        benefits: ['Sub-10ms edge middleware execution', 'Automated static asset asset sharding', 'Instant global cache invalidation']
      }
    ]
  },
  bestPractices: COMMON_BEST_PRACTICES,
  faqs: [
    { question: 'Why is Next.js 15 our preferred framework?', answer: 'Next.js 15 provides unmatched Server Components, automatic code splitting, edge rendering, and built-in SEO capabilities, delivering industry-leading performance.' }
  ]
};

export const devopsConfig = {
  hero: {
    bgImage: '/logo/cloud.png',
    breadcrumb: 'SERVICES / DEVOPS & CLOUD INFRASTRUCTURE',
    titleLine1: 'DevOps Automation, CI/CD &',
    titleLine2Gradient: 'Kubernetes Cloud Architecture',
    subheadline: 'Accelerate release velocity and achieve 99.99% system availability with automated Terraform infrastructure, containerized microservices, and 24/7 observability.',
    ctaPrimary: 'Modernize Your Infrastructure',
    ctaSecondary: 'Review Cloud Solutions'
  },
  pillars: [
    {
      icon: 'Cloud',
      title: 'Infrastructure as Code (IaC)',
      subtitle: 'Terraform & Pulumi',
      description: 'Version-controlled, reproducible cloud infrastructure across AWS, Azure, and GCP eliminating manual configuration errors.'
    },
    {
      icon: 'Workflow',
      title: 'Automated CI/CD Pipelines',
      subtitle: 'GitHub Actions & GitLab CI',
      description: 'Zero-touch deployment workflows with automated testing gates, Docker image caching, and canary deployment rollouts.'
    },
    {
      icon: 'Activity',
      title: 'Observability & Incident Response',
      subtitle: 'Datadog, Prometheus & Grafana',
      description: 'Full-stack tracing, log aggregation, and real-time alerting with automated rollback upon anomalous error spikes.'
    }
  ],
  solutions: {
    tag: 'DEVOPS CAPABILITIES',
    titleLine1: 'Resilient Infrastructure ',
    titleLine2Gradient: 'For Modern Engineering',
    cards: [
      { number: '01', title: 'Kubernetes & EKS Cluster Management', description: 'Production-ready Kubernetes clusters with Karpenter auto-scaling, ingress controllers, and service mesh.', icon: 'Boxes', image: '/images/solutions/devops-kubernetes.jpg', stack: ['Kubernetes', 'EKS', 'Helm'] },
      { number: '02', title: 'Zero-Downtime CI/CD Pipelines', description: 'Blue-green and canary deployment strategies ensuring zero downtime during production releases.', icon: 'Workflow', image: '/images/solutions/devops-cicd.jpg', stack: ['GitHub Actions', 'ArgoCD', 'Docker'] },
      { number: '03', title: 'Multi-Cloud Architecture', description: 'Distributed setups across AWS, Azure, and Cloudflare to prevent single-cloud vendor lock-in.', icon: 'Cloud', image: '/images/solutions/devops-multicloud.jpg', stack: ['AWS', 'Azure', 'GCP'] },
      { number: '04', title: 'DevSecOps & Cloud Compliance', description: 'Continuous compliance automation (SOC-2, HIPAA, ISO 27001) with automated vulnerability scanning.', icon: 'ShieldCheck', image: '/images/solutions/devops-secops.jpg', stack: ['Trivy', 'SonarQube', 'Vault'] },
      { number: '05', title: 'Cloud Cost Optimization (FinOps)', description: 'Right-sizing cloud instances, spot instance utilization, and resource pruning to cut cloud spend by up to 45%.', icon: 'Zap', image: '/images/solutions/devops-finops.jpg', stack: ['FinOps', 'Kubecost', 'AWS Cost Explorer'] },
      { number: '06', title: 'Site Reliability Engineering (SRE)', description: '24/7 uptime monitoring, error budgeting, and automated disaster recovery failovers with <1 minute RTO.', icon: 'Activity', image: '/images/solutions/devops-sre.jpg', stack: ['PagerDuty', 'Prometheus', 'Grafana'] }
    ]
  },
  advantage: {
    tag: 'RELIABILITY FIRST',
    titleLine1: '99.99% Availability: ',
    titleLine2Gradient: 'Zero-Downtime Guarantee',
    subtitle: 'We build self-healing, automated cloud infrastructure that scales during traffic surges and repairs itself automatically.',
    stories: [
      {
        id: 'uptime',
        title: '99.99% PRODUCTION SLA',
        heading: 'Automated Self-Healing & Cluster Auto-Scaling',
        description: 'Nodes auto-scale in seconds during viral traffic spikes and scale down during quiet hours to save operational capital.',
        benefits: ['Sub-minute recovery time objective (RTO)', 'Immutable infrastructure deployments', 'Continuous security scanning']
      }
    ]
  },
  bestPractices: COMMON_BEST_PRACTICES,
  faqs: [
    { question: 'How much can cloud cost optimization save us?', answer: 'Most clients reduce AWS/Azure monthly cloud bills by 30% to 45% through spot instance automation, storage lifecycle policies, and container right-sizing.' }
  ]
};

// ==========================================
// 3. INDUSTRIES
// ==========================================

export const fintechConfig = {
  hero: {
    bgImage: '/images/industries/hero_fintech.jpg',
    breadcrumb: 'INDUSTRIES / FINTECH & BANKING',
    titleLine1: 'FinTech Engineering & Secure',
    titleLine2Gradient: 'Digital Banking Platforms',
    subheadline: 'We build high-concurrency payment gateways, core banking platforms, neo-bank mobile apps, and algorithmic risk engines adhering to PCI-DSS, SOC-2, and Open Banking standards.',
    ctaPrimary: 'Build FinTech Platform',
    ctaSecondary: 'View FinTech Work'
  },
  pillars: [
    {
      icon: 'CreditCard',
      title: 'PCI-DSS Compliant Payment Stacks',
      subtitle: 'Sub-Second Settlement',
      description: 'End-to-end tokenized payment processing supporting multi-currency transactions, Stripe, Adyen, and automated ledger balancing.'
    },
    {
      icon: 'ShieldCheck',
      title: 'KYC / AML & Fraud Prevention',
      subtitle: 'Real-Time Risk Scoring',
      description: 'Biometric identity verification, automated sanctions list screening, and ML fraud detection running under 30 milliseconds.'
    },
    {
      icon: 'Lock',
      title: 'Bank-Grade Cryptography & Ledger',
      subtitle: 'Immutable Audit Trails',
      description: 'Double-entry accounting ledgers with cryptographic audit proofs, HSM key management, and zero data leakage.'
    },
    {
      icon: 'Activity',
      title: 'Algorithmic Trading & Liquidity',
      subtitle: 'Microsecond Execution',
      description: 'High-frequency algorithmic execution engines, automated market making, and FIX protocol connectivity.'
    },
    {
      icon: 'Smartphone',
      title: 'Next-Gen Neo-Banking Apps',
      subtitle: 'Frictionless Consumer Experience',
      description: 'Virtual card issuance, instant peer-to-peer payments, automated savings pots, and real-time push balance alerts.'
    }
  ],
  solutions: {
    tag: 'FINTECH CAPABILITIES',
    titleLine1: 'Institutional-Grade ',
    titleLine2Gradient: 'Financial Technology',
    titleLine3: 'We Specialize In',
    cards: [
      { number: '01', title: 'Neo-Banking & Wallet Applications', description: 'Consumer and commercial digital banking apps with virtual cards, instant P2P transfers, and budgeting tools.', icon: 'Smartphone', image: '/images/industries/fintech.jpg', stack: ['Flutter', 'Next.js', 'Core Banking'] },
      { number: '02', title: 'Payment Gateway Integration', description: 'Multi-provider payment orchestration routing transactions for lowest interchange fees and highest authorization rates.', icon: 'CreditCard', image: '/images/fintech_advantage.jpg', stack: ['Stripe', 'Adyen', 'Plaid'] },
      { number: '03', title: 'Automated KYC & Onboarding', description: 'Frictionless customer onboarding with automated document OCR, liveness detection, and credit checks.', icon: 'ShieldCheck', image: '/images/industries/fintech_kyc_onboard.jpg', stack: ['Persona', 'Onfido', 'AWS Rekognition'] },
      { number: '04', title: 'Double-Entry Ledger Engine', description: 'Fault-tolerant financial ledgers guaranteeing atomicity (ACID) and immutable transaction histories.', icon: 'Database', image: '/images/software-story-developer.jpg', stack: ['PostgreSQL', 'Kafka', 'Redis'] },
      { number: '05', title: 'Regulatory Compliance Automation', description: 'Automated SAR filing, transaction monitoring, and regulatory reporting for SEC, FCA, and FINRA frameworks.', icon: 'FileCheck2', image: '/images/practices/process.jpg', stack: ['AML/CFT', 'SOC-2', 'PCI-DSS'] },
      { number: '06', title: 'WealthTech & Robo-Advisory', description: 'Algorithmic portfolio rebalancing, real-time market data streaming, and fractional stock trading APIs.', icon: 'Activity', image: '/images/rag_ai_advantage.jpg', stack: ['WebSockets', 'Python', 'TradingView'] }
    ]
  },
  serviceStoriesTitlePrefix: 'Our ',
  serviceStoriesTitle: 'FinTech Engineering Services',
  serviceStoriesImage: '/images/industries/fintech.jpg',
  serviceStories: [
    {
      id: 'fintech-core-banking',
      title: 'Core Banking Engine Modernization',
      heading: 'Transform legacy ledger mainframes into high-throughput cloud-native banking microservices',
      description: 'Replace antiquated monolithic banking backends with event-driven architectures supporting sub-millisecond transaction processing, multi-currency accounts, and automated ledger balancing.',
      benefits: [
        'ACID compliant distributed double-entry ledgers',
        'ISO 20022 messaging standard interoperability',
        '99.999% uptime with active-active regional clustering'
      ],
      ctaText: 'Modernize Core Banking',
      ctaHref: '/contact'
    },
    {
      id: 'fintech-payments',
      title: 'Payment Gateway & Smart Orchestration',
      heading: 'Multi-rail payment gateways with intelligent routing and instant settlement',
      description: 'Architect carrier-grade payment gateways routing across Stripe, Adyen, ACH, SEPA, and FedNow with automated retry fallbacks to minimize transaction churn and optimize fees.',
      benefits: [
        'PCI-DSS Level 1 tokenized card vaults',
        'Smart retry logic boosting authorization by 14%',
        'Real-time automated reconciliation pipelines'
      ],
      ctaText: 'Build Payment Gateway',
      ctaHref: '/contact'
    },
    {
      id: 'fintech-fraud-aml',
      title: 'AI Anti-Fraud & Real-Time AML Telemetry',
      heading: 'Sub-30ms behavioral fraud scoring and automated suspicious activity reporting',
      description: 'Enforce machine learning inference gates that analyze transaction velocity, device fingerprints, and geolocation anomalies to block malicious actors before settlement occurs.',
      benefits: [
        'Real-time sanctions list and PEP screening',
        'Automated SAR filings for regulatory compliance',
        'Under 30ms latency for inline transaction checks'
      ],
      ctaText: 'Deploy Fraud Engine',
      ctaHref: '/contact'
    },
    {
      id: 'fintech-neobanking',
      title: 'Neo-Bank & Digital Wallet Applications',
      heading: 'Engaging consumer and SMB digital banking experiences across iOS, Android, and Web',
      description: 'Deliver responsive 120Hz banking applications with virtual Visa/Mastercard issuance, Apple Pay/Google Wallet provisioning, biometric authentication, and instant P2P transfers.',
      benefits: [
        'Instant virtual & physical card provisioning',
        'Biometric authentication (FaceID, Fingerprint)',
        'Personal finance budgeting and automated savings'
      ],
      ctaText: 'Launch Neo-Bank App',
      ctaHref: '/contact'
    },
    {
      id: 'fintech-open-banking',
      title: 'Open Banking & Plaid API Integrations',
      heading: 'Secure financial data aggregation and Account-to-Account payment rails',
      description: 'Integrate seamlessly with Plaid, MX, and Open Banking APIs for instantaneous bank account verification, real-time balance checks, and low-cost Account-to-Account (A2A) transfers.',
      benefits: [
        'Instantaneous micro-deposit bypass verification',
        'Frictionless bank-to-bank checkout funnels',
        'OAuth2 tokenized user credential protection'
      ],
      ctaText: 'Integrate Open Banking',
      ctaHref: '/contact'
    },
    {
      id: 'fintech-wealthtech',
      title: 'WealthTech, Robo-Advisors & Fractional Trading',
      heading: 'Automated portfolio rebalancing and real-time market data execution engines',
      description: 'Build sophisticated investment platforms featuring fractional share trading, tax-loss harvesting algorithms, real-time market data streaming via WebSockets, and risk tolerance profiling.',
      benefits: [
        'Algorithmic rebalancing and asset allocation',
        'Sub-second market quote streaming over WebSockets',
        'FINRA & SEC compliant digital recordkeeping'
      ],
      ctaText: 'Build WealthTech Engine',
      ctaHref: '/contact'
    },
    {
      id: 'fintech-lending',
      title: 'Automated Lending & Credit Underwriting',
      heading: 'Algorithmic loan origination and instant credit decisioning pipelines',
      description: 'Accelerate lending cycles from days to seconds with automated income verification, alternative data underwriting models, automated document extraction, and servicing portals.',
      benefits: [
        'Automated credit bureau and bank statement parsing',
        'Bespoke risk scoring models with custom logic',
        'End-to-end loan origination and servicing workflows'
      ],
      ctaText: 'Automate Lending Pipeline',
      ctaHref: '/contact'
    }
  ],
  advantage: {
    tag: 'BANK-GRADE SECURITY',
    titleLine1: 'Built for Zero-Trust ',
    titleLine2Gradient: 'Financial Operations',
    subtitle: 'Security is not an afterthought in finance. We engineer defense-in-depth at every layer of the software stack to protect institutional capital.',
    image: '/images/fintech_advantage.jpg',
    stories: [
      {
        id: 'fintech-security',
        title: 'PCI-DSS LEVEL 1 COMPLIANCE',
        heading: 'Hardware Security Modules & AES-256 Encryption',
        description: 'Every financial transaction is protected by tokenization, ephemeral session keys, and strict role isolation.',
        benefits: ['Zero raw cardholder data stored', 'End-to-end auditability', 'Sub-30ms fraud analysis latency']
      },
      {
        id: 'fintech-scale',
        title: 'HIGH-CONCURRENCY TRANSACTION RAILS',
        heading: 'Distributed Kafka & Redis Event-Driven Pipelines',
        description: 'Process tens of thousands of simultaneous financial transactions with deterministic order execution and zero data race conditions.',
        benefits: ['Sub-50ms p99 transaction round-trip times', 'Deterministic double-entry balance validation', 'Zero-downtime rolling cloud deployments']
      },
      {
        id: 'fintech-compliance',
        title: 'REGULATORY COMPLIANCE BY DEFAULT',
        heading: 'SOC-2 Type II, ISO 27001 & Open Banking Standards',
        description: 'Our codebases undergo automated static security scans, peer cryptographic reviews, and third-party penetration audits before production deployment.',
        benefits: ['Automated immutable audit logging', 'Granular role-based permissions (RBAC)', 'Continuous vulnerability monitoring']
      },
      {
        id: 'fintech-reliability',
        title: '99.999% SLA MISSION-CRITICAL UPTIME',
        heading: 'Active-Active Multi-Region Cloud Resilience',
        description: 'Automated database failovers and cross-region replica sets ensure your banking operations remain uninterrupted 24/7/365.',
        benefits: ['Zero data loss RPO guarantee', 'Sub-15 second disaster recovery RTO', 'Dedicated on-call Site Reliability Engineers']
      }
    ]
  },
  process: {
    steps: [
      {
        step: '01',
        title: 'Regulatory & Architecture Discovery',
        icon: 'FileSearch',
        description: 'We audit regulatory constraints (PCI-DSS, SOC-2, GDPR, Open Banking) and define cryptographic protocols, ledger structures, and integration boundaries.',
        image: '/images/practices/consulting.jpg',
        overlayGradient: 'from-cyan-950/90 via-teal-900/80 to-blue-950/90'
      },
      {
        step: '02',
        title: 'Security Blueprinting & HSM Setup',
        icon: 'Lock',
        description: 'We architect zero-trust key management topologies, tokenized cardholder data environments (CDE), and encrypted communication protocols.',
        image: '/images/fintech_advantage.jpg',
        overlayGradient: 'from-blue-950/90 via-indigo-900/80 to-slate-950/90'
      },
      {
        step: '03',
        title: 'Double-Entry Ledger & API Core',
        icon: 'Database',
        description: 'Engineering resilient double-entry accounting ledgers guaranteeing transactional ACID properties, event-driven Kafka streaming, and idempotent endpoints.',
        image: '/images/industries/fintech.jpg',
        overlayGradient: 'from-slate-950/90 via-sky-950/80 to-indigo-950/90'
      },
      {
        step: '04',
        title: 'Frontend & Mobile App Engineering',
        icon: 'Smartphone',
        description: 'Building modern responsive web portals and native iOS/Android mobile apps with biometric authentication, dynamic widgets, and instant transfers.',
        image: '/images/practices/development.jpg',
        overlayGradient: 'from-emerald-950/90 via-teal-950/80 to-slate-950/90'
      },
      {
        step: '05',
        title: 'Penetration Testing & Compliance Audit',
        icon: 'ShieldCheck',
        description: 'Rigorous ethical hacking, automated OWASP Top 10 vulnerability scans, mock regulatory audits, and load testing under extreme market spikes.',
        image: '/images/practices/testing.jpg',
        overlayGradient: 'from-slate-950/90 via-blue-950/80 to-slate-900/90'
      },
      {
        step: '06',
        title: 'Production Launch & 24/7 SRE Support',
        icon: 'Activity',
        description: 'Zero-downtime blue-green production deployment backed by 24/7 infrastructure observability, real-time threat telemetry, and dedicated support SLAs.',
        image: '/images/practices/devops.jpg',
        overlayGradient: 'from-blue-950/90 via-indigo-950/80 to-black/90'
      }
    ]
  },
  bestPractices: COMMON_BEST_PRACTICES,
  faqs: [
    { question: 'How do you ensure PCI-DSS and regulatory compliance?', answer: 'We engineer zero-knowledge tokenized architectures where sensitive card and account data never touches application servers directly, using PCI-compliant vaults and HSMs.' },
    { question: 'What core banking and payment rails do you support?', answer: 'We support modern core banking protocols, ISO 20022, FedNow, ACH, SEPA, SWIFT, and major payment gateways like Stripe, Adyen, and Plaid.' },
    { question: 'How do you prevent race conditions in financial ledgers?', answer: 'We implement immutable double-entry bookkeeping with strict database transaction isolation (SERIALIZABLE), optimistic concurrency locking, and idempotent API request idempotency keys.' },
    { question: 'Can you assist with third-party penetration testing and SOC 2 audits?', answer: 'Yes. We prepare full architecture compliance documentation, conduct pre-audit vulnerability scans, and collaborate directly with your external audit and security assessment partners.' },
    { question: 'How fast can a FinTech MVP be brought to production?', answer: 'Using our modular financial microservice architecture and pre-built compliance scaffolds, custom FinTech MVPs are typically delivered in 8 to 12 weeks.' },
    { question: 'Who owns the intellectual property and source code?', answer: 'You own 100% of the code, architectural designs, database schemas, and IP from day one with zero vendor lock-in or recurring proprietary licensing fees.' },
    { question: 'How do your systems handle high-frequency trading market spikes?', answer: 'We deploy horizontally autoscaling Kubernetes clusters, in-memory Redis cluster caching, and Kafka event streaming capable of sustaining 50,000+ transactions per second.' },
    { question: 'Do you build native mobile banking apps for iOS and Android?', answer: 'Yes, we engineer native iOS (Swift) and Android (Kotlin) apps as well as high-performance cross-platform Flutter solutions with native biometric authentication and Apple Pay/Google Pay.' },
    { question: 'What post-launch SLA and security maintenance do you provide?', answer: 'We offer 24/7/365 site reliability engineering (SRE), real-time threat monitoring, automated patch management, and guaranteed 15-minute response times for critical incidents.' },
    { question: 'How do you manage data residency and cross-border financial laws?', answer: 'We architect multi-region cloud deployments with strict data sovereignty policies, ensuring personal financial data remains within designated legal jurisdictions (e.g. EU GDPR, US OCC).' }
  ]
};

export const healthcareConfig = {
  hero: {
    bgImage: '/images/industries/hero_healthcare.jpg',
    breadcrumb: 'INDUSTRIES / HEALTHCARE & MEDTECH',
    titleLine1: 'Digital Health & MedTech',
    titleLine2Gradient: '& Telemedicine Software',
    subheadline: 'We engineer certified digital health platforms, hospital EHR/EMR integrations (FHIR/HL7), remote patient monitoring apps, and AI diagnostic imaging pipelines with bank-grade security and medical data privacy.',
    ctaPrimary: 'Build Healthcare Software',
    ctaSecondary: 'View MedTech Work'
  },
  pillars: [
    {
      icon: 'HeartPulse',
      title: 'Medical Data Privacy & Certified Security',
      subtitle: 'Protected Health Information (PHI)',
      description: 'End-to-end encrypted storage, signed Business Associate Agreements (BAA), and automated audit logs ensuring total patient record privacy.'
    },
    {
      icon: 'Activity',
      title: 'FHIR & HL7 Interoperability',
      subtitle: 'Epic & Cerner Integrations',
      description: 'Seamless bi-directional synchronization with hospital EHRs, lab systems, and pharmacy networks using modern FHIR REST APIs.'
    },
    {
      icon: 'Smartphone',
      title: 'Telehealth & Remote Monitoring',
      subtitle: 'WebRTC Video & IoT Wearables',
      description: 'Low-latency encrypted video consultations, real-time vital sign streaming from Bluetooth medical devices, and prescription routing.'
    },
    {
      icon: 'Binary',
      title: 'Clinical AI & Diagnostic Assist',
      subtitle: 'DICOM Anomaly Detection',
      description: 'Secure PACS integrations with computer vision models assisting clinicians in pathology, radiology, and triage analysis.'
    },
    {
      icon: 'ShieldCheck',
      title: 'Clinical Grade Audit Compliance',
      subtitle: 'Audit Trails & Electronic Signatures',
      description: 'Immutable electronic records and audit logs meeting global medical software validation and clinical trial standards.'
    }
  ],
  solutions: {
    tag: 'HEALTHCARE CAPABILITIES',
    titleLine1: 'Digital Health Solutions ',
    titleLine2Gradient: 'Transforming Patient Care',
    titleLine3: 'We Specialize In',
    cards: [
      { number: '01', title: 'Telemedicine Platforms', description: 'Secure, encrypted video consults with virtual waiting rooms, screen sharing, and integrated e-prescriptions.', icon: 'HeartPulse', image: '/images/industries/healthcare.jpg', stack: ['WebRTC', 'Twilio', 'Next.js'] },
      { number: '02', title: 'EHR / EMR Integration Engines', description: 'Standardized FHIR / HL7 v2 interfaces connecting mobile health apps directly with Epic, Cerner, and AthenaHealth.', icon: 'Database', image: '/images/industries/healthcare_ehr_emr.jpg', stack: ['FHIR', 'HL7', 'SMART on FHIR'] },
      { number: '03', title: 'Remote Patient Monitoring (RPM)', description: 'Real-time telemetry ingestion from FDA-cleared pulse oximeters, blood pressure monitors, and CGMs.', icon: 'Smartphone', image: '/images/software-story-developer.jpg', stack: ['BLE', 'MQTT', 'TimescaleDB'] },
      { number: '04', title: 'AI Medical Imaging & Diagnostics', description: 'DICOM image viewer integration with deep learning models assisting radiologists with anomaly detection.', icon: 'Binary', image: '/images/rag_ai_advantage.jpg', stack: ['DICOM', 'PyTorch', 'Cornerstone.js'] },
      { number: '05', title: 'Patient Portals & Scheduling', description: 'Self-service patient portals with medical history access, secure messaging, and insurance eligibility checks.', icon: 'Globe', image: '/images/practices/process.jpg', stack: ['React', 'Node.js', 'Stripe'] },
      { number: '06', title: 'Clinical Trial Management (CTMS)', description: 'Electronic Data Capture (EDC) systems compliant with international standards for clinical research studies.', icon: 'FileCheck2', image: '/images/practices/consulting.jpg', stack: ['Clinical Data', 'Audit Trail', 'Postgres'] }
    ]
  },
  serviceStoriesTitlePrefix: 'Our ',
  serviceStoriesTitle: 'Healthcare Software Engineering Services',
  serviceStoriesImage: '/images/industries/healthcare.jpg',
  serviceStories: [
    {
      id: 'healthcare-telehealth',
      title: 'HIPAA-Compliant Telemedicine Platforms',
      heading: 'Peer-to-peer encrypted virtual care experiences for patients and providers',
      description: 'Deliver intuitive video consultations with automated appointment reminders, virtual triage waiting rooms, in-call vitals display, and instantaneous e-prescription delivery.',
      benefits: [
        'End-to-end encrypted WebRTC audio and video',
        'Direct EHR clinical note charting synchronization',
        'Integrated patient intake and copay processing'
      ],
      ctaText: 'Build Telehealth Solution',
      ctaHref: '/contact'
    },
    {
      id: 'healthcare-fhir-ehr',
      title: 'FHIR & HL7 EHR Interoperability',
      heading: 'Seamless clinical data exchange across Epic, Cerner, AthenaHealth, and hospital networks',
      description: 'Bridge disconnected clinical data silos by deploying SMART on FHIR microservices that standardize patient histories, lab orders, and clinical observations in real time.',
      benefits: [
        'Complete HL7 FHIR Release 4 (R4) conformance',
        'Bi-directional lab and diagnostic order exchange',
        'Automated master patient index (MPI) deduplication'
      ],
      ctaText: 'Integrate EHR Systems',
      ctaHref: '/contact'
    },
    {
      id: 'healthcare-rpm-iot',
      title: 'Remote Patient Monitoring & IoMT Telemetry',
      heading: 'Continuous vital sign telemetry streaming from FDA-approved medical wearables',
      description: 'Ingest live biometric feeds from glucose monitors, pulse oximeters, smart scales, and ECG sensors, alerting care teams instantly when readings cross critical clinical thresholds.',
      benefits: [
        'Bluetooth Low Energy (BLE) background mobile sync',
        'Automated clinical escalation and alerting rules',
        'Time-series biometric database partitioning'
      ],
      ctaText: 'Deploy RPM Platform',
      ctaHref: '/contact'
    },
    {
      id: 'healthcare-ai-imaging',
      title: 'Medical AI Diagnostics & DICOM Imaging',
      heading: 'High-speed cloud PACS viewers powered by deep learning anomaly detection',
      description: 'Accelerate diagnostic turnaround times with zero-footprint WebGL DICOM medical viewers enhanced by computer vision models highlighting radiological anomalies.',
      benefits: [
        'Zero-latency multi-frame DICOM slice rendering',
        'Federated learning architectures preserving patient privacy',
        'Automated structured report generation'
      ],
      ctaText: 'Engineer Medical AI',
      ctaHref: '/contact'
    },
    {
      id: 'healthcare-patient-portals',
      title: 'Patient Engagement & Self-Service Portals',
      heading: 'Empower patients with intuitive access to medical records, scheduling, and billing',
      description: 'Eliminate front-desk bottlenecks with modern self-service web and mobile portals for real-time doctor scheduling, digital consent signatures, and automated insurance copays.',
      benefits: [
        'Real-time insurance eligibility checks (EDI 270/271)',
        'Frictionless digital check-in and intake questionnaires',
        'Secure HIPAA-compliant provider-patient messaging'
      ],
      ctaText: 'Develop Patient Portal',
      ctaHref: '/contact'
    },
    {
      id: 'healthcare-pharmacy',
      title: 'E-Prescription & Pharmacy API Networks',
      heading: 'Automated prescription routing and medication adherence workflows',
      description: 'Connect medical platforms with nationwide pharmacy networks (Surescripts) for real-time medication history review, electronic prescription routing, and refill authorizations.',
      benefits: [
        'NCPDP SCRIPT standard certified compliance',
        'Real-time drug-drug interaction warning checks',
        'Automated prescription refill and delivery status'
      ],
      ctaText: 'Build Pharmacy APIs',
      ctaHref: '/contact'
    },
    {
      id: 'healthcare-clinical-trials',
      title: 'Clinical Trial Management & EDC Systems',
      heading: 'FDA 21 CFR Part 11 compliant digital trial platforms and data vaults',
      description: 'Streamline pharmaceutical and medical device clinical trials with electronic data capture (EDC), decentralized trial participant monitoring, and tamper-proof electronic audit trails.',
      benefits: [
        'FDA 21 CFR Part 11 certified digital signatures',
        'Automated trial participant screening funnels',
        'Immutable cryptographic clinical audit logs'
      ],
      ctaText: 'Build Clinical Trial System',
      ctaHref: '/contact'
    }
  ],
  advantage: {
    tag: 'PATIENT PRIVACY',
    titleLine1: 'Uncompromising Security ',
    titleLine2Gradient: 'For Sensitive Health Data',
    subtitle: 'We safeguard patient trust with enterprise-grade PHI encryption, access controls, and strict compliance.',
    image: '/images/industries/healthcare.jpg',
    stories: [
      {
        id: 'hipaa',
        title: '100% HIPAA & HITECH COMPLIANT',
        heading: 'BAA-Covered Infrastructure & Encrypted Data at Rest',
        description: 'All patient identifiers are pseudonymized and encrypted using AES-256 with strict role-based hospital access permissions.',
        benefits: ['Complete FHIR R4 standard support', 'Automated access audit logging', 'Zero unencrypted PHI transmissions']
      },
      {
        id: 'interoperability',
        title: 'UNIFIED CLINICAL DATA INTEROPERABILITY',
        heading: 'Standardized FHIR, HL7 & SMART Protocols',
        description: 'Ensure seamless real-time data flows between hospital information systems, specialized diagnostic clinics, and third-party health applications.',
        benefits: ['Eliminate duplicate patient entry errors', 'Sub-second clinical record fetching', 'Standardized medical terminologies (SNOMED, LOINC)']
      },
      {
        id: 'uptime',
        title: 'MISSION-CRITICAL 99.99% CLINICAL AVAILABILITY',
        heading: 'Zero-Downtime Architecture for Emergency Workloads',
        description: 'Hospital systems cannot afford downtime. Our healthcare applications are deployed with multi-region high availability failovers.',
        benefits: ['Automated zero-downtime rolling updates', 'Real-time telemetry and incident alerts', 'Dedicated healthcare SRE engineering support']
      },
      {
        id: 'security-audits',
        title: 'CONTINUOUS SECURITY & PENETRATION AUDITS',
        heading: 'Proactive Threat Defense & SOC-2 Hardening',
        description: 'We subject all health platforms to regular third-party ethical penetration tests, continuous vulnerability scanning, and strict role access controls.',
        benefits: ['Granular role-based access control (RBAC)', 'Continuous intrusion detection and alerting', 'Automated data backup with point-in-time recovery']
      }
    ]
  },
  process: {
    steps: [
      {
        step: '01',
        title: 'HIPAA & Compliance Discovery',
        icon: 'ShieldCheck',
        description: 'We assess clinical requirements, define Protected Health Information (PHI) boundaries, and establish cloud BAA vendor agreements.',
        image: '/images/practices/consulting.jpg',
        overlayGradient: 'from-cyan-950/90 via-teal-900/80 to-blue-950/90'
      },
      {
        step: '02',
        title: 'Clinical Architecture & FHIR Schema',
        icon: 'Database',
        description: 'Modeling HL7/FHIR resource schemas, defining interoperability endpoints, and architecting zero-trust encryption boundaries.',
        image: '/images/industries/healthcare.jpg',
        overlayGradient: 'from-blue-950/90 via-indigo-900/80 to-slate-950/90'
      },
      {
        step: '03',
        title: 'Accessible & Ergonomic UI/UX Design',
        icon: 'Layout',
        description: 'Designing intuitive, high-contrast, accessibility-certified (WCAG 2.1 AA) interfaces tailored for doctors, nurses, and diverse patient demographics.',
        image: '/images/practices/design.jpg',
        overlayGradient: 'from-[#0d3b43]/90 via-[#134e5a]/85 to-[#09282f]/90'
      },
      {
        step: '04',
        title: 'Full-Stack Development & IoMT Sync',
        icon: 'Code2',
        description: 'Implementing type-safe microservices, WebRTC video engines, BLE wearable connectors, and secure patient portals using modern CI/CD pipelines.',
        image: '/images/practices/development.jpg',
        overlayGradient: 'from-slate-950/90 via-sky-950/80 to-indigo-950/90'
      },
      {
        step: '05',
        title: 'Rigorous Security & Compliance Audit',
        icon: 'FileCheck2',
        description: 'Conducting comprehensive vulnerability assessments, mock HIPAA breach drills, penetration testing, and load stress testing.',
        image: '/images/practices/testing.jpg',
        overlayGradient: 'from-emerald-950/90 via-teal-950/80 to-slate-950/90'
      },
      {
        step: '06',
        title: 'Clinical Deployment & 24/7 Monitoring',
        icon: 'HeartPulse',
        description: 'Rolling deployment to HIPAA-certified cloud environments with continuous uptime monitoring, anomaly detection, and dedicated SRE support.',
        image: '/images/practices/devops.jpg',
        overlayGradient: 'from-slate-950/90 via-blue-950/80 to-slate-900/90'
      }
    ]
  },
  bestPractices: COMMON_BEST_PRACTICES,
  faqs: [
    { question: 'Do you sign Business Associate Agreements (BAAs)?', answer: 'Yes. All infrastructure, database hosting, and development workflows are fully covered by signed BAAs with AWS, GCP, Azure, and relevant compliance vendors.' },
    { question: 'How do you ensure HIPAA and HITECH compliance?', answer: 'We implement end-to-end encryption for data in transit (TLS 1.3) and at rest (AES-256), strict role-based access control (RBAC), automated access audit logging, and automated session timeouts.' },
    { question: 'Can you integrate our app with major hospital EHRs like Epic or Cerner?', answer: 'Yes. We specialize in HL7 FHIR Release 4 integrations and SMART on FHIR applications, enabling seamless patient record synchronization with Epic, Cerner, and AthenaHealth.' },
    { question: 'How do you handle medical device and wearable telemetry?', answer: 'We build Bluetooth Low Energy (BLE) mobile sync pipelines and MQTT time-series ingestion engines capable of ingesting vital signs from pulse oximeters, blood pressure cuffs, and CGMs in real time.' },
    { question: 'Is your video telemedicine solution fully encrypted?', answer: 'Yes, our telemedicine video consultations utilize WebRTC with DTLS-SRTP end-to-end encryption, ensuring zero video or audio data is ever stored on intermediary servers.' },
    { question: 'Who owns the intellectual property and clinical software source code?', answer: 'You retain 100% direct ownership of all source code, IP, database models, and clinical documentation upon delivery with zero recurring royalties or vendor lock-in.' },
    { question: 'Can you support FDA 21 CFR Part 11 validation for clinical trials?', answer: 'Yes, we implement compliant electronic signatures, audit trails, and data integrity controls conforming to FDA 21 CFR Part 11 and GCP guidelines for clinical software.' },
    { question: 'What accessibility standards do your healthcare applications meet?', answer: 'Our frontend interfaces comply with WCAG 2.1 Level AA and Section 508 accessibility guidelines, ensuring accessible usability for patients with visual or motor impairments.' },
    { question: 'How do you handle patient data privacy under GDPR and state laws?', answer: 'We implement data minimization principles, granular patient consent management, right-to-be-forgotten deletion workflows, and localized data residency.' },
    { question: 'What post-launch SLA and medical uptime support do you offer?', answer: 'We provide 24/7/365 clinical uptime monitoring, automated failover mechanisms, continuous security patching, and guaranteed 15-minute emergency response SLAs.' }
  ]
};



export const retailEcommerceConfig = {
  hero: {
    bgImage: '/images/industries/hero_retail_ecommerce.jpg',
    breadcrumb: 'INDUSTRIES / RETAIL & ECOMMERCE SOLUTIONS',
    titleLine1: 'Omnichannel Retail & ',
    titleLine2Gradient: 'High-Velocity eCommerce Engines',
    subheadline: 'We design and engineer high-scale headless commerce platforms, unified omnichannel inventory systems, and personalized AI shopping experiences handling tens of thousands of orders per hour.',
    ctaPrimary: 'Scale Your eCommerce',
    ctaSecondary: 'View Retail Portfolio'
  },
  pillars: [
    {
      icon: 'ShoppingBag',
      title: 'Unified Omnichannel Commerce',
      subtitle: 'Online, Mobile & POS in Sync',
      description: 'Synchronize inventory, carts, and customer rewards across web storefronts, native apps, social commerce, and brick-and-mortar checkout counters.'
    },
    {
      icon: 'Layers',
      title: 'Headless & Composable Stacks',
      subtitle: 'Sub-Second Global Page Speed',
      description: 'Decoupled Next.js 15 frontends paired with modern API-first backends (Shopify Plus, Medusa, Commercelayer) for maximum agility and peak conversion.'
    },
    {
      icon: 'Cpu',
      title: 'AI Merchandising & Recommendations',
      subtitle: 'Dynamic Personalization',
      description: 'Machine learning algorithms delivering tailored product recommendations, real-time dynamic pricing, and automated inventory replenishment forecasts.'
    },
    {
      icon: 'CreditCard',
      title: 'Frictionless Global Checkout',
      subtitle: 'Multi-Currency & Local Rails',
      description: 'One-click checkout orchestration integrating Apple Pay, Google Pay, Klarna, Stripe, and localized payment rails with sub-second auth.'
    },
    {
      icon: 'Boxes',
      title: 'Warehouse & Fulfillment WMS',
      subtitle: 'Automated Routing & Pick-Pack',
      description: 'Multi-warehouse stock allocation, barcode scanning, supplier EDI integrations, and automated carrier label generation.'
    }
  ],
  solutions: {
    tag: 'RETAIL SOLUTIONS',
    titleLine1: 'Retail & eCommerce ',
    titleLine2Gradient: 'Development Solutions',
    titleLine3: 'We Specialize In',
    cards: [
      { number: '01', title: 'Omnichannel eCommerce Marketplaces', description: 'Multi-vendor marketplaces and D2C brand flagships with multi-currency checkout, dynamic taxes, and high concurrency resilience.', icon: 'ShoppingBag', image: '/images/industries/retail.jpg', stack: ['Next.js', 'Shopify Plus', 'PostgreSQL'] },
      { number: '02', title: 'Modern Cloud Point-of-Sale (POS)', description: 'Fast, offline-capable cloud POS systems with receipt printing, barcode scanning, contactless payments, and instant inventory sync.', icon: 'CreditCard', image: '/images/ecommerce_hero.jpg', stack: ['React', 'Electron', 'Stripe Terminal'] },
      { number: '03', title: 'Inventory & Warehouse Management (WMS)', description: 'Track multi-location inventory in real time, prevent stockouts with automated reordering, and streamline warehouse fulfillment.', icon: 'Boxes', image: '/images/industries/logistics.jpg', stack: ['WMS', 'Redis', 'Kafka'] },
      { number: '04', title: 'Headless Commerce Architecture', description: 'Ultra-fast Next.js storefronts with headless CMS (Sanity, Contentful) delivering sub-second page loads and custom buying funnels.', icon: 'Layers', image: '/images/software-story-developer.jpg', stack: ['Next.js 15', 'Commercelayer', 'Vercel'] },
      { number: '05', title: 'AI Personalization & Search', description: 'Semantic vector search and deep learning recommendation carousels increasing average order value (AOV) and conversion rates.', icon: 'Cpu', image: '/images/rag_ai_advantage.jpg', stack: ['Vector Search', 'Python', 'Algolia'] },
      { number: '06', title: 'B2B Wholesale & Ordering Portals', description: 'Tiered wholesale pricing, custom quotation workflows, enterprise ERP ledger integrations, and net payment terms management.', icon: 'Building', image: '/images/practices/process.jpg', stack: ['B2B Portals', 'NetSuite', 'Stripe'] }
    ]
  },
  serviceStoriesTitlePrefix: 'Our ',
  serviceStoriesTitle: 'eCommerce & Digital Retail Solutions',
  serviceStoriesImage: '/images/industries/retail.jpg',
  serviceStories: [
    {
      id: 'headless-commerce',
      title: 'Headless Commerce & Sub-Second Storefronts',
      heading: 'Decoupled Next.js storefronts delivering sub-second page loads and custom buying funnels',
      description: 'Break free from rigid monolithic themes. We build custom headless architectures powered by Next.js 15, Shopify Plus, and Commercetools with instantaneous search and edge caching.',
      benefits: [
        'Sub-800ms Time-to-Interactive on mobile',
        'Headless CMS integration (Sanity, Contentful)',
        '30%+ average increase in mobile checkout conversion'
      ],
      ctaText: 'Build Headless Storefront',
      ctaHref: '/contact'
    },
    {
      id: 'omnichannel-inventory',
      title: 'Real-Time Omnichannel ERP & POS Sync',
      heading: 'Bi-directional synchronization between brick-and-mortar stores and digital warehouses',
      description: 'Eliminate out-of-stock overselling and enable Buy Online Pick Up in Store (BOPIS) by integrating physical point-of-sale terminals, ERPs (SAP, NetSuite), and digital fulfillment queues.',
      benefits: [
        'Sub-second real-time stock synchronization',
        'BOPIS, Ship-from-Store & Click-and-Collect workflows',
        'Automated low-stock threshold purchase orders'
      ],
      ctaText: 'Sync Omnichannel Stock',
      ctaHref: '/contact'
    },
    {
      id: 'ai-personalization',
      title: 'AI Product Recommendations & Semantic Search',
      heading: 'Maximize average order value with vector-powered search and hyper-personalized carousels',
      description: 'Surface the exact products shoppers want using semantic vector search that tolerates typos, analyzes user behavioral affinity, and serves dynamic bundles in real-time.',
      benefits: [
        'Vector-powered visual and semantic product search',
        'Context-aware upsell carousels boosting AOV by 22%',
        'Automated dynamic discounting and bundle generation'
      ],
      ctaText: 'Integrate AI Recommendations',
      ctaHref: '/contact'
    },
    {
      id: 'custom-pos',
      title: 'Modern Cloud Point-of-Sale (POS) Systems',
      heading: 'High-speed offline-first POS software for flagship stores and pop-up locations',
      description: 'Equip retail floor staff with responsive mobile POS tablets featuring hardware barcode scanner integration, instant customer loyalty lookup, and contactless checkout.',
      benefits: [
        'Offline transaction caching with automatic cloud sync',
        'Split tenders, gift cards, and unified digital receipts',
        'Hardware integration (Star Micronics, Zebra, Verifone)'
      ],
      ctaText: 'Engineer Cloud POS',
      ctaHref: '/contact'
    },
    {
      id: 'b2b-commerce',
      title: 'B2B Wholesale Ordering & Customer Portals',
      heading: 'Streamline bulk procurement with custom catalog pricing and net payment terms',
      description: 'Replace manual phone and spreadsheet orders with self-service B2B wholesale portals featuring tiered volume discounts, corporate quote approvals, and ERP integration.',
      benefits: [
        'Custom contract pricing and minimum order quantities',
        'Automated credit limit verification and ACH payments',
        'ERP order synchronization (SAP, NetSuite, Dynamics)'
      ],
      ctaText: 'Launch B2B Portal',
      ctaHref: '/contact'
    },
    {
      id: 'loyalty-subscriptions',
      title: 'Customer Loyalty & Subscription Engines',
      heading: 'Turn first-time buyers into lifelong brand advocates with recurring subscription billing',
      description: 'Architect bespoke loyalty programs, tiered VIP memberships, and recurring subscription billing engines with flexible delivery schedules and self-service subscriber portals.',
      benefits: [
        'Automated subscription churn mitigation and card updater',
        'Points accrual, tiered rewards, and referral programs',
        'Native Shopify / Stripe Billing synchronization'
      ],
      ctaText: 'Build Loyalty Platform',
      ctaHref: '/contact'
    },
    {
      id: 'marketplace-multivendor',
      title: 'Multi-Vendor Marketplace Platforms',
      heading: 'Scalable platforms connecting third-party sellers with unified merchant management',
      description: 'Build enterprise marketplaces with automated vendor onboarding, commission splits, automated seller payout orchestration via Stripe Connect, and catalog moderation.',
      benefits: [
        'Automated vendor commission and payout pipelines',
        'Dedicated seller portals with analytics and fulfillment',
        'Unified checkout across multiple vendor shipments'
      ],
      ctaText: 'Launch Marketplace',
      ctaHref: '/contact'
    }
  ],
  advantage: {
    tag: 'SCALE & CONVERSION',
    titleLine1: 'Built for High-Volume ',
    titleLine2Gradient: 'Peak Retail Traffic',
    subtitle: 'From Black Friday flash sales to global viral drops, our eCommerce engineering ensures zero downtime, sub-second response times, and maximum checkout completion.',
    image: '/images/industries/retail.jpg',
    stories: [
      {
        id: 'flash-sales',
        title: 'ZERO-DOWNTIME FLASH SALE ARCHITECTURE',
        heading: 'Handle 50,000+ Concurrent Checkouts Without Server Crashes',
        description: 'Serverless auto-scaling and Redis queue throttling absorb massive traffic surges while protecting inventory ledgers from double-selling.',
        benefits: ['Sub-second cart and checkout latency', 'Zero duplicate order processing', 'Edge-cached product catalog delivery']
      },
      {
        id: 'conversion',
        title: 'SUB-SECOND MOBILE PERFORMANCE',
        heading: 'Lightning-Fast Edge-Rendered Product Discovery',
        description: 'Every 100ms decrease in page latency directly lifts conversion rates. We engineer sub-second page loads globally via Next.js and CDN edge caches.',
        benefits: ['95+ Google Core Web Vitals scores', 'Instantaneous visual search results', 'Optimized mobile-first checkout funnels']
      },
      {
        id: 'erp-sync',
        title: 'SEAMLESS ENTERPRISE ERP INTEGRATION',
        heading: 'Two-Way Sync with SAP, NetSuite & Microsoft Dynamics',
        description: 'Connect digital sales channels directly to core enterprise financial ledgers, inventory repositories, and third-party logistics (3PL) partners.',
        benefits: ['Automated order-to-cash reconciliation', 'Real-time multi-warehouse inventory updates', 'Automated customs and tax compliance']
      },
      {
        id: 'security-pci',
        title: 'PCI-DSS LEVEL 1 COMPLIANT CHECKOUT',
        heading: 'Tokenized Vaults & Secure Payment Processing',
        description: 'Ensure total consumer payment data protection with tokenized credit card vaults, 3D Secure 2.0 fraud defense, and GDPR privacy workflows.',
        benefits: ['Zero raw payment credentials stored', 'Automated chargeback dispute telemetry', 'Multi-currency settlement and tax automation']
      }
    ]
  },
  process: {
    steps: [
      {
        step: '01',
        title: 'E-Commerce Strategy & Architecture',
        icon: 'ShoppingBag',
        description: 'We audit your customer purchase journey, ERP and fulfillment systems, and design headless microservices built for high-throughput scaling.',
        image: '/images/practices/consulting.jpg',
        overlayGradient: 'from-cyan-950/90 via-teal-900/80 to-blue-950/90'
      },
      {
        step: '02',
        title: 'High-Converting UI/UX Design',
        icon: 'Layout',
        description: 'Crafting frictionless, conversion-optimized mobile storefronts, interactive product configuration experiences, and streamlined one-page checkouts.',
        image: '/images/practices/design.jpg',
        overlayGradient: 'from-blue-950/90 via-indigo-900/80 to-slate-950/90'
      },
      {
        step: '03',
        title: 'Headless Storefront Engineering',
        icon: 'Code2',
        description: 'Building high-performance Next.js 15 frontends with edge caching, instant client-side transitions, and sub-second page loads.',
        image: '/images/practices/development.jpg',
        overlayGradient: 'from-[#0d3b43]/90 via-[#134e5a]/85 to-[#09282f]/90'
      },
      {
        step: '04',
        title: 'ERP, POS & Payment Integration',
        icon: 'CreditCard',
        description: 'Connecting back-office inventory ERPs, physical POS terminals, payment gateways, and shipping logistics into unified real-time event streams.',
        image: '/images/industries/retail.jpg',
        overlayGradient: 'from-slate-950/90 via-sky-950/80 to-indigo-950/90'
      },
      {
        step: '05',
        title: 'Load Testing & Black Friday Drills',
        icon: 'FileCheck2',
        description: 'Stress-testing the entire checkout pipeline with simulated traffic spikes of 100,000+ concurrent shoppers to guarantee zero crashes.',
        image: '/images/practices/testing.jpg',
        overlayGradient: 'from-emerald-950/90 via-teal-950/80 to-slate-950/90'
      },
      {
        step: '06',
        title: 'Production Launch & 24/7 SLA',
        icon: 'Activity',
        description: 'Zero-downtime blue-green release backed by real-time order telemetry, proactive monitoring, and dedicated holiday peak engineering support.',
        image: '/images/practices/devops.jpg',
        overlayGradient: 'from-slate-950/90 via-blue-950/80 to-slate-900/90'
      }
    ]
  },
  bestPractices: COMMON_BEST_PRACTICES,
  faqs: [
    { question: 'What platforms do you build custom eCommerce solutions on?', answer: 'We specialize in headless Next.js architectures integrated with Shopify Plus, Medusa, Commercelayer, BigCommerce, or custom Node.js/PostgreSQL microservices.' },
    { question: 'How do your eCommerce platforms handle high-traffic flash sales?', answer: 'We engineer queue-based checkout buffering with Redis, serverless autoscaling, and global CDN edge caching to ensure zero crashes during 50,000+ concurrent user drops.' },
    { question: 'Can you integrate our online store with our physical store POS and ERP?', answer: 'Yes. We build bi-directional synchronization pipelines connecting Shopify, SAP, NetSuite, and brick-and-mortar POS terminals for unified real-time stock and BOPIS.' },
    { question: 'What payment methods and gateways do you support?', answer: 'We support Stripe, Adyen, PayPal, Apple Pay, Google Pay, Klarna, Affirm, and localized payment rails across 135+ currencies with automated tax calculation (Avalara).' },
    { question: 'How do you improve mobile conversion rates for retail brands?', answer: 'By delivering sub-second edge page loads, streamlined 1-click checkouts, personalized AI product carousels, and frictionless mobile biometric authentication.' },
    { question: 'Do you build B2B wholesale portals with tiered pricing?', answer: 'Yes, we develop custom B2B portals featuring net payment terms, volume pricing tiers, quote negotiation workflows, and direct ERP purchase order integration.' },
    { question: 'Who owns the intellectual property and codebase?', answer: 'You own 100% of the proprietary source code, database architectures, and digital assets with zero vendor lock-in or recurring software commissions.' },
    { question: 'Can you migrate our legacy monolithic store without losing SEO or orders?', answer: 'Yes, we execute zero-downtime incremental strangler migrations with automated 301 redirect mapping, preserving your organic search rankings and historical customer data.' },
    { question: 'How fast can a custom headless eCommerce platform be launched?', answer: 'Initial headless MVPs are typically delivered within 8 to 12 weeks, followed by bi-weekly sprint enhancements based on prioritized business roadmaps.' },
    { question: 'What ongoing maintenance and SLA support do you offer?', answer: 'We provide 24/7/365 uptime monitoring, automated security patching, performance optimization, and dedicated on-call engineers for peak holiday shopping seasons.' }
  ]
};

export const logisticsConfig = {
  hero: {
    bgImage: '/images/industries/hero_logistics.jpg',
    breadcrumb: 'INDUSTRIES / SUPPLY CHAIN & LOGISTICS',
    titleLine1: 'Supply Chain Logistics & ',
    titleLine2Gradient: 'Fleet Telematics Platforms',
    subheadline: 'We engineer end-to-end transportation management systems (TMS), real-time IoT fleet tracking, automated route optimization, and digital freight brokerage platforms.',
    ctaPrimary: 'Modernize Supply Chain',
    ctaSecondary: 'View Logistics Work'
  },
  pillars: [
    {
      icon: 'Truck',
      title: 'Real-Time Fleet & Asset Telematics',
      subtitle: 'GPS, OBD-II & Temperature Sensors',
      description: 'Stream live vehicle telemetry, driver behavior, and cold-chain temperature alerts via high-throughput Kafka event buses.'
    },
    {
      icon: 'MapPin',
      title: 'Algorithmic Route Optimization',
      subtitle: 'Fuel Savings & Dynamic Dispatch',
      description: 'Dynamic TSP and VRP routing algorithms calculating optimal delivery sequences accounting for traffic, weight, and delivery windows.'
    },
    {
      icon: 'Database',
      title: 'Warehouse Management (WMS)',
      subtitle: 'Automated Pick, Pack & Ship',
      description: 'Barcode/RFID inventory scanning, automated zone picking paths, and real-time carrier label generation.'
    },
    {
      icon: 'Layers',
      title: 'Cold-Chain IoT & Perishable Safety',
      subtitle: 'Continuous Telemetry Alerting',
      description: 'Automated temperature and humidity logging with instant alert triggers for pharmaceutical, biological, and perishable food cargo.'
    },
    {
      icon: 'ShieldCheck',
      title: 'Automated EDI & Customs Compliance',
      subtitle: 'Paperless Bill of Lading',
      description: 'Direct EDI 204, 214, and 210 transaction processing, customs clearance automation, and digital Proof of Delivery (e-POD).'
    }
  ],
  solutions: {
    tag: 'LOGISTICS CAPABILITIES',
    titleLine1: 'Connected Supply Chain ',
    titleLine2Gradient: 'From Warehouse to Doorstep',
    titleLine3: 'We Specialize In',
    cards: [
      { number: '01', title: 'Transportation Management Systems (TMS)', description: 'Comprehensive load planning, carrier rate negotiation, dispatch scheduling, and automated billing workflows.', icon: 'Truck', image: '/images/industries/logistics.jpg', stack: ['TMS', 'Next.js', 'PostgreSQL'] },
      { number: '02', title: 'Live GPS Fleet Tracking Dashboard', description: 'Interactive vector maps tracking thousands of active trucks with geofencing alerts and ETA calculations.', icon: 'MapPin', image: '/images/industries/logistics_gps_fleet.jpg', stack: ['Mapbox', 'WebSockets', 'Go'] },
      { number: '03', title: 'Driver Mobile Applications', description: 'Offline-ready mobile apps for commercial drivers featuring turn-by-turn navigation, e-Signatures, and Proof of Delivery.', icon: 'Smartphone', image: '/images/software-story-developer.jpg', stack: ['Flutter', 'SQLite', 'Camera OCR'] },
      { number: '04', title: 'Cold-Chain IoT Monitoring', description: 'Automated temperature and humidity logging with instant SMS/push alerts for pharmaceutical and perishable freight.', icon: 'Activity', image: '/images/practices/process.jpg', stack: ['IoT', 'MQTT', 'TimescaleDB'] },
      { number: '05', title: 'Digital Freight Marketplace', description: 'Automated spot-market matching shippers with verified carriers using algorithmic load pricing.', icon: 'Globe', image: '/images/practices/consulting.jpg', stack: ['Algorithmic Matching', 'Stripe', 'Kafka'] },
      { number: '06', title: 'EDI & Customs Integration', description: 'Standardized EDI 204, 214, and 210 transaction processing directly integrated with enterprise freight carriers.', icon: 'FileCheck2', image: '/images/practices/development.jpg', stack: ['EDI', 'XML', 'API Gateway'] }
    ]
  },
  serviceStoriesTitlePrefix: 'Our ',
  serviceStoriesTitle: 'Supply Chain & Logistics Solutions',
  serviceStoriesImage: '/images/industries/logistics.jpg',
  serviceStories: [
    {
      id: 'tms-platforms',
      title: 'Transportation Management Systems (TMS)',
      heading: 'End-to-end multi-modal dispatch, load consolidation, and freight auditing',
      description: 'Streamline full truckload (FTL), less-than-truckload (LTL), and intermodal operations with automated carrier rate selection, dispatch scheduling, and automated invoice reconciliation.',
      benefits: [
        'Automated load consolidation reducing deadhead miles by 20%',
        'Multi-carrier rate shopping and instant spot-market tendering',
        'Real-time automated freight audit and payment settlement'
      ],
      ctaText: 'Build Custom TMS',
      ctaHref: '/contact'
    },
    {
      id: 'fleet-telematics',
      title: 'Live GPS Fleet Tracking & Geofencing',
      heading: 'Sub-second vector map tracking of thousands of moving commercial assets',
      description: 'Ingest continuous telemetry from ELDs, OBD-II trackers, and mobile apps into high-throughput dashboards displaying live asset positions, speed alerts, and automated geofence triggers.',
      benefits: [
        'Sub-second GPS telemetry ingestion via MQTT and Kafka',
        'Automated arrival and departure geofence timestamps',
        'Predictive delivery ETA recalculations based on live traffic'
      ],
      ctaText: 'Deploy Fleet Tracking',
      ctaHref: '/contact'
    },
    {
      id: 'driver-mobile-apps',
      title: 'Commercial Driver Mobile Applications',
      heading: 'Offline-first navigation, electronic Proof of Delivery (e-POD), and document scanning',
      description: 'Empower long-haul and last-mile drivers with intuitive mobile applications that work offline, record barcode scans, capture recipient signatures, and scan paper bills of lading.',
      benefits: [
        'Camera-based document OCR for instant bill-of-lading processing',
        'Digital signature capture and instant photo proof of delivery',
        'Offline trip caching with automated background cloud sync'
      ],
      ctaText: 'Build Driver App',
      ctaHref: '/contact'
    },
    {
      id: 'warehouse-wms',
      title: 'Warehouse Management Systems (WMS)',
      heading: 'Automated warehouse inventory allocation, pick-pack-ship, and bin location tracking',
      description: 'Maximize fulfillment speed with automated inventory slotting, batch wave picking algorithms, mobile barcode scanning, and direct integration with automated sorters.',
      benefits: [
        'Optimized pick path routing reducing picker travel time by 35%',
        'Real-time inventory cycle counting and barcode scanning',
        'Automated shipping label generation across major carriers'
      ],
      ctaText: 'Modernize Warehouse WMS',
      ctaHref: '/contact'
    },
    {
      id: 'cold-chain-iot',
      title: 'Cold-Chain IoT & Sensor Telemetry',
      heading: 'Continuous temperature and humidity tracking for perishable food and pharmaceuticals',
      description: 'Protect sensitive temperature-controlled freight with continuous IoT sensor logging, automated excursion alerts, and immutable compliance reports for FDA/FSMA regulations.',
      benefits: [
        'Automated SMS/voice alerts for temperature deviations',
        'Time-series sensor telemetry stored in TimescaleDB',
        'Immutable historical compliance reporting for cargo receivers'
      ],
      ctaText: 'Deploy Cold-Chain IoT',
      ctaHref: '/contact'
    },
    {
      id: 'freight-marketplace',
      title: 'Digital Freight Brokerage & Spot Marketplaces',
      heading: 'Algorithmic load matching connecting enterprise shippers with verified carriers',
      description: 'Build Uber-Freight style digital brokerage platforms featuring algorithmic load pricing, automated carrier vetting (FMCSA, Safer), and digital payment factoring.',
      benefits: [
        'Algorithmic spot rate pricing based on historical lane lanes',
        'Automated carrier insurance and safety score verification',
        'Direct carrier instant pay and digital factoring pipelines'
      ],
      ctaText: 'Build Freight Marketplace',
      ctaHref: '/contact'
    },
    {
      id: 'edi-customs-sync',
      title: 'Carrier EDI & Customs Integration Hub',
      heading: 'Automated transaction processing for EDI 204, 214, 210, and cross-border customs',
      description: 'Eliminate manual data entry by deploying automated EDI translation gateways connecting directly into tier-1 carrier systems, customs brokers, and enterprise ERPs.',
      benefits: [
        'Full support for standard EDI X12 (204, 214, 210, 990) protocols',
        'Automated ACE and CBSA cross-border customs manifests',
        'Real-time automated exception notification workflows'
      ],
      ctaText: 'Integrate Logistics EDI',
      ctaHref: '/contact'
    }
  ],
  advantage: {
    tag: 'OPERATIONAL GAINS',
    titleLine1: 'Cut Fuel Costs, ',
    titleLine2Gradient: 'Eliminate Deadhead Miles',
    subtitle: 'Our logistics platforms deliver double-digit operational savings through automated dispatch, algorithmic routing, and real-time shipment transparency.',
    image: '/images/industries/logistics.jpg',
    stories: [
      {
        id: 'efficiency',
        title: '25% REDUCTION IN MILEAGE',
        heading: 'Intelligent Dynamic Route Sequencing',
        description: 'Optimize multi-stop delivery routes in real-time, accounting for live highway closures, bridge clearances, and customer dock hours.',
        benefits: ['Automated Proof of Delivery (e-POD)', 'Sub-second GPS telemetry ingestion', 'Direct carrier EDI integration']
      },
      {
        id: 'telematics-scale',
        title: 'REAL-TIME ASSET VISIBILITY',
        heading: 'Scalable Telematics Ingestion Engine',
        description: 'Stream continuous GPS and sensor data from 10,000+ trucks simultaneously with sub-second dashboard rendering and zero lag.',
        benefits: ['High-throughput Kafka stream processing', 'Sub-second automated geofence event alerts', 'Historical playback for accident and route audits']
      },
      {
        id: 'accuracy',
        title: '99.8% INVENTORY FULFILLMENT ACCURACY',
        heading: 'Eliminate Pick-and-Pack Human Errors',
        description: 'Barcode scanning verification and algorithmic warehouse pathfinding ensure pickers grab the right item every time.',
        benefits: ['Real-time bin location inventory adjustments', 'Automated carrier rate selection at packing stations', 'Instantaneous shipping label and manifest generation']
      },
      {
        id: 'uptime',
        title: '24/7 RELIABILITY FOR NON-STOP LOGISTICS',
        heading: 'High-Availability Cloud Architecture',
        description: 'Supply chains never sleep. We deploy redundant multi-region architectures guaranteeing 99.99% uptime for continuous freight execution.',
        benefits: ['Automated regional database failover', 'Continuous telemetry monitoring and alerting', 'Dedicated logistics SRE support engineers']
      }
    ]
  },
  process: {
    steps: [
      {
        step: '01',
        title: 'Supply Chain Discovery & Mapping',
        icon: 'Truck',
        description: 'We audit your freight lanes, warehouse layouts, ELD hardware, and ERP integrations to blueprint a unified transportation architecture.',
        image: '/images/practices/consulting.jpg',
        overlayGradient: 'from-cyan-950/90 via-teal-900/80 to-blue-950/90'
      },
      {
        step: '02',
        title: 'Routing & Telematics Architecture',
        icon: 'MapPin',
        description: 'Modeling real-time event streaming pipelines, GPS ingestion protocols, and mathematical route optimization algorithms.',
        image: '/images/industries/logistics.jpg',
        overlayGradient: 'from-blue-950/90 via-indigo-900/80 to-slate-950/90'
      },
      {
        step: '03',
        title: 'Ergonomic Dispatcher & Driver UI',
        icon: 'Layout',
        description: 'Designing high-contrast, distraction-free driver mobile interfaces and multi-monitor desktop dispatch consoles for logistics managers.',
        image: '/images/practices/design.jpg',
        overlayGradient: 'from-[#0d3b43]/90 via-[#134e5a]/85 to-[#09282f]/90'
      },
      {
        step: '04',
        title: 'Full-Stack Development & EDI Links',
        icon: 'Code2',
        description: 'Engineering resilient microservices, Kafka event streaming, mobile driver apps, and standardized EDI 204/214/210 transaction gateways.',
        image: '/images/practices/development.jpg',
        overlayGradient: 'from-slate-950/90 via-sky-950/80 to-indigo-950/90'
      },
      {
        step: '05',
        title: 'Hardware & Stress Testing',
        icon: 'FileCheck2',
        description: 'Testing live cellular dropouts, offline data caching, extreme weather sensor spikes, and simulated high-volume dispatch surges.',
        image: '/images/practices/testing.jpg',
        overlayGradient: 'from-emerald-950/90 via-teal-950/80 to-slate-950/90'
      },
      {
        step: '06',
        title: 'Fleet Rollout & 24/7 Monitoring',
        icon: 'Activity',
        description: 'Phased fleet deployment backed by real-time vehicle telemetry observability, automated failovers, and dedicated support SLAs.',
        image: '/images/practices/devops.jpg',
        overlayGradient: 'from-slate-950/90 via-blue-950/80 to-slate-900/90'
      }
    ]
  },
  bestPractices: COMMON_BEST_PRACTICES,
  faqs: [
    { question: 'Can your TMS integrate with legacy ELD and GPS hardware?', answer: 'Yes. We support standard telematics protocols (Geotab, Samsara, OBD-II, MQTT) to stream live telemetry directly into your custom dashboards.' },
    { question: 'What EDI transaction formats do you support for logistics?', answer: 'We support standard EDI X12 formats including EDI 204 (Motor Carrier Load Tender), 214 (Transportation Status), 210 (Invoice), and 990 (Tender Response).' },
    { question: 'How do your route optimization algorithms reduce fuel costs?', answer: 'Our algorithms solve complex Vehicle Routing Problems (VRP) by factoring in real-time traffic, delivery time windows, truck weight limits, and bridge heights.' },
    { question: 'Does the driver mobile app work when cellular connection drops?', answer: 'Yes, our driver mobile applications are engineered offline-first using local SQLite databases, caching all stops and sync-queued data until connectivity returns.' },
    { question: 'How do you monitor cold-chain temperatures during transit?', answer: 'We connect BLE and cellular temperature sensors that stream real-time thermal logs, triggering automated alerts if thresholds are breached.' },
    { question: 'Can your WMS integrate with our existing ERP system?', answer: 'Yes, we build bi-directional APIs linking warehouse operations with SAP, Oracle, NetSuite, and Microsoft Dynamics for unified inventory visibility.' },
    { question: 'Who owns the custom logistics source code upon completion?', answer: 'You retain 100% intellectual property ownership of all source code, database architectures, and algorithms with zero recurring software royalties.' },
    { question: 'How do you calculate predictive delivery ETAs for shippers?', answer: 'Our telemetry engine recalculates ETAs every minute based on real-time vehicle GPS coordinates, historical highway transit speeds, and dock wait times.' },
    { question: 'How long does a custom TMS or fleet platform build take?', answer: 'Initial functional MVP releases are typically deployed in 8 to 12 weeks, followed by iterative sprint feature rollouts.' },
    { question: 'What 24/7 SLA and uptime guarantees do you provide?', answer: 'We provide 99.99% uptime guarantees backed by 24/7/365 site reliability engineers, automated database failovers, and 15-minute response times for critical incidents.' }
  ]
};

export const realEstateConfig = {
  hero: {
    bgImage: '/images/industries/hero_real_estate.jpg',
    breadcrumb: 'INDUSTRIES / REAL ESTATE & PROPTECH',
    titleLine1: 'PropTech Platforms & ',
    titleLine2Gradient: 'Smart Real Estate Ecosystems',
    subheadline: 'We build high-performance real estate marketplaces, MLS/IDX synchronization engines, 3D virtual tour integrations, automated property management portals, and real estate CRM systems.',
    ctaPrimary: 'Build PropTech Platform',
    ctaSecondary: 'View Real Estate Work'
  },
  pillars: [
    {
      icon: 'Building',
      title: 'MLS / IDX Real-Time Synchronization',
      subtitle: 'RESO Web API & RETS',
      description: 'Ingest millions of active property listings with automated deduplication, normalization, and sub-second spatial search.'
    },
    {
      icon: 'MapPin',
      title: 'Spatial Search & Interactive Maps',
      subtitle: 'Mapbox & Polygon Boundaries',
      description: 'Draw-on-map polygon search, neighborhood boundary overlays, school district ratings, and local amenity heatmaps.'
    },
    {
      icon: 'Smartphone',
      title: 'Tenant & Property Management',
      subtitle: 'Rent Collection & Maintenance',
      description: 'Automated lease signing, ACH rent collection, vendor maintenance dispatch, and owner financial dashboards.'
    },
    {
      icon: 'Layers',
      title: '3D Virtual Tours & Digital Twins',
      subtitle: 'Matterport & WebGL Walkthroughs',
      description: 'Immersive 3D architectural models, interactive floorplans, and panoramic virtual tours for commercial and luxury residential real estate.'
    },
    {
      icon: 'ShieldCheck',
      title: 'Automated Leases & Smart Escrow',
      subtitle: 'DocuSign & Secure Payments',
      description: 'Digital tenant screening, automated credit checks, electronic lease execution, and automated security deposit escrow.'
    }
  ],
  solutions: {
    tag: 'PROPTECH SOLUTIONS',
    titleLine1: 'Next-Generation Real Estate ',
    titleLine2Gradient: 'Engineering Solutions',
    titleLine3: 'We Specialize In',
    cards: [
      { number: '01', title: 'High-Speed MLS / IDX Marketplaces', description: 'Next.js real estate search portals with sub-second filtering by price, square footage, bedrooms, and HOA fees.', icon: 'Building', image: '/images/industries/real-estate.jpg', stack: ['RESO Web API', 'Elasticsearch', 'Next.js'] },
      { number: '02', title: 'Interactive Polygon Map Search', description: 'Custom Mapbox GL integrations allowing users to draw custom boundaries and view matching active listings.', icon: 'MapPin', image: '/images/industries/realestate_polygon_map.jpg', stack: ['Mapbox GL', 'PostGIS', 'GeoJSON'] },
      { number: '03', title: '3D Virtual Tours & Media Portals', description: 'Matterport and 360-degree interactive tour integration with high-resolution image galleries and floorplans.', icon: 'Globe', image: '/images/software-story-developer.jpg', stack: ['Matterport SDK', 'Three.js', 'CDN'] },
      { number: '04', title: 'Automated Rental & Lease Workflows', description: 'Digital lease agreements with e-signatures, credit/background checks, and automated deposit escrow.', icon: 'FileCheck2', image: '/images/practices/process.jpg', stack: ['DocuSign', 'TransUnion', 'Stripe'] },
      { number: '05', title: 'Real Estate Agent CRM & Lead Routing', description: 'Automated lead assignment, automated SMS/email follow-ups, and listing alert notifications for active buyers.', icon: 'Users', image: '/images/crm_hero.jpg', stack: ['Twilio', 'SendGrid', 'CRM'] },
      { number: '06', title: 'Commercial Property Investment Portals', description: 'Cap rate calculators, cash-on-cash return modeling, and investor syndicate portals with document vaults.', icon: 'Activity', image: '/images/practices/consulting.jpg', stack: ['Financial Modeling', 'PDF Generation', 'Next.js'] }
    ]
  },
  serviceStoriesTitlePrefix: 'Our ',
  serviceStoriesTitle: 'PropTech & Real Estate Solutions',
  serviceStoriesImage: '/images/industries/real-estate.jpg',
  serviceStories: [
    {
      id: 'mls-idx-marketplaces',
      title: 'MLS / IDX Real Estate Search Portals',
      heading: 'Sub-second property search filtering through hundreds of thousands of active listings',
      description: 'Engineer high-converting real estate portals connecting to RESO Web APIs with sub-second search filters, automated property deduplication, and real-time listing status alerts.',
      benefits: [
        'Live MLS sync updating every 5 minutes',
        'Sub-80ms Elasticsearch query execution',
        'Automated listing status push notifications'
      ],
      ctaText: 'Build MLS Marketplace',
      ctaHref: '/contact'
    },
    {
      id: 'interactive-map-search',
      title: 'Interactive Polygon Map & Geospatial Search',
      heading: 'Custom Mapbox GL map search allowing buyers to draw exact neighborhood boundaries',
      description: 'Empower property seekers with draw-on-map boundary search, transit commute overlays, school district ratings, flood zones, and walkable amenity heatmaps.',
      benefits: [
        'High-density vector tile rendering at 60 FPS',
        'Draw-your-own search area polygon tools',
        'Integrated commute time and school district layers'
      ],
      ctaText: 'Build Map Search',
      ctaHref: '/contact'
    },
    {
      id: 'property-management',
      title: 'Automated Property & Tenant Management',
      heading: 'End-to-end leasing, automated rent collection, and maintenance ticket dispatch',
      description: 'Streamline rental operations for landlords and property managers with online lease signing, ACH rent collection, vendor maintenance portals, and financial reporting.',
      benefits: [
        'Automated recurring ACH rent collection',
        'Tenant maintenance ticketing with photo uploads',
        'Automated owner payout statements and 1099s'
      ],
      ctaText: 'Develop Property Portal',
      ctaHref: '/contact'
    },
    {
      id: 'virtual-tours-3d',
      title: '3D Virtual Tours & Digital Twin Walkthroughs',
      heading: 'Immersive Matterport and Three.js architectural walkthroughs for luxury developments',
      description: 'Engage remote buyers and commercial investors with interactive 3D digital twins, dollhouse views, spatial measurements, and high-fidelity virtual staging.',
      benefits: [
        'Matterport and WebGL 3D tour integrations',
        'Interactive spatial measurement tools',
        'High-resolution architectural media galleries'
      ],
      ctaText: 'Integrate 3D Tours',
      ctaHref: '/contact'
    },
    {
      id: 'agent-brokerage-crm',
      title: 'Real Estate Brokerage CRM & Lead Pipelines',
      heading: 'Intelligent lead scoring, automated SMS nurturing, and commission split tracking',
      description: 'Equip real estate teams with bespoke CRM pipelines that score buyer intent, route high-value leads to available agents, and automate SMS listing alerts.',
      benefits: [
        'Automated lead routing by zip code and budget',
        'Instant SMS/WhatsApp listing alerts for buyers',
        'Transaction coordinator checklist workflows'
      ],
      ctaText: 'Engineer Broker CRM',
      ctaHref: '/contact'
    },
    {
      id: 'commercial-investment',
      title: 'Commercial Real Estate Syndication Portals',
      heading: 'Cap rate calculators, investor document vaults, and automated distribution payouts',
      description: 'Architect institutional-grade commercial investment portals enabling real estate sponsors to raise capital, manage SEC accredited investor verification, and distribute yields.',
      benefits: [
        'Cap rate, IRR, and cash-on-cash return modeling',
        'Accredited investor KYC and digital signatures',
        'Automated quarterly distribution calculations'
      ],
      ctaText: 'Build Syndication Portal',
      ctaHref: '/contact'
    },
    {
      id: 'smart-building-iot',
      title: 'Smart Building IoT & Access Control',
      heading: 'Keyless mobile entry, HVAC energy telemetry, and automated utility sub-metering',
      description: 'Connect commercial and multi-family residential buildings with cloud access control (salto, brivo), smart thermostats, and real-time utility sub-metering dashboards.',
      benefits: [
        'Mobile NFC and Bluetooth keyless entry',
        'Automated common area energy management',
        'Predictive HVAC equipment maintenance telemetry'
      ],
      ctaText: 'Deploy Smart Building IoT',
      ctaHref: '/contact'
    }
  ],
  advantage: {
    tag: 'PROPTECH ADVANTAGE',
    titleLine1: 'Faster Searches, ',
    titleLine2Gradient: 'Higher Buyer Engagement',
    subtitle: 'Real estate buyers demand instantaneous photo loading and intuitive map search. We engineer portals that outperform national portals in speed and conversion.',
    image: '/images/industries/real-estate.jpg',
    stories: [
      {
        id: 'search',
        title: 'SUB-SECOND LISTING RECALL',
        heading: 'Elasticsearch & PostGIS Spatial Indexing',
        description: 'Filter through 500,000+ active listings in under 80 milliseconds across multi-million user traffic spikes.',
        benefits: ['Live MLS listing updates every 5 minutes', 'Custom polygon boundary drawing', 'Instant SMS listing alerts for hot leads']
      },
      {
        id: 'scale',
        title: 'HIGH-CONCURRENCY ARCHITECTURE',
        heading: 'Built to Scale Across Millions of Property Views',
        description: 'Automated CDN media caching and edge server rendering guarantee instantaneous photo gallery and video tour loading on mobile devices.',
        benefits: ['99.99% uptime during prime Sunday open house traffic', 'Sub-800ms mobile Time-to-Interactive', 'Automated image optimization and WebP conversion']
      },
      {
        id: 'compliance',
        title: 'RESO & FAIR HOUSING COMPLIANCE',
        heading: 'Certified RESO Web API and Fair Housing Standards',
        description: 'Strict adherence to MLS rules, broker attribution guidelines, and accessibility regulations ensures your platform operates with zero legal friction.',
        benefits: ['Standardized RESO data dictionary mapping', 'Automated compliance disclaimer injection', 'WCAG 2.1 AA accessibility conformance']
      },
      {
        id: 'conversions',
        title: 'INTELLIGENT LEAD CAPTURE ENGINE',
        heading: '3X Higher Tour Booking and Contact Inquiries',
        description: 'Behavioral triggers prompt visitors with schedule-a-tour popups, mortgage calculators, and personalized listing recommendations.',
        benefits: ['Integrated tour calendar booking', 'Real-time pre-qualification mortgage calculators', 'Instant agent SMS and CRM lead handoff']
      }
    ]
  },
  process: {
    steps: [
      {
        step: '01',
        title: 'MLS & Data Architecture Workshop',
        icon: 'Building',
        description: 'We audit your regional MLS/RESO data feeds, define listing deduplication logic, and model geospatial database indexes.',
        image: '/images/practices/consulting.jpg',
        overlayGradient: 'from-cyan-950/90 via-teal-900/80 to-blue-950/90'
      },
      {
        step: '02',
        title: 'Interactive Spatial UX/UI Design',
        icon: 'Layout',
        description: 'Designing intuitive, high-speed property search experiences with responsive map splitting, photo carousels, and virtual tour viewer layouts.',
        image: '/images/practices/design.jpg',
        overlayGradient: 'from-blue-950/90 via-indigo-900/80 to-slate-950/90'
      },
      {
        step: '03',
        title: 'Search Engine & PostGIS Backend',
        icon: 'Database',
        description: 'Deploying high-throughput Elasticsearch clusters and PostGIS spatial databases delivering sub-100ms multi-facet property queries.',
        image: '/images/industries/real-estate.jpg',
        overlayGradient: 'from-[#0d3b43]/90 via-[#134e5a]/85 to-[#09282f]/90'
      },
      {
        step: '04',
        title: 'Web & Mobile App Engineering',
        icon: 'Code2',
        description: 'Engineering responsive Next.js web portals and native iOS/Android mobile apps with push notification alerts and instant tour scheduling.',
        image: '/images/practices/development.jpg',
        overlayGradient: 'from-slate-950/90 via-sky-950/80 to-indigo-950/90'
      },
      {
        step: '05',
        title: 'Performance & Compliance Testing',
        icon: 'FileCheck2',
        description: 'Rigorous stress-testing under heavy search traffic, mobile responsiveness audits, and MLS display attribution compliance verification.',
        image: '/images/practices/testing.jpg',
        overlayGradient: 'from-emerald-950/90 via-teal-950/80 to-slate-950/90'
      },
      {
        step: '06',
        title: 'Deployment & Continuous MLS Sync',
        icon: 'Activity',
        description: 'Production deployment with 24/7 automated MLS ingestion pipelines, continuous monitoring, and dedicated reliability engineering support.',
        image: '/images/practices/devops.jpg',
        overlayGradient: 'from-slate-950/90 via-blue-950/80 to-slate-900/90'
      }
    ]
  },
  bestPractices: COMMON_BEST_PRACTICES,
  faqs: [
    { question: 'How do you handle MLS compliance and IDX display rules?', answer: 'Our engineering adheres strictly to RESO standards, local board attribution requirements, broker reciprocal display rules, and fair housing guidelines.' },
    { question: 'What MLS technologies and data standards do you support?', answer: 'We support modern RESO Web APIs, RETS data feeds, Bridge Interactive, Treb, Spark, and custom MLS data provider APIs with automated normalization.' },
    { question: 'How fast can listings update from the MLS to the website?', answer: 'We engineer automated webhook and delta-polling synchronization pipelines that update listing statuses and price drops within 5 minutes of MLS changes.' },
    { question: 'Can buyers draw custom search shapes on your map view?', answer: 'Yes, our interactive Mapbox GL integrations allow users to draw custom freehand polygon boundaries to view listings only within their desired areas.' },
    { question: 'Do your platforms support 3D virtual tours like Matterport?', answer: 'Yes, we embed interactive 3D Matterport models, 360-degree walkthroughs, and high-resolution floor plans directly into property detail pages.' },
    { question: 'Can you build custom property management portals with rent collection?', answer: 'Yes, we develop tenant portals with automated ACH/credit card rent collection, digital lease signing, and vendor maintenance dispatch.' },
    { question: 'Who owns the custom software source code and data?', answer: 'You own 100% of the proprietary code, design assets, and database architecture upon delivery with zero ongoing vendor royalties.' },
    { question: 'How do you ensure fast photo loading on mobile devices?', answer: 'We deploy automated cloud image optimization pipelines converting images to modern WebP formats and serving them via global CDN edge nodes.' },
    { question: 'Can your platform integrate with real estate CRMs like Follow Up Boss?', answer: 'Yes, we engineer bi-directional API integrations with CRMs like Follow Up Boss, Salesforce, HubSpot, and custom agent brokerage backends.' },
    { question: 'What post-launch SLA and server support do you provide?', answer: 'We provide 24/7 infrastructure monitoring, database backups, uptime guarantees, and dedicated engineering support for critical updates.' }
  ]
};

export const productEngineeringConfig = {
  hero: {
    bgImage: '/logo/pe.png',
    breadcrumb: 'SERVICES / PRODUCT ENGINEERING',
    titleLine1: 'Digital Product Engineering &',
    titleLine2Gradient: 'Full-Lifecycle Innovation',
    subheadline: 'From MVP validation to multi-million user hyper-scale, we engineer robust digital products with modern software architectures, rapid release cycles, and enterprise quality gates.',
    ctaPrimary: 'Build Your Product',
    ctaSecondary: 'View Case Studies'
  },
  pillars: [
    {
      icon: 'Boxes',
      title: 'MVP to Hyper-Scale Architecture',
      subtitle: 'Evolutionary Engineering',
      description: 'Architect software foundations that launch rapidly without accumulating technical debt, designed to scale seamlessly to 10M+ users.'
    },
    {
      icon: 'Workflow',
      title: 'Continuous Feature Delivery',
      subtitle: 'Agile Product Cadence',
      description: 'Bi-weekly release sprints with automated test gates, user analytics instrumentation, and feature flag management.'
    },
    {
      icon: 'ShieldCheck',
      title: 'Product Reliability & Security',
      subtitle: 'Zero-Regression Standards',
      description: 'Continuous performance profiling, automated penetration testing, and 99.99% availability guarantees.'
    }
  ],
  solutions: {
    tag: 'PRODUCT CAPABILITIES',
    titleLine1: 'End-to-End Product ',
    titleLine2Gradient: 'Engineering Services',
    cards: [
      { number: '01', title: 'Product Architecture & Scaffolding', description: 'Design modular microservices and event-driven backends designed for enterprise reliability.', icon: 'Boxes', image: '/images/solutions/pe-architecture.jpg', stack: ['Next.js 15', 'Node.js', 'PostgreSQL'] },
      { number: '02', title: 'Interactive Prototyping & MVP', description: 'Ship production-ready MVPs with authentication, billing, and core features in 4 to 6 weeks.', icon: 'Zap', image: '/images/solutions/pe-prototyping.jpg', stack: ['Stripe', 'Supabase', 'Tailwind'] },
      { number: '03', title: 'Legacy Product Modernization', description: 'Decompose monolithic legacy applications into decoupled APIs and modern frontends with zero downtime.', icon: 'Layers', image: '/images/solutions/pe-modernization.jpg', stack: ['Docker', 'Kubernetes', 'BFF'] },
      { number: '04', title: 'Feature Flagging & Experimentation', description: 'Safely rollout features with canary deployments, A/B experimentation, and instant kill switches.', icon: 'GitBranch', image: '/images/solutions/pe-features.jpg', stack: ['LaunchDarkly', 'PostHog', 'Segment'] },
      { number: '05', title: 'User Telemetry & Analytics', description: 'Instrument comprehensive product telemetry to measure user retention, funnel drop-offs, and feature adoption.', icon: 'Activity', image: '/images/solutions/pe-telemetry.jpg', stack: ['Mixpanel', 'Datadog', 'Sentry'] },
      { number: '06', title: 'Automated Regression Suites', description: 'Comprehensive end-to-end Cypress and Playwright test suites ensuring new updates never break existing user flows.', icon: 'FileCheck2', image: '/images/solutions/pe-testing.jpg', stack: ['Playwright', 'Jest', 'CI/CD'] }
    ]
  },
  advantage: {
    tag: 'PRODUCT VELOCITY',
    titleLine1: 'Ship Faster, ',
    titleLine2Gradient: 'Scale Without Friction',
    subtitle: 'We turn ambitious product visions into defensible, revenue-generating software assets.',
    stories: [
      {
        id: 'scale',
        icon: 'Boxes',
        title: 'SCALED TO 10M+ USERS',
        heading: 'Battle-Tested Product Engineering Patterns',
        description: 'Our products are engineered with caching layers, database sharding, and edge compute to sustain massive viral user acquisition spikes.',
        benefits: ['Sub-second latency globally', 'Multi-tenant data isolation', 'Automated horizontal pod auto-scaling']
      },
      {
        id: 'velocity',
        icon: 'Zap',
        title: 'RAPID ITERATION VELOCITY',
        heading: 'From Concept to Production in Weeks',
        description: 'Accelerate your roadmap with automated CI/CD scaffolding, battle-tested component libraries, and modular API contracts.',
        benefits: ['Bi-weekly production release cadences', 'Automated deployment gates', 'Rapid user feedback loops']
      },
      {
        id: 'security',
        icon: 'ShieldCheck',
        title: 'ZERO-REGRESSION QUALITY GATES',
        heading: 'Rigorous End-to-End Automated Testing',
        description: 'Ship features with confidence knowing automated Cypress, Playwright, and unit test suites guard every critical user flow.',
        benefits: ['90%+ critical path test coverage', 'Automated security vulnerability checks', 'Zero downtime blue-green rollouts']
      },
      {
        id: 'telemetry',
        icon: 'Activity',
        title: 'PRODUCT-LED GROWTH TELEMETRY',
        heading: 'Real-Time User Funnel & Behavioral Insights',
        description: 'Instrument granular event logging and conversion funnel tracking to make data-driven product decisions.',
        benefits: ['Full Datadog & Mixpanel integration', 'Real-time error tracking with Sentry', 'Automated feature adoption metrics']
      }
    ]
  },
  bestPractices: COMMON_BEST_PRACTICES,
  faqs: [
    { question: 'How quickly can we launch an MVP?', answer: 'We typically take early-stage concepts to live, production-grade MVPs within 4 to 8 weeks with complete user authentication, billing, and core business workflows.' }
  ]
};

export const fullStackConfig = {
  hero: {
    bgImage: '/logo/fsd.png',
    breadcrumb: 'SERVICES / FULL STACK DEVELOPMENT',
    titleLine1: 'Full Stack Engineering for',
    titleLine2Gradient: 'High-Concurrency Platforms',
    subheadline: 'End-to-end full stack development combining Next.js 15 frontends, high-throughput Node.js/Go backends, distributed SQL/NoSQL databases, and cloud-native CI/CD.',
    ctaPrimary: 'Build Full Stack System',
    ctaSecondary: 'View Tech Stacks'
  },
  pillars: [
    {
      icon: 'Code2',
      title: 'Modern Type-Safe Frontends',
      subtitle: 'Next.js 15, React 19 & TypeScript',
      description: 'Responsive, accessible, and ultra-fast user interfaces powered by server components and optimized state management.'
    },
    {
      icon: 'Server',
      title: 'High-Throughput API Backends',
      subtitle: 'Node.js, Python & Go',
      description: 'Distributed microservices handling millions of API calls per hour with low memory footprints and gRPC streaming.'
    },
    {
      icon: 'Database',
      title: 'Resilient Database Topologies',
      subtitle: 'PostgreSQL, Redis & MongoDB',
      description: 'ACID-compliant relational storage combined with in-memory Redis caching and partitioned read replicas.'
    }
  ],
  solutions: {
    tag: 'FULL STACK SOLUTIONS',
    titleLine1: 'Unified Full Stack ',
    titleLine2Gradient: 'Architectural Mastery',
    cards: [
      { number: '01', title: 'Next.js 15 & React Platforms', description: 'Enterprise web applications with server-side streaming, dynamic SEO, and edge caching.', icon: 'Globe', image: '/images/solutions/fs-nextjs.jpg', stack: ['Next.js 15', 'React', 'TypeScript'] },
      { number: '02', title: 'Distributed REST & GraphQL APIs', description: 'Type-safe GraphQL and REST endpoints with automated validation and rate limiting.', icon: 'Server', image: '/images/solutions/fs-graphql.jpg', stack: ['Node.js', 'FastAPI', 'GraphQL'] },
      { number: '03', title: 'Relational & NoSQL Datastores', description: 'Optimized schema design, connection pooling (PgBouncer), and automated read-write replication.', icon: 'Database', image: '/images/solutions/fs-databases.jpg', stack: ['PostgreSQL', 'Prisma', 'Redis'] },
      { number: '04', title: 'Authentication & Authorization', description: 'OAuth2, OpenID Connect, SAML SSO, and fine-grained RBAC permission matrices.', icon: 'Lock', image: '/images/solutions/fs-auth.jpg', stack: ['Auth0', 'NextAuth', 'JWT'] },
      { number: '05', title: 'Event-Driven Message Queues', description: 'Asynchronous event streaming and message processing decoupling long-running operations from UI threads.', icon: 'Workflow', image: '/images/solutions/fs-queues.jpg', stack: ['Kafka', 'RabbitMQ', 'BullMQ'] },
      { number: '06', title: 'Automated Containerization & CI/CD', description: 'Multi-stage Docker builds and automated GitHub Actions workflows deploying to Kubernetes or cloud servers.', icon: 'Boxes', image: '/images/solutions/fs-cicd.jpg', stack: ['Docker', 'Kubernetes', 'CI/CD'] }
    ]
  },
  advantage: {
    tag: 'END-TO-END OWNERSHIP',
    titleLine1: 'Full-Stack Harmony, ',
    titleLine2Gradient: 'Zero Disconnect',
    subtitle: 'No finger-pointing between frontend and backend teams. Our full stack squads own the complete request lifecycle.',
    stories: [
      {
        id: 'harmony',
        title: 'COMPLETE SYSTEM HARMONY',
        heading: 'End-to-End Type Safety from Database to UI',
        description: 'With shared TypeScript interfaces and schema generation, backend changes automatically propagate and type-check frontend components.',
        benefits: ['Zero runtime schema mismatches', 'Sub-second API response times', 'Single team accountability']
      }
    ]
  },
  bestPractices: COMMON_BEST_PRACTICES,
  faqs: [
    { question: 'What backend stacks do you support?', answer: 'We specialize in Node.js (TypeScript, NestJS, Express), Python (FastAPI, Django), and Go for ultra-high throughput microservices.' }
  ]
};

export const testingQaConfig = {
  hero: {
    bgImage: '/logo/qa.png',
    breadcrumb: 'SERVICES / TESTING & QA SERVICES',
    titleLine1: 'Automated QA Engineering &',
    titleLine2Gradient: 'Zero-Defect Software Verification',
    subheadline: 'Accelerate deployment frequency with comprehensive test automation, end-to-end Playwright suites, API performance benchmarking, and security penetration testing.',
    ctaPrimary: 'Elevate QA Standards',
    ctaSecondary: 'Explore QA Workflows'
  },
  pillars: [
    {
      icon: 'FileCheck2',
      title: 'End-to-End Test Automation',
      subtitle: 'Playwright & Cypress',
      description: 'Automate cross-browser user flows to catch UI regressions across web, tablet, and mobile viewport resolutions.'
    },
    {
      icon: 'Zap',
      title: 'High-Concurrency Load Testing',
      subtitle: 'k6 & Locust Stress Testing',
      description: 'Simulate 100,000+ simultaneous virtual users to identify database deadlocks, memory leaks, and latency degradation.'
    },
    {
      icon: 'ShieldCheck',
      title: 'Security & Penetration Audits',
      subtitle: 'OWASP Top 10 Verification',
      description: 'Continuous vulnerability scanning, static code analysis (SAST), and dynamic API security assessments.'
    }
  ],
  solutions: {
    tag: 'QA CAPABILITIES',
    titleLine1: 'Comprehensive Testing ',
    titleLine2Gradient: 'For Mission-Critical Software',
    cards: [
      { number: '01', title: 'Automated E2E Regression Testing', description: 'Run hundreds of Playwright tests on every pull request to guarantee zero regressions.', icon: 'FileCheck2', image: '/images/solutions/qa-regression.jpg', stack: ['Playwright', 'Cypress', 'GitHub Actions'] },
      { number: '02', title: 'API Contract & Integration Testing', description: 'Verify payload schemas, HTTP status codes, and database transactions for all microservices.', icon: 'Server', image: '/images/solutions/qa-api.jpg', stack: ['Postman', 'Pact', 'Supertest'] },
      { number: '03', title: 'Performance & Stress Benchmarking', description: 'Measure p95 and p99 latency under simulated holiday flash-traffic surges.', icon: 'Zap', image: '/images/solutions/qa-stress.jpg', stack: ['k6', 'Locust', 'Grafana'] },
      { number: '04', title: 'Mobile App Automation', description: 'Automate iOS and Android device testing across real hardware matrix clouds.', icon: 'Smartphone', image: '/images/solutions/qa-mobile.jpg', stack: ['Appium', 'BrowserStack', 'XCUITest'] },
      { number: '05', title: 'Accessibility (a11y) Verification', description: 'Ensure full WCAG 2.1 AA compliance with automated axe-core audits and screen-reader testing.', icon: 'Globe', image: '/images/solutions/qa-a11y.jpg', stack: ['axe-core', 'WCAG', 'Lighthouse'] },
      { number: '06', title: 'Security & Compliance Scanning', description: 'Automated dependency vulnerability audits, license compliance checks, and secret leakage detection.', icon: 'ShieldCheck', image: '/images/solutions/qa-security.jpg', stack: ['Snyk', 'Trivy', 'SonarQube'] }
    ]
  },
  advantage: {
    tag: 'QA EXCELLENCE',
    titleLine1: 'Catch Regressions Early, ',
    titleLine2Gradient: 'Deploy with 100% Confidence',
    subtitle: 'Fixing bugs in production is 10x more costly than catching them in CI/CD. We engineer rock-solid automated gates.',
    stories: [
      {
        id: 'qa-speed',
        icon: 'FileCheck2',
        title: 'ZERO PRODUCTION DEFECTS',
        heading: 'Automated Pull Request Quality Gates',
        description: 'Every pull request executes automated unit, integration, and visual regression tests before merging is permitted.',
        benefits: ['Under 5-minute automated test runs', 'Zero manual testing bottlenecks', 'Automated video recordings on test failure']
      },
      {
        id: 'flakiness',
        icon: 'Zap',
        title: 'ELIMINATE FLAKY TESTS',
        heading: 'Deterministic Multi-Browser Runners',
        description: 'Self-healing selectors and automated retry policies guarantee that test failures indicate real regressions, not timing bugs.',
        benefits: ['99.8% test run determinism', 'Smart network stubbing & isolation', 'Zero false-alarm deployment blocks']
      },
      {
        id: 'compliance',
        icon: 'ShieldCheck',
        title: 'SECURITY & COMPLIANCE GATES',
        heading: 'Automated SAST & Secret Scanning',
        description: 'Block hardcoded credentials, outdated vulnerable npm packages, and insecure API payloads at the commit stage.',
        benefits: ['Instant commit-level secret detection', 'Automated CVE vulnerability triage', 'Full OWASP Top 10 test coverage']
      },
      {
        id: 'cross-browser',
        icon: 'Globe',
        title: 'CROSS-BROWSER PARITY',
        heading: 'Parallel Fleet Execution Across Real Devices',
        description: 'Test thousands of permutations across Chrome, Safari, Firefox, iOS, and Android simultaneously in the cloud.',
        benefits: ['Massive parallel test concurrency', 'Real device pixel-perfect visual diffs', 'Instant browser regression alerts']
      }
    ]
  },
  bestPractices: COMMON_BEST_PRACTICES,
  faqs: [
    { question: 'Can QA automation be integrated into our existing CI/CD?', answer: 'Yes. We seamlessly integrate automated test suites into GitHub Actions, GitLab CI, Bitbucket, and Jenkins pipelines.' }
  ]
};

export const uiUxConfig = {
  hero: {
    bgImage: '/logo/uiux.png',
    breadcrumb: 'SERVICES / UI/UX DESIGN & DESIGN SYSTEMS',
    titleLine1: 'Human-Centered UI/UX &',
    titleLine2Gradient: 'Enterprise Design Systems',
    subheadline: 'We design intuitive, award-winning digital experiences, Figma design systems, and conversion-optimized interfaces that captivate enterprise users and consumer audiences alike.',
    ctaPrimary: 'Craft Your Experience',
    ctaSecondary: 'View Design Portfolio'
  },
  pillars: [
    {
      icon: 'Layout',
      title: 'Scalable Figma Design Systems',
      subtitle: 'Tokens, Components & Variables',
      description: 'Comprehensive UI component libraries with semantic design tokens, auto-layout, and dark/light mode themes aligned with code.'
    },
    {
      icon: 'Sparkles',
      title: 'Micro-Interactions & 60FPS Animations',
      subtitle: 'Tactile Polish & Delight',
      description: 'Bespoke physics-based interactions, smooth page transitions, and subtle hover animations that elevate perceived software quality.'
    },
    {
      icon: 'Users',
      title: 'User Research & Journey Mapping',
      subtitle: 'Evidence-Based UX',
      description: 'In-depth stakeholder interviews, persona creation, wireframing, and interactive usability tests to eliminate user friction.'
    }
  ],
  solutions: {
    tag: 'DESIGN CAPABILITIES',
    titleLine1: 'Design Systems That Scale ',
    titleLine2Gradient: 'Across Web, Mobile & SaaS',
    cards: [
      { number: '01', title: 'Figma Design System Architecture', description: 'Production-ready component libraries with variants, auto-layout, and developer handoff documentation.', icon: 'Layout', image: '/images/solutions/uiux-design-system.jpg', stack: ['Figma', 'Tokens Studio', 'Zeroheight'] },
      { number: '02', title: 'Complex Enterprise SaaS Dashboards', description: 'Data-dense, intuitive interfaces that simplify multi-layer workflows for financial, healthcare, and developer tools.', icon: 'Activity', image: '/images/solutions/uiux-dashboard.jpg', stack: ['Information Architecture', 'Figma', 'UX'] },
      { number: '03', title: 'Mobile App UX (iOS & Android)', description: 'Human interface guidelines compliant mobile apps with thumb-zone ergonomics and gesture-based navigation.', icon: 'Smartphone', image: '/images/solutions/uiux-mobile.jpg', stack: ['HIG', 'Material You', 'Prototyping'] },
      { number: '04', title: 'Interactive Motion & Micro-Animations', description: 'Lottie, GSAP, and Framer Motion interaction specifications that make products feel responsive and alive.', icon: 'Sparkles', image: '/images/solutions/uiux-motion.jpg', stack: ['Lottie', 'GSAP', 'Framer'] },
      { number: '05', title: 'Usability Testing & Conversion UX', description: 'User test recording analysis, heatmapping, and A/B test variants to maximize conversion funnel throughput.', icon: 'Users', image: '/images/solutions/uiux-testing.jpg', stack: ['Hotjar', 'UserTesting', 'Funnel UX'] },
      { number: '06', title: 'Accessibility & WCAG 2.1 AA', description: 'Color contrast audits, keyboard navigation flows, and screen-reader accessibility engineered into every component.', icon: 'ShieldCheck', image: '/images/solutions/uiux-a11y.jpg', stack: ['WCAG 2.1', 'Stark', 'Color Contrast'] }
    ]
  },
  advantage: {
    tag: 'DESIGN ADVANTAGE',
    titleLine1: 'Design That WOWs, ',
    titleLine2Gradient: 'Converts & Retains',
    subtitle: 'Great design is not just aesthetics; it is the ultimate competitive advantage for modern digital platforms.',
    stories: [
      {
        id: 'design-impact',
        icon: 'Sparkles',
        title: 'MEASURABLE BUSINESS IMPACT',
        heading: 'Redesigned for Higher Retention & Adoption',
        description: 'Our intuitive interface designs decrease customer onboarding time by up to 50% while boosting net promoter scores.',
        benefits: ['Seamless Figma-to-code component parity', 'Complete responsive typography scale', 'Pixel-perfect delivery guarantees']
      },
      {
        id: 'figma-code',
        icon: 'Layout',
        title: 'FIGMA-TO-CODE ACCELERATION',
        heading: 'Design Tokens Linked Directly to Tailwind',
        description: 'Eliminate developer handoff confusion with semantic variables for spacing, color, and typography that map 1:1 to frontend code.',
        benefits: ['Zero CSS styling ambiguity', 'Automated token export pipelines', 'Dark & light mode theme variables']
      },
      {
        id: 'user-centric',
        icon: 'Users',
        title: 'DATA-BACKED UX ITERATIONS',
        heading: 'Continuous Usability Benchmarking',
        description: 'We test clickable prototypes with real users before writing a single line of code, preventing costly architecture pivots.',
        benefits: ['Moderated user testing sessions', 'Clickstream & eye-tracking telemetry', 'Measurable conversion funnel lifts']
      },
      {
        id: 'accessibility',
        icon: 'ShieldCheck',
        title: 'UNIVERSAL INCLUSION & WCAG',
        heading: 'Certified Accessible Design Systems',
        description: 'We audit every component for color contrast, screen reader landmarks, and keyboard focus states to ensure zero legal liability.',
        benefits: ['100% WCAG 2.1 AA compliance', 'Built-in high-contrast modes', 'Accessible form error handling']
      }
    ]
  },
  bestPractices: COMMON_BEST_PRACTICES,
  faqs: [
    { question: 'Do you deliver Figma files that our developers can easily build from?', answer: 'Yes. All our Figma files utilize auto-layout, organized component variants, and semantic tokens that directly correspond to TailwindCSS classes.' }
  ]
};

export const educationConfig = {
  hero: {
    bgImage: '/images/industries/hero_education.jpg',
    breadcrumb: 'INDUSTRIES / EDTECH & E-LEARNING',
    titleLine1: 'EdTech Software & Next-Gen',
    titleLine2Gradient: 'Digital Learning Platforms',
    subheadline: 'We engineer interactive Learning Management Systems (LMS), virtual classroom video streaming, AI-powered personalized tutoring, and gamified student assessment portals.',
    ctaPrimary: 'Build EdTech Platform',
    ctaSecondary: 'View EdTech Work'
  },
  pillars: [
    {
      icon: 'GraduationCap',
      title: 'Scalable LMS & Course Platforms',
      subtitle: 'SCORM, xAPI & LTI Interoperability',
      description: 'Multi-tenant learning management systems with automated grading, multimedia course delivery, and progress analytics.'
    },
    {
      icon: 'Globe',
      title: 'Interactive Virtual Classrooms',
      subtitle: 'Low-Latency Video & Whiteboarding',
      description: 'WebRTC-powered live interactive classrooms supporting breakout rooms, live quizzes, and digital whiteboards.'
    },
    {
      icon: 'Bot',
      title: 'AI Personalized Tutors & Assessment',
      subtitle: 'Adaptive Learning Models',
      description: 'AI tutoring engines that adapt question difficulty and provide real-time step-by-step guidance tailored to each student.'
    },
    {
      icon: 'Sparkles',
      title: 'Gamified Learning & Retention',
      subtitle: 'Points, Badges & Streaks',
      description: 'Gamification mechanics driving student engagement with achievement unlocks, daily challenges, and classroom leaderboards.'
    },
    {
      icon: 'ShieldCheck',
      title: 'FERPA & COPPA Certified Privacy',
      subtitle: 'Zero Data Compromise',
      description: 'Strict adherence to global student privacy regulations, parental consent workflows, and encrypted student records.'
    }
  ],
  solutions: {
    tag: 'EDTECH SOLUTIONS',
    titleLine1: 'Transforming Education ',
    titleLine2Gradient: 'Through Digital Innovation',
    titleLine3: 'We Specialize In',
    cards: [
      { number: '01', title: 'Custom Enterprise LMS Platforms', description: 'Multi-tenant learning platforms with role-based access for students, teachers, administrators, and parents.', icon: 'GraduationCap', image: '/images/industries/education.jpg', stack: ['Next.js', 'LTI', 'PostgreSQL'] },
      { number: '02', title: 'Live Virtual Classroom Video', description: 'Sub-second audio/video conferencing with screen sharing, participant polling, and automatic session recording.', icon: 'Globe', image: '/images/education_hero_illustration.jpg', stack: ['WebRTC', 'Twilio Video', 'Canvas'] },
      { number: '03', title: 'Gamified Learning & Badging', description: 'Engagement mechanics with student points, achievement badges, leaderboards, and streak tracking.', icon: 'Sparkles', image: '/images/software-story-developer.jpg', stack: ['Gamification', 'Redis', 'WebSockets'] },
      { number: '04', title: 'Automated Proctoring & Testing', description: 'AI-assisted exam proctoring with tab-switch detection, browser lockdown, and facial presence monitoring.', icon: 'ShieldCheck', image: '/images/practices/process.jpg', stack: ['Computer Vision', 'WebRTC', 'Security'] },
      { number: '05', title: 'Student Progress Analytics', description: 'Actionable performance dashboards tracking mastery levels, assignment completion rates, and learning gaps.', icon: 'Activity', image: '/images/practices/consulting.jpg', stack: ['Charts', 'Data Analytics', 'Reporting'] },
      { number: '06', title: 'Mobile Learning Applications', description: 'Offline-first mobile learning apps allowing students to download lectures and submit coursework anywhere.', icon: 'Smartphone', image: '/images/practices/development.jpg', stack: ['Flutter', 'Offline Sync', 'Firebase'] }
    ]
  },
  serviceStoriesTitlePrefix: 'Our ',
  serviceStoriesTitle: 'EdTech & Digital Learning Solutions',
  serviceStoriesImage: '/images/industries/education.jpg',
  serviceStories: [
    {
      id: 'lms-engineering',
      title: 'Custom Learning Management Systems (LMS)',
      heading: 'Scalable multi-tenant LMS platforms tailored to universities, schools, and corporate academies',
      description: 'Engineer modern learning management systems conforming to SCORM, xAPI, and LTI standards with automated grading, multimedia course delivery, and interactive discussion boards.',
      benefits: [
        'Full conformance with SCORM 1.2 / 2004 and LTI 1.3',
        'Multi-tenant school and corporate tenant partitioning',
        'Automated grading workflows and digital certificate issuance'
      ],
      ctaText: 'Build Custom LMS',
      ctaHref: '/contact'
    },
    {
      id: 'virtual-classrooms',
      title: 'Live Interactive Virtual Classrooms',
      heading: 'Ultra-low latency audio/video streaming with digital whiteboards and breakout rooms',
      description: 'Deliver rich, collaborative classroom experiences using WebRTC technology with interactive digital drawing boards, live student polls, hand-raising queues, and cloud recording.',
      benefits: [
        'Sub-300ms global video and audio streaming latency',
        'Collaborative digital whiteboards with real-time sync',
        'Automated class transcription and session recording'
      ],
      ctaText: 'Deploy Virtual Classroom',
      ctaHref: '/contact'
    },
    {
      id: 'ai-tutors',
      title: 'AI Adaptive Learning & Intelligent Tutors',
      heading: 'Personalized AI tutoring models adapting curriculum difficulty to student comprehension',
      description: 'Harness machine learning models to analyze student answer patterns in real time, delivering customized hints, practice problems, and remedial learning paths.',
      benefits: [
        'Adaptive assessment difficulty scaling (Item Response Theory)',
        'Conversational AI tutor explaining complex concepts step-by-step',
        'Early warning detection for students falling behind target goals'
      ],
      ctaText: 'Engineer AI Tutor',
      ctaHref: '/contact'
    },
    {
      id: 'gamification-engines',
      title: 'Gamified Learning Engines & Engagement',
      heading: 'Duolingo-style gamification mechanics boosting daily student retention and completion',
      description: 'Maximize learner motivation with point multipliers, streak tracking, unlockable avatar rewards, interactive quizzes, and competitive classroom leaderboards.',
      benefits: [
        'Daily streak trackers and motivational push reminders',
        'Tiered achievement badge unlocks and XP points',
        'Classroom and school-wide competitive leaderboards'
      ],
      ctaText: 'Build Gamified App',
      ctaHref: '/contact'
    },
    {
      id: 'automated-proctoring',
      title: 'AI Exam Proctoring & Assessment Security',
      heading: 'Browser lockdown, tab-switch monitoring, and automated integrity validation',
      description: 'Safeguard academic integrity during high-stakes remote examinations with automated face verification, multiple person detection, audio anomaly alerts, and secure lockdown browsers.',
      benefits: [
        'Automated tab switching and external monitor lockdown',
        'Facial presence and identity verification algorithms',
        'Detailed timestamped integrity logs for exam proctors'
      ],
      ctaText: 'Integrate Exam Proctoring',
      ctaHref: '/contact'
    },
    {
      id: 'student-analytics',
      title: 'Student Information Systems (SIS) & Analytics',
      heading: 'Unified student record management, attendance tracking, and predictive performance',
      description: 'Centralize academic records, automated tuition billing, attendance tracking, and parent communication portals into an integrated enterprise administrative dashboard.',
      benefits: [
        'Automated attendance tracking and parent SMS alerts',
        'Integrated tuition fee billing and payment plans',
        'Cohort progress analytics with predictive dropout warnings'
      ],
      ctaText: 'Develop SIS Dashboard',
      ctaHref: '/contact'
    },
    {
      id: 'mobile-learning-apps',
      title: 'Offline-First Mobile Learning Applications',
      heading: 'Engaging native iOS and Android apps allowing students to study anywhere, anytime',
      description: 'Deliver responsive mobile learning applications engineered in Flutter with encrypted offline video downloads, bite-sized micro-learning modules, and offline quiz caching.',
      benefits: [
        'Encrypted offline lecture and quiz downloads',
        'Bite-sized micro-learning flashcard modules',
        'Cross-platform parity across iOS, Android, and tablets'
      ],
      ctaText: 'Build Mobile EdTech App',
      ctaHref: '/contact'
    }
  ],
  advantage: {
    tag: 'LEARNING IMPACT',
    titleLine1: 'Engage Students, ',
    titleLine2Gradient: 'Empower Educators',
    subtitle: 'We engineer intuitive learning tools that improve student comprehension, boost course completion rates, and simplify administrative overhead for educational institutions.',
    image: '/images/industries/education.jpg',
    stories: [
      {
        id: 'scale',
        title: 'SUPPORTING 100K+ CONCURRENT LEARNERS',
        heading: 'Reliable Cloud Infrastructure for Peak Exam Hours',
        description: 'Our EdTech systems are architected to withstand massive concurrent exam submissions without dropping responses.',
        benefits: ['Sub-second quiz submission latencies', 'FERPA and COPPA privacy compliance', 'Seamless LMS standards integration']
      },
      {
        id: 'engagement',
        title: '40% HIGHER COURSE COMPLETION RATES',
        heading: 'Engaging Micro-Learning and Gamified Workflows',
        description: 'Bite-sized modules, interactive checkpoints, and achievement mechanics keep students actively motivated throughout their learning journey.',
        benefits: ['Interactive real-time quiz feedback', 'Cross-device progress synchronization', 'Engaging mobile-first learning UI']
      },
      {
        id: 'standards',
        title: 'TOTAL E-LEARNING STANDARDS INTEROPERABILITY',
        heading: 'Certified SCORM, xAPI & LTI 1.3 Conformance',
        description: 'Connect seamlessly with third-party content providers, assessment tools, and institutional grading portals with standardized protocol adapters.',
        benefits: ['Plug-and-play LTI app integrations', 'Standardized xAPI learning record store (LRS)', 'Automated gradebook passback pipelines']
      },
      {
        id: 'compliance-security',
        title: '100% FERPA & COPPA PRIVACY CONFORMANCE',
        heading: 'Zero Student Data Exploitation or Compromise',
        description: 'Student data is strictly isolated with role-based access controls, automated parental consent workflows, and enterprise data encryption.',
        benefits: ['Encrypted student record databases', 'Zero third-party commercial data tracking', 'Automated data deletion upon graduation']
      }
    ]
  },
  process: {
    steps: [
      {
        step: '01',
        title: 'Pedagogical & Technical Discovery',
        icon: 'GraduationCap',
        description: 'We analyze your target student demographics, institutional curricula, compliance guidelines (FERPA/COPPA), and LMS integration requirements.',
        image: '/images/practices/consulting.jpg',
        overlayGradient: 'from-cyan-950/90 via-teal-900/80 to-blue-950/90'
      },
      {
        step: '02',
        title: 'Gamification & Learning UX/UI Design',
        icon: 'Layout',
        description: 'Designing intuitive, high-engagement student and educator interfaces, interactive quiz widgets, and accessible mobile learning screens.',
        image: '/images/practices/design.jpg',
        overlayGradient: 'from-blue-950/90 via-indigo-900/80 to-slate-950/90'
      },
      {
        step: '03',
        title: 'LMS Core & Media Streaming Engine',
        icon: 'Globe',
        description: 'Engineering resilient SCORM/LTI compliant course backends, low-latency WebRTC video classroom servers, and automated grading microservices.',
        image: '/images/industries/education.jpg',
        overlayGradient: 'from-[#0d3b43]/90 via-[#134e5a]/85 to-[#09282f]/90'
      },
      {
        step: '04',
        title: 'Mobile App & Adaptive AI Sync',
        icon: 'Code2',
        description: 'Building offline-first Flutter mobile applications, adaptive assessment algorithms, and real-time student notification pipelines.',
        image: '/images/practices/development.jpg',
        overlayGradient: 'from-slate-950/90 via-sky-950/80 to-indigo-950/90'
      },
      {
        step: '05',
        title: 'Scalability & Exam Load Testing',
        icon: 'FileCheck2',
        description: 'Stress-testing the testing engine under simulated surges of 50,000+ concurrent exam submitters to guarantee zero lost responses.',
        image: '/images/practices/testing.jpg',
        overlayGradient: 'from-emerald-950/90 via-teal-950/80 to-slate-950/90'
      },
      {
        step: '06',
        title: 'Campus Rollout & 24/7 Monitoring',
        icon: 'Activity',
        description: 'Phased deployment to academic institutions backed by 24/7 reliability engineering, continuous performance observability, and SLA support.',
        image: '/images/practices/devops.jpg',
        overlayGradient: 'from-slate-950/90 via-blue-950/80 to-slate-900/90'
      }
    ]
  },
  bestPractices: COMMON_BEST_PRACTICES,
  faqs: [
    { question: 'Do your EdTech platforms comply with FERPA and COPPA privacy laws?', answer: 'Yes. All our EdTech architectures adhere strictly to FERPA and COPPA regulations, ensuring student records and parental controls remain completely private with zero commercial tracking.' },
    { question: 'What e-learning standards do your LMS platforms support?', answer: 'We support modern SCORM 1.2 / 2004, xAPI (Experience API), cmi5, and IMS LTI 1.3 standards for interoperability with external tools and content.' },
    { question: 'Can you build live video classrooms with digital whiteboards?', answer: 'Yes, we build WebRTC-powered virtual classrooms with interactive collaborative whiteboards, breakout rooms, in-call quizzes, and automated recording.' },
    { question: 'How do your AI tutors adapt to individual student abilities?', answer: 'Using Item Response Theory and neural assessment models, the system dynamically adjusts question difficulty and offers tailored hints based on individual past mistakes.' },
    { question: 'Can students access courses and complete quizzes offline?', answer: 'Yes, our mobile apps support offline caching, allowing students to download video lectures and complete assignments offline, automatically syncing when connected.' },
    { question: 'How do you prevent cheating during remote online examinations?', answer: 'We integrate browser lockdown controls, tab-switching detection, webcam presence monitoring, and automated audio anomaly analysis during high-stakes tests.' },
    { question: 'Who owns the custom EdTech software and intellectual property?', answer: 'You own 100% of all proprietary source code, database architectures, and digital learning assets with zero ongoing vendor royalties.' },
    { question: 'Can your platform integrate with existing campus SIS and gradebooks?', answer: 'Yes, we build bi-directional APIs integrating with Canvas, Blackboard, Moodle, Google Classroom, and enterprise Student Information Systems (SIS).' },
    { question: 'How fast can a custom LMS MVP be brought to production?', answer: 'An initial functional LMS or virtual classroom MVP can be delivered in 8 to 12 weeks, followed by iterative sprint feature enhancements.' },
    { question: 'What 24/7 SLA and uptime guarantees do you offer for school semesters?', answer: 'We offer 99.99% uptime guarantees backed by 24/7/365 infrastructure monitoring, automated database backups, and dedicated support engineers for peak exam weeks.' }
  ]
};

export const gisConfig = {
  hero: {
    bgImage: '/images/industries/hero_gis_solutions.jpg',
    breadcrumb: 'INDUSTRIES / GIS & SPATIAL COMPUTING',
    titleLine1: 'GIS Mapping Platforms & ',
    titleLine2Gradient: 'Spatial Geospatial Intelligence',
    subheadline: 'We build high-performance geographic information systems (GIS), interactive vector tile mapping portals, satellite imagery analysis pipelines, and PostGIS spatial intelligence engines.',
    ctaPrimary: 'Build GIS Platform',
    ctaSecondary: 'View GIS Work'
  },
  pillars: [
    {
      icon: 'MapPin',
      title: 'High-Density Spatial Data Rendering',
      subtitle: 'Millions of Geospatial Points at 60FPS',
      description: 'Leverage WebGL and Mapbox GL / Deck.gl to render multi-million feature vector tile geometries with buttery-smooth panning and zooming.'
    },
    {
      icon: 'Database',
      title: 'PostGIS Spatial Query Engine',
      subtitle: 'Sub-Second Polygon & Radius Calculations',
      description: 'Optimized spatial indexing (R-Tree / GiST) executing complex geometric intersections, buffering, and routing calculations in milliseconds.'
    },
    {
      icon: 'Layers',
      title: 'Satellite & Drone Imagery Ingestion',
      subtitle: 'GeoTIFF, COG & Raster Analytics',
      description: 'Pipelines converting massive satellite raster files into cloud-optimized GeoTIFFs (COG) and dynamic XYZ map tiles.'
    },
    {
      icon: 'Compass',
      title: 'Geocoding & Reverse Geocoding',
      subtitle: 'Sub-15ms Coordinate Normalization',
      description: 'High-throughput address normalization, coordinate lookup, and forward/reverse geocoding engines supporting global location datasets.'
    },
    {
      icon: 'Workflow',
      title: 'OGC Standard Compliance',
      subtitle: 'WMS, WFS, WCS & GeoJSON',
      description: 'Interoperable geospatial APIs serving Open Geospatial Consortium (OGC) standard map tiles and vector geometries to any enterprise client.'
    }
  ],
  solutions: {
    tag: 'GIS CAPABILITIES',
    titleLine1: 'Geospatial Intelligence ',
    titleLine2Gradient: 'For Real-World Operations',
    titleLine3: 'We Specialize In',
    cards: [
      { number: '01', title: 'Interactive Web Mapping Portals', description: 'Hardware-accelerated web maps with custom thematic overlays, choropleths, and heatmaps.', icon: 'MapPin', image: '/images/industries/hero_gis_solutions.jpg', stack: ['Mapbox GL', 'Deck.gl', 'OpenLayers'] },
      { number: '02', title: 'PostGIS Database Topologies', description: 'Spatial databases storing multi-million polygon geometries with high-speed spatial indexing and clustering.', icon: 'Database', image: '/images/gis_hero_illustration.jpg', stack: ['PostgreSQL', 'PostGIS', 'pg_tileserv'] },
      { number: '03', title: 'Cloud-Optimized Raster Analytics', description: 'Ingest and analyze multi-spectral satellite imagery for agriculture, forestry, and urban planning.', icon: 'Layers', image: '/images/software-story-developer.jpg', stack: ['GDAL', 'COG', 'Rasterio'] },
      { number: '04', title: 'Geocoding & Reverse Geocoding', description: 'Sub-15ms address normalization and coordinate lookup with automated spelling correction.', icon: 'Compass', image: '/images/practices/process.jpg', stack: ['Pelias', 'OpenStreetMap', 'Elasticsearch'] },
      { number: '05', title: 'Field Mobile Inspection Apps', description: 'Offline GPS mobile applications for field surveyors to collect spatial attributes and geo-tagged photos.', icon: 'Smartphone', image: '/images/practices/consulting.jpg', stack: ['Flutter', 'GeoPackage', 'Offline GPS'] },
      { number: '06', title: 'Spatial Data Pipelines & OGC Standards', description: 'Automated conversion between Shapefile, GeoJSON, KML, and WMS/WFS standard geospatial formats.', icon: 'Workflow', image: '/images/practices/development.jpg', stack: ['GeoServer', 'GeoJSON', 'Python'] }
    ]
  },
  serviceStoriesTitlePrefix: 'Our ',
  serviceStoriesTitle: 'GIS & Spatial Intelligence Solutions',
  serviceStoriesImage: '/images/industries/hero_gis_solutions.jpg',
  serviceStories: [
    {
      id: 'interactive-mapping-portals',
      title: 'Interactive Web Mapping & Visualization',
      heading: 'Hardware-accelerated 60FPS vector mapping portals displaying millions of geographic features',
      description: 'Build responsive geospatial dashboards utilizing Mapbox GL JS, Deck.gl, and WebGL to render massive geospatial point clouds, 3D building extrusions, and thematic choropleths.',
      benefits: [
        'Hardware-accelerated WebGL rendering handling 1,000,000+ points',
        'Custom vector tile styling with dynamic thematic filtering',
        'Clustering and heatmap generation with sub-millisecond query time'
      ],
      ctaText: 'Build Mapping Portal',
      ctaHref: '/contact'
    },
    {
      id: 'postgis-spatial-databases',
      title: 'PostGIS Spatial Databases & Analytics',
      heading: 'Enterprise geospatial database architectures executing complex spatial queries in milliseconds',
      description: 'Deploy optimized PostgreSQL and PostGIS database clusters featuring GiST spatial indexing, polygon intersection testing, proximity buffers, and dynamic GeoJSON endpoints.',
      benefits: [
        'Sub-50ms execution on complex multi-polygon spatial intersections',
        'Dynamic vector tile generation via pg_tileserv',
        'High-availability clustering with spatial read replicas'
      ],
      ctaText: 'Deploy Spatial Database',
      ctaHref: '/contact'
    },
    {
      id: 'satellite-imagery-processing',
      title: 'Satellite & Aerial LiDAR Imagery Pipelines',
      heading: 'Automated raster ingestion converting gigabyte satellite files into Cloud-Optimized GeoTIFFs',
      description: 'Process massive multi-spectral satellite imagery and LiDAR point clouds for agricultural crop health, forestry monitoring, flood risk assessment, and urban planning.',
      benefits: [
        'Automated Cloud-Optimized GeoTIFF (COG) generation',
        'NDVI crop vegetative index and elevation contour analysis',
        'High-speed tile delivery via AWS S3 and CloudFront'
      ],
      ctaText: 'Process Satellite Data',
      ctaHref: '/contact'
    },
    {
      id: 'field-survey-mobile-apps',
      title: 'Field Survey & Mobile Data Collection Apps',
      heading: 'Offline-first GPS survey tools for utility, forestry, and municipal field workers',
      description: 'Empower field surveyors with offline mobile applications that record centimeter-accurate GPS coordinates, attach geo-tagged photos, and validate attribute forms offline.',
      benefits: [
        'Centimeter-accurate external GNSS receiver Bluetooth sync',
        'Offline spatial data collection with GeoPackage storage',
        'Automated background cloud sync when returning to coverage'
      ],
      ctaText: 'Build Field Survey App',
      ctaHref: '/contact'
    },
    {
      id: 'geocoding-routing-engines',
      title: 'High-Throughput Geocoding & Routing',
      heading: 'Sub-15ms address resolution and custom network routing algorithms',
      description: 'Deploy self-hosted geocoding and routing engines powered by OpenStreetMap, Pelias, and Valhalla, eliminating expensive third-party API query fees.',
      benefits: [
        'Sub-15ms forward and reverse geocoding lookups',
        'Custom routing networks factoring in vehicle dimensions and weight',
        'Zero per-query third-party API licensing expenses'
      ],
      ctaText: 'Deploy Geocoding Engine',
      ctaHref: '/contact'
    },
    {
      id: 'digital-twins-urban-gis',
      title: 'Urban Digital Twins & 3D City Modeling',
      heading: '3D spatial visualization of urban infrastructure, utility networks, and zoning plans',
      description: 'Construct 3D digital twins of metropolitan cities and infrastructure campuses, integrating underground utility conduits, building BIM models, and live IoT sensor feeds.',
      benefits: [
        '3D building mesh extrusion with real-time solar shadow analysis',
        'Underground utility pipe asset management and leak alerts',
        'Zoning and urban development impact simulations'
      ],
      ctaText: 'Build Digital Twin',
      ctaHref: '/contact'
    },
    {
      id: 'ogc-geoserver-apis',
      title: 'Enterprise OGC GeoServer & Spatial APIs',
      heading: 'Standardized WMS, WFS, and WCS geospatial endpoints for enterprise clients',
      description: 'Publish and distribute enterprise geographic datasets conforming to Open Geospatial Consortium (OGC) standards, connecting seamlessly into ESRI ArcGIS and QGIS clients.',
      benefits: [
        'Fully certified OGC WMS, WFS, and WCS map servers',
        'Role-based granular access control for sensitive boundary data',
        'Automated conversion between Shapefile, GeoJSON, and KML'
      ],
      ctaText: 'Publish OGC Services',
      ctaHref: '/contact'
    }
  ],
  advantage: {
    tag: 'SPATIAL ADVANTAGE',
    titleLine1: 'Precision Mapping, ',
    titleLine2Gradient: 'Instantaneous Visualization',
    subtitle: 'From municipal land planning to logistics asset tracking, our GIS platforms visualize the world with unmatched clarity, speed, and geometric precision.',
    image: '/images/industries/hero_gis_solutions.jpg',
    stories: [
      {
        id: 'rendering',
        title: '60FPS WEBGL MAP PERFORMANCE',
        heading: 'Render 1,000,000+ Spatial Features in Real Time',
        description: 'Our GPU-accelerated map layers allow users to filter and interact with massive geographic datasets without browser freezing or memory leaks.',
        benefits: ['Sub-50ms spatial query execution', 'Custom vector tile generation on the fly', 'Full OGC standard compliance']
      },
      {
        id: 'spatial-speed',
        title: 'OPTIMIZED POSTGIS ARCHITECTURE',
        heading: 'Lightning-Fast Spatial Queries Across Terabytes',
        description: 'Bespoke GiST indexing and spatial partitioning guarantee instant point-in-polygon tests and radius calculations under heavy enterprise concurrency.',
        benefits: ['Millions of polygon boundary searches in milliseconds', 'Continuous spatial clustering and heatmaps', 'Automated spatial database backups']
      },
      {
        id: 'data-sovereignty',
        title: 'SELF-HOSTED ZERO-FEE MAPPING STACK',
        heading: 'Eliminate Expensive Third-Party Map API Charges',
        description: 'Host your own vector tiles, geocoders, and routing engines to achieve total data privacy and reduce recurring Google Maps or Mapbox bills by up to 90%.',
        benefits: ['Complete control over proprietary location data', 'Zero usage-based API query spikes', 'Offline intranet deployments for defense and utility']
      },
      {
        id: 'interoperability',
        title: 'FULL ESRI & OPEN-SOURCE INTEGRATION',
        heading: 'Bridge ArcGIS, QGIS, and Modern Web Applications',
        description: 'Our custom API connectors bridge proprietary ESRI enterprise geodatabases with modern responsive Next.js and mobile mapping frontends.',
        benefits: ['Direct ESRI Feature Service synchronization', 'Automated CAD and BIM file conversion', 'Open Geospatial Consortium (OGC) compliance']
      }
    ]
  },
  process: {
    steps: [
      {
        step: '01',
        title: 'Geospatial Data & Format Audit',
        icon: 'MapPin',
        description: 'We audit your spatial datasets (Shapefiles, GeoJSON, CAD, GeoTIFFs), coordinate reference systems (CRS), and enterprise GIS integration needs.',
        image: '/images/practices/consulting.jpg',
        overlayGradient: 'from-cyan-950/90 via-teal-900/80 to-blue-950/90'
      },
      {
        step: '02',
        title: 'Spatial Database & Tile Architecture',
        icon: 'Database',
        description: 'Designing PostGIS spatial database schemas, GiST spatial indexing, and vector tile generation pipelines for sub-second rendering.',
        image: '/images/industries/hero_gis_solutions.jpg',
        overlayGradient: 'from-blue-950/90 via-indigo-900/80 to-slate-950/90'
      },
      {
        step: '03',
        title: 'Interactive Map UI/UX Design',
        icon: 'Layout',
        description: 'Crafting responsive map interfaces with intuitive layer switchers, legend controls, drawing tools, and attribute information popups.',
        image: '/images/practices/design.jpg',
        overlayGradient: 'from-[#0d3b43]/90 via-[#134e5a]/85 to-[#09282f]/90'
      },
      {
        step: '04',
        title: 'WebGL & Vector Tile Engineering',
        icon: 'Code2',
        description: 'Implementing high-performance Mapbox GL / Deck.gl web maps, custom shader visualizations, and offline mobile data collectors.',
        image: '/images/practices/development.jpg',
        overlayGradient: 'from-slate-950/90 via-sky-950/80 to-indigo-950/90'
      },
      {
        step: '05',
        title: 'Geometric Accuracy & Load Testing',
        icon: 'FileCheck2',
        description: 'Verifying coordinate precision, topological validity, and stress-testing tile servers under simulated concurrent map user loads.',
        image: '/images/practices/testing.jpg',
        overlayGradient: 'from-emerald-950/90 via-teal-950/80 to-slate-950/90'
      },
      {
        step: '06',
        title: 'Production Launch & 24/7 Monitoring',
        icon: 'Activity',
        description: 'Deploying high-availability spatial tile servers backed by edge caching, continuous uptime telemetry, and dedicated GIS support.',
        image: '/images/practices/devops.jpg',
        overlayGradient: 'from-slate-950/90 via-blue-950/80 to-slate-900/90'
      }
    ]
  },
  bestPractices: COMMON_BEST_PRACTICES,
  faqs: [
    { question: 'What mapping libraries and GIS frameworks do you build with?', answer: 'We specialize in Mapbox GL JS, Deck.gl, MapLibre, OpenLayers, and Leaflet on the frontend, paired with PostGIS, pg_tileserv, and GeoServer backends.' },
    { question: 'How do you render millions of geographic points without browser lag?', answer: 'We utilize GPU-accelerated WebGL vector tiles and Deck.gl point cloud rendering, clustering features dynamically and loading only visible viewport bounding boxes.' },
    { question: 'Can you integrate our custom web app with ESRI ArcGIS systems?', answer: 'Yes. We build bi-directional connectors with ESRI ArcGIS Enterprise, ArcGIS Online, and GeoREST endpoints to read and write geospatial layers.' },
    { question: 'Can we self-host our maps to avoid Mapbox or Google Maps fees?', answer: 'Yes, we engineer self-hosted OpenStreetMap vector tile servers, self-hosted geocoders (Pelias), and routing engines (Valhalla), reducing recurring API costs by up to 90%.' },
    { question: 'How do your mobile survey apps work in areas with zero cellular reception?', answer: 'Our mobile apps are built offline-first using local GeoPackage spatial databases, capturing centimeter GPS coordinates and photos offline and syncing automatically upon reconnection.' },
    { question: 'Can you process and visualize satellite and drone raster imagery?', answer: 'Yes, we build automated GDAL pipelines converting raw satellite and drone imagery into Cloud-Optimized GeoTIFFs (COG) and dynamic XYZ map tiles.' },
    { question: 'Who owns the custom GIS software and spatial models?', answer: 'You own 100% of all custom source code, spatial database models, and application assets upon delivery with zero ongoing vendor royalties.' },
    { question: 'What coordinate reference systems (CRS) do you support?', answer: 'We support all standard EPSG projections, including WGS 84 (EPSG:4326), Web Mercator (EPSG:3857), UTM zones, and state plane coordinate systems.' },
    { question: 'How long does a custom enterprise GIS mapping project take?', answer: 'Initial functional MVP mapping portals are typically deployed in 8 to 12 weeks, followed by iterative sprint feature additions.' },
    { question: 'What 24/7 SLA and tile server support do you provide?', answer: 'We provide 99.99% tile server uptime guarantees, continuous automated health checks, CDN edge optimization, and dedicated on-call reliability engineers.' }
  ]
};

export const enterpriseMobilityConfig = {
  hero: {
    bgImage: '/logo/em.png',
    breadcrumb: 'SERVICES / ENTERPRISE MOBILITY SOLUTIONS',
    titleLine1: 'Secure Workforce Apps & ',
    titleLine2Gradient: 'Connected Mobile Ecosystems',
    subheadline: 'Grow your business with our expertise in Cloud, data analytics, mobility solutions, AI, and ML to drive cost efficiency, operational excellence, and customer satisfaction as a total enterprise reinvention.',
    ctaPrimary: 'Discuss Your Mobility Project',
    ctaSecondary: 'Explore Capabilities'
  },
  pillars: [
    {
      icon: 'Smartphone',
      title: 'Personalized User Experiences',
      subtitle: 'Regardless of Device & Place',
      description: 'Integrate mobile devices seamlessly with your traditional office environment around fixed workstations, creating an agile, on-demand workforce.'
    },
    {
      icon: 'ShieldCheck',
      title: 'Identity-Driven Security',
      subtitle: 'Comprehensive Threat Defense',
      description: 'Protect enterprise assets against advanced cyber threats with single sign-on (SSO) authentication spanning mobile endpoints and cloud backends.'
    },
    {
      icon: 'Lock',
      title: 'Data Loss Prevention (DLP)',
      subtitle: 'Zero Data Leakage Assurance',
      description: 'Ensure critical corporate data and customer records never leak outside your protected corporate network via dual-persona app containers.'
    }
  ],
  solutions: {
    tag: 'ENTERPRISE MOBILITY CAPABILITIES',
    titleLine1: 'Enterprise Mobility ',
    titleLine2Gradient: 'Management & Protection',
    cards: [
      { number: '01', title: 'Assets Management', description: 'Single-pane-of-glass visibility for all corporate-owned and BYOD mobile assets, tracking hardware health, specs, and status from a unified dashboard.', icon: 'Layers', image: '/images/solutions/em-assets.jpg', stack: ['MDM', 'Intune', 'AirWatch'] },
      { number: '02', title: 'Mobile Group Policies', description: 'Enforce remote password complexity rules, automated data backup/restore routines, Exchange ActiveSync, VPN access, and Wi-Fi security configurations.', icon: 'Settings', image: '/images/solutions/em-policies.jpg', stack: ['ActiveSync', 'Zero-Trust', 'SAML'] },
      { number: '03', title: 'Mobile Application Management (MAM)', description: 'Define mandatory software applications, deploy enterprise app stores, containerize sensitive data, and blacklist unauthorized third-party apps.', icon: 'Layout', image: '/images/solutions/em-mam.jpg', stack: ['MAM', 'KNOX', 'App Containers'] },
      { number: '04', title: 'Mobile Groups Creation', description: 'Group mobile endpoints based on organizational hierarchies, department roles, or geographic regions for streamlined policy pushes.', icon: 'Users', image: '/images/solutions/em-groups.jpg', stack: ['RBAC', 'Directory Sync', 'LDAP'] },
      { number: '05', title: 'Remote Device Control & Access', description: 'Enable IT administrators to remotely diagnose, troubleshoot, and control enterprise mobile devices to eliminate employee downtime.', icon: 'Smartphone', image: '/images/solutions/em-remote.jpg', stack: ['OTA Remote', 'Screen Mirroring', 'Diagnostics'] },
      { number: '06', title: 'Identity & Remote Data Protection', description: 'Geolocate endpoints on live maps, lock compromised hardware remotely, trigger alarm sirens, and execute instant remote device wipes.', icon: 'ShieldCheck', image: '/images/solutions/em-wipe.jpg', stack: ['Remote Wipe', 'AES-256', 'GPS Geofencing'] }
    ]
  },
  advantage: {
    tag: 'ZERO-TRUST MOBILITY',
    titleLine1: 'Enterprise Governance, ',
    titleLine2Gradient: 'Frictionless Workforce Freedom',
    subtitle: 'We combine rigorous endpoint protection with seamless employee digital workflows.',
    stories: [
      {
        id: 'endpoint',
        icon: 'ShieldCheck',
        title: 'ZERO-TRUST ENDPOINT SECURITY',
        heading: 'Military-Grade Endpoint Encryption',
        description: 'Every mobile connection is verified continuously with certificate-based authentication, biometric safeguards, and encrypted tunnels.',
        benefits: ['Continuous zero-trust verification', 'Hardware-backed biometric encryption', 'Automated anomaly lockdown']
      },
      {
        id: 'byod',
        icon: 'Smartphone',
        title: 'FRICTIONLESS BYOD POLICIES',
        heading: 'Containerized Corporate Workspaces',
        description: 'Isolate work emails, proprietary documents, and business apps from personal device data with dual-persona containers.',
        benefits: ['Complete personal privacy separation', 'Instant offboarding wipe without affecting personal files', 'Multi-OS support iOS & Android']
      },
      {
        id: 'telemetry',
        icon: 'FileCheck2',
        title: 'CONTINUOUS AUDIT TELEMETRY',
        heading: 'Real-Time Governance & Remote Wipe',
        description: 'Instantly track asset locations, enforce OS security patch compliance, and remotely wipe enterprise data in seconds upon lost device alerts.',
        benefits: ['Sub-second remote device wipe', 'Automated compliance reporting', 'Real-time fleet health diagnostics']
      },
      {
        id: 'integration',
        icon: 'Layers',
        title: 'SEAMLESS ENTERPRISE SYNC',
        heading: 'Unified Backend & Cloud Synchronization',
        description: 'Connect field worker mobile apps directly into SAP, Salesforce, AWS, and private corporate intranets via resilient offline-first APIs.',
        benefits: ['Offline-first sync capabilities', 'End-to-end encrypted API tunnels', 'Sub-second push notifications']
      }
    ]
  },
  process: {
    tag: 'SYSTEMATIC EXECUTION',
    titleLine1: 'Enterprise Mobility ',
    titleLine2Gradient: 'Deployment Lifecycle',
    steps: [
      { number: '01', title: 'Discovery & Device Audit', description: 'Comprehensive audit of enterprise hardware fleet, employee BYOD patterns, and regulatory compliance standards.', icon: 'FileSearch' },
      { number: '02', title: 'Zero-Trust Architecture', description: 'Architect cryptographic identity management, certificate-based SSO, and containerized security policies.', icon: 'ShieldCheck' },
      { number: '03', title: 'Mobile UX & Container Design', description: 'Design dual-persona mobile interfaces separating personal user apps from encrypted enterprise workflows.', icon: 'Layout' },
      { number: '04', title: 'Enterprise App Engineering', description: 'Develop high-performance iOS and Android mobile solutions with offline SQLite caching and secure API synchronization.', icon: 'Code2' },
      { number: '05', title: 'Fleet Pilot & MDM Rollout', description: 'Phased deployment through corporate MDM/MAM management servers with automated over-the-air provisioning.', icon: 'Workflow' },
      { number: '06', title: '24/7 Security & Support', description: 'Continuous device health monitoring, automated OS security patch enforcement, and round-the-clock emergency wipe support.', icon: 'Headphones' }
    ]
  },
  bestPractices: COMMON_BEST_PRACTICES,
  faqs: [
    { question: 'What is enterprise mobility?', answer: 'Enterprise mobility refers to enabling employees to access business systems, data, and tools securely through mobile devices like smartphones, tablets, and laptops. It allows teams to work from anywhere while remaining connected to core enterprise operations.' },
    { question: 'What are the key benefits of enterprise mobility solutions?', answer: 'Enterprise mobility dramatically improves workforce productivity, enables real-time data access, enhances cross-departmental collaboration, reduces operational bottlenecks, and accelerates customer response times.' },
    { question: 'What types of enterprise mobility solutions can Emperor Smart Solutions build?', answer: 'We build custom employee portals, field service management apps, mobile CRMs, mobile BI dashboards, secure internal communication tools, and containerized BYOD applications tailored to your business.' },
    { question: 'How does enterprise mobility improve workforce productivity?', answer: 'By giving employees instant access to cloud data and workflow tools on their mobile devices, enterprise mobility eliminates location delays, manual paperwork, and desk-bound dependencies.' },
    { question: 'Is enterprise mobility secure for corporate data?', answer: 'Yes. When implemented with robust mobile device management (MDM), zero-trust access, end-to-end encryption, and remote wipe capabilities, mobile endpoints remain completely secure against cyber threats.' },
    { question: 'Can enterprise mobility integrate with existing enterprise systems?', answer: 'Absolutely. Our mobility solutions integrate seamlessly with existing ERPs (SAP, Odoo), CRMs (Salesforce), cloud databases (AWS, Azure), and custom legacy backends via secure REST/gRPC APIs.' },
    { question: 'Which industries benefit the most from enterprise mobility?', answer: 'Industries with field operations or distributed teams—such as logistics, healthcare, retail, field services, BPO, NGOs, and finance—experience massive efficiency gains from mobility.' },
    { question: 'How do you approach building an enterprise mobility solution?', answer: 'We analyze your operational workflows, design intuitive mobile interfaces, implement strict security guardrails, integrate back-end systems, and provide end-to-end testing and deployment.' },
    { question: 'What challenges should I consider before adopting enterprise mobility?', answer: 'Key considerations include multi-device OS compatibility, BYOD data privacy, mobile security compliance, and legacy system integration—all of which our architects handle proactively.' },
    { question: 'Why choose Emperor Smart Solutions for enterprise mobility services?', answer: 'Emperor Smart Solutions builds connected mobility ecosystems rather than simple standalone apps. We combine cloud infrastructure, mobile security, AI automation, and scalable architectures engineered for enterprise growth.' }
  ]
};
export const iotConfig = {
  hero: {
    bgImage: '/logo/iot.png',
    breadcrumb: 'SERVICES / IOT APP DEVELOPMENT & CONNECTED DEVICES',
    titleLine1: 'Connected IoT Hardware & ',
    titleLine2Gradient: 'Intelligent Device Ecosystems',
    subheadline: 'We engineer end-to-end IoT software architectures, embedded firmware, real-time MQTT telemetry pipelines, and mobile companion apps that power mission-critical smart hardware globally.',
    ctaPrimary: 'Discuss Your IoT Project',
    ctaSecondary: 'Explore IoT Workflows'
  },
  pillars: [
    {
      icon: 'Cpu',
      title: 'Embedded Firmware & Edge AI',
      subtitle: 'ARM Cortex & FreeRTOS',
      description: 'Low-power C/C++ firmware optimized for microcontroller efficiency, deterministic task scheduling, and on-device neural network sensor inference.'
    },
    {
      icon: 'Network',
      title: 'Real-Time MQTT Telemetry',
      subtitle: 'Sub-50ms Global Ingestion',
      description: 'High-throughput message broker streaming supporting millions of concurrent edge devices over MQTT, EMQX, Kafka, and WebSockets.'
    },
    {
      icon: 'ShieldCheck',
      title: 'Hardware Root of Trust',
      subtitle: 'Hardware-Level Cryptography',
      description: 'Zero-trust mutual TLS device identity, encrypted TPM bootloaders, and tamper-resistant cryptographic storage preventing rogue hardware clones.'
    }
  ],
  solutions: {
    tag: 'IOT CAPABILITIES',
    titleLine1: 'End-to-End Connected ',
    titleLine2Gradient: 'Device Engineering',
    cards: [
      { number: '01', title: 'Embedded Firmware & Edge AI Gateways', description: 'High-performance firmware running on ARM Cortex, ESP32, and Raspberry Pi with edge machine learning inference.', icon: 'Cpu', image: '/images/solutions/iot-firmware.jpg', stack: ['C/C++', 'FreeRTOS', 'ARM Cortex', 'ESP32'] },
      { number: '02', title: 'MQTT & Real-Time Telemetry Streaming', description: 'Sub-50ms sensor data ingestion pipelines powered by EMQX, Kafka, and WebSockets with offline packet caching.', icon: 'Activity', image: '/images/solutions/iot-mqtt.jpg', stack: ['MQTT', 'EMQX', 'Kafka', 'WebSockets'] },
      { number: '03', title: 'IoT Mobile Applications (iOS & Android)', description: 'Companion iOS and Android apps with BLE Bluetooth discovery, Wi-Fi hardware provisioning, and tactile controls.', icon: 'Smartphone', image: '/images/solutions/iot-mobile.jpg', stack: ['React Native', 'BLE Bluetooth', 'Flutter', 'NFC'] },
      { number: '04', title: 'Industrial IoT (IIoT) & Digital Twins', description: 'Factory floor telemetry, Modbus/OPC UA machine sensors, and 3D digital twin visualization for predictive maintenance.', icon: 'Layers', image: '/images/solutions/iot-industrial.jpg', stack: ['Modbus', 'OPC UA', 'Grafana', 'Digital Twins'] },
      { number: '05', title: 'Over-The-Air (OTA) Firmware Management', description: 'Secure cryptographic OTA firmware updates, dual-partition A/B rollback protection, and canary fleet rollouts.', icon: 'Workflow', image: '/images/solutions/iot-ota.jpg', stack: ['AWS IoT Core', 'Azure IoT Hub', 'Secure Boot', 'OTA'] },
      { number: '06', title: 'IoT Hardware Security & Encryption', description: 'Chip-level secure elements, TLS 1.3 mutual authentication, and zero-trust device certificates.', icon: 'ShieldCheck', image: '/images/solutions/iot-security.jpg', stack: ['TLS 1.3', 'TPM 2.0', 'AES-256', 'mTLS'] }
    ]
  },
  advantage: {
    tag: 'IOT ADVANTAGE',
    titleLine1: 'From Sensor to Cloud, ',
    titleLine2Gradient: 'Uncompromising Reliability',
    subtitle: 'IoT hardware failures in the field are catastrophic. We engineer failsafe systems that never brick.',
    stories: [
      {
        id: 'subsecond',
        icon: 'Activity',
        title: 'SUB-50MS SENSOR-TO-CLOUD TELEMETRY',
        heading: 'Millions of Events Streamed with Zero Dropped Packets',
        description: 'Our edge ingestion pipelines buffer sensor readings during network outages and sync seamlessly upon reconnection.',
        benefits: ['Sub-50ms end-to-end latency', 'Offline-first edge buffering', '99.999% message delivery SLA']
      },
      {
        id: 'ota',
        icon: 'Cpu',
        title: 'FAILSAFE ZERO-BRICK OVER-THE-AIR (OTA)',
        heading: 'Dual-Partition A/B Rollback Protection',
        description: 'Every firmware update is signed cryptographically and deployed to secondary flash memory with automated health-check rollback.',
        benefits: ['100% brick-proof A/B partitioning', 'Cryptographic signature verification', 'Canary rollout staging']
      },
      {
        id: 'power',
        icon: 'Zap',
        title: 'EXTREME BATTERY & POWER EFFICIENCY',
        heading: 'Multi-Year Lifespans on Coin-Cell Batteries',
        description: 'Deep sleep states, Bluetooth Low Energy advertising tuning, and interrupt-driven wakeups maximize field longevity.',
        benefits: ['Micro-ampere deep sleep consumption', 'BLE 5.3 Long Range optimization', 'Harvested solar power support']
      },
      {
        id: 'iot-security',
        icon: 'ShieldCheck',
        title: 'HARDWARE ROOT OF TRUST & DEVICE IDENTITY',
        heading: 'Tamper-Resistant Zero-Trust Authentication',
        description: 'Each device possesses unique factory-injected private keys stored in secure elements that prevent spoofing and rogue clones.',
        benefits: ['Mutual TLS (mTLS) certificate verification', 'Anti-tamper hardware sensor tripwires', 'Automated compromised device revocation']
      }
    ]
  },
  process: {
    tag: 'SYSTEMATIC EXECUTION',
    titleLine1: 'Connected Device ',
    titleLine2Gradient: 'Development Lifecycle',
    steps: [
      { number: '01', title: 'Hardware & Architecture Feasibility', description: 'Audit microcontroller specs, power budgets, sensor I/O protocols, and wireless connectivity requirements.', icon: 'FileSearch' },
      { number: '02', title: 'Embedded Firmware & Edge RTOS', description: 'Develop modular C/C++ firmware with FreeRTOS multitasking, device driver abstraction, and sensor filtering.', icon: 'Cpu' },
      { number: '03', title: 'Cloud Ingestion & Telemetry Pipelines', description: 'Provision scalable MQTT message brokers, time-series databases, and rule-based anomaly detection engines.', icon: 'Activity' },
      { number: '04', title: 'Mobile & Dashboard App Engineering', description: 'Build cross-platform iOS and Android apps with Bluetooth pairing and web dashboards for telemetry analysis.', icon: 'Smartphone' },
      { number: '05', title: 'Field Stress & Security Certification', description: 'Subject hardware and firmware to RF chamber testing, load stress, temperature cycling, and penetration audits.', icon: 'ShieldCheck' },
      { number: '06', title: 'Fleet Lifecycle & Over-The-Air Maintenance', description: 'Manage global device fleets with staged OTA firmware campaigns, battery health tracking, and continuous support.', icon: 'Headphones' }
    ]
  },
  bestPractices: COMMON_BEST_PRACTICES,
  faqs: [
    { question: 'What wireless protocols do you specialize in for IoT applications?', answer: 'We build hardware and software integrations with BLE (Bluetooth Low Energy), Wi-Fi 6, MQTT, Zigbee, LoRaWAN, Cellular NB-IoT / LTE-M, Thread, and Matter protocols.' },
    { question: 'How do you prevent IoT devices from bricking during remote firmware updates?', answer: 'We implement dual-partition A/B flash bootloaders. The new firmware is written to partition B and validated. If the device fails health checks upon reboot, it automatically falls back to partition A.' },
    { question: 'Can you connect IoT hardware to mobile apps without internet?', answer: 'Yes. We build native iOS and Android apps using Bluetooth Low Energy (BLE) and Wi-Fi Direct for instantaneous offline peer-to-peer control, diagnostics, and data extraction.' },
    { question: 'How do you handle IoT sensor telemetry at massive scale?', answer: 'We deploy distributed MQTT clusters (EMQX / HiveMQ) integrated with Apache Kafka and time-series databases (TimescaleDB / InfluxDB) to ingest hundreds of thousands of events per second with sub-50ms latency.' },
    { question: 'What security measures protect IoT devices against cyber attacks?', answer: 'We implement hardware-backed root of trust (TPM / ATECC608A chips), mutual TLS (mTLS) with client certificates, encrypted flash memory (AES-256), and disabled debugging ports on production hardware.' },
    { question: 'Do you help with industrial automation and SCADA systems?', answer: 'Yes. We integrate legacy PLC controllers, Modbus RTU/TCP, OPC UA servers, and modern IoT gateways into unified web-based digital twin monitoring dashboards.' }
  ]
};

export const mernStackConfig = {
  hero: {
    bgImage: '/logo/mern.png',
    breadcrumb: 'SERVICES / MERN STACK DEVELOPMENT SERVICES',
    titleLine1: 'Full-Stack JavaScript & ',
    titleLine2Gradient: 'MERN Scalable Cloud Platforms',
    subheadline: 'We engineer high-performance web platforms and reactive SaaS architectures unified across MongoDB, Express.js, React 19, and Node.js for ultra-fast, modern digital transformation.',
    ctaPrimary: 'Discuss Your MERN Project',
    ctaSecondary: 'Explore MERN Architecture'
  },
  pillars: [
    {
      icon: 'Code2',
      title: 'Full-Stack JavaScript Unification',
      subtitle: 'Single Language Simplicity',
      description: 'Unified JavaScript/TypeScript ecosystem across frontend, backend, and database aggregation pipelines, accelerating development speed by 40%.'
    },
    {
      icon: 'Layers',
      title: 'Reactive State & Micro-Frontends',
      subtitle: 'React 19 & Next.js 15',
      description: 'Lightning-fast React component hierarchies with Server Components, streaming SSR, and optimized client state management.'
    },
    {
      icon: 'Zap',
      title: 'High-Concurrency Node.js Runtime',
      subtitle: 'Event-Driven Non-Blocking I/O',
      description: 'Asynchronous event loop architectures capable of handling 50,000+ concurrent WebSocket connections and high-throughput REST APIs.'
    }
  ],
  solutions: {
    tag: 'MERN CAPABILITIES',
    titleLine1: 'Scalable Full-Stack ',
    titleLine2Gradient: 'MERN Web Platforms',
    cards: [
      { number: '01', title: 'React 19 & Next.js Headless Frontends', description: 'Interactive user interfaces featuring React Server Components, TailwindCSS, and sub-second page transition speeds.', icon: 'Layers', image: '/images/solutions/fs-nextjs.jpg', stack: ['React 19', 'Next.js', 'TypeScript', 'TailwindCSS'] },
      { number: '02', title: 'Node.js & Express High-Throughput APIs', description: 'Modular REST and GraphQL microservice architectures with JSON Web Token (JWT) auth and rate-limiting.', icon: 'Server', image: '/images/solutions/fs-graphql.jpg', stack: ['Node.js', 'Express', 'JWT', 'REST/gRPC'] },
      { number: '03', title: 'MongoDB Sharding & NoSQL Architecture', description: 'Horizontally scalable document databases optimized with compound indexing, aggregation pipelines, and Atlas search.', icon: 'Database', image: '/images/solutions/fs-database.jpg', stack: ['MongoDB', 'Atlas', 'Aggregation', 'Mongoose'] },
      { number: '04', title: 'Real-Time WebSockets & Event-Driven Apps', description: 'Collaborative live dashboards, notifications, and telemetry streaming powered by Socket.io and Redis pub/sub.', icon: 'Activity', image: '/images/solutions/iot-mqtt.jpg', stack: ['Socket.io', 'Redis Pub/Sub', 'Kafka'] },
      { number: '05', title: 'MERN Enterprise SaaS Modernization', description: 'Multi-tenant cloud applications with tenant data isolation, Stripe billing, and granular RBAC permissions.', icon: 'Layout', image: '/images/solutions/uiux-dashboard.jpg', stack: ['Multi-Tenant', 'OAuth 2.0', 'Stripe', 'Docker'] },
      { number: '06', title: 'Automated CI/CD & Cloud Deployment', description: 'Zero-downtime rolling deployments on AWS ECS, Kubernetes, and Vercel with automated GitHub Actions testing.', icon: 'Workflow', image: '/images/solutions/devops-pipeline.jpg', stack: ['Docker', 'Kubernetes', 'AWS', 'GitHub Actions'] }
    ]
  },
  advantage: {
    tag: 'MERN ADVANTAGE',
    titleLine1: 'Unified JavaScript, ',
    titleLine2Gradient: 'Infinite Cloud Scalability',
    subtitle: 'From dynamic UI interactions to distributed database clusters, MERN provides the fastest path to modern cloud software.',
    stories: [
      {
        id: 'unified-js',
        icon: 'Code2',
        title: '100% UNIFIED JAVASCRIPT ECOSYSTEM',
        heading: 'End-to-End TypeScript Data Contracts',
        description: 'Shared TypeScript types across frontend UI and Node.js backend eliminate payload mismatches and API breaking changes.',
        benefits: ['Zero-drift API schema validation', 'Shared utility libraries across tiers', '40% faster full-stack engineering sprints']
      },
      {
        id: 'nosql-scale',
        icon: 'Database',
        title: 'HORIZONTAL MONGODB ATLAS SHARDING',
        heading: 'Effortless Terabyte-Scale Document Storage',
        description: 'Auto-sharded MongoDB replica sets distribute read/write operations geographically with sub-10ms query execution.',
        benefits: ['Automated geo-distributed replica clusters', 'Complex analytical aggregation pipelines', '99.999% cloud uptime SLA']
      },
      {
        id: 'subsecond-apis',
        icon: 'Zap',
        title: 'SUB-20MS NODE.JS ASYNCHRONOUS APIS',
        heading: 'Non-Blocking Event Loop Concurrency',
        description: 'Node.js event-driven processing handles thousands of simultaneous API requests without thread deadlocks or memory bloat.',
        benefits: ['Low-latency asynchronous execution', 'High-throughput WebSocket streaming', 'Minimal cloud compute footprint']
      },
      {
        id: 'reactive-ui',
        icon: 'Sparkles',
        title: 'REACTIVE 60FPS COMPONENT ARCHITECTURE',
        heading: 'State-of-the-Art React User Experiences',
        description: 'Granular client hydration, dynamic code splitting, and memoized virtual DOM rendering deliver instant user delight.',
        benefits: ['Perfect Core Web Vitals score', 'Zero layout shift (CLS: 0.0)', 'Micro-interaction physics polish']
      }
    ]
  },
  process: {
    tag: 'SYSTEMATIC EXECUTION',
    titleLine1: 'Full-Stack MERN ',
    titleLine2Gradient: 'Engineering Lifecycle',
    steps: [
      { number: '01', title: 'Architecture & Data Schema Blueprint', description: 'Define MongoDB collections, aggregation indexing strategies, and microservice boundary contracts.', icon: 'FileSearch' },
      { number: '02', title: 'Express & Node.js API Microservices', description: 'Develop secure RESTful and GraphQL endpoints with JWT authentication and middleware validation.', icon: 'Server' },
      { number: '03', title: 'React Component System & State Design', description: 'Build responsive UI libraries with TailwindCSS, auto-layout components, and optimistic UI mutations.', icon: 'Layers' },
      { number: '04', title: 'End-to-End Integration & Real-Time Sync', description: 'Connect frontend clients to backend APIs with React Query, Socket.io, and Redis cache invalidation.', icon: 'Activity' },
      { number: '05', title: 'Performance, Security & Penetration Testing', description: 'Run automated Playwright E2E suites, k6 load testing, OWASP security audits, and query profiling.', icon: 'ShieldCheck' },
      { number: '06', title: 'Docker Containerization & Cloud Deployment', description: 'Containerize services into Docker images, provision Kubernetes clusters, and automate CI/CD pipelines.', icon: 'Workflow' }
    ]
  },
  bestPractices: COMMON_BEST_PRACTICES,
  faqs: [
    { question: 'Why choose the MERN stack for enterprise web development?', answer: 'MERN unites the entire application stack under JavaScript/TypeScript. This allows teams to share models and business logic between frontend and backend, drastically reducing development overhead and accelerating delivery.' },
    { question: 'Is MongoDB suitable for large-scale enterprise applications?', answer: 'Yes. MongoDB Atlas supports automatic horizontal sharding, multi-region replica sets, and flexible document schemas, easily handling terabytes of structured and semi-structured data with low latency.' },
    { question: 'How do you handle authentication and security in MERN apps?', answer: 'We implement stateless JWT tokens stored in HttpOnly secure cookies, OAuth 2.0 / SAML single sign-on, bcrypt password hashing, CORS protection, rate-limiting, and automated SAST vulnerability scans.' },
    { question: 'Can MERN applications support real-time features?', answer: 'Absolutely. We integrate WebSockets (Socket.io) and Redis Pub/Sub directly into the Express/Node.js runtime to power live messaging, collaborative editing, and real-time dashboards.' }
  ]
};

export const meanStackConfig = {
  hero: {
    bgImage: '/logo/mean.png',
    breadcrumb: 'SERVICES / MEAN STACK DEVELOPMENT SERVICES',
    titleLine1: 'Enterprise Angular & ',
    titleLine2Gradient: 'MEAN Cloud Solutions',
    subheadline: 'We build structured, enterprise-grade web applications with MongoDB, Express.js, Angular 18/19, and Node.js engineered for mission-critical reliability and strict architectural governance.',
    ctaPrimary: 'Discuss Your MEAN Project',
    ctaSecondary: 'Explore MEAN Architecture'
  },
  pillars: [
    {
      icon: 'Cpu',
      title: 'Enterprise TypeScript & DI',
      subtitle: 'Strict Architectural Governance',
      description: 'Angular built-in dependency injection and strict typing enforce rock-solid enterprise architectural standards across large engineering teams.'
    },
    {
      icon: 'Workflow',
      title: 'Two-Way Data Binding & RxJS',
      subtitle: 'Reactive Stream Pipelines',
      description: 'Deterministic state management and asynchronous data manipulation powered by RxJS Observables, Signals, and NgRx store architecture.'
    },
    {
      icon: 'Zap',
      title: 'Event-Driven Node.js Engine',
      subtitle: 'High-Concurrency Runtime',
      description: 'Scalable backend services engineered with Express.js or NestJS delivering sub-second API response times and robust database connectivity.'
    }
  ],
  solutions: {
    tag: 'MEAN CAPABILITIES',
    titleLine1: 'Enterprise-Grade ',
    titleLine2Gradient: 'MEAN Architecture',
    cards: [
      { number: '01', title: 'Enterprise Angular 18/19 Architecture', description: 'Standalone components, Signals-based fine-grained reactivity, and modular enterprise information architecture.', icon: 'Layers', image: '/images/solutions/fs-nextjs.jpg', stack: ['Angular 18', 'TypeScript', 'RxJS', 'NgRx'] },
      { number: '02', title: 'Express.js & NestJS Distributed APIs', description: 'Structured, decorator-driven TypeScript backends with OpenAPI/Swagger specifications and dependency injection.', icon: 'Server', image: '/images/solutions/fs-graphql.jpg', stack: ['NestJS', 'Express', 'Microservices', 'Swagger'] },
      { number: '03', title: 'MongoDB Enterprise Cluster Engineering', description: 'High-availability document database replica sets with role-based access control and automated backup policies.', icon: 'Database', image: '/images/solutions/fs-database.jpg', stack: ['MongoDB Enterprise', 'Atlas', 'Replica Sets'] },
      { number: '04', title: 'RxJS Reactive Event Streaming', description: 'Complex asynchronous state streams, WebSocket multiplexing, and event-driven data propagation.', icon: 'Activity', image: '/images/solutions/iot-mqtt.jpg', stack: ['RxJS', 'WebSockets', 'Observables', 'Signals'] },
      { number: '05', title: 'Enterprise Angular Modernization', description: 'Migrating legacy AngularJS 1.x or older Angular versions to modern Angular 18 Standalone Components.', icon: 'Layout', image: '/images/solutions/uiux-dashboard.jpg', stack: ['AngularJS to v18', 'Standalone Components'] },
      { number: '06', title: 'DevSecOps, Docker & Kubernetes Deployment', description: 'Containerized deployment pipelines with automated linting, unit testing, and zero-downtime Kubernetes rolling updates.', icon: 'Workflow', image: '/images/solutions/devops-pipeline.jpg', stack: ['Docker', 'Helm', 'Kubernetes', 'CI/CD'] }
    ]
  },
  advantage: {
    tag: 'MEAN ADVANTAGE',
    titleLine1: 'Enterprise Structure, ',
    titleLine2Gradient: 'Maximum Software Longevity',
    subtitle: 'Angular strict architectural patterns combined with Node.js and MongoDB deliver unmatched enterprise maintainability.',
    stories: [
      {
        id: 'enterprise-ts',
        icon: 'ShieldCheck',
        title: 'STRICT ENTERPRISE TYPESCRIPT PARITY',
        heading: 'Total Type Safety from Database to Template',
        description: 'Strict TypeScript compilation across both Angular client and NestJS backend prevents runtime exceptions and speeds refactoring.',
        benefits: ['Zero runtime undefined errors', 'Seamless IDE autocompletion & refactoring', 'Strict corporate compliance']
      },
      {
        id: 'rxjs-reactive',
        icon: 'Workflow',
        title: 'DETERMINISTIC RXJS ASYNCHRONOUS STREAMS',
        heading: 'Complex Event Handling Made Effortless',
        description: 'RxJS operators compose, transform, and debounce live user actions and asynchronous HTTP requests cleanly without callback hell.',
        benefits: ['Declarative data stream pipelines', 'Automatic unsubscription memory leak prevention', 'Unified error handling interceptors']
      },
      {
        id: 'nosql-speed',
        icon: 'Database',
        title: 'MONGODB AGGREGATION & REPLICA CLUSTERS',
        heading: 'Lightning-Fast Document Data Layer',
        description: 'MongoDB flexible BSON documents align naturally with TypeScript interfaces, eliminating costly object-relational impedance.',
        benefits: ['Zero ORM performance penalty', 'Sub-millisecond index lookups', 'Dynamic schema evolution without downtime']
      },
      {
        id: 'modular-arch',
        icon: 'Layers',
        title: 'STANDALONE INJECTABLE ARCHITECTURE',
        heading: 'Scalable for Enterprise Engineering Teams',
        description: 'Angular standalone components and tree-shakable services make large codebases maintainable across hundreds of engineers.',
        benefits: ['Micro-frontend readiness', 'Optimized production bundle sizes', 'Comprehensive dependency injection']
      }
    ]
  },
  process: {
    tag: 'SYSTEMATIC EXECUTION',
    titleLine1: 'Enterprise MEAN ',
    titleLine2Gradient: 'Development Framework',
    steps: [
      { number: '01', title: 'Enterprise Schema & Module Scoping', description: 'Define database schemas, Angular module boundaries, and TypeScript interfaces.', icon: 'FileSearch' },
      { number: '02', title: 'NestJS / Express Backend Architecture', description: 'Build structured backend microservices with dependency injection and OpenAPI documentation.', icon: 'Server' },
      { number: '03', title: 'Angular Component & State Architecture', description: 'Create Angular standalone components, reactive forms, and NgRx state management stores.', icon: 'Layers' },
      { number: '04', title: 'RxJS Stream & WebSocket Integration', description: 'Wire reactive HTTP interceptors, WebSockets, and data transformation operators.', icon: 'Activity' },
      { number: '05', title: 'Strict QA Automation & Security Audits', description: 'Execute Jasmine/Karma unit tests, Playwright E2E suites, and code quality audits.', icon: 'ShieldCheck' },
      { number: '06', title: 'Kubernetes Cloud Rollout & SLA Monitoring', description: 'Deploy containerized MEAN microservices to AWS/GCP with automated health probes.', icon: 'Workflow' }
    ]
  },
  bestPractices: COMMON_BEST_PRACTICES,
  faqs: [
    { question: 'What is the main difference between MERN and MEAN stack?', answer: 'The primary difference is the frontend framework: MERN uses React (a flexible view library), while MEAN uses Angular (a comprehensive, full-featured enterprise framework with built-in dependency injection, routing, and form validation).' },
    { question: 'Why is Angular preferred for large enterprise applications?', answer: 'Angular enforces strict architectural conventions, uses TypeScript by default, and includes built-in tools for routing, state, and HTTP handling, making it ideal for large teams requiring standardized codebases.' },
    { question: 'Can you migrate legacy AngularJS 1.x projects to modern Angular?', answer: 'Yes. We specialize in incremental modernization of AngularJS applications using ngUpgrade or standalone component rewrites with zero disruption to active business operations.' }
  ]
};

export const digitalTransformationConfig = {
  hero: {
    bgImage: '/logo/dt.png',
    breadcrumb: 'SERVICES / ENTERPRISE DIGITAL TRANSFORMATION',
    titleLine1: 'Enterprise Modernization & ',
    titleLine2Gradient: 'Digital Transformation Strategy',
    subheadline: 'We reinvent legacy systems, re-architect monolithic infrastructure into scalable cloud microservices, and automate enterprise workflows to drive exponential growth and agility.',
    ctaPrimary: 'Accelerate Your Transformation',
    ctaSecondary: 'Explore Advisory Roadmaps'
  },
  serviceStoriesTitlePrefix: 'Our ',
  serviceStoriesTitle: 'Enterprise Modernization Services',
  serviceStoriesImage: '/images/solutions/dt-migration.jpg',
  serviceStories: [
    {
      id: 'monolith-migration',
      title: 'Legacy Monolith-to-Microservices Modernization',
      heading: 'Decompose rigid monoliths using Strangler Fig patterns with zero operational downtime',
      description: 'Replace brittle legacy architectures with modular, containerized microservices and event-driven data streaming without disrupting day-to-day business operations.',
      benefits: [
        'Zero-downtime Strangler Fig migration methodology',
        'Decoupled domain-driven microservice boundaries',
        'Continuous rollback safety nets and canary releases'
      ],
      ctaText: 'Modernize Monolith',
      ctaHref: '/contact'
    },
    {
      id: 'cloud-replatforming',
      title: 'Cloud-Native Re-platforming & Elasticity',
      heading: 'Migrate on-premise infrastructure to AWS, Azure, and GCP with automated autoscaling',
      description: 'Lift, shift, and re-architect legacy server setups into cloud-native Kubernetes clusters and serverless compute with FinOps automated cost optimization.',
      benefits: [
        'Multi-cloud Kubernetes container orchestration',
        'Infrastructure-as-Code (Terraform / Helm) governance',
        '40%+ reduction in legacy server licensing costs'
      ],
      ctaText: 'Replatform to Cloud',
      ctaHref: '/contact'
    },
    {
      id: 'ecosystem-integration',
      title: 'ERP & Enterprise Ecosystem Integration',
      heading: 'Unify disparate systems by interconnecting SAP, Salesforce, and bespoke databases',
      description: 'Break down cross-departmental silos with high-throughput API gateways and event streaming buses that keep enterprise data in continuous real-time synchronization.',
      benefits: [
        'Bi-directional synchronization between legacy ERP & cloud apps',
        'Automated schema translation and data deduplication',
        'Granular role-based access control across all endpoints'
      ],
      ctaText: 'Integrate Enterprise Ecosystem',
      ctaHref: '/contact'
    },
    {
      id: 'process-automation',
      title: 'Intelligent Process Automation & RPA',
      heading: 'Automate high-volume administrative workflows with AI document extraction and bot automation',
      description: 'Eliminate tedious manual data entry, invoice reconciliation, and approval routing with intelligent robotic process automation (RPA) and LLM-powered document parsers.',
      benefits: [
        'Over 95% accuracy in unstructured document parsing',
        'Instant multi-system invoice and ledger reconciliation',
        'Comprehensive audit logging for regulatory compliance'
      ],
      ctaText: 'Automate Workflows',
      ctaHref: '/contact'
    },
    {
      id: 'data-lakehouse',
      title: 'Enterprise Data Lakehouse & BI Modernization',
      heading: 'Consolidate fragmented corporate data into high-performance analytical lakehouses',
      description: 'Transform trapped legacy transactional logs into centralized modern data platforms on Snowflake and BigQuery with automated executive reporting dashboards.',
      benefits: [
        'Single source of truth across all business units',
        'Sub-second query performance on billion-row records',
        'Real-time executive KPI dashboards with drill-downs'
      ],
      ctaText: 'Modernize Data Platform',
      ctaHref: '/contact'
    },
    {
      id: 'zerotrust-security',
      title: 'Zero-Trust Architecture & Compliance Governance',
      heading: 'Harden enterprise systems with automated SOC2, ISO 27001, and zero-trust identity guardrails',
      description: 'Ensure modernized enterprise software complies with international security benchmarks through automated vulnerability scanning, mTLS encryption, and continuous auditing.',
      benefits: [
        'Automated CI/CD security penetration testing',
        'Mutual TLS (mTLS) zero-trust service communication',
        'Full compliance readiness for SOC2, HIPAA, and GDPR'
      ],
      ctaText: 'Secure Enterprise Systems',
      ctaHref: '/contact'
    }
  ],
  pillars: [
    {
      icon: 'RefreshCw',
      title: 'Legacy Monolith Modernization',
      subtitle: 'Strangler Fig Decoupling',
      description: 'Re-architect brittle, high-maintenance legacy codebases into decoupled microservices and event-driven architectures without business downtime.'
    },
    {
      icon: 'Cloud',
      title: 'Cloud-Native Replatforming',
      subtitle: 'Multi-Cloud & Kubernetes',
      description: 'Migrate on-premise workloads to AWS, Azure, and Google Cloud with containerized orchestration, infrastructure-as-code, and FinOps governance.'
    },
    {
      icon: 'Workflow',
      title: 'Intelligent Process Automation',
      subtitle: 'AI & Robotic Workflows',
      description: 'Automate high-volume operational bottlenecks with machine learning document extraction, automated reconciliation bots, and API orchestration.'
    }
  ],
  solutions: {
    tag: 'TRANSFORMATION CAPABILITIES',
    titleLine1: 'Modernize Core ',
    titleLine2Gradient: 'Enterprise Infrastructure',
    cards: [
      { number: '01', title: 'Legacy Monolith-to-Microservices Migration', description: 'Decompose rigid legacy codebases using Strangler Fig patterns, event-driven microservices, and Docker containerization.', icon: 'RefreshCw', image: '/images/solutions/dt-migration.jpg', stack: ['Microservices', 'Docker', 'Event-Driven', 'Kafka'] },
      { number: '02', title: 'Cloud-Native Re-platforming & Migration', description: 'Full cloud migration from on-premise datacenters to AWS, Azure, and GCP with FinOps infrastructure cost optimization.', icon: 'Cloud', image: '/images/solutions/devops-kubernetes.jpg', stack: ['AWS', 'Azure', 'Kubernetes', 'Terraform'] },
      { number: '03', title: 'ERP & CRM Enterprise Ecosystem Integration', description: 'Unify disparate corporate silos by connecting SAP, Salesforce, Odoo, and custom internal databases via secure APIs.', icon: 'Database', image: '/images/solutions/fs-graphql.jpg', stack: ['Salesforce', 'SAP', 'Odoo', 'REST/gRPC'] },
      { number: '04', title: 'AI-Powered Intelligent Process Automation', description: 'Deploy intelligent document extraction, automated reconciliation bots, and predictive operational decision workflows.', icon: 'Sparkles', image: '/images/solutions/dt-ai.jpg', stack: ['RPA', 'OCR', 'LLMs', 'Automation'] },
      { number: '05', title: 'Enterprise Data Lakehouse & BI Modernization', description: 'Consolidate distributed transactional data into Snowflake and BigQuery lakehouses with real-time executive analytics.', icon: 'Activity', image: '/images/solutions/dt-lakehouse.jpg', stack: ['Snowflake', 'BigQuery', 'dbt', 'PowerBI'] },
      { number: '06', title: 'Cybersecurity & Zero-Trust Governance', description: 'Implement modern Identity & Access Management (IAM), SOC2/ISO 27001 compliance guardrails, and vulnerability shielding.', icon: 'ShieldCheck', image: '/images/solutions/iot-security.jpg', stack: ['Zero-Trust', 'IAM', 'SOC2', 'ISO 27001'] }
    ]
  },
  advantage: {
    tag: 'TRANSFORMATION ADVANTAGE',
    titleLine1: 'De-Risked Modernization, ',
    titleLine2Gradient: 'Measurable Enterprise ROI',
    subtitle: 'Digital transformation fails when done all-at-once. We execute incremental, value-driven modernization sprints.',
    stories: [
      {
        id: 'zero-downtime',
        icon: 'RefreshCw',
        title: 'ZERO-DOWNTIME LEGACY MIGRATION',
        heading: 'Strangler Fig Pattern Minimizes Risk',
        description: 'We incrementally carve out microservices from your monolith while production runs uninterrupted, guaranteeing zero business downtime.',
        benefits: ['Zero disruption to active revenue streams', 'Iterative milestone validation', 'Failsafe rollback safety nets']
      },
      {
        id: 'cloud-roi',
        icon: 'Cloud',
        title: '40% INFRASTRUCTURE COST REDUCTION',
        heading: 'FinOps Elastic Autoscaling',
        description: 'Eliminate over-provisioned datacenter servers with dynamic cloud compute that scales automatically with user traffic surges.',
        benefits: ['Automated serverless scale-to-zero', 'Rightsized cloud database instances', 'Elimination of legacy hardware licensing fees']
      },
      {
        id: 'speed-to-market',
        icon: 'Zap',
        title: '3X ACCELERATED FEATURE VELOCITY',
        heading: 'From Monthly Releases to Daily Deployments',
        description: 'Decoupled domain architectures allow independent engineering pods to ship features without blocking other product teams.',
        benefits: ['Sub-15 minute CI/CD release cycles', 'Decoupled autonomous team ownership', 'Instant competitive market agility']
      },
      {
        id: 'enterprise-security',
        icon: 'ShieldCheck',
        title: 'ZERO-TRUST COMPLIANCE & SECURITY',
        heading: 'Automated SOC2 & ISO 27001 Guardrails',
        description: 'Enforce enterprise security policies at the infrastructure code level, with automated audit trails and role-based access control.',
        benefits: ['Strict mutual TLS inter-service encryption', 'Automated CVE scanning on every commit', 'Compliance-ready audit log archiving']
      }
    ]
  },
  process: {
    tag: 'SYSTEMATIC EXECUTION',
    titleLine1: 'Digital Modernization ',
    titleLine2Gradient: 'Delivery Roadmap',
    steps: [
      { number: '01', title: 'Digital Maturity & Architecture Audit', description: 'Analyze existing codebase dependencies, database bottlenecks, infrastructure costs, and technical debt.', icon: 'FileSearch' },
      { number: '02', title: 'Strategic Modernization Roadmap', description: 'Architect decoupled target microservices, data migration blueprints, and incremental business phase gates.', icon: 'Workflow' },
      { number: '03', title: 'Cloud Foundation & Data Pipeline Setup', description: 'Provision enterprise cloud infrastructure with Terraform, Kubernetes clusters, and real-time streaming buses.', icon: 'Cloud' },
      { number: '04', title: 'Iterative Microservice Refactoring', description: 'Carve out business domains into modular microservices using Strangler Fig patterns and API gateways.', icon: 'RefreshCw' },
      { number: '05', title: 'Automated Process & AI Integration', description: 'Deploy intelligent automation bots, ERP integrations, and machine learning document processing pipelines.', icon: 'Sparkles' },
      { number: '06', title: 'Change Management & Continuous Scale', description: 'Train internal teams, optimize FinOps cloud costs, and provide ongoing reliability engineering support.', icon: 'Headphones' }
    ]
  },
  bestPractices: COMMON_BEST_PRACTICES,
  faqs: [
    { question: 'What is enterprise digital transformation?', answer: 'Digital transformation is the strategic modernization of an enterprise core systems, software architectures, and operational workflows using modern cloud, microservices, and AI technologies to drive agility and efficiency.' },
    { question: 'How do you modernize legacy systems without disrupting our current business?', answer: 'We utilize the Strangler Fig migration pattern. We wrap the legacy monolith with an API gateway and incrementally extract business domains into modern microservices one by one, ensuring zero downtime for customers.' },
    { question: 'What is the typical timeline for a digital transformation project?', answer: 'While complete enterprise modernization is an ongoing journey, our iterative roadmap delivers tangible production value and cost savings within the first 60 to 90 days.' },
    { question: 'How do you measure the ROI of digital transformation?', answer: 'We measure ROI through concrete metrics: infrastructure cost reduction, accelerated feature release cycle times, reduction in customer onboarding friction, and elimination of manual back-office labor hours.' }
  ]
};

export const businessIntelligenceConfig = {
  hero: {
    bgImage: '/logo/bi.png',
    breadcrumb: 'SERVICES / DATA ENGINEERING & BUSINESS INTELLIGENCE',
    titleLine1: 'Enterprise Data Platforms & ',
    titleLine2Gradient: 'Real-Time BI Analytics',
    subheadline: 'Centralize siloed data sources, construct high-throughput ETL streaming pipelines, and deliver real-time executive BI dashboards for high-velocity, data-driven decisions.',
    ctaPrimary: 'Discuss Your Data Platform',
    ctaSecondary: 'Explore BI Architecture'
  },
  serviceStoriesTitlePrefix: 'Our ',
  serviceStoriesTitle: 'Enterprise Data & BI Solutions',
  serviceStoriesImage: '/images/solutions/dt-lakehouse.jpg',
  serviceStories: [
    {
      id: 'lakehouse-eng',
      title: 'Modern Data Lakehouse Architecture',
      heading: 'Unified, high-concurrency analytical lakehouses built on Snowflake, BigQuery & Databricks',
      description: 'Consolidate disparate relational databases, NoSQL clusters, and raw telemetry into a unified lakehouse with decoupled storage and compute, multi-tier caching, and automated table clustering.',
      benefits: [
        'Sub-second p95 query latency on billion-row tables',
        'Delta Lake & Apache Iceberg format support',
        'Automated compute auto-scaling and zero-copy cloning'
      ],
      ctaText: 'Build Modern Lakehouse',
      ctaHref: '/contact'
    },
    {
      id: 'streaming-etl',
      title: 'Real-Time Streaming & CDC Pipelines',
      heading: 'Continuous, low-latency event ingestion processing millions of records per minute',
      description: 'Architect resilient data streaming backbones using Apache Kafka, Apache Spark, Flink, and Debezium change-data-capture to feed live analytics and operational monitoring systems.',
      benefits: [
        'Sub-50ms end-to-end ingestion and delivery',
        'Guaranteed exactly-once message processing semantics',
        'Automated dead-letter queues and error recovery'
      ],
      ctaText: 'Engineer Streaming Pipelines',
      ctaHref: '/contact'
    },
    {
      id: 'dbt-governance',
      title: 'dbt Data Modeling & Metric Governance',
      heading: 'Version-controlled transformation pipelines with automated testing and data lineage',
      description: 'Eliminate undocumented SQL queries with modular dbt transformation models, automated schema tests, column-level data lineage tracking, and centralized enterprise metric definitions.',
      benefits: [
        'Standardized semantic metrics across all BI tools',
        'Continuous CI/CD data quality assertions with Great Expectations',
        'Interactive documentation and dependency DAG visualization'
      ],
      ctaText: 'Implement dbt Modeling',
      ctaHref: '/contact'
    },
    {
      id: 'executive-bi',
      title: 'Executive BI & C-Suite Dashboards',
      heading: 'Intuitive, real-time KPI command centers built with PowerBI, Tableau & Looker',
      description: 'Empower executive leadership and domain managers with interactive dashboards, automated executive summaries, drill-down analytics, and scheduled anomaly alerts.',
      benefits: [
        'Granular row-level and column-level data security',
        'Multi-device mobile & tablet executive reporting',
        'Sub-second dashboard load times via pre-aggregated marts'
      ],
      ctaText: 'Design Executive Dashboards',
      ctaHref: '/contact'
    },
    {
      id: 'embedded-analytics',
      title: 'Embedded Analytics & Custom Micro-Frontends',
      heading: 'High-performance interactive reporting embedded natively into your customer-facing apps',
      description: 'Deliver differentiated product value to your customers with white-labeled, multi-tenant analytics dashboards embedded directly into SaaS products using React, Next.js, and D3.',
      benefits: [
        'Strict tenant data isolation and role-based permissions',
        'Custom branded interactive charts and exportable reports',
        'Headless BI integration via high-performance REST/GraphQL APIs'
      ],
      ctaText: 'Build Embedded Analytics',
      ctaHref: '/contact'
    },
    {
      id: 'predictive-ml',
      title: 'Predictive Analytics & Forecasting Models',
      heading: 'Operationalize machine learning to forecast demand, prevent churn, and optimize margins',
      description: 'Transform historical telemetry into forward-looking foresight with production-grade ML pipelines for revenue forecasting, customer lifetime value prediction, and automated anomaly detection.',
      benefits: [
        'Automated model retraining and drift detection with MLflow',
        'Seamless feature store integration with Snowflake & BigQuery',
        'Actionable predictive insights surfaced directly in BI workflows'
      ],
      ctaText: 'Deploy Predictive Models',
      ctaHref: '/contact'
    }
  ],
  pillars: [
    {
      icon: 'Database',
      title: 'Enterprise Data Warehousing',
      subtitle: 'Snowflake, BigQuery & Databricks',
      description: 'Consolidate disparate enterprise databases into blazing-fast unified modern data lakehouses with cost-optimized query execution and automated scaling.'
    },
    {
      icon: 'Workflow',
      title: 'Real-Time ETL & Streaming Pipelines',
      subtitle: 'Kafka, Spark & Airflow Streams',
      description: 'Continuous event-driven data ingestion pipelines handling millions of events per minute with sub-50ms latency and zero dropped packets.'
    },
    {
      icon: 'BarChart3',
      title: 'Executive BI & Embedded Analytics',
      subtitle: 'PowerBI, Tableau & Custom Dashboards',
      description: 'Transform raw enterprise telemetry into intuitive, real-time visual dashboards, automated KPI reporting, and embedded analytics micro-frontends.'
    }
  ],
  solutions: {
    tag: 'DATA & BI CAPABILITIES',
    titleLine1: 'High-Throughput ',
    titleLine2Gradient: 'Analytics Infrastructure',
    cards: [
      { number: '01', title: 'Modern Data Lakehouse Architecture', description: 'Unify unstructured data lakes and structured SQL data warehouses into a high-performance Delta Lake and Apache Iceberg architecture.', icon: 'Database', image: '/images/solutions/dt-lakehouse.jpg', stack: ['Snowflake', 'BigQuery', 'Databricks', 'Iceberg'] },
      { number: '02', title: 'Apache Kafka & Real-Time Event Streaming', description: 'Sub-second event stream processing for IoT telemetry, financial transaction monitoring, and high-velocity operational feeds.', icon: 'Activity', image: '/images/solutions/iot-mqtt.jpg', stack: ['Kafka', 'Spark', 'Flink', 'Redis'] },
      { number: '03', title: 'Automated dbt Data Modeling & Governance', description: 'Version-controlled SQL transformations, automated data lineage documentation, and data quality testing suites.', icon: 'Layers', image: '/images/solutions/dt-migration.jpg', stack: ['dbt', 'Airflow', 'Great Expectations', 'SQL'] },
      { number: '04', title: 'Executive PowerBI & Tableau Dashboards', description: 'Interactive visual command centers with automated C-suite KPI reporting and granular row-level data security.', icon: 'BarChart3', image: '/images/solutions/uiux-dashboard.jpg', stack: ['PowerBI', 'Tableau', 'Looker', 'Superset'] },
      { number: '05', title: 'Predictive Analytics & Machine Learning Models', description: 'Productionize forecasting, customer churn prediction, and dynamic pricing algorithms trained on historical telemetry.', icon: 'Sparkles', image: '/images/solutions/dt-ai.jpg', stack: ['Python', 'MLflow', 'Scikit-Learn', 'TensorFlow'] },
      { number: '06', title: 'Enterprise Data Governance & FinOps', description: 'Role-based access control (RBAC), SOC2 data compliance, and query compute cost optimization reducing cloud bills by 40%.', icon: 'ShieldCheck', image: '/images/solutions/iot-security.jpg', stack: ['FinOps', 'IAM', 'SOC2', 'GDPR'] }
    ]
  },
  advantage: {
    tag: 'ANALYTICS ADVANTAGE',
    titleLine1: 'Uncompromised Precision, ',
    titleLine2Gradient: 'Sub-Second Analytical Velocity',
    subtitle: 'From streaming ingestion to C-suite executive dashboards, our data architectures turn raw telemetry into immediate competitive advantage.',
    stories: [
      {
        id: 'subsecond-queries',
        icon: 'Zap',
        title: 'SUB-SECOND QUERY PERFORMANCE',
        heading: 'Optimized Clustering & Intelligent Caching',
        description: 'Materialized views, micro-partition clustering, and semantic layer caches deliver sub-second response times across billion-row datasets.',
        benefits: ['Sub-second p95 dashboard query latency', 'Automated partition pruning & clustering', '99.999% data pipeline availability SLA']
      },
      {
        id: 'single-source-truth',
        icon: 'Database',
        title: '100% UNIFIED SOURCE OF TRUTH',
        heading: 'Eliminate Discrepant Corporate Metrics',
        description: 'Standardize enterprise KPI definitions across departments with dbt metric layers, eliminating conflicting revenue and churn numbers.',
        benefits: ['Unified semantic data layer across BI tools', 'Automated data freshness & lineage tracking', 'Zero silent data pipeline corruption']
      },
      {
        id: 'finops-savings',
        icon: 'TrendingUp',
        title: '40% CLOUD WAREHOUSE COST REDUCTION',
        heading: 'Intelligent Query & Compute Auto-Scaling',
        description: 'Stop overpaying for idle cloud warehouse clusters. We implement automated warehouse suspension and query rightsizing.',
        benefits: ['Eliminate costly idle compute clusters', 'Predictable monthly cloud data expenditures', 'Automated runaway query killswitches']
      },
      {
        id: 'zero-trust-governance',
        icon: 'ShieldCheck',
        title: 'ZERO-TRUST ROW & COLUMN GOVERNANCE',
        heading: 'Granular Role-Based Data Protection',
        description: 'Ensure PII, financial details, and sensitive records are dynamically masked at query time based on user role and regional residency.',
        benefits: ['Dynamic data masking & tokenization', 'HIPAA, GDPR & SOC2 compliance readiness', 'Immutable audit logs of all query access']
      }
    ]
  },
  process: {
    tag: 'SYSTEMATIC EXECUTION',
    titleLine1: 'Data Platform & BI ',
    titleLine2Gradient: 'Engineering Roadmap',
    steps: [
      { number: '01', title: 'Data Landscape & Telemetry Audit', description: 'Catalog all siloed databases, SaaS APIs, event streams, and reporting bottlenecks across the enterprise.', icon: 'FileSearch' },
      { number: '02', title: 'Target Data Lakehouse Architecture', description: 'Design performant schema models, partitioning strategies, and security access policies on Snowflake or BigQuery.', icon: 'Workflow' },
      { number: '03', title: 'Automated Ingestion & CDC Pipelines', description: 'Deploy Apache Kafka, Airflow, and Fivetran pipelines to ingest batch and real-time streaming data reliably.', icon: 'Activity' },
      { number: '04', title: 'dbt Data Transformation & Modeling', description: 'Build modular, version-controlled SQL transformation models with automated testing and documentation.', icon: 'Database' },
      { number: '05', title: 'Executive BI Dashboard Engineering', description: 'Construct intuitive PowerBI, Tableau, or custom React embedded analytics dashboards for executive stakeholders.', icon: 'BarChart3' },
      { number: '06', title: 'FinOps Cost Tuning & 24/7 SLA Support', description: 'Optimize query compute credits, monitor pipeline latency round-the-clock, and continuously refine telemetry.', icon: 'Headphones' }
    ]
  },
  bestPractices: COMMON_BEST_PRACTICES,
  faqs: [
    { question: 'Which modern cloud data platform should our enterprise choose: Snowflake, BigQuery, or Databricks?', answer: 'The ideal platform depends on your primary workloads. Snowflake excels at enterprise SQL warehousing, seamless data sharing, and cross-cloud mobility. BigQuery is optimized for massive real-time analytical queries within the Google Cloud ecosystem. Databricks leads in Apache Spark data science, machine learning, and unified lakehouses. We guide your architecture selection to match performance and cost goals.' },
    { question: 'How do you handle real-time streaming data ingestion?', answer: 'We build event-driven stream processing pipelines using Apache Kafka, Apache Spark, and AWS Kinesis integrated with change data capture (CDC) tools like Debezium, allowing sub-second sensor, financial, and transactional data ingestion into your warehouse.' },
    { question: 'Can you integrate custom embedded analytics directly into our existing SaaS app?', answer: 'Yes. We engineer secure embedded analytics dashboards directly into customer-facing web and mobile applications using PowerBI Embedded, Apache Superset, or custom React/D3.js micro-frontends with tenant-level data isolation.' },
    { question: 'How do you optimize and reduce cloud data warehouse costs?', answer: 'We apply FinOps best practices: setting automated warehouse suspension timers, rightsizing compute tiers, optimizing cluster keys and partition pruning, utilizing materialized views, and eliminating redundant ingestion queries to cut costs by 30% to 50%.' },
    { question: 'How do you ensure enterprise data governance and security compliance?', answer: 'We implement zero-trust access controls including dynamic data masking, row-level and column-level security policies, role-based access control (RBAC), and immutable audit logs that comply with SOC2, HIPAA, and GDPR regulations.' }
  ]
};

export const crmDevelopmentConfig = {
  hero: {
    bgImage: '/logo/crm.png',
    breadcrumb: 'SERVICES / CUSTOM CRM & ERP SYSTEMS',
    titleLine1: 'Strategic CRM Architecture & ',
    titleLine2Gradient: 'Custom ERP Implementations',
    subheadline: 'Modernize enterprise customer pipelines, automate sales workflows, and integrate custom ERP modules (Odoo, SAP, Salesforce) into a unified, high-velocity operational ecosystem.',
    ctaPrimary: 'Schedule an ERP / CRM Consultation',
    ctaSecondary: 'Explore CRM Stacks'
  },
  serviceStoriesTitlePrefix: 'Our ',
  serviceStoriesTitle: 'CRM & Enterprise ERP Solutions',
  serviceStoriesImage: '/images/solutions/uiux-dashboard.jpg',
  serviceStories: [
    {
      id: 'custom-crm',
      title: 'Custom Enterprise CRM Engineering',
      heading: 'Tailor-made customer relationship platforms with sub-second pipeline responsiveness',
      description: 'Replace rigid, overpriced off-the-shelf software with bespoke CRM platforms tailored exactly to your unique sales cycle, approval hierarchy, and client telemetry.',
      benefits: [
        'Proprietary sales funnel & pipeline tracking',
        'Custom automated quotation & invoicing engines',
        'Zero per-seat recurring license costs'
      ],
      ctaText: 'Build Custom CRM',
      ctaHref: '/contact'
    },
    {
      id: 'salesforce-arch',
      title: 'Salesforce & Apex Workflow Automation',
      heading: 'Enterprise Salesforce consulting, custom Apex development, and Lightning micro-apps',
      description: 'Maximize your Salesforce ROI with automated lead scoring, multi-stage email cadence sequences, custom Lightning Web Components (LWC), and complex third-party ERP integrations.',
      benefits: [
        'Custom Lightning Web Components (LWC)',
        'Automated CPQ & contract lifecycle management',
        'Real-time bi-directional database synchronization'
      ],
      ctaText: 'Optimize Salesforce',
      ctaHref: '/contact'
    },
    {
      id: 'odoo-erp',
      title: 'Odoo & ERPNext Custom Implementation',
      heading: 'Modular enterprise resource planning for manufacturing, inventory, and finance',
      description: 'Deploy open-source and enterprise Odoo/ERPNext solutions engineered with bespoke Python/PostgreSQL modules for automated inventory reordering, supply chain traceability, and multi-currency accounting.',
      benefits: [
        'Automated multi-warehouse inventory tracking',
        'Bespoke manufacturing MRP & BOM automation',
        'Multi-company accounting & financial consolidation'
      ],
      ctaText: 'Implement Custom ERP',
      ctaHref: '/contact'
    },
    {
      id: 'omnichannel-support',
      title: 'Omnichannel Customer Support & Ticketing',
      heading: 'Unified customer communication hubs with automated AI routing and SLA tracking',
      description: 'Consolidate email, live chat, WhatsApp, telephony, and portal inquiries into a unified agent inbox with intelligent AI auto-triaging, sentiment analysis, and automated SLA breach escalation.',
      benefits: [
        'Omnichannel inbox covering WhatsApp, email & web chat',
        'Automated ticket auto-tagging and sentiment classification',
        'Granular team response time & resolution SLA metrics'
      ],
      ctaText: 'Deploy Support Hub',
      ctaHref: '/contact'
    },
    {
      id: 'bi-reporting',
      title: 'Revenue Intelligence & Pipeline Analytics',
      heading: 'C-suite revenue forecasting, rep quota tracking, and customer lifetime telemetry',
      description: 'Transform sales activity into predictable revenue intelligence with interactive dashboards that track deal velocity, win-loss drivers, customer churn probability, and sales team efficiency.',
      benefits: [
        'Predictive pipeline weighted revenue forecasting',
        'Automated executive weekly sales recap notifications',
        'Customer churn warning and win-loss algorithms'
      ],
      ctaText: 'Deploy Sales Analytics',
      ctaHref: '/contact'
    },
    {
      id: 'ecosystem-sync',
      title: 'ERP, CRM & Banking API Integrations',
      heading: 'Seamless event-driven connectivity between CRM, ERP, payment gateways, and banking APIs',
      description: 'Connect your CRM directly to Stripe, QuickBooks, SAP, and custom core banking backends using fault-tolerant webhooks and Kafka message queues for instant transaction reconciliation.',
      benefits: [
        'Automated invoice reconciliation with Stripe & banks',
        'Zero-downtime webhook event processing',
        'SOC2 and ISO 27001 compliant audit logging'
      ],
      ctaText: 'Integrate Core Systems',
      ctaHref: '/contact'
    }
  ],
  pillars: [
    {
      icon: 'Building2',
      title: 'ERP Systems Implementation',
      subtitle: 'Odoo, ERPNext & SAP Engineering',
      description: 'Full-cycle ERP consulting, custom module development, and enterprise integration for accounting, inventory, supply chain, and HR operations.'
    },
    {
      icon: 'Workflow',
      title: 'Salesforce & Custom CRM Systems',
      subtitle: 'Pipeline & Relationship Automation',
      description: 'Custom Salesforce deployments, Apex trigger automation, and tailored CRM dashboards built to accelerate sales velocity and client retention.'
    },
    {
      icon: 'LineChart',
      title: 'Revenue Intelligence & Analytics',
      subtitle: 'Executive Pipeline Telemetry',
      description: 'High-speed revenue execution engines, customer lifecycle tracking, and C-suite analytics for data-driven customer growth and retention.'
    }
  ],
  solutions: {
    tag: 'CRM & ERP CAPABILITIES',
    titleLine1: 'Unified Enterprise ',
    titleLine2Gradient: 'Customer & Operations Infrastructure',
    cards: [
      { number: '01', title: 'Custom CRM Architecture & Development', description: 'Design proprietary CRM platforms engineered around your exact sales workflows with zero recurring per-user licensing fees.', icon: 'Layers', image: '/images/solutions/uiux-dashboard.jpg', stack: ['Next.js', 'Node.js', 'PostgreSQL', 'Tailwind'] },
      { number: '02', title: 'Salesforce Consulting & LWC Engineering', description: 'Tailored Salesforce Sales Cloud and Service Cloud implementations with custom Lightning Web Components and Apex automation.', icon: 'Workflow', image: '/images/solutions/dt-migration.jpg', stack: ['Salesforce', 'Apex', 'LWC', 'SOQL'] },
      { number: '03', title: 'Odoo & ERPNext Full-Cycle Deployment', description: 'Bespoke Python modules, multi-warehouse inventory orchestration, and automated manufacturing resource planning (MRP).', icon: 'Database', image: '/images/solutions/dt-lakehouse.jpg', stack: ['Odoo', 'Python', 'PostgreSQL', 'ERPNext'] },
      { number: '04', title: 'Omnichannel Customer Communication Hub', description: 'Unify telephony, WhatsApp, email, and live chat into a single agent command center with automated AI ticket routing.', icon: 'MessagesSquare', image: '/images/solutions/em-policies.jpg', stack: ['WebSockets', 'Twilio', 'WhatsApp API', 'Redis'] },
      { number: '05', title: 'Automated CPQ & Contract Lifecycle', description: 'Streamline proposal generation, configure-price-quote (CPQ) logic, and legal e-signatures with automated approval tiers.', icon: 'Sparkles', image: '/images/solutions/dt-ai.jpg', stack: ['CPQ', 'DocuSign API', 'PDFKit', 'Stripe'] },
      { number: '06', title: 'Enterprise Security & Role-Based Access', description: 'Granular territory permissions, row-level client record isolation, and full GDPR/SOC2 compliance audit trails.', icon: 'ShieldCheck', image: '/images/solutions/iot-security.jpg', stack: ['RBAC', 'Zero-Trust', 'SOC2', 'GDPR'] }
    ]
  },
  advantage: {
    tag: 'OPERATIONAL ADVANTAGE',
    titleLine1: 'Zero Per-Seat Taxes, ',
    titleLine2Gradient: 'Unrivaled Workflow Velocity',
    subtitle: 'Build CRM and ERP architectures that adapt to your business processes rather than forcing your teams into rigid vendor molds.',
    stories: [
      {
        id: 'zero-per-seat-licenses',
        icon: 'Zap',
        title: 'ZERO PER-SEAT RECURRING LICENSES',
        heading: 'Own Your Entire Platform with No Seat Tax',
        description: 'Scale from 50 to 5,000 employees without skyrocketing monthly software subscriptions. Full code ownership and private hosting.',
        benefits: ['Eliminate hundreds of thousands in SaaS fees', 'Unlimited internal users and guest portals', 'Complete data sovereignty in your cloud']
      },
      {
        id: 'tailored-workflows',
        icon: 'Building2',
        title: '100% TAILORED TO YOUR SALES PLAYBOOK',
        heading: 'Software Built Around Your Business Logic',
        description: 'Eliminate manual workarounds with custom stage gates, dynamic validation rules, and tailored commission calculation engines.',
        benefits: ['Exact alignment with enterprise sales processes', 'Automated commission & territory assignment', 'Zero bloated unused generic features']
      },
      {
        id: 'subsecond-pipeline-speed',
        icon: 'Activity',
        title: 'SUB-SECOND PIPELINE RESPONSIVENESS',
        heading: 'Fluid Modern Web & Mobile UI Experiences',
        description: 'Engineered with Next.js, React, and indexed PostgreSQL queries so sales reps update deals and log notes in milliseconds, not minutes.',
        benefits: ['Instant kanban deal card drag-and-drop', 'Offline-capable mobile field sales app', 'Keyboard-first data entry shortcuts']
      },
      {
        id: 'seamless-erp-sync',
        icon: 'Database',
        title: 'SEAMLESS ERP & ACCOUNTING INTEGRATION',
        heading: 'Unified Flow from Won Deal to Paid Invoice',
        description: 'Automatically generate invoices, reserve warehouse inventory, and notify accounting the exact moment a contract is closed.',
        benefits: ['Automated two-way ledger synchronization', 'Instant ERP inventory reservation', 'Zero manual double data entry']
      }
    ]
  },
  process: {
    tag: 'SYSTEMATIC EXECUTION',
    titleLine1: 'CRM & Enterprise ERP ',
    titleLine2Gradient: 'Deployment Roadmap',
    steps: [
      { number: '01', title: 'Sales Process & Pipeline Audit', description: 'Analyze lead workflows, approval hierarchies, reporting gaps, and current software pain points.', icon: 'FileSearch' },
      { number: '02', title: 'CRM/ERP Data Schema Architecture', description: 'Design custom database tables, entity relationships, security roles, and API contracts.', icon: 'Workflow' },
      { number: '03', title: 'Custom Module & UI Engineering', description: 'Build high-speed deal boards, automated email triggers, customer portals, and integration endpoints.', icon: 'Layers' },
      { number: '04', title: 'Data Migration & Ecosystem Integration', description: 'Cleanse and safely migrate legacy CRM contacts, deal histories, and connect ERP/billing APIs.', icon: 'Database' },
      { number: '05', title: 'User Acceptance & Team Enablement', description: 'Conduct hands-on sales rep and admin training sessions to guarantee high enterprise adoption.', icon: 'Sparkles' },
      { number: '06', title: 'Continuous Evolution & SLA Support', description: 'Monitor pipeline throughput, deploy feature iterations, and provide round-the-clock technical support.', icon: 'Headphones' }
    ]
  },
  bestPractices: COMMON_BEST_PRACTICES,
  faqs: [
    { question: 'Why build a custom CRM instead of subscribing to Salesforce or HubSpot?', answer: 'Off-the-shelf CRMs charge hefty monthly fees per user and often require expensive consulting to adapt to complex enterprise workflows. A custom CRM gives you 100% intellectual property ownership, zero recurring per-user fees, bespoke automation that matches your exact business rules, and faster load times.' },
    { question: 'Can you customize and deploy open-source ERP systems like Odoo or ERPNext?', answer: 'Yes. We are experienced in customizing Odoo and ERPNext with tailored Python modules, PostgreSQL query optimizations, multi-warehouse inventory tracking, and integrations with third-party logistics and e-commerce platforms.' },
    { question: 'How do you handle migrating legacy CRM and customer data?', answer: 'We run structured ETL migration scripts with automated deduplication, field mapping, data validation, and rehearsal migrations in staging environments to ensure 100% data integrity with zero downtime.' },
    { question: 'Can the custom CRM integrate with our existing accounting and billing tools?', answer: 'Yes. We build two-way automated sync integrations with QuickBooks, Xero, Stripe, SAP, NetSuite, and banking APIs so invoices, payment receipts, and contract terms sync automatically upon deal closing.' },
    { question: 'Is the CRM accessible on mobile devices for field sales reps?', answer: 'Yes. We build responsive progressive web apps (PWAs) and native Flutter/React Native mobile applications with offline-first synchronization, biometric login, and mobile camera receipt/document scanning.' }
  ]
};

export const onDemandAppConfig = {
  hero: {
    bgImage: '/logo/ondemand.png',
    breadcrumb: 'SERVICES / ON-DEMAND APP DEVELOPMENT',
    titleLine1: 'On-Demand App Development & ',
    titleLine2Gradient: 'Real-Time Dispatch Platforms',
    subheadline: 'We architect high-concurrency on-demand ecosystems: sub-second driver and courier dispatch algorithms, live geolocation GPS tracking, dynamic surge pricing, and instant biometric payments.',
    ctaPrimary: 'Launch Your On-Demand App',
    ctaSecondary: 'Explore Architecture Stacks'
  },
  serviceStoriesTitlePrefix: 'Our ',
  serviceStoriesTitle: 'On-Demand Marketplace Solutions',
  serviceStoriesImage: '/images/solutions/uiux-mobile.jpg',
  serviceStories: [
    {
      id: 'ride-hailing',
      title: 'Ride-Hailing & Mobility Platforms',
      heading: 'Uber-grade passenger & driver platforms with instant matching and live route telemetry',
      description: 'Deliver ultra-smooth ride-booking experiences with automated driver dispatching, fare estimation, split payments, in-app VoIP calling, and real-time turn-by-turn map navigation.',
      benefits: [
        'Sub-second driver dispatch & route optimization',
        'Dynamic surge pricing & automated fare calculation',
        'In-app SOS emergency & biometric verification'
      ],
      ctaText: 'Build Ride-Hailing App',
      ctaHref: '/contact'
    },
    {
      id: 'food-delivery',
      title: 'Food & Quick-Commerce Delivery',
      heading: 'Multi-vendor food ordering and 10-minute grocery delivery ecosystems',
      description: 'High-volume marketplace architectures connecting customers, restaurant/dark-store POS terminals, and delivery fleets with automated kitchen display systems and order batching.',
      benefits: [
        'Smart order batching & multi-stop courier routing',
        'Live GPS courier tracking with estimated arrival (ETA)',
        'Zero-commission direct restaurant order management'
      ],
      ctaText: 'Launch Food Delivery',
      ctaHref: '/contact'
    },
    {
      id: 'home-services',
      title: 'On-Demand Home & Handyman Services',
      heading: 'Uber-for-services marketplaces connecting verified professionals with customers',
      description: 'Enable instant booking and scheduled appointments for home cleaning, plumbing, repairs, and beauty services with automated background checks, escrow payments, and customer reviews.',
      benefits: [
        'Automated provider availability & calendar sync',
        'Secure milestone escrow payments with tipping',
        'Real-time in-app chat with photo/video sharing'
      ],
      ctaText: 'Build Services Marketplace',
      ctaHref: '/contact'
    },
    {
      id: 'freight-logistics',
      title: 'On-Demand Freight & Truck Dispatch',
      heading: 'B2B logistics marketplaces matching cargo shippers with carrier fleets',
      description: 'Modernize freight brokerage with instant spot quote generation, automated load matching, digital bill of lading (e-BOL), and telematics ELD integration for heavy shipping.',
      benefits: [
        'Automated deadhead-reduction load matching',
        'Electronic Proof of Delivery (e-POD) with signature',
        'Real-time temperature & cold-chain sensor alerts'
      ],
      ctaText: 'Deploy Freight Platform',
      ctaHref: '/contact'
    },
    {
      id: 'healthcare-on-demand',
      title: 'On-Demand Telehealth & Caregiver Dispatch',
      heading: 'HIPAA-compliant home healthcare and on-demand nurse/doctor dispatch',
      description: 'Deploy urgent care doctor house-call dispatching, mobile specimen collection, and on-demand prescription delivery with end-to-end encrypted medical telemetry.',
      benefits: [
        'Strict HIPAA & HITECH compliance guardrails',
        'Encrypted WebRTC high-definition video consultations',
        'Automated electronic health record (EHR) sync'
      ],
      ctaText: 'Build Telehealth App',
      ctaHref: '/contact'
    },
    {
      id: 'multi-service-superapp',
      title: 'Multi-Service Super-App Ecosystems',
      heading: 'Gojek and Grab-style super-apps combining rides, delivery, and digital wallets',
      description: 'Unify dozens of daily consumer services under a single modular super-app architecture powered by a shared digital wallet, loyalty rewards, and single-sign-on (SSO).',
      benefits: [
        'Modular micro-app architecture for rapid service expansion',
        'Unified closed-loop digital wallet & peer-to-peer pay',
        'Cross-service loyalty tiering and gamification'
      ],
      ctaText: 'Engineer Super-App',
      ctaHref: '/contact'
    }
  ],
  pillars: [
    {
      icon: 'Workflow',
      title: 'Sub-Second Geospatial Dispatching',
      subtitle: 'Automated Driver & Order Matching',
      description: 'Proprietary matching algorithms calculate distance, traffic congestion, and courier heading to dispatch orders in under 300 milliseconds.'
    },
    {
      icon: 'Zap',
      title: 'Real-Time WebSocket & GPS Telemetry',
      subtitle: 'Continuous Bi-Directional Tracking',
      description: 'High-throughput WebSocket backends handling millions of concurrent location pings per second with sub-meter accuracy and low battery consumption.'
    },
    {
      icon: 'ShieldCheck',
      title: 'Instant Biometric Payments & Escrow',
      subtitle: 'Multi-Party Split Gateways',
      description: 'Automated revenue splits between customer, provider, platform fee, and delivery partner with instant Stripe Connect / PayPal payouts.'
    }
  ],
  solutions: {
    tag: 'ON-DEMAND PLATFORM CAPABILITIES',
    titleLine1: 'Tri-Sided On-Demand ',
    titleLine2Gradient: 'Marketplace Infrastructure',
    cards: [
      { number: '01', title: 'Passenger & Customer Mobile App', description: 'Ultra-fluid 120Hz native iOS and Android apps with 1-tap booking, saved locations, live map animation, and multiple payment methods.', icon: 'Layers', image: '/images/solutions/uiux-mobile.jpg', stack: ['Flutter', 'React Native', 'Swift', 'Kotlin'] },
      { number: '02', title: 'Driver & Service Provider Partner App', description: 'Dedicated partner console with instant ride/task acceptance toggle, turn-by-turn navigation, heat maps, and daily earnings telemetry.', icon: 'Activity', image: '/images/solutions/em-policies.jpg', stack: ['Google Maps SDK', 'Mapbox', 'WebSockets', 'SQLite'] },
      { number: '03', title: 'Merchant & Store Manager Web Portal', description: 'Real-time order management dashboard for restaurants and stores to accept orders, manage catalog inventory, and track courier pickup.', icon: 'Database', image: '/images/solutions/uiux-dashboard.jpg', stack: ['Next.js', 'React', 'Tailwind', 'PostgreSQL'] },
      { number: '04', title: 'Super-Admin Fleet Command Center', description: 'Centralized executive control room for live fleet geospatial telemetry, automated surge pricing zones, fraud detection, and dispute resolution.', icon: 'Workflow', image: '/images/solutions/dt-migration.jpg', stack: ['Mapbox GL', 'Go', 'Redis', 'Kafka'] },
      { number: '05', title: 'Dynamic Surge Pricing Engine', description: 'Machine learning algorithms that predict local demand spikes and dynamically adjust fares to incentivize fleet supply in high-demand zones.', icon: 'Sparkles', image: '/images/solutions/dt-ai.jpg', stack: ['Python', 'FastAPI', 'Redis', 'TimescaleDB'] },
      { number: '06', title: 'Multi-Party Split Payments & Payouts', description: 'Automated escrow handling, instant driver daily payouts, tax withholding, and localized global payment gateways.', icon: 'ShieldCheck', image: '/images/solutions/iot-security.jpg', stack: ['Stripe Connect', 'PayPal', 'Apple Pay', 'Google Pay'] }
    ]
  },
  advantage: {
    tag: 'MARKETPLACE ADVANTAGE',
    titleLine1: 'Extreme Concurrency, ',
    titleLine2Gradient: 'Sub-300ms Dispatch Speed',
    subtitle: 'From peak dinner-rush order volumes to high-concurrency ride hailing, our on-demand backends never drop a connection or fail an order.',
    stories: [
      {
        id: 'sub300ms-dispatch',
        icon: 'Zap',
        title: 'SUB-300MS GEOSPATIAL DISPATCHING',
        heading: 'Optimized Geohash Spatial Indexing',
        description: 'Using Redis Geo and H3 hexagonal spatial indexing, our algorithms locate, evaluate, and dispatch the closest optimal courier in milliseconds.',
        benefits: ['Sub-300ms order matching and driver assignment', 'Deadhead mileage reduction algorithms', 'Automated multi-order batching logic']
      },
      {
        id: 'concurrency-peak-resilience',
        icon: 'Activity',
        title: '99.99% SURGE UPTIME UNDER PEAK LOAD',
        heading: 'Horizontal Auto-Scaling Microservices',
        description: 'Our distributed event-driven architectures absorb massive unexpected demand surges during rainstorms, sporting events, and peak hours.',
        benefits: ['Handles 100,000+ simultaneous active rides/orders', 'Zero-downtime auto-scaling Kubernetes clusters', 'Degraded mode graceful fallback handlers']
      },
      {
        id: 'zero-per-transaction-tax',
        icon: 'Building2',
        title: '100% CODE OWNERSHIP & ZERO RECURRING FEES',
        heading: 'Escape SaaS Take-Rates and Vendor Lock-in',
        description: 'You own 100% of the proprietary source code, customer data, and brand identity. No platform fees or per-transaction revenue cuts.',
        benefits: ['Complete intellectual property ownership', 'Private cloud deployment in your AWS/GCP accounts', 'Zero white-label licensing royalties']
      },
      {
        id: 'battery-optimized-gps',
        icon: 'ShieldCheck',
        title: 'BATTERY-OPTIMIZED GEOLOCATION ENGINE',
        heading: 'Low-Drain Geofencing & Adaptive Polling',
        description: 'Intelligent movement-detection algorithms throttle GPS polling when stationary and increase telemetry frequency during active transit.',
        benefits: ['Up to 60% reduction in mobile battery consumption', 'Sub-meter navigation accuracy in dense urban areas', 'Offline trip tracking with background synchronization']
      }
    ]
  },
  process: {
    tag: 'SYSTEMATIC EXECUTION',
    titleLine1: 'On-Demand Platform ',
    titleLine2Gradient: 'Engineering Roadmap',
    steps: [
      { number: '01', title: 'Business Model & Market Discovery', description: 'Analyze unit economics, territory supply/demand dynamics, commission models, and dispatch mechanics.', icon: 'FileSearch' },
      { number: '02', title: 'UI/UX Flow & Interactive Prototyping', description: 'Design delightful, intuitive interfaces for passenger, driver partner, and administrative web consoles.', icon: 'Workflow' },
      { number: '03', title: 'Geospatial Backend & API Architecture', description: 'Engineer high-throughput WebSocket servers, spatial database indexing, and dispatch message queues.', icon: 'Layers' },
      { number: '04', title: 'Tri-Sided App Ecosystem Engineering', description: 'Develop native iOS & Android customer and driver apps synchronized in real-time with the admin portal.', icon: 'Database' },
      { number: '05', title: 'Stress Testing & Concurrency Benchmarking', description: 'Simulate tens of thousands of simultaneous bookings and driver GPS pings to guarantee zero latency spikes.', icon: 'Sparkles' },
      { number: '06', title: 'App Store Launch & Scaled Fleet Rollout', description: 'Handle Apple App Store and Google Play compliance, configure production push notifications, and monitor SLAs.', icon: 'Headphones' }
    ]
  },
  bestPractices: COMMON_BEST_PRACTICES,
  faqs: [
    { question: 'How long does it take to develop a custom on-demand app like Uber or DoorDash?', answer: 'A custom, production-ready on-demand ecosystem (customer app, provider app, merchant portal, and super-admin command center) typically takes 10 to 16 weeks to build, test, and deploy to production.' },
    { question: 'How do your backends handle sudden traffic spikes during peak hours?', answer: 'We build event-driven microservices on Kubernetes using Go, Node.js, and Redis that auto-scale horizontally in seconds, with asynchronous queue processing ensuring no orders or location updates are dropped.' },
    { question: 'Does continuous live GPS tracking drain driver and customer phone batteries?', answer: 'No. We implement adaptive geolocation tracking using geofencing and accelerometer movement heuristics that reduce GPS polling frequency when vehicles are stationary or moving in straight lines, conserving up to 60% of battery life.' },
    { question: 'Can you integrate local payment gateways and digital wallets?', answer: 'Yes. We integrate global payment systems (Stripe Connect, PayPal, Apple Pay, Google Pay) as well as regional mobile wallets (M-Pesa, UPI, Mercado Pago) with automated multi-party escrow splits.' },
    { question: 'Do you help with Apple App Store and Google Play Store approval?', answer: 'Yes. We manage the entire store submission process, ensuring all location permissions, background audio/VoIP entitlements, and account deletion policies comply with Apple and Google guidelines.' }
  ]
};

export const nonProfitConfig = {
  hero: {
    bgImage: '/logo/nonprofit.png',
    breadcrumb: 'SERVICES / NON-PROFIT & NGO SOFTWARE',
    titleLine1: 'Non-Profit Software & ',
    titleLine2Gradient: 'Global Impact Platforms',
    subheadline: 'We engineer mission-critical digital platforms for global non-profits, NGOs, and philanthropic foundations: automated donor portals, recurring grant management, offline field telemetry, and zero-leakage donation security.',
    ctaPrimary: 'Empower Your Mission',
    ctaSecondary: 'Explore Impact Architecture'
  },
  serviceStoriesTitlePrefix: 'Our ',
  serviceStoriesTitle: 'Non-Profit & Humanitarian Solutions',
  serviceStoriesImage: '/images/solutions/uiux-dashboard.jpg',
  serviceStories: [
    {
      id: 'donor-crm',
      title: 'Donor Management & Recurring Giving Portals',
      heading: 'High-conversion donor portals with automated recurring gifting and 1-click tax receipts',
      description: 'Maximize philanthropic revenue with frictionless donor onboarding, recurring subscription donations, automated IRS 501(c)(3) tax receipts, and peer-to-peer campaign fundraising tools.',
      benefits: [
        'One-click recurring gift management & ACH transfers',
        'Automated year-end tax deduction receipts',
        'Corporate matching gift API integration'
      ],
      ctaText: 'Build Donor Portal',
      ctaHref: '/contact'
    },
    {
      id: 'grant-lifecycle',
      title: 'Grant Lifecycle & Compliance Management',
      heading: 'End-to-end grant tracking from application review to measurable impact reporting',
      description: 'Eliminate chaotic spreadsheets with structured grant management systems featuring milestone disbursement schedules, budget tracking, reviewer scoring matrices, and automated compliance auditing.',
      benefits: [
        'Automated milestone disbursement triggers',
        'Multi-stakeholder application scoring matrices',
        'Audit-ready financial compliance reports'
      ],
      ctaText: 'Streamline Grants',
      ctaHref: '/contact'
    },
    {
      id: 'volunteer-mgmt',
      title: 'Volunteer Management & Mobilization',
      heading: 'Self-service volunteer coordination, skill-based dispatching, and mobile check-ins',
      description: 'Empower field coordinators to schedule volunteer shifts, conduct automated background checks, track hours, and mobilize thousands of advocates for community initiatives via SMS and mobile notifications.',
      benefits: [
        'Automated volunteer shift scheduling & geofenced check-in',
        'Skill and certification matching algorithms',
        'Gamified impact badges and volunteer leaderboards'
      ],
      ctaText: 'Mobilize Volunteers',
      ctaHref: '/contact'
    },
    {
      id: 'field-telemetry',
      title: 'Offline Field Telemetry & Survey Apps',
      heading: 'Reliable data collection in remote areas with zero cell coverage and automated sync',
      description: 'Equip humanitarian aid workers with offline-first mobile apps for field beneficiary registration, aid parcel distribution, medical triage, and GPS location tagging that sync instantly when back online.',
      benefits: [
        '100% offline-first local SQLite caching',
        'Biometric beneficiary identity verification',
        'Low-bandwidth background delta synchronization'
      ],
      ctaText: 'Deploy Field Tools',
      ctaHref: '/contact'
    },
    {
      id: 'impact-analytics',
      title: 'Transparent Impact & ESG Dashboards',
      heading: 'Public-facing transparency telemetry demonstrating dollar-to-impact efficiency',
      description: 'Build donor trust and attract institutional grants with real-time public impact dashboards, interactive maps, live progress counters, and audited fund allocation visualizers.',
      benefits: [
        'Real-time dollar-to-impact conversion metrics',
        'Interactive global project maps with photo proof',
        'Audited fund transparency breakdowns for donors'
      ],
      ctaText: 'Launch Impact Dashboard',
      ctaHref: '/contact'
    },
    {
      id: 'aid-supply-chain',
      title: 'Humanitarian Aid & Supply Chain Tracking',
      heading: 'End-to-end provenance tracking for emergency relief supplies and medical aid',
      description: 'Ensure food, disaster relief supplies, and pharmaceuticals reach their intended destination with tamper-evident barcode/QR scanning, warehouse inventory tracking, and carrier chain of custody.',
      benefits: [
        'Tamper-evident chain of custody logging',
        'Warehouse inventory and cold-chain monitoring',
        'Real-time relief dispatch alert workflows'
      ],
      ctaText: 'Track Relief Aid',
      ctaHref: '/contact'
    }
  ],
  pillars: [
    {
      icon: 'Heart',
      title: 'Philanthropic Donor Portals',
      subtitle: 'Frictionless Recurring Giving',
      description: 'Optimized donation checkout flows supporting credit cards, Apple Pay, crypto, and direct ACH transfers with automated recurring gift incentives.'
    },
    {
      icon: 'Globe',
      title: 'Global Field Telemetry & Apps',
      subtitle: 'Offline-First Humanitarian Tools',
      description: 'Rugged mobile applications built for field workers in remote crisis zones with biometric beneficiary verification and offline data synchronization.'
    },
    {
      icon: 'ShieldCheck',
      title: 'Grant Tracking & Fund Governance',
      subtitle: 'Zero-Leakage Financial Compliance',
      description: 'Transparent financial ledgers and milestone disbursements ensuring 100% compliance with international NGO regulations and donor audits.'
    }
  ],
  solutions: {
    tag: 'MISSION IMPACT CAPABILITIES',
    titleLine1: 'Digital Infrastructure for ',
    titleLine2Gradient: 'Global Philanthropy & NGOs',
    cards: [
      { number: '01', title: 'Custom Donor Portal & Donation Engine', description: 'High-conversion responsive donation flows with recurring subscriptions, donor tier recognition, and automated tax documentation.', icon: 'Layers', image: '/images/solutions/np-donor-portal.jpg', stack: ['Next.js', 'Stripe', 'PayPal', 'PostgreSQL'] },
      { number: '02', title: 'Grant Lifecycle & Allocation Engine', description: 'Comprehensive grant application intake, reviewer evaluation pipelines, milestone disbursements, and compliance auditing.', icon: 'Workflow', image: '/images/solutions/np-grant-allocation.jpg', stack: ['Node.js', 'Python', 'PostgreSQL', 'Tailwind'] },
      { number: '03', title: 'Offline Field Telemetry Mobile App', description: 'Field worker applications with biometric beneficiary check-in, aid tracking, and offline data sync for remote locations.', icon: 'Activity', image: '/images/solutions/np-field-telemetry.jpg', stack: ['Flutter', 'SQLite', 'WebSockets', 'OpenStreetMap'] },
      { number: '04', title: 'Public Impact & ESG Transparency Dashboard', description: 'Interactive visual telemetry showcasing fund allocation, project progress, and verified beneficiary outcomes to the public.', icon: 'BarChart3', image: '/images/solutions/uiux-dashboard.jpg', stack: ['React', 'D3.js', 'Tailwind', 'Looker'] },
      { number: '05', title: 'Volunteer Mobilization & Shift Scheduler', description: 'Automated shift scheduling, volunteer self-service portals, skill matching, and geofenced event check-in tools.', icon: 'Sparkles', image: '/images/solutions/dt-ai.jpg', stack: ['Next.js', 'Twilio', 'SendGrid', 'Firebase'] },
      { number: '06', title: 'Relief Supply Chain & Warehouse Provenance', description: 'Tamper-evident QR/barcode inventory tracking and emergency distribution logistics for disaster relief operations.', icon: 'ShieldCheck', image: '/images/solutions/iot-security.jpg', stack: ['Go', 'Redis', 'PostgreSQL', 'Docker'] }
    ]
  },
  advantage: {
    tag: 'MISSION ADVANTAGE',
    titleLine1: 'Zero License Overhead, ',
    titleLine2Gradient: 'Maximum Mission Impact',
    subtitle: 'Every dollar saved on recurring proprietary software licensing is another dollar channeled directly into your humanitarian mission.',
    stories: [
      {
        id: 'zero-per-seat-tax',
        icon: 'Heart',
        title: 'ZERO PER-SEAT SOFTWARE LICENSING TAX',
        heading: 'Complete Code Ownership with No Seat Fees',
        description: 'Commercial non-profit CRMs charge exorbitant fees per staff seat. We build custom platforms you own entirely with zero recurring user taxes.',
        benefits: ['Eliminate thousands in annual per-user SaaS bills', 'Unlimited staff, board member, and volunteer accounts', 'Complete control over your sensitive donor data']
      },
      {
        id: '100-offline-resilience',
        icon: 'Globe',
        title: '100% OFFLINE-CAPABLE FIELD ARCHITECTURE',
        heading: 'Built for Remote, Disconnected Crisis Zones',
        description: 'Aid workers operate in areas with destroyed cellular infrastructure. Our apps cache local records and seamlessly sync when connectivity returns.',
        benefits: ['Zero data loss in zero-connectivity environments', 'Sub-second local search across thousands of beneficiary IDs', 'Encrypted local device storage with remote wipe']
      },
      {
        id: 'audit-ready-compliance',
        icon: 'ShieldCheck',
        title: 'AUDIT-READY 501(C)(3) & NGO COMPLIANCE',
        heading: 'Automated Financial Transparency & Reporting',
        description: 'Simplify institutional grant compliance with automated 990 tax reporting metrics, restricted-fund accounting, and immutable disbursement logs.',
        benefits: ['Restricted vs. unrestricted fund ledger isolation', 'Automated exportable donor receipts & annual statements', 'Full compliance with international aid standards']
      },
      {
        id: 'maximum-dollar-impact',
        icon: 'Zap',
        title: 'MAXIMIZE DOLLAR-TO-IMPACT EFFICIENCY',
        heading: 'Frictionless Giving to Boost Retention',
        description: 'Optimized donation checkouts with automated gift matching and recurring subscription prompts increase annual donor retention by up to 35%.',
        benefits: ['Frictionless 30-second donation checkout experience', 'Automated recurring donor renewal notification workflows', 'Donor upgrade prompts based on engagement history']
      }
    ]
  },
  process: {
    tag: 'SYSTEMATIC EXECUTION',
    titleLine1: 'Non-Profit Digital Platform ',
    titleLine2Gradient: 'Delivery Roadmap',
    steps: [
      { number: '01', title: 'Mission & Stakeholder Discovery', description: 'Align with executive leadership, board members, and field directors on key operational pain points and goals.', icon: 'FileSearch' },
      { number: '02', title: 'Donor Journey & Impact UX Design', description: 'Design frictionless giving journeys, intuitive grant reviewer workflows, and clear executive dashboards.', icon: 'Workflow' },
      { number: '03', title: 'Secure Architecture & Data Schemas', description: 'Structure PCI-DSS compliant payment processing, donor encryption keys, and grant allocation data models.', icon: 'Layers' },
      { number: '04', title: 'Portal, Field App & Core Engineering', description: 'Develop web donor portals, field telemetry mobile apps, and automated accounting sync pipelines.', icon: 'Database' },
      { number: '05', title: 'Security Audit & Compliance Testing', description: 'Perform rigorous penetration testing, data privacy assessments, and offline synchronization rehearsals.', icon: 'Sparkles' },
      { number: '06', title: 'Global Rollout & Ongoing Mission SLA', description: 'Deploy across operational regions, train non-profit staff, and provide dedicated 24/7 technical support.', icon: 'Headphones' }
    ]
  },
  bestPractices: COMMON_BEST_PRACTICES,
  faqs: [
    { question: 'Do you offer non-profit and NGO discounted engineering rates?', answer: 'Yes. We offer special subsidized project rates, flexible milestone structures, and pro-bono advisory hours for verified 501(c)(3) charities, NGOs, and humanitarian organizations.' },
    { question: 'How do field apps work when workers have no internet connection?', answer: 'We build offline-first mobile applications using local SQLite and encrypted device storage. Workers can capture registrations, surveys, and photos completely offline. When the device reconnects to Wi-Fi or cellular networks, background synchronization queues reconcile all data with zero conflicts.' },
    { question: 'How is donor financial data secured?', answer: 'We ensure full PCI-DSS Level 1 compliance using tokenized payment gateways (Stripe, PayPal, Braintree). Credit card details never touch your application servers, and all donor PII is encrypted at rest and in transit.' },
    { question: 'Can you migrate data from Blackbaud Raisers Edge or Salesforce NPSP?', answer: 'Yes. We frequently migrate legacy non-profit data from Raisers Edge, Salesforce Non-Profit Success Pack (NPSP), DonorPerfect, and spreadsheets into unified modern platforms with automated deduplication and integrity validation.' },
    { question: 'How do you handle restricted fund tracking and grant compliance?', answer: 'Our grant management module enforces strict ledger separation between restricted and unrestricted funds, requiring receipts, deliverables, and approval signatures before milestone disbursement tranches can be released.' }
  ]
};

export const videoStreamingConfig = {
  hero: {
    bgImage: '/logo/streaming.png',
    breadcrumb: 'SERVICES / VIDEO STREAMING & OTT PLATFORMS',
    titleLine1: 'Video Streaming Architecture & ',
    titleLine2Gradient: 'Ultra-Low Latency OTT Platforms',
    subheadline: 'We build broadcast-grade video streaming engines, custom OTT applications, sub-second WebRTC and LL-HLS live pipelines, and multi-DRM content protection serving millions of concurrent viewers.',
    ctaPrimary: 'Build Your Streaming Platform',
    ctaSecondary: 'Explore Video Stacks'
  },
  serviceStoriesTitlePrefix: 'Our ',
  serviceStoriesTitle: 'Video Streaming & OTT Solutions',
  serviceStoriesImage: '/images/solutions/stream-ott-apps.jpg',
  serviceStories: [
    {
      id: 'ott-apps',
      title: 'Multi-Platform OTT Streaming Apps',
      heading: 'Netflix-grade video streaming across Smart TVs, Apple TV, Roku, Fire TV, and mobile',
      description: 'Deliver stunning 4K HDR playback with custom video players, cross-device resume watching, offline encrypted downloads, multi-profile user management, and personalized recommendation feeds.',
      benefits: [
        'Custom native TV apps (tvOS, Android TV, Tizen, WebOS, Roku)',
        'Cross-device watch-progress sync & offline encryption',
        'Dynamic multi-language audio tracks and closed captions'
      ],
      ctaText: 'Build OTT Apps',
      ctaHref: '/contact'
    },
    {
      id: 'live-transcoding',
      title: 'Sub-Second Live Streaming & Transcoding',
      heading: 'Ultra-low latency live broadcasting with automated cloud transcoding pipelines',
      description: 'Broadcast live sports, interactive auctions, esports, and concerts with sub-500ms end-to-end latency using WebRTC and Low-Latency HLS (LL-HLS) powered by automated FFmpeg cloud clusters.',
      benefits: [
        'Sub-500ms end-to-end global glass-to-glass latency',
        'Adaptive Bitrate Streaming (ABR) from 360p to 4K 60fps',
        'Automated instant live-to-VOD recording generation'
      ],
      ctaText: 'Deploy Live Streaming',
      ctaHref: '/contact'
    },
    {
      id: 'drm-monetization',
      title: 'Studio-Grade Multi-DRM & Monetization',
      heading: 'Hardware-backed DRM content security and flexible SVOD / TVOD / AVOD billing',
      description: 'Protect premium movie and sporting intellectual property with Apple FairPlay, Google Widevine, and Microsoft PlayReady DRM, combined with hybrid subscription, pay-per-view, and server-side ad insertion (SSAI).',
      benefits: [
        'Widevine L1, FairPlay & PlayReady multi-DRM licensing',
        'Server-Side Ad Insertion (SSAI) bypassing ad blockers',
        'Flexible SVOD recurring tiers and TVOD pay-per-view paywalls'
      ],
      ctaText: 'Protect Content',
      ctaHref: '/contact'
    },
    {
      id: 'interactive-features',
      title: 'Real-Time Interactive Video Experiences',
      heading: 'Live stream chat, synchronized polls, tipping, and interactive shoppable video',
      description: 'Engage millions of viewers simultaneously with synchronized WebSocket live chat, real-time viewer polls, creator tipping, and 1-click in-stream shoppable commerce overlays.',
      benefits: [
        'High-throughput live chat handling 100k+ messages/sec',
        'Synchronized real-time audience polling & trivia',
        'Interactive shoppable video product buy buttons'
      ],
      ctaText: 'Add Interactive Video',
      ctaHref: '/contact'
    },
    {
      id: 'global-cdn',
      title: 'Global Video CDN & Edge Tokenization',
      heading: 'Zero-buffer worldwide video delivery with geo-fencing and anti-piracy tokenization',
      description: 'Distribute content seamlessly across global edge POPs with intelligent multi-CDN switching, tokenized playback URLs, IP geofencing, and forensic watermarking to eliminate stream theft.',
      benefits: [
        'Multi-CDN failover switching with sub-1% buffer rates',
        'Signed token playback URLs and dynamic geo-blocking',
        'Forensic session-level imperceptible watermarking'
      ],
      ctaText: 'Optimize Delivery',
      ctaHref: '/contact'
    },
    {
      id: 'video-analytics',
      title: 'QoE Video Telemetry & Churn Analytics',
      heading: 'Granular quality of experience metrics, startup time tracking, and viewer retention telemetry',
      description: 'Diagnose playback issues before viewers leave with real-time Quality of Experience (QoE) tracking: video start time (VST), rebuffering ratio, bitrate distribution, and viewer retention curves.',
      benefits: [
        'Real-time Video Start Time (VST) & rebuffering metrics',
        'Per-viewer session playback failure diagnostic logs',
        'Subscriber watch-time telemetry and churn early warnings'
      ],
      ctaText: 'Deploy Video Analytics',
      ctaHref: '/contact'
    }
  ],
  pillars: [
    {
      icon: 'Video',
      title: 'Multi-Platform OTT Streaming',
      subtitle: 'Apple TV, Android TV, Roku & Mobile',
      description: 'Custom video players with cross-device watch continuity, multi-profile user switching, and offline encrypted downloads.'
    },
    {
      icon: 'Zap',
      title: 'Sub-500ms Ultra-Low Latency',
      subtitle: 'LL-HLS & WebRTC Pipelines',
      description: 'Broadcast-grade live streaming architecture delivering interactive real-time video with sub-second glass-to-glass latency.'
    },
    {
      icon: 'ShieldCheck',
      title: 'Studio Multi-DRM & Monetization',
      subtitle: 'Widevine, FairPlay & SSAI',
      description: 'Hollywood-approved DRM encryption with flexible SVOD, TVOD pay-per-view, and Server-Side Ad Insertion (SSAI).'
    }
  ],
  solutions: {
    tag: 'VIDEO STREAMING CAPABILITIES',
    titleLine1: 'Broadcast-Grade Video ',
    titleLine2Gradient: 'Infrastructure & Global Distribution',
    cards: [
      { number: '01', title: 'Custom OTT Video Streaming Apps', description: 'Bespoke streaming apps for iOS, Android, Roku, Apple TV, Fire TV, and Smart TVs with 4K HDR playback and personalized home feeds.', icon: 'Tv', image: '/images/solutions/stream-ott-apps.jpg', stack: ['React Native', 'tvOS', 'Android TV', 'Roku BrightScript'] },
      { number: '02', title: 'Ultra-Low Latency Live Streaming Engine', description: 'Sub-second live video pipelines with automated cloud transcoding, real-time WebSockets, and chat synchronization.', icon: 'Activity', image: '/images/solutions/stream-live-transcoding.jpg', stack: ['WebRTC', 'LL-HLS', 'FFmpeg', 'Go'] },
      { number: '03', title: 'Adaptive Bitrate Cloud Transcoding', description: 'High-throughput cloud transcoding pipelines encoding video into multi-resolution HLS and MPEG-DASH ladders in parallel.', icon: 'Cpu', image: '/images/solutions/stream-cloud-transcoding.jpg', stack: ['FFmpeg', 'AWS Elemental', 'Kubernetes', 'HLS/DASH'] },
      { number: '04', title: 'Multi-DRM & Anti-Piracy Security', description: 'Studio-compliant content protection integrating Apple FairPlay, Google Widevine, and Microsoft PlayReady with forensic watermarking.', icon: 'ShieldCheck', image: '/images/solutions/stream-multi-drm.jpg', stack: ['Widevine', 'FairPlay', 'PlayReady', 'AES-128'] },
      { number: '05', title: 'Server-Side Ad Insertion (SSAI) & Monetization', description: 'Stitch video ads directly into the live/VOD stream to defeat ad-blockers, with integrated SVOD subscription billing.', icon: 'DollarSign', image: '/images/solutions/ecom-checkout.jpg', stack: ['SSAI', 'VAST/VMAP', 'Stripe', 'Google Ad Manager'] },
      { number: '06', title: 'Real-Time Video QoE & Telemetry Dashboard', description: 'Track buffer ratios, playback failures, bitrates, and viewer engagement in real-time across all client player instances.', icon: 'BarChart3', image: '/images/solutions/uiux-dashboard.jpg', stack: ['ClickHouse', 'Grafana', 'WebSockets', 'Mux Data'] }
    ]
  },
  advantage: {
    tag: 'STREAMING ADVANTAGE',
    titleLine1: 'Zero Rebuffering, ',
    titleLine2Gradient: 'Studio-Grade 4K Playback',
    subtitle: 'From live sports finals to premium Hollywood movie catalogs, our video infrastructure delivers unmatched reliability and sub-second latency.',
    stories: [
      {
        id: 'sub500ms-latency',
        icon: 'Zap',
        title: 'SUB-500MS GLASS-TO-GLASS LATENCY',
        heading: 'Real-Time Sync for Sports, Auctions & Gaming',
        description: 'Traditional HLS introduces 15 to 30 seconds of lag. Our optimized WebRTC and Low-Latency HLS (LL-HLS) streams sync live action in real-time.',
        benefits: ['Eliminate spoilers for sports betting and auctions', 'Sub-second real-time chat sync across millions', 'Graceful fallback to standard HLS on unstable connections']
      },
      {
        id: 'zero-buffer-delivery',
        icon: 'Globe',
        title: 'ZERO-BUFFER 4K MULTI-CDN ARCHITECTURE',
        heading: 'Intelligent Real-Time Edge Routing',
        description: 'Dynamic multi-CDN switching automatically routes traffic to the fastest edge server, keeping global rebuffering rates under 0.5%.',
        benefits: ['Dynamic failover across Cloudflare, Fastly, and Akamai', 'Multi-terabit edge bandwidth capacity', 'Instant video startup time (VST < 800ms)']
      },
      {
        id: 'studio-approved-security',
        icon: 'ShieldCheck',
        title: 'HOLLYWOOD-COMPLIANT MULTI-DRM LICENSING',
        heading: 'Hardware-Backed Protection for 4K Premium Video',
        description: 'Deploy studio-approved FairPlay, Widevine L1, and PlayReady DRM with dynamic key rotation and tokenized stream verification.',
        benefits: ['Strict Hollywood studio compliance for 4K licensing', 'Screen recording and HDMI piracy prevention', 'Dynamic session-based forensic watermarking']
      },
      {
        id: 'cross-platform-uniformity',
        icon: 'Tv',
        title: 'UNIFIED PLAYER ACROSS 8 TV & MOBILE OS',
        heading: 'Consistent 60FPS UI on Every Screen',
        description: 'Single codebase architecture powering Apple TV, Android TV, Samsung Tizen, LG WebOS, Roku, iOS, Android, and Web with native performance.',
        benefits: ['Over 90% shared code across living room and mobile', 'Hardware-accelerated video decoding', 'Remote control focus engine and smooth animations']
      }
    ]
  },
  process: {
    tag: 'SYSTEMATIC EXECUTION',
    titleLine1: 'OTT Video Platform ',
    titleLine2Gradient: 'Deployment Roadmap',
    steps: [
      { number: '01', title: 'Architecture & Streaming Protocol Discovery', description: 'Determine target devices, latency requirements (WebRTC vs LL-HLS), DRM tiers, and monetization models.', icon: 'FileSearch' },
      { number: '02', title: 'Video UX & Multi-Device Player Prototyping', description: 'Design 10-foot Smart TV UI interfaces, mobile apps, and custom player controls with audio/subtitle selectors.', icon: 'Workflow' },
      { number: '03', title: 'Transcoding & Ingestion Pipeline Setup', description: 'Deploy cloud FFmpeg clusters, adaptive bitrate encoding ladders, and origin storage with CDN caching.', icon: 'Layers' },
      { number: '04', title: 'Multi-Platform App & Player Development', description: 'Develop native TV and mobile streaming apps integrated with DRM license servers and payment gateways.', icon: 'Database' },
      { number: '05', title: 'Global Concurrency & Multi-CDN Stress Testing', description: 'Simulate hundreds of thousands of concurrent video sessions to benchmark startup time and failover switching.', icon: 'Sparkles' },
      { number: '06', title: 'App Store Launch & 24/7 Broadcast SLA', description: 'Manage Apple TV, Roku, and Google Play certifications, and provide 24/7 real-time broadcast monitoring.', icon: 'Headphones' }
    ]
  },
  bestPractices: COMMON_BEST_PRACTICES,
  faqs: [
    { question: 'What is the difference between WebRTC and Low-Latency HLS (LL-HLS)?', answer: 'WebRTC provides ultra-low latency (under 300ms) ideal for interactive two-way streaming, sports betting, and auctions, but is compute-intensive for massive scale. LL-HLS delivers sub-2 second latency over standard HTTP CDN infrastructure, making it ideal for broadcast sports reaching hundreds of thousands of viewers.' },
    { question: 'Which Smart TV and OTT platforms do you build apps for?', answer: 'We build unified and native apps for Apple TV (tvOS), Android TV / Google TV, Samsung Smart TV (Tizen), LG Smart TV (WebOS), Amazon Fire TV, Roku (BrightScript/SceneGraph), iOS, Android, and Web.' },
    { question: 'How does Multi-DRM content protection work?', answer: 'Multi-DRM packages your video with standard CENC (Common Encryption) so a single video asset can be decrypted using Apple FairPlay on Apple devices, Google Widevine on Android/Chrome, and Microsoft PlayReady on Windows/Xbox, ensuring 100% device coverage with studio compliance.' },
    { question: 'How do you prevent video stream pirating and credential sharing?', answer: 'We implement signed token URLs that expire after short windows, IP-based concurrency limits per account, and invisible forensic watermarking that embeds session and user IDs into the video stream for traceability.' },
    { question: 'Can you insert video ads without viewers blocking them with ad-blockers?', answer: 'Yes. We implement Server-Side Ad Insertion (SSAI), where commercial ads are stitched directly into the HLS/DASH video stream on the cloud server before delivery, rendering client-side ad-blockers completely ineffective.' }
  ]
};







