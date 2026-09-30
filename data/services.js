export const SERVICE_CATEGORIES = [
  {
    id: 'software-web-engineering',
    number: '01',
    title: 'Custom Software & Web Engineering',
    description: 'End-to-end full-stack software development, modern web applications, scalable SaaS architectures, and high-performance cross-platform mobile apps.',
    badge: 'Software Engineering',
    services: [
      {
        id: 'web-saas-dev',
        title: 'Full-Stack Web & SaaS Development',
        description: 'Build fast, ultra-responsive web applications and multi-tenant SaaS platforms using Next.js, React, Node.js, and modern distributed architectures.',
        capabilities: ['Multi-Tenant SaaS', 'Next.js & React Apps', 'High-Concurrence Backends', 'Stripe Billing & Subscriptions', 'Global CDN Optimization'],
        href: '/services/software-development#web',
      },
      {
        id: 'mobile-app-dev',
        title: 'Mobile App Development (iOS & Android)',
        description: 'Native and cross-platform mobile applications engineered for fluid 120Hz performance, intuitive UX, offline capability, and secure biometric authentication.',
        capabilities: ['React Native & Flutter', 'Native iOS (Swift)', 'Native Android (Kotlin)', 'App Store & Play Store CI/CD', 'Real-Time Push & Sync'],
        href: '/services/software-development#mobile',
      },
      {
        id: 'custom-software',
        title: 'Enterprise Software & Platform Systems',
        description: 'Custom bespoke enterprise software built to automate proprietary internal operations, streamline supply chains, and replace outdated legacy systems.',
        capabilities: ['Custom Business Platforms', 'Workflow Automation', 'Role-Based Access Control', 'Automated QA Testing', 'Secure Internal Tools'],
        href: '/services/software-development#enterprise',
      },
      {
        id: 'api-microservices',
        title: 'API Engineering & Microservices',
        description: 'Design and deploy robust REST, GraphQL, and gRPC microservices architectures engineered for extreme throughput, low latency, and modular scaling.',
        capabilities: ['REST & GraphQL APIs', 'gRPC High-Speed Services', 'API Gateway Management', 'Event-Driven Messaging', 'Comprehensive Swagger/OpenAPI Docs'],
        href: '/services/software-development#api',
      }
    ]
  },
  {
    id: 'ai-ml-solutions',
    number: '02',
    title: 'Artificial Intelligence & Machine Learning',
    description: 'Production-grade AI solutions, enterprise RAG knowledge bases, autonomous agents, and custom machine learning pipelines.',
    badge: 'AI & Cognitive',
    services: [
      {
        id: 'generative-ai-llm',
        title: 'Generative AI & Custom LLM Tuning',
        description: 'Custom fine-tuned large language models and generative AI workflows integrated directly into enterprise systems for automated intelligence.',
        capabilities: ['Open-Source LLM Fine-Tuning', 'Prompt Engineering & Guardrails', 'Custom Embedding Models', 'Enterprise Data Protection', 'Real-Time Streaming Generation'],
        href: '/services/ai-solutions#llm',
      },
      {
        id: 'rag-enterprise-knowledge',
        title: 'RAG As A Service & Knowledge AI',
        description: 'Connect your proprietary business documents to LLMs for accurate, real-time, hallucination-free AI answers and context-aware copilots.',
        capabilities: ['Qdrant & Vector DBs', 'Automated Doc Ingestion', 'Semantic Hybrid Search', 'Hallucination Safeguards', 'Multi-Format File Parsing'],
        href: '/services/ai-solutions#rag',
      },
      {
        id: 'autonomous-ai-agents',
        title: 'Autonomous AI Agents & Workflows',
        description: 'Multi-agent orchestration systems that autonomously execute multi-step operations, resolve complex client requests, and trigger live software workflows.',
        capabilities: ['LangChain & LlamaIndex', 'Autonomous Task Planning', 'Tool Calling & API Triggers', 'Human-in-the-Loop Verification', 'Multi-Agent Swarms'],
        href: '/services/ai-solutions#agents',
      },
      {
        id: 'computer-vision-nlp',
        title: 'Computer Vision & Natural Language Processing',
        description: 'Intelligent computer vision, document OCR extraction, speech processing, and sentiment intelligence models tailored to industry use cases.',
        capabilities: ['Document OCR & LayoutLM', 'Object Detection & Tracking', 'Speech-to-Text & Transcripts', 'Entity & Sentiment Extraction', 'Edge Model Optimization'],
        href: '/services/ai-solutions#cv-nlp',
      }
    ]
  },
  {
    id: 'cloud-devops-infra',
    number: '03',
    title: 'Cloud & DevOps Infrastructure',
    description: 'Resilient multi-cloud engineering, Kubernetes container orchestration, automated CI/CD pipelines, and 99.99% uptime architecture.',
    badge: 'Cloud & Infrastructure',
    services: [
      {
        id: 'cloud-migration-arch',
        title: 'Cloud Architecture & Multi-Cloud Ops',
        description: 'Architecting scalable, fault-tolerant infrastructure across AWS, Microsoft Azure, and Google Cloud Platform with maximum reliability and cost control.',
        capabilities: ['AWS & Azure Well-Architected', 'Terraform (IaC) Automation', 'Auto-Scaling & Load Balancing', 'Disaster Recovery & Failover', 'FinOps Cloud Spend Governance'],
        href: '/services/infrastructure#cloud',
      },
      {
        id: 'kubernetes-container-ops',
        title: 'Kubernetes & Container Orchestration',
        description: 'Production-ready container infrastructure with automated zero-downtime rollouts, self-healing nodes, and elastic cluster scaling.',
        capabilities: ['EKS, AKS & GKE Management', 'Docker Containerization', 'Helm Chart Management', 'Service Mesh & Ingress Ops', 'Prometheus & Grafana Monitoring'],
        href: '/services/infrastructure#kubernetes',
      },
      {
        id: 'cicd-automation',
        title: 'CI/CD Pipeline & DevSecOps Automation',
        description: 'Accelerate release velocities from weeks to minutes with automated continuous integration, unit test runners, and secure release gates.',
        capabilities: ['GitHub Actions & GitLab CI', 'Automated Security Scanners', 'Blue/Green Deployments', 'Canary Rollout Releases', 'Artifact Versioning & Registry'],
        href: '/services/infrastructure#cicd',
      },
      {
        id: 'database-systems-infra',
        title: 'High-Performance Database Infrastructure',
        description: 'High-availability SQL, NoSQL, and vector database clustering delivering microsecond response times, automated backups, and sharding.',
        capabilities: ['PostgreSQL & MySQL Clustering', 'Redis Distributed Caching', 'Automated Failover & Backups', 'Read Replicas & Sharding', 'Vector Database Tuning'],
        href: '/services/infrastructure#database',
      }
    ]
  },
  {
    id: 'cybersecurity-governance',
    number: '04',
    title: 'Cybersecurity & IT Governance',
    description: 'Enterprise-grade threat protection, zero-trust network architectures, vulnerability penetration testing, and compliance hardening.',
    badge: 'Cybersecurity',
    services: [
      {
        id: 'zero-trust-iam',
        title: 'Zero-Trust Architecture & IAM Governance',
        description: 'Enforce strict identity verification, least-privilege access controls, and role-based access governance across all enterprise endpoints.',
        capabilities: ['SSO & Multi-Factor Auth (MFA)', 'Role-Based Access (RBAC)', 'Privileged Access Management', 'Identity Provider Integration', 'API Security & OAuth2'],
        href: '/services/cybersecurity#zero-trust',
      },
      {
        id: 'pen-testing-audit',
        title: 'Penetration Testing & Security Audits',
        description: 'Proactive vulnerability assessments, ethical hacking, and penetration testing across web applications, APIs, and cloud networks.',
        capabilities: ['Web & Mobile Pen Testing', 'API Vulnerability Auditing', 'Network Security Scans', 'Code Security Reviews', 'Remediation Roadmaps'],
        href: '/services/cybersecurity#pentest',
      },
      {
        id: 'compliance-hardening',
        title: 'SOC 2, ISO 27001 & Compliance Hardening',
        description: 'Align enterprise infrastructure and policies with global security compliance benchmarks including SOC 2 Type II, ISO 27001, HIPAA, and GDPR.',
        capabilities: ['Compliance Readiness Audits', 'Data Encryption at Rest & In-Transit', 'Audit Logging & SIEM Integration', 'Security Policy Frameworks', 'Vendor Risk Management'],
        href: '/services/cybersecurity#compliance',
      },
      {
        id: 'threat-detection-waf',
        title: 'Threat Detection & Cloud WAF Protection',
        description: 'Continuous 24/7 cloud threat monitoring, Web Application Firewall (WAF) defense, and automated DDoS mitigation to stop malicious vectors.',
        capabilities: ['Cloudflare / AWS WAF Rules', 'DDoS Mitigation Architecture', 'Real-Time Threat Telemetry', 'Bot Traffic Filtering', 'Automated Incident Alerts'],
        href: '/services/cybersecurity#threat',
      }
    ]
  },
  {
    id: 'data-engineering-bi',
    number: '05',
    title: 'Data Engineering & Business Intelligence',
    description: 'Centralized enterprise data platforms, real-time ETL streaming pipelines, and executive BI analytics dashboards for data-driven decisions.',
    badge: 'Data & Analytics',
    services: [
      {
        id: 'data-warehousing',
        title: 'Enterprise Data Warehousing & Lakehouses',
        description: 'Consolidate siloed enterprise databases into blazing-fast unified modern data warehouses on Snowflake, BigQuery, and Databricks.',
        capabilities: ['Snowflake & BigQuery Setup', 'Data Lakehouse Architecture', 'Data Modeling & Normalization', 'Automated Schema Migration', 'Cost-Optimized Queries'],
        href: '/services/data-solutions#warehouse',
      },
      {
        id: 'etl-streaming-pipelines',
        title: 'Real-Time Streaming & High-Throughput ETL',
        description: 'Continuous event-driven data ingestion handling millions of records per minute with Apache Kafka, Spark, and custom serverless pipelines.',
        capabilities: ['Apache Kafka & RabbitMQ', 'Apache Spark Batch & Stream', 'Airflow Workflow Orchestration', 'CDC (Change Data Capture)', 'Data Quality Validation'],
        href: '/services/data-solutions#etl',
      },
      {
        id: 'bi-dashboards',
        title: 'Executive BI Dashboards & Visualization',
        description: 'Transform complex raw data into intuitive, real-time visual dashboards and automated executive KPI reports with PowerBI and Tableau.',
        capabilities: ['PowerBI & Tableau Reports', 'Custom Embedded Analytics', 'Real-Time Metrics Monitoring', 'Automated Scheduled Exports', 'Role-Based Dashboard Views'],
        href: '/services/data-solutions#bi',
      },
      {
        id: 'predictive-analytics',
        title: 'Predictive Analytics & Big Data Insights',
        description: 'Leverage historical data and advanced machine learning models for demand forecasting, customer segmentation, and financial telemetry.',
        capabilities: ['Time-Series Demand Forecast', 'Customer Churn Modeling', 'Revenue & Pricing Optimization', 'Anomaly & Risk Detection', 'Big Data Query Engines'],
        href: '/services/data-solutions#predictive',
      }
    ]
  },
  {
    id: 'it-consulting-enterprise',
    number: '06',
    title: 'IT Consulting & Enterprise Systems',
    description: 'Strategic IT modernization, ERP & CRM platform implementations (Odoo, SAP, Salesforce), and dedicated managed IT technical support.',
    badge: 'IT Consulting',
    services: [
      {
        id: 'erp-consulting',
        title: 'ERP Systems Implementation (Odoo, ERPNext, SAP)',
        description: 'Full-cycle ERP consulting, custom module development, and business workflow integration for finance, supply chain, and HR.',
        capabilities: ['Odoo Custom Modules', 'ERPNext & Frappe Engineering', 'SAP Integration & Migration', 'Accounting & Payroll Systems', 'Supply Chain Synchronization'],
        href: '/services/consulting#erp',
      },
      {
        id: 'crm-solutions',
        title: 'Salesforce & Custom CRM Architecture',
        description: 'Supercharge sales pipelines and client relationships with custom Salesforce implementations, Apex automation, and tailored CRM dashboards.',
        capabilities: ['Salesforce Cloud Setup', 'Custom CRM Engineering', 'Lead & Pipeline Automation', 'Third-Party App Integrations', 'Data Migration & Cleansing'],
        href: '/services/consulting#crm',
      },
      {
        id: 'algo-trading-fintech',
        title: 'Algo Trading & FinTech Engineering',
        description: 'Ultra-low latency algorithmic trading execution engines, market telemetry feeds, risk management workflows, and financial automation.',
        capabilities: ['Algorithmic Execution Bots', 'Real-Time Market Data Feeds', 'Automated Risk Controls', 'Broker API Integrations', 'Backtesting & Telemetry'],
        href: '/services/consulting#trading',
      },
      {
        id: 'managed-it-support',
        title: 'Dedicated Managed IT & SLA Support',
        description: 'Comprehensive 24/7 technical monitoring, infrastructure maintenance, security patching, and dedicated developer support.',
        capabilities: ['24/7 System Monitoring', 'Guaranteed SLA Uptime', 'Security Patching & Updates', 'Incident Response & Recovery', 'Dedicated Engineering Pods'],
        href: '/services/consulting#managed-it',
      }
    ]
  }
];

export const SERVICES_DATA = SERVICE_CATEGORIES.flatMap(cat => 
  cat.services.map(s => ({
    id: s.id,
    category: cat.title.toUpperCase(),
    title: s.title,
    shortTitle: s.title.replace(' Services', '').replace(' Development', ''),
    description: s.description,
    capabilities: s.capabilities,
    href: s.href,
  }))
);
