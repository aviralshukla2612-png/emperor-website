import TechnologyPageContent from '../../../components/services/TechnologyPageContent';

export const metadata = {
  title: 'Flutter Cross-Platform Mobile Development | Emperor Smart Solutions',
  description: 'High-performance Flutter iOS & Android mobile apps, Dart backend integration, and custom Impeller UI rendering.',
};

const FLUTTER_SERVICES = [
  {
    icon: 'Layers',
    title: 'Cross-Platform Mobile Apps',
    subtitle: 'Single Codebase iOS & Android',
    description: 'Engineer native-like mobile apps for iOS and Android using Flutter 3+ and Dart.'
  },
  {
    icon: 'Zap',
    title: 'Custom Impeller 120Hz UI',
    subtitle: 'High-Performance Graphics',
    description: 'Design custom reactive UI widgets rendered via Flutter Impeller engine for silky-smooth 120Hz interactions.'
  },
  {
    icon: 'RefreshCw',
    title: 'BLoC & Riverpod State Management',
    subtitle: 'Predictable State Flows',
    description: 'Structure clean mobile architecture using BLoC pattern, Riverpod, and Provider state solutions.'
  }
];

const FLUTTER_FAQS = [
  {
    question: 'Why choose Flutter for mobile application development?',
    answer: 'Flutter enables building iOS and Android apps from a single codebase with high frame rates, rich widget libraries, and hot reload productivity.'
  }
];

export default function FlutterPage() {
  return (
    <TechnologyPageContent 
      techName="Flutter"
      badgeText="FLUTTER MOBILE SERVICES"
      LogoComponent="FlutterLogo"
      bgImage="/images/flutter_hero.jpg"
      heroTitleSpan1="Multi-Platform "
      heroTitleSpan2="Flutter Mobile Apps"
      heroDescription="Deliver pixel-perfect cross-platform iOS and Android mobile applications built with Flutter, Dart, and high-performance graphics engines."
      services={FLUTTER_SERVICES}
      faqs={FLUTTER_FAQS}
    />
  );
}
