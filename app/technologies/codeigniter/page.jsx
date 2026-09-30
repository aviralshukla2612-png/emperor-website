import TechnologyPageContent from '../../../components/services/TechnologyPageContent';
import { CodeIgniterLogo } from '../../../components/ui/TechLogos';

export const metadata = {
  title: 'CodeIgniter Web Development Services | Emperor Smart Solutions',
  description: 'Fast, lightweight CodeIgniter development, legacy PHP upgrades, and custom web API engineering.',
};

const CODEIGNITER_SERVICES = [
  {
    icon: 'Code2',
    title: 'Custom CodeIgniter Web Apps',
    subtitle: 'Lightweight & Fast Systems',
    description: 'Develop footprint-light, lightning-fast PHP web portals and web applications with CodeIgniter 4 MVC framework.'
  },
  {
    icon: 'RefreshCw',
    title: 'CodeIgniter 3 to 4 Upgrades',
    subtitle: 'Codebase Modernization',
    description: 'Upgrade legacy CodeIgniter 3 applications to CodeIgniter 4 with modern namespaces, PSR standards, and PHP 8 compatibility.'
  },
  {
    icon: 'Server',
    title: 'CodeIgniter RESTful API Engineering',
    subtitle: 'Mobile & Web Backends',
    description: 'Construct lightweight REST API services for mobile applications and single-page apps with JWT authentication.'
  },
  {
    icon: 'Database',
    title: 'Database Optimization & Query Tuning',
    subtitle: 'Active Record Efficiency',
    description: 'Streamline CodeIgniter Query Builder code, index relational databases, and implement Redis/Memcached caching.'
  },
  {
    icon: 'ShieldCheck',
    title: 'Security Audits & Vulnerability Fixes',
    subtitle: 'OWASP Compliant Security',
    description: 'Harden CodeIgniter sites against SQL injection, CSRF attacks, XSS, and unauthorized data access vulnerabilities.'
  },
  {
    icon: 'Zap',
    title: '24/7 Managed CodeIgniter Maintenance',
    subtitle: 'Continuous Telemetry & Updates',
    description: 'Keep your web apps fast, operational, and patched with ongoing server monitoring and security maintenance.'
  }
];

const CODEIGNITER_FAQS = [
  {
    question: 'Why choose CodeIgniter for lightweight web projects?',
    answer: 'CodeIgniter offers near-zero configuration, extremely low memory footprint, and blazing execution speed, making it ideal for high-speed custom web tools.'
  },
  {
    question: 'How do you upgrade CodeIgniter 3 to CodeIgniter 4 safely?',
    answer: 'We perform audited step-by-step refactoring, updating namespace structure, model bindings, and routing while maintaining exact data integrity.'
  }
];

export default function CodeIgniterPage() {
  return (
    <TechnologyPageContent 
      techName="CodeIgniter"
      badgeText="CODEIGNITER DEVELOPMENT SERVICES"
      LogoComponent={CodeIgniterLogo}
      heroTitleSpan1="Lightweight, High-Speed "
      heroTitleSpan2="CodeIgniter Web Solutions"
      heroDescription="Deliver rapid, secure PHP web applications and API backends with CodeIgniter 4, engineered for maximum performance and minimal server overhead."
      services={CODEIGNITER_SERVICES}
      faqs={CODEIGNITER_FAQS}
    />
  );
}
