import TechnologyPageContent from '../../../components/services/TechnologyPageContent';

export const metadata = {
  title: 'Laravel Development Services | Emperor Smart Solutions',
  description: 'Scalable, AI-ready Laravel web applications, modern microservices, and seamless PHP legacy migration services.',
};

const SERVICES = [
  {
    icon: 'Code2',
    title: 'Customized Laravel Web Apps',
    subtitle: 'Bespoke Enterprise Systems',
    description: 'Optimize backend infrastructure, integrate modern starter kits, and build AI-powered capabilities such as intelligent semantic search, recommendation engines, and personalized dashboards.'
  },
  {
    icon: 'RefreshCw',
    title: 'Laravel Migration & Upgrade Services',
    subtitle: 'Seamless System Porting',
    description: 'Transition legacy PHP codebases to modern Laravel interfaces seamlessly with minimal breaking changes, zero data loss, and complete process preservation.'
  },
  {
    icon: 'Server',
    title: 'Laravel API Development & Microservices',
    subtitle: 'High-Speed gRPC & REST Gateways',
    description: 'Effortlessly connect with 3rd-party SaaS systems, AI models, and ML pipelines through high-throughput RESTful and GraphQL APIs.'
  },
  {
    icon: 'ShoppingBag',
    title: 'Laravel E-commerce Development',
    subtitle: 'High-Conversion Marketplace Platforms',
    description: 'Deliver visually stunning multi-vendor store interfaces, Stripe/PayPal payment integrations, AI recommendation engines, and sub-second checkout speeds.'
  },
  {
    icon: 'ShieldCheck',
    title: 'Laravel Automated QA & Testing',
    subtitle: 'Test-Driven Development (TDD)',
    description: 'Ensure maximum application reliability with PHPUnit automated testing, Dusk browser automation, and continuous integration security scans.'
  },
  {
    icon: 'Zap',
    title: '24/7 Laravel App Maintenance & SLA',
    subtitle: 'Continuous Optimization & Support',
    description: 'Round-the-clock technical support, security vulnerability patching, framework version updates, and database query optimization.'
  }
];

const COMBINATIONS = [
  {
    title: 'Laravel + Docker Containerization',
    description: 'Containerized development, staging, and production environments for smooth CI/CD pipelines, instant portability, and zero-downtime rollouts.',
    badge: 'DevOps & IaC'
  },
  {
    title: 'Laravel + React Interactivity',
    description: 'Combine Laravel’s rock-solid backend with React micro-frontends for dynamic real-time user experiences and low-latency API response speeds.',
    badge: 'Full-Stack SPA'
  },
  {
    title: 'Laravel + Neon Serverless Postgres',
    description: 'Scale databases effortlessly with serverless Postgres auto-scaling, branching, and cloud-native database flexibility while optimizing costs.',
    badge: 'Serverless Database'
  },
  {
    title: 'Laravel + Vue.js Reactivity',
    description: 'Lightweight Vue.js reactivity paired with Laravel APIs for ultra-fast single-page web applications (SPAs) with smooth browser rendering.',
    badge: 'Reactive Frontend'
  },
  {
    title: 'Laravel + Angular Enterprise Scale',
    description: 'Modular Angular frontend architecture with structured Laravel REST endpoints engineered for complex enterprise operations.',
    badge: 'Enterprise Architecture'
  },
  {
    title: 'Laravel + Microservices Decoupling',
    description: 'Deconstruct monolithic legacy applications into independent, resilient microservices for independent scaling and rapid deployment.',
    badge: 'Distributed Systems'
  }
];

const FAQS = [
  {
    question: 'Why choose Laravel for enterprise web application development?',
    answer: 'Laravel offers an elegant MVC architecture, built-in Eloquent ORM, secure authentication modules, automated database migrations, and a massive ecosystem of packages designed for fast, secure enterprise scalability.'
  },
  {
    question: 'Can you integrate AI and LLM models into existing Laravel apps?',
    answer: 'Yes! We integrate OpenAI, Claude, and RAG vector databases directly into Laravel backends to enable intelligent search, automated document processing, and predictive analytics.'
  },
  {
    question: 'How do you handle migration from legacy PHP to modern Laravel?',
    answer: 'We utilize strangler-fig migration runbooks, porting legacy database schemas and business logic incrementally into clean Laravel routes without interrupting live business operations.'
  },
  {
    question: 'Do you provide ongoing support and security updates for Laravel?',
    answer: 'Yes. We offer 24/7 SLA maintenance plans that include security patch monitoring, version upgrades, database indexing, and performance tuning.'
  }
];

export default function LaravelTechnologyPage() {
  return (
    <TechnologyPageContent
      techName="Laravel"
      badgeText="LARAVEL DEVELOPMENT SERVICES"
      LogoComponent="LaravelLogo"
      bgImage="/images/laravel_hero.jpg"
      heroTitleSpan1="Scalable, AI-Ready "
      heroTitleSpan2="Laravel Web Applications"
      heroDescription="Combining the latest Laravel innovations with deep enterprise expertise, we deliver high-performance, secure web applications, AI-powered backends, and microservice architectures."
      services={SERVICES}
      combinations={COMBINATIONS}
      faqs={FAQS}
    />
  );
}
