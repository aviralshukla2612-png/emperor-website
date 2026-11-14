import TechnologyPageContent from '../../../components/services/TechnologyPageContent';

export const metadata = {
  title: 'Angular Web Application Development | Emperor Smart Solutions',
  description: 'Enterprise Angular 17+ web applications, RxJS state streams, NgRx state management, and modern TypeScript frontend architecture.',
};

const ANGULAR_SERVICES = [
  {
    icon: 'Code2',
    title: 'Enterprise Angular Web Apps',
    subtitle: 'Scalable Component Architecture',
    description: 'Engineer high-throughput enterprise web portals with Angular 17+, Standalone Components, and Signals.'
  },
  {
    icon: 'RefreshCw',
    title: 'RxJS & NgRx State Management',
    subtitle: 'Reactive Stream Pipelines',
    description: 'Structure reactive data flow and complex event streams using RxJS Observables, NgRx Store, and Effects.'
  },
  {
    icon: 'Layers',
    title: 'Angular Micro-Frontends & Monorepos',
    subtitle: 'Nx Workspace Architecture',
    description: 'Manage multi-team enterprise apps using Nx Monorepos, Module Federation, and shared library suites.'
  },
  {
    icon: 'Zap',
    title: 'Angular Performance & SSR',
    subtitle: 'Hydration & Lazy Loading',
    description: 'Implement Angular Universal Server-Side Rendering (SSR), non-destructive hydration, and deferrable views.'
  },
  {
    icon: 'ShieldCheck',
    title: 'Angular Security & Auth Flow',
    subtitle: 'OAuth2 & Route Guards',
    description: 'Secure enterprise Angular apps with OAuth2/OIDC, JWT interceptors, and strict Angular Route Guards.'
  },
  {
    icon: 'Cpu',
    title: 'Legacy AngularJS Migration',
    subtitle: 'Modernization to Angular 17+',
    description: 'Migrate legacy AngularJS (v1.x) systems to modern Angular with zero downtime and incremental upgrades.'
  }
];

const ANGULAR_FAQS = [
  {
    question: 'Why build enterprise applications with Angular?',
    answer: 'Angular provides an out-of-the-box framework with strict TypeScript enforcement, dependency injection, and opinionated structure ideal for enterprise teams.'
  },
  {
    question: 'Can you migrate AngularJS legacy applications to Angular 17+?',
    answer: 'Yes, we use Angular hybrid upgrade modules (@angular/upgrade), allowing AngularJS and Angular components to coexist during step-by-step migration.'
  }
];

export default function AngularPage() {
  return (
    <TechnologyPageContent 
      techName="Angular"
      badgeText="ANGULAR ENTERPRISE SERVICES"
      LogoComponent="AngularLogo"
      bgImage="/images/angular_hero.jpg"
      heroTitleSpan1="Enterprise-Grade "
      heroTitleSpan2="Angular Web Applications"
      heroDescription="Architect robust enterprise web portals with Angular 17+, RxJS reactive streams, Standalone Components, and Nx monorepos."
      services={ANGULAR_SERVICES}
      faqs={ANGULAR_FAQS}
    />
  );
}
