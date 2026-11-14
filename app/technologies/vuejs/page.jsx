import TechnologyPageContent from '../../../components/services/TechnologyPageContent';

export const metadata = {
  title: 'Vue.js & Nuxt Web Application Development | Emperor Smart Solutions',
  description: 'Interactive Vue 3 Composition API web applications, Nuxt 3 SSR portals, Pinia state, and high-performance frontends.',
};

const VUE_SERVICES = [
  {
    icon: 'Code2',
    title: 'Vue 3 & Composition API Apps',
    subtitle: 'Reactive Frontend Interfaces',
    description: 'Engineer responsive web applications using Vue 3 Composition API, Script Setup, and TypeScript.'
  }
];

const VUE_FAQS = [
  {
    question: 'Why choose Vue.js for web frontend development?',
    answer: 'Vue 3 provides a lightweight reactive rendering engine, intuitive template syntax, and elegant state management with Pinia.'
  }
];

export default function VueJsPage() {
  return (
    <TechnologyPageContent 
      techName="Vue"
      badgeText="VUEJS FRONTEND SERVICES"
      LogoComponent="VueLogo"
      bgImage="/images/vuejs_hero.jpg"
      heroTitleSpan1="Reactive, Intuitive "
      heroTitleSpan2="Vue.js Web Applications"
      heroDescription="Develop interactive Vue 3 web applications and Nuxt 3 SSR portals with progressive component architecture and Pinia state."
      services={VUE_SERVICES}
      faqs={VUE_FAQS}
    />
  );
}
