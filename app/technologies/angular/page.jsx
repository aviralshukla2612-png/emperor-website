import TechnologyPageContent from '../../../components/services/TechnologyPageContent';
import { AngularLogo } from '../../../components/ui/TechLogos';

export const metadata = {
  title: 'Angular Enterprise Web Development | Emperor Smart Solutions',
  description: 'Enterprise Angular web application engineering, RxJS state management, TypeScript architecture, and legacy AngularJS migrations.',
};

const ANGULAR_SERVICES = [
  {
    icon: 'Code2',
    title: 'Enterprise Angular Applications',
    subtitle: 'TypeScript Single-Page Apps',
    description: 'Develop large-scale, modular web applications with Angular 17/18 standalone components and strict TypeScript.'
  },
  {
    icon: 'Layers',
    title: 'RxJS & NgRx State Architecture',
    subtitle: 'Reactive Stream Management',
    description: 'Structure complex reactive data flows with RxJS observables and NgRx store for predictable global state.'
  },
  {
    icon: 'RefreshCw',
    title: 'Legacy AngularJS (v1.x) Migration',
    subtitle: 'Modern Angular Upgrades',
    description: 'Migrate legacy AngularJS applications to modern Angular 18 with zero disruption to business operations.'
  },
  {
    icon: 'ShieldCheck',
    title: 'Angular Security & Role Control',
    subtitle: 'Guards & Interceptors',
    description: 'Implement enterprise route guards, HTTP interceptors, CSRF protection, and role-based UI access control.'
  },
  {
    icon: 'Zap',
    title: 'Angular Universal SSR & Performance',
    subtitle: 'Core Web Vitals Speed',
    description: 'Deploy Angular Universal for server-side rendering, defer blocks, and optimized bundle delivery.'
  },
  {
    icon: 'Server',
    title: 'Micro-Frontend Nx Workspaces',
    subtitle: 'Monorepo Architecture',
    description: 'Manage complex multi-team Angular ecosystems using Nx monorepo tooling and shared component libraries.'
  }
];

const ANGULAR_FAQS = [
  {
    question: 'Why choose Angular for enterprise-grade web platforms?',
    answer: 'Angular provides a complete opinionated framework with built-in dependency injection, form validation, routing, and RxJS, ensuring consistency across enterprise teams.'
  },
  {
    question: 'Can AngularJS (1.x) apps be upgraded to modern Angular without complete rewrites?',
    answer: 'Yes, we use Angular hybrid upgrade modules (`@angular/upgrade`), allowing AngularJS and Angular components to coexist during step-by-step migration.'
  }
];

export default function AngularPage() {
  return (
    <TechnologyPageContent 
      techName="Angular"
      badgeText="ANGULAR ENTERPRISE SERVICES"
      LogoComponent={AngularLogo}
      heroTitleSpan1="Enterprise-Grade "
      heroTitleSpan2="Angular Web Applications"
      heroDescription="Engineer scalable Angular 18 web applications, reactive RxJS architectures, and enterprise monorepo web solutions built for security and stability."
      services={ANGULAR_SERVICES}
      faqs={ANGULAR_FAQS}
    />
  );
}
