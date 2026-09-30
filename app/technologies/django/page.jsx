import TechnologyPageContent from '../../../components/services/TechnologyPageContent';
import { DjangoLogo } from '../../../components/ui/TechLogos';

export const metadata = {
  title: 'Django Web Application Development | Emperor Smart Solutions',
  description: 'Enterprise Django web applications, Django REST Framework (DRF) APIs, secure backends, and Python web development.',
};

const DJANGO_SERVICES = [
  {
    icon: 'Code2',
    title: 'Custom Django Web Applications',
    subtitle: 'Batteries-Included Architecture',
    description: 'Construct secure, scalable enterprise web portals using Python 3.12, Django 5, and PostgreSQL.'
  },
  {
    icon: 'Server',
    title: 'Django REST Framework (DRF) APIs',
    subtitle: 'Robust Web API Backends',
    description: 'Build RESTful API endpoints for web, mobile apps, and SaaS platforms with automated OpenAPI documentation.'
  },
  {
    icon: 'ShieldCheck',
    title: 'Enterprise Django Security',
    subtitle: 'Built-in Protection Standards',
    description: 'Harden applications with Django native protection against CSRF, SQL injection, clickjacking, and XSS.'
  },
  {
    icon: 'Database',
    title: 'Django ORM & PostgreSQL Optimization',
    subtitle: 'Database Efficiency Tuning',
    description: 'Optimize select_related/prefetch_related ORM queries, database indexing, and Redis caching layers.'
  },
  {
    icon: 'RefreshCw',
    title: 'Async Celery Task Processing',
    subtitle: 'Background Job Queues',
    description: 'Manage heavy background computations, email dispatching, and automated reporting queues with Celery and Redis.'
  },
  {
    icon: 'Zap',
    title: '24/7 Managed Django Maintenance',
    subtitle: 'Continuous Telemetry & SLA',
    description: 'Continuous application telemetry, dependency updates, and guaranteed 24/7 emergency incident resolution.'
  }
];

const DJANGO_FAQS = [
  {
    question: 'Why choose Django for complex enterprise web applications?',
    answer: 'Django follows the "batteries-included" philosophy, offering a built-in admin panel, ORM, security safeguards, and rapid development speed.'
  },
  {
    question: 'How does Django handle scalable background jobs?',
    answer: 'Django integrates seamlessly with Celery and Redis/RabbitMQ, allowing background tasks like PDF generation and data processing to execute asynchronously.'
  }
];

export default function DjangoPage() {
  return (
    <TechnologyPageContent 
      techName="Django"
      badgeText="DJANGO WEB SERVICES"
      LogoComponent={DjangoLogo}
      heroTitleSpan1="Secure, Enterprise "
      heroTitleSpan2="Django Web Applications"
      heroDescription="Architect robust Django web portals, RESTful API backends, and scalable Python cloud backends built for maximum security and data integrity."
      services={DJANGO_SERVICES}
      faqs={DJANGO_FAQS}
    />
  );
}
