const fs = require('fs');
const path = require('path');

const targetFilePath = path.join(__dirname, '..', 'data', 'servicePagesData.js');
let fileContent = fs.readFileSync(targetFilePath, 'utf8');

// =========================================================================
// DEFINITIONS FOR ALL 7 INDUSTRY CONFIGS
// =========================================================================

const configs = {
  fintechConfig: `export const fintechConfig = {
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
      { number: '03', title: 'Automated KYC & Onboarding', description: 'Frictionless customer onboarding with automated document OCR, liveness detection, and credit checks.', icon: 'ShieldCheck', image: '/images/industries/fintech_industry_1792742617584.jpg', stack: ['Persona', 'Onfido', 'AWS Rekognition'] },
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
    titleLine1: 'HIPAA-Compliant Healthcare',
    titleLine2Gradient: '& Telemedicine Software',
    subheadline: 'We engineer certified digital health platforms, EHR/EMR integrations (FHIR/HL7), remote patient monitoring apps, and AI diagnostic imaging pipelines with strict HIPAA and FDA compliance.',
    ctaPrimary: 'Build Healthcare Software',
    ctaSecondary: 'View MedTech Work'
  },
  pillars: [
    {
      icon: 'HeartPulse',
      title: 'HIPAA & HITECH Certified Architecture',
      subtitle: 'Protected Health Information (PHI)',
      description: 'End-to-end encrypted storage, BAA compliance with cloud providers, and automated audit logs for all patient record access.'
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
      title: 'FDA 21 CFR Part 11 Compliance',
      subtitle: 'Audit Trails & Electronic Signatures',
      description: 'Immutable electronic records and audit logs meeting FDA medical software validation and clinical trial standards.'
    }
  ],
  solutions: {
    tag: 'HEALTHCARE CAPABILITIES',
    titleLine1: 'Digital Health Solutions ',
    titleLine2Gradient: 'Transforming Patient Care',
    titleLine3: 'We Specialize In',
    cards: [
      { number: '01', title: 'Telemedicine Platforms', description: 'HIPAA-compliant video consults with virtual waiting rooms, screen sharing, and integrated e-prescriptions.', icon: 'HeartPulse', image: '/images/industries/healthcare.jpg', stack: ['WebRTC', 'Twilio', 'Next.js'] },
      { number: '02', title: 'EHR / EMR Integration Engines', description: 'Standardized FHIR / HL7 v2 interfaces connecting mobile health apps directly with Epic, Cerner, and AthenaHealth.', icon: 'Database', image: '/images/industries/healthcare_industry_1792742640650.jpg', stack: ['FHIR', 'HL7', 'SMART on FHIR'] },
      { number: '03', title: 'Remote Patient Monitoring (RPM)', description: 'Real-time telemetry ingestion from FDA-cleared pulse oximeters, blood pressure monitors, and CGMs.', icon: 'Smartphone', image: '/images/software-story-developer.jpg', stack: ['BLE', 'MQTT', 'TimescaleDB'] },
      { number: '04', title: 'AI Medical Imaging & Diagnostics', description: 'DICOM image viewer integration with deep learning models assisting radiologists with anomaly detection.', icon: 'Binary', image: '/images/rag_ai_advantage.jpg', stack: ['DICOM', 'PyTorch', 'Cornerstone.js'] },
      { number: '05', title: 'Patient Portals & Scheduling', description: 'Self-service patient portals with medical history access, secure messaging, and insurance eligibility checks.', icon: 'Globe', image: '/images/practices/process.jpg', stack: ['React', 'Node.js', 'Stripe'] },
      { number: '06', title: 'Clinical Trial Management (CTMS)', description: 'Electronic Data Capture (EDC) systems compliant with FDA 21 CFR Part 11 for clinical research studies.', icon: 'FileCheck2', image: '/images/practices/consulting.jpg', stack: ['FDA 21 CFR 11', 'Audit Trail', 'Postgres'] }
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
};`,
  retailEcommerceConfig: `export const retailEcommerceConfig = {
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
};`,

  realEstateConfig: `export const realEstateConfig = {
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
      { number: '02', title: 'Interactive Polygon Map Search', description: 'Custom Mapbox GL integrations allowing users to draw custom boundaries and view matching active listings.', icon: 'MapPin', image: '/images/industries/real_estate_industry_1792742682881.jpg', stack: ['Mapbox GL', 'PostGIS', 'GeoJSON'] },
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
};`,

  logisticsConfig: `export const logisticsConfig = {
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
      { number: '02', title: 'Live GPS Fleet Tracking Dashboard', description: 'Interactive vector maps tracking thousands of active trucks with geofencing alerts and ETA calculations.', icon: 'MapPin', image: '/images/industries/logistics_industry_1792742662834.jpg', stack: ['Mapbox', 'WebSockets', 'Go'] },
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
};`,

  educationConfig: `export const educationConfig = {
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
};`,

  gisConfig: `export const gisConfig = {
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
};`
};

// =========================================================================
// REPLACE EACH CONFIG BY ACCURATE AST BOUNDARY
// =========================================================================

Object.keys(configs).forEach(configName => {
  const startPattern = 'export const ' + configName + ' = {';
  const startIdx = fileContent.indexOf(startPattern);
  if (startIdx === -1) {
    console.error('ERROR: Could not find start of', configName);
    return;
  }
  
  // Find matching closing };
  let depth = 0;
  let endIdx = -1;
  for (let i = startIdx + startPattern.length - 1; i < fileContent.length; i++) {
    if (fileContent[i] === '{') depth++;
    else if (fileContent[i] === '}') {
      depth--;
      if (depth === 0) {
        if (fileContent[i + 1] === ';') endIdx = i + 2;
        else endIdx = i + 1;
        break;
      }
    }
  }

  if (endIdx === -1) {
    console.error('ERROR: Could not find end of', configName);
    return;
  }

  fileContent = fileContent.substring(0, startIdx) + configs[configName] + fileContent.substring(endIdx);
  console.log('Successfully replaced', configName);
});

fs.writeFileSync(targetFilePath, fileContent, 'utf8');
console.log('ALL 7 INDUSTRY CONFIGS UPDATED SUCCESSFULLY IN', targetFilePath);
