import TechnologyPageContent from '../../../components/services/TechnologyPageContent';
import { PhpLogo } from '../../../components/ui/TechLogos';

export const metadata = {
  title: 'PHP Web Application Development | Emperor Smart Solutions',
  description: 'Enterprise PHP web development, modern PHP 8.x performance, microservice APIs, and legacy code refactoring.',
};

const PHP_SERVICES = [
  {
    icon: 'Code2',
    title: 'Custom PHP Web Applications',
    subtitle: 'Bespoke Enterprise Systems',
    description: 'Build robust, secure PHP 8.x applications with modern Object-Oriented Architecture, MVC frameworks, and high-performance MySQL/PostgreSQL databases.'
  },
  {
    icon: 'RefreshCw',
    title: 'Legacy PHP Codebase Modernization',
    subtitle: 'Code Refactoring & Upgrades',
    description: 'Upgrade legacy PHP 5.x/7.x applications to PHP 8.3 with zero data loss, strict type safety, updated security patches, and optimized response times.'
  },
  {
    icon: 'Server',
    title: 'PHP API & Microservices Engineering',
    subtitle: 'High-Throughput REST APIs',
    description: 'Construct fast RESTful and GraphQL API backends for mobile apps, frontend microservices, and 3rd-party SaaS integrations.'
  },
  {
    icon: 'Database',
    title: 'High-Availability Database Tuning',
    subtitle: 'MySQL & Redis Performance',
    description: 'Optimize slow queries, implement Redis distributed caching, index relational databases, and configure active-passive database replication.'
  },
  {
    icon: 'ShieldCheck',
    title: 'Security Audits & Hardening',
    subtitle: 'OWASP Security Compliance',
    description: 'Protect PHP web apps against SQL injection, XSS, CSRF, remote code execution, and data breach vectors with automated security scanners.'
  },
  {
    icon: 'Zap',
    title: '24/7 Managed PHP Support',
    subtitle: 'SLA Maintenance & Monitoring',
    description: 'Continuous server telemetry, PHP opcode cache optimization, security patching, and guaranteed emergency response SLAs.'
  }
];

const PHP_FAQS = [
  {
    question: 'Why is modern PHP 8.x still widely used for enterprise web development?',
    answer: 'PHP 8.x features JIT (Just-In-Time) compilation, strict typing, attributes, fibers, and massive performance improvements, powering over 75% of web platforms globally.'
  },
  {
    question: 'How do you modernize legacy PHP websites without downtime?',
    answer: 'We deploy strangler-fig migration patterns, isolating legacy endpoints and refactoring code into modular controllers and modern database layers incrementally.'
  }
];

export default function PHPTechnologyPage() {
  return (
    <TechnologyPageContent 
      techName="PHP"
      badgeText="PHP DEVELOPMENT SERVICES"
      LogoComponent={PhpLogo}
      heroTitleSpan1="High-Performance, Secure "
      heroTitleSpan2="PHP Web Platforms"
      heroDescription="Engineer scalable, secure PHP 8.x web applications, RESTful microservice APIs, and legacy code refactoring backends designed for enterprise reliability."
      services={PHP_SERVICES}
      faqs={PHP_FAQS}
    />
  );
}
