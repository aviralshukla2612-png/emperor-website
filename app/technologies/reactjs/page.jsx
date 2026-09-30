import TechnologyPageContent from '../../../components/services/TechnologyPageContent';
import { ReactLogo } from '../../../components/ui/TechLogos';

export const metadata = {
  title: 'ReactJS Web Application Development | Emperor Smart Solutions',
  description: 'Enterprise React web applications, custom component libraries, Redux/Zustand state management, and high-performance Web Apps.',
};

const REACT_SERVICES = [
  {
    icon: 'Code2',
    title: 'Custom React Web Applications',
    subtitle: 'Interactive User Interfaces',
    description: 'Engineer high-performance single-page web applications (SPAs) with modular React 18+ components and TypeScript.'
  },
  {
    icon: 'Layers',
    title: 'Design System & Component Libraries',
    subtitle: 'Reusable UI Frameworks',
    description: 'Build enterprise-wide design systems with Tailwind CSS, Radix UI, and Storybook to ensure consistent brand identity.'
  },
  {
    icon: 'Zap',
    title: 'Frontend Performance Tuning',
    subtitle: 'Code Splitting & Bundle Optimization',
    description: 'Optimize Web Vitals metrics, implement lazy loading, virtualized lists, and code splitting for sub-second web load speeds.'
  },
  {
    icon: 'RefreshCw',
    title: 'State Management Architecture',
    subtitle: 'Zustand, Redux & React Query',
    description: 'Structure scalable global state management and server state caching for seamless offline capability and fast UI updates.'
  },
  {
    icon: 'ShieldCheck',
    title: 'React Security & XSS Mitigation',
    subtitle: 'Enterprise Security Compliance',
    description: 'Enforce strict Content Security Policies (CSP), sanitize input streams, and secure token storage against XSS vectors.'
  },
  {
    icon: 'Cpu',
    title: 'Micro-Frontend Architecture',
    subtitle: 'Modular Frontend Decoupling',
    description: 'Split massive web frontends into independently deployable React micro-apps using Module Federation.'
  }
];

const REACT_FAQS = [
  {
    question: 'Why choose ReactJS for modern web app development?',
    answer: 'React offers virtual DOM rendering speed, a massive ecosystem, component reusability, and unmatched developer velocity for enterprise web applications.'
  },
  {
    question: 'How do you optimize large React apps for fast page loading?',
    answer: 'We deploy route-based code splitting, dynamic imports, image optimization, React.memo optimization, and TanStack React Query data caching.'
  }
];

export default function ReactJsPage() {
  return (
    <TechnologyPageContent 
      techName="React"
      badgeText="REACTJS FRONTEND SERVICES"
      LogoComponent={ReactLogo}
      heroTitleSpan1="Interactive, Ultra-Fast "
      heroTitleSpan2="React Web Applications"
      heroDescription="Engineer modern React 18+ web applications, enterprise design systems, and responsive user interfaces with modular component architecture."
      services={REACT_SERVICES}
      faqs={REACT_FAQS}
    />
  );
}
