import TechnologyPageContent from '../../../components/services/TechnologyPageContent';
import { VueLogo } from '../../../components/ui/TechLogos';

export const metadata = {
  title: 'Vue.js Web Application Development | Emperor Smart Solutions',
  description: 'Custom Vue.js 3 web applications, Composition API architecture, Pinia state management, and Nuxt.js SSR applications.',
};

const VUE_SERVICES = [
  {
    icon: 'Code2',
    title: 'Custom Vue 3 Web Apps',
    subtitle: 'Composition API Engineering',
    description: 'Build reactive single-page applications with Vue 3 Composition API, Script Setup, and TypeScript.'
  },
  {
    icon: 'Layers',
    title: 'Pinia & Vuex State Management',
    subtitle: 'Predictable Data Flow',
    description: 'Structure modular Pinia stores for global application state, caching API responses, and user session management.'
  },
  {
    icon: 'Zap',
    title: 'Nuxt.js SSR & Static Generation',
    subtitle: 'SEO & Performance Speed',
    description: 'Leverage Nuxt.js 3 for Server-Side Rendering (SSR) and Static Site Generation (SSG) with lightning-fast load times.'
  },
  {
    icon: 'RefreshCw',
    title: 'Vue 2 to Vue 3 Migration',
    subtitle: 'Framework Upgrades',
    description: 'Migrate legacy Vue 2 projects to Vue 3 with Vite build tools, updated Pinia stores, and enhanced TypeScript support.'
  },
  {
    icon: 'ShieldCheck',
    title: 'Enterprise UI Component Libraries',
    subtitle: 'Tailwind & Vuetify Design',
    description: 'Construct custom, reusable component libraries styled with Tailwind CSS, PrimeVue, or Vuetify.'
  },
  {
    icon: 'Cpu',
    title: 'PWA & Hybrid Mobile Apps',
    subtitle: 'Progressive Web Apps',
    description: 'Turn Vue web applications into offline-first Progressive Web Apps (PWAs) with service worker caching.'
  }
];

const VUE_FAQS = [
  {
    question: 'What are the main advantages of Vue 3 Composition API?',
    answer: 'Vue 3 Composition API provides superior TypeScript integration, better code organization by feature, smaller bundle sizes, and optimal reactivity.'
  },
  {
    question: 'How do you migrate Vue 2 projects to Vue 3 without rewrite?',
    answer: 'We utilize Vue 3 Migration Build tools, refactoring Options API code to Composition API modularly while testing all components.'
  }
];

export default function VueJsPage() {
  return (
    <TechnologyPageContent 
      techName="Vue.js"
      badgeText="VUE.JS FRONTEND SERVICES"
      LogoComponent={VueLogo}
      heroTitleSpan1="Reactive, Sleek "
      heroTitleSpan2="Vue.js Web Applications"
      heroDescription="Develop reactive Vue 3 web portals, enterprise Nuxt.js SSR apps, and custom component libraries engineered for speed and developer agility."
      services={VUE_SERVICES}
      faqs={VUE_FAQS}
    />
  );
}
