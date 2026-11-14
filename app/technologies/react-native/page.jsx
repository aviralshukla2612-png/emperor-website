import TechnologyPageContent from '../../../components/services/TechnologyPageContent';

export const metadata = {
  title: 'React Native Mobile App Development | Emperor Smart Solutions',
  description: 'Cross-platform React Native iOS & Android apps, Expo EAS builds, native bridge modules, and fluid mobile UX.',
};

const REACT_NATIVE_SERVICES = [
  {
    icon: 'Smartphone',
    title: 'Cross-Platform React Native Apps',
    subtitle: 'Native Performance & Shared Logic',
    description: 'Build native iOS and Android mobile apps from a unified React codebase with native TurboModules.'
  }
];

const REACT_NATIVE_FAQS = [
  {
    question: 'Why build mobile apps with React Native?',
    answer: 'React Native allows sharing up to 95% of business logic across iOS and Android while rendering 100% native UI views.'
  }
];

export default function ReactNativePage() {
  return (
    <TechnologyPageContent 
      techName="React Native"
      badgeText="REACT NATIVE MOBILE SERVICES"
      LogoComponent="ReactLogo"
      bgImage="/images/reactnative_hero.jpg"
      heroTitleSpan1="Cross-Platform "
      heroTitleSpan2="React Native Mobile Apps"
      heroDescription="Deliver native iOS and Android mobile applications powered by React Native, Expo EAS, and native module bridges."
      services={REACT_NATIVE_SERVICES}
      faqs={REACT_NATIVE_FAQS}
    />
  );
}
