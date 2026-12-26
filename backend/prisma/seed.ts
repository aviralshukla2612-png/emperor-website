import { PrismaClient, Role, ContentStatus } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  console.log('--- Starting Emperor Database Seeding ---');

  // 1. Seed Super Admin and Role Accounts
  const saltRounds = 10;
  const adminPasswordHash = await bcrypt.hash('EmperorAdmin2026!Secure', saltRounds);

  const superAdmin = await prisma.adminUser.upsert({
    where: { email: 'admin@emperorsmartsolutions.com' },
    update: {
      passwordHash: adminPasswordHash,
      name: 'Executive Super Admin',
      role: Role.SUPER_ADMIN,
      isActive: true,
    },
    create: {
      email: 'admin@emperorsmartsolutions.com',
      passwordHash: adminPasswordHash,
      name: 'Executive Super Admin',
      role: Role.SUPER_ADMIN,
      isActive: true,
    },
  });
  console.log('✓ Super Admin created:', superAdmin.email);

  // Content Manager
  await prisma.adminUser.upsert({
    where: { email: 'content@emperorsmartsolutions.com' },
    update: {},
    create: {
      email: 'content@emperorsmartsolutions.com',
      passwordHash: await bcrypt.hash('ContentManager2026!', saltRounds),
      name: 'Content Operations Lead',
      role: Role.CONTENT_MANAGER,
      isActive: true,
    },
  });

  // Recruitment Manager
  await prisma.adminUser.upsert({
    where: { email: 'careers@emperorsmartsolutions.com' },
    update: {},
    create: {
      email: 'careers@emperorsmartsolutions.com',
      passwordHash: await bcrypt.hash('CareersRecruiter2026!', saltRounds),
      name: 'Talent Acquisition Head',
      role: Role.RECRUITMENT_MANAGER,
      isActive: true,
    },
  });

  // Enquiry Manager
  await prisma.adminUser.upsert({
    where: { email: 'enquiries@emperorsmartsolutions.com' },
    update: {},
    create: {
      email: 'enquiries@emperorsmartsolutions.com',
      passwordHash: await bcrypt.hash('EnquiryLead2026!', saltRounds),
      name: 'Client Inbound Lead',
      role: Role.ENQUIRY_MANAGER,
      isActive: true,
    },
  });
  console.log('✓ Role test accounts created.');

  // 2. Seed Job Openings
  const jobListings = [
    {
      slug: 'digital-marketing-manager',
      title: 'Digital Marketing Manager',
      department: 'Marketing',
      type: 'Full Time',
      workMode: 'On-Site',
      location: 'Ahmedabad, India',
      experience: '5 - 8 years',
      image: '/images/job_marketing_manager.jpg',
      description: 'Join Our Trailblazing Team as a Digital Marketing Leader to shape the future of brand storytelling, customer acquisition funnels, and enterprise outreach at Emperor.',
      requirements: 'Extensive experience in B2B tech performance marketing, Google & Meta Ads, conversion rate optimization, and international lead generation.',
      tags: ['Brand Strategy', 'Performance Marketing', 'SEO / SEM', 'Lead Gen'],
      isPublished: true,
      displayOrder: 1,
    },
    {
      slug: 'senior-business-analyst',
      title: 'Senior Business Analyst',
      department: 'Project Management',
      type: 'Full Time',
      workMode: 'On-Site',
      location: 'Ahmedabad, India',
      experience: '4+ years',
      image: '/images/job_business_analyst.jpg',
      description: 'You will have the opportunity to collaborate with some of the brightest technical minds on our team. We are looking for enthusiastic individuals with dynamic skills who are excited to join us.',
      requirements: 'Experience in agile business requirements gathering, UML diagrams, user story mapping, client stakeholder management, and enterprise software documentation.',
      tags: ['Business Modeling', 'Requirement Scoping', 'Agile / Scrum', 'Client Strategy'],
      isPublished: true,
      displayOrder: 2,
    },
    {
      slug: 'project-manager-delivery',
      title: 'Technical Project Manager',
      department: 'Project Management',
      type: 'Full Time',
      workMode: 'On-Site',
      location: 'Ahmedabad, India',
      experience: '5+ years',
      image: '/images/job_project_manager.jpg',
      description: 'Lead agile sprint planning, oversee technical cross-team alignment, manage stakeholder communications, and guarantee on-time delivery across multi-disciplinary squads.',
      requirements: 'Proven track record in managing cloud software projects, sprint velocity tracking, risk escalation, and client executive status reporting.',
      tags: ['Sprint Planning', 'Risk Mitigation', 'Jira / Confluence', 'Delivery SLA'],
      isPublished: true,
      displayOrder: 3,
    },
    {
      slug: 'fullstack-sr',
      title: 'Senior Full Stack Engineer',
      department: 'Development',
      type: 'Full Time',
      workMode: 'On-Site',
      location: 'Ahmedabad, India',
      experience: '4 - 7 years',
      image: '/images/job_fullstack_dev.jpg',
      description: 'Architect and scale high-concurrency enterprise web platforms using Next.js, Node.js, and high-performance distributed databases with zero-downtime CI/CD.',
      requirements: 'Deep knowledge of React, Next.js App Router, TypeScript, Node.js / NestJS, PostgreSQL, Prisma, Redis caching, and Docker containerization.',
      tags: ['Next.js', 'React', 'Node.js', 'TypeScript', 'PostgreSQL'],
      isPublished: true,
      displayOrder: 4,
    },
    {
      slug: 'ai-architect',
      title: 'Frontier AI & LLM Systems Architect',
      department: 'Development',
      type: 'Full Time',
      workMode: 'On-Site',
      location: 'Ahmedabad, India',
      experience: '4+ years',
      image: '/images/job_ai_architect.jpg',
      description: 'Design production RAG pipelines, fine-tune open-weights models, and build deterministic agentic workflows with low latency and rigorous observability.',
      requirements: 'Hands-on expertise in Python, PyTorch, LangChain, LlamaIndex, Vector DBs (pgvector, Pinecone), Claude / OpenAI APIs, and evaluation harnesses.',
      tags: ['Python', 'PyTorch', 'LangChain', 'Vector DB', 'Claude API'],
      isPublished: true,
      displayOrder: 5,
    },
    {
      slug: 'growth-marketer',
      title: 'Growth & Performance Marketer',
      department: 'Marketing',
      type: 'Full Time',
      workMode: 'On-Site',
      location: 'Ahmedabad, India',
      experience: '3 - 5 years',
      image: '/images/job_marketing_manager.jpg',
      description: 'Execute high-ROI paid media campaigns, optimize conversion rate metrics across ad channels, and supercharge enterprise inbound pipelines.',
      requirements: 'Experience in performance ad networks, attribution tracking, landing page A/B tests, and funnel optimization.',
      tags: ['Google Ads', 'Meta Ads', 'CRO', 'Data Analytics'],
      isPublished: true,
      displayOrder: 6,
    },
  ];

  for (const job of jobListings) {
    await prisma.jobOpening.upsert({
      where: { slug: job.slug },
      update: job,
      create: job,
    });
  }
  console.log(`✓ Seeded ${jobListings.length} Job Openings.`);

  // 3. Seed Blog Categories and Articles
  const webDevCategory = await prisma.blogCategory.upsert({
    where: { slug: 'web-development' },
    update: {},
    create: {
      name: 'Web Development',
      slug: 'web-development',
      description: 'Articles on modern web architecture, engineering standards, and web agency selection.',
    },
  });

  const aiCategory = await prisma.blogCategory.upsert({
    where: { slug: 'ai-engineering' },
    update: {},
    create: {
      name: 'AI Engineering',
      slug: 'ai-engineering',
      description: 'Generative AI, enterprise LLMs, RAG pipelines, and agentic workflows.',
    },
  });

  await prisma.blogCategory.upsert({
    where: { slug: 'cloud-devops' },
    update: {},
    create: {
      name: 'Cloud & DevOps',
      slug: 'cloud-devops',
      description: 'Microservices, Kubernetes, cloud security, and zero-downtime deployments.',
    },
  });

  const blogArticle = {
    slug: 'how-to-choose-the-best-website-development-company-for-your-business-in-2026',
    title: 'How to Choose the Best Website Development Company for Your Business in 2026',
    excerpt: 'A complete, jargon-free guide on what a web development company really does, services you actually need, realistic costs, red flags to avoid, and exact questions to ask before hiring in 2026.',
    content: `## Why Your Choice of Website Development Company Matters So Much\n\nThink of your website as your shop window, your salesperson and your receptionist rolled into one. It works around the clock, and for many customers it's the first (and sometimes the only) impression of your business.\n\nPeople decide quickly. If a page loads slowly, looks dated or is awkward on a phone, most visitors won't stick around to give you a second chance. They'll simply open the next result. A weak website quietly costs you enquiries and sales every single day, and you rarely see it happening.\n\n### What Does a Web Development Company Actually Do?\n\nPlenty of business owners assume a web development company just makes a site look nice. Design is only one slice of the job. A good team is closer to an architect, a builder and a safety inspector working together:\n\n1. **Discovery and strategy**: Learning your business, customers, and competitor landscape.\n2. **UI/UX design**: Structuring intuitive user journeys and responsive layouts.\n3. **Frontend & Backend Engineering**: High-speed, secure, clean code with responsive rendering.\n4. **SEO & Accessibility**: Clean semantic markup, structured schema, fast Core Web Vitals.\n5. **Security & Compliance**: SSL, encryption, sanitization, and automated data backups.`,
    coverImage: '/images/how-to-choose-best-website-development-company.jpeg',
    authorName: 'Emperor Smart Solutions',
    categoryId: webDevCategory.id,
    status: ContentStatus.PUBLISHED,
    publishedAt: new Date('2026-10-23T00:00:00.000Z'),
    metaTitle: 'Choosing the Best Website Development Company in 2026 | Emperor Smart Solutions',
    metaDescription: 'Looking for the best website development company for your business? Discover expert tips, website development services, costs, and how to choose the right development partner in 2026.',
    metaKeywords: ['website development company', 'website development services', 'custom website development', 'web development company'],
    readTime: '8 min read',
  };

  await prisma.blogPost.upsert({
    where: { slug: blogArticle.slug },
    update: blogArticle,
    create: blogArticle,
  });

  const aiArticle = {
    slug: 'production-rag-pipelines-enterprise-guide-2026',
    title: 'Building Enterprise-Grade Retrieval Augmented Generation (RAG) in 2026',
    excerpt: 'Explore hybrid sparse-dense embeddings, reranking models, chunking strategies, and vector database optimization for accurate, hallucination-free enterprise knowledge assistants.',
    content: `## The Evolution of Enterprise RAG Systems\n\nRetrieval-Augmented Generation has transitioned from basic vector similarity searches to multi-stage reasoning and validation pipelines.\n\n### Critical Components of Production RAG\n\n- **Hybrid Search**: Combining BM25 full-text indexing with dense vector embeddings.\n- **Cross-Encoder Reranking**: Re-scoring top candidates for semantic relevance.\n- **Contextual Chunking**: Preserving hierarchical document context and metadata.\n- **Guardrails & Evaluation**: Automated evaluation against factual consistency metrics.`,
    coverImage: '/images/rag_ai_advantage.jpg',
    authorName: 'Emperor AI Research Group',
    categoryId: aiCategory.id,
    status: ContentStatus.PUBLISHED,
    publishedAt: new Date('2026-10-25T00:00:00.000Z'),
    metaTitle: 'Building Enterprise-Grade RAG Pipelines in 2026 | Emperor Smart Solutions',
    metaDescription: 'Complete architectural guide for production RAG pipelines, vector databases, and enterprise generative AI solutions.',
    metaKeywords: ['RAG architecture', 'enterprise AI', 'vector database', 'retrieval augmented generation'],
    readTime: '6 min read',
  };

  await prisma.blogPost.upsert({
    where: { slug: aiArticle.slug },
    update: aiArticle,
    create: aiArticle,
  });

  const aiVisibility2027Article = {
    slug: 'how-to-make-your-business-visible-on-chatgpt-gemini-and-google-ai-search-in-2027',
    title: 'How to Make Your Business Visible on ChatGPT, Gemini and Google AI Search in 2027',
    excerpt: 'A practical 7-step guide and 30-day plan to get your business recommended by ChatGPT, Gemini, and Google AI Search in 2027—without falling for AI SEO myths.',
    content: 'Picture a customer who needs exactly what you sell. Instead of scrolling through Google results, they ask ChatGPT, “Who is the best option near me, and why?”',
    coverImage: '/images/WhatsApp Image 2026-12-26 at 16.41.54 (6).jpeg',
    authorName: 'Emperor Smart Solutions',
    status: ContentStatus.PUBLISHED,
    publishedAt: new Date('2026-12-26T00:00:00Z'),
    readTime: '9 min read',
  };

  await prisma.blogPost.upsert({
    where: { slug: aiVisibility2027Article.slug },
    update: aiVisibility2027Article,
    create: aiVisibility2027Article,
  });
  console.log('✓ Seeded Blog Posts.');

  // 4. Seed Portfolio Projects
  const portfolioProjects = [
    {
      slug: 'ai-powered-healthcare-diagnostic-platform',
      title: 'AI-Powered Clinical Diagnostic Assistant',
      shortDescription: 'High-throughput computer vision and HIPAA-compliant patient management system for diagnostic imaging centers.',
      overview: 'Emperor engineered an AI-assisted diagnostic platform processing radiological scans with low latency, automated pathology anomaly highlights, and seamless HL7/FHIR integration.',
      clientName: 'MediScan Global Health',
      industry: 'Healthcare & Life Sciences',
      services: ['Custom Software Engineering', 'AI Solutions', 'Cloud Infrastructure & DevOps'],
      technologies: ['Python', 'PyTorch', 'FastAPI', 'Next.js', 'PostgreSQL', 'AWS HealthLake'],
      coverImage: '/images/solutions/healthcare_solution.jpg',
      galleryImages: ['/images/solutions/healthcare_solution.jpg'],
      projectUrl: 'https://emperorsmartsolutions.com/healthcare/',
      isFeatured: true,
      displayOrder: 1,
      status: ContentStatus.PUBLISHED,
    },
    {
      slug: 'fintech-real-time-fraud-prevention-ledger',
      title: 'Next-Gen Core Banking & Fraud Prevention Ledger',
      shortDescription: 'Distributed multi-currency clearing system processing 25,000+ transactions per second with sub-50ms latency.',
      overview: 'Engineered an immutable transaction ledger featuring real-time AI anomaly detection, automated regulatory compliance checks, and bank-grade cryptographic security.',
      clientName: 'Apex Global Financial Services',
      industry: 'FinTech & Banking',
      services: ['Custom Software Engineering', 'Enterprise Mobility', 'Cloud Infrastructure & DevOps'],
      technologies: ['Node.js', 'NestJS', 'PostgreSQL', 'Kafka', 'Redis', 'Docker'],
      coverImage: '/images/fintech_advantage.jpg',
      galleryImages: ['/images/fintech_advantage.jpg'],
      projectUrl: 'https://emperorsmartsolutions.com/fintech/',
      isFeatured: true,
      displayOrder: 2,
      status: ContentStatus.PUBLISHED,
    },
    {
      slug: 'enterprise-fleet-iot-telematics-system',
      title: 'Global Fleet IoT & Predictive Maintenance Telematics',
      shortDescription: 'Connected telematics dashboard streaming sensor telemetry across 14,000 commercial logistics assets.',
      overview: 'Built an end-to-end edge-to-cloud IoT fleet intelligence suite providing route optimization, fuel consumption analytics, and AI predictive maintenance alerts.',
      clientName: 'Vanguard Translogistics',
      industry: 'Logistics & Supply Chain',
      services: ['Web Application Development', 'Mobile App Development', 'Cloud Infrastructure & DevOps'],
      technologies: ['React Native', 'Next.js', 'Go', 'TimescaleDB', 'MQTT', 'Kubernetes'],
      coverImage: '/images/enterprise_mobility_hero.jpg',
      galleryImages: ['/images/enterprise_mobility_hero.jpg'],
      projectUrl: 'https://emperorsmartsolutions.com/logistics/',
      isFeatured: true,
      displayOrder: 3,
      status: ContentStatus.PUBLISHED,
    },
    {
      slug: 'smart-city-gis-spatial-analytics-engine',
      title: 'Spatial GIS Asset Mapping & Urban Analytics Portal',
      shortDescription: 'Interactive spatial GIS portal delivering real-time geospatial asset modeling and municipal resource planning.',
      overview: 'Developed a high-fidelity geospatial intelligence platform integrating satellite imagery, topological cadastral data, and interactive 3D WebGL infrastructure visualizations.',
      clientName: 'Municipal Development Authority',
      industry: 'Government & Smart Cities',
      services: ['Custom Software Engineering', 'Web Application Development'],
      technologies: ['Next.js', 'PostGIS', 'Deck.gl', 'Mapbox GL', 'TypeScript', 'Node.js'],
      coverImage: '/images/solutions/gis_solution.jpg',
      galleryImages: ['/images/solutions/gis_solution.jpg'],
      projectUrl: 'https://emperorsmartsolutions.com/gis/',
      isFeatured: true,
      displayOrder: 4,
      status: ContentStatus.PUBLISHED,
    },
  ];

  for (const proj of portfolioProjects) {
    await prisma.portfolioProject.upsert({
      where: { slug: proj.slug },
      update: proj,
      create: proj,
    });
  }
  console.log(`✓ Seeded ${portfolioProjects.length} Portfolio Projects.`);

  // 5. Seed Website Settings
  const settings = [
    {
      key: 'general_info',
      valueJson: JSON.stringify({
        companyName: 'Emperor Smart Solutions',
        tagline: 'Enterprise Digital Engineering & Technology',
        email: 'sales@emperorsmartsolutions.com',
        phone: '+91 79 4000 0000',
        headquarters: 'Ahmedabad, Gujarat, India',
        operatingHours: 'Monday - Friday: 9:00 AM - 7:00 PM IST',
      }),
      description: 'Primary corporate information and contact channels.',
    },
    {
      key: 'social_channels',
      valueJson: JSON.stringify({
        linkedin: 'https://www.linkedin.com/company/emperor-smart-solutions',
        twitter: 'https://twitter.com/EmperorSolutions',
        clutch: 'https://clutch.co/profile/emperor-smart-solutions',
        github: 'https://github.com/emperor-smart-solutions',
      }),
      description: 'Corporate social media handles and review profiles.',
    },
  ];

  for (const s of settings) {
    await prisma.websiteSetting.upsert({
      where: { key: s.key },
      update: s,
      create: s,
    });
  }
  console.log('✓ Seeded Website Settings.');

  // 6. Seed Initial Audit Log
  await prisma.auditLog.create({
    data: {
      userId: superAdmin.id,
      action: 'SYSTEM_BOOTSTRAP',
      entity: 'System',
      entityId: 'init',
      detailsJson: JSON.stringify({ message: 'Database schema verified and initial assets seeded successfully.' }),
      ipAddress: '127.0.0.1',
      userAgent: 'NestJS Initializer',
    },
  });
  console.log('✓ Initial Audit Log recorded.');
  console.log('--- Seeding Completed Successfully ---');
}

main()
  .catch((e) => {
    console.error('Seeding error:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
