import TechnologyPageContent from '../../../components/services/TechnologyPageContent';
import { FlutterLogo } from '../../../components/ui/TechLogos';

export const metadata = {
  title: 'Flutter Cross-Platform App Development | Emperor Smart Solutions',
  description: 'Multi-platform iOS, Android, Desktop, and Web application development with Flutter 3.x and Dart language.',
};

const FLUTTER_SERVICES = [
  {
    icon: 'Zap',
    title: 'Multi-Platform iOS, Android & Desktop Apps',
    subtitle: 'Single Dart Codebase',
    description: 'Engineer high-fidelity mobile, desktop, and web applications from a single Dart codebase using Flutter 3.22+.'
  },
  {
    icon: 'Layers',
    title: 'Custom Impeller Graphics & UI Animations',
    subtitle: '120 FPS Pixel-Perfect Design',
    description: 'Deliver custom-branded UI controls rendering smoothly at 120 FPS powered by Flutter Impeller engine.'
  },
  {
    icon: 'Cpu',
    title: 'Bloc & Riverpod State Management',
    subtitle: 'Clean Reactive Architecture',
    description: 'Architect maintainable, scalable application state management with flutter_bloc or Riverpod.'
  },
  {
    icon: 'ShieldCheck',
    title: 'Hardware Plugin & C Interop (FFI)',
    subtitle: 'Native Device Integration',
    description: 'Access native iOS/Android hardware APIs via Platform Channels and FFI C-library bindings.'
  },
  {
    icon: 'RefreshCw',
    title: 'Legacy App Migration to Flutter',
    subtitle: 'Cross-Platform Modernization',
    description: 'Consolidate separate native iOS and Android apps into a single Flutter project with shared business logic.'
  },
  {
    icon: 'Server',
    title: 'Continuous Integration & Shorebird Patching',
    subtitle: 'Instant Mobile Deployments',
    description: 'Set up Codemagic CI/CD pipelines and Shorebird code push for instant over-the-air app updates.'
  }
];

const FLUTTER_FAQS = [
  {
    question: 'Why choose Flutter for enterprise multi-platform development?',
    answer: 'Flutter compiles directly to ARM/x86 native machine code, providing pixel-perfect consistency across iOS, Android, web, and desktop targets.'
  },
  {
    question: 'Does Flutter support native platform features like Bluetooth and GPS?',
    answer: 'Yes, Flutter uses Method Channels and FFI to communicate directly with native iOS Swift and Android Kotlin APIs.'
  }
];

export default function FlutterPage() {
  return (
    <TechnologyPageContent 
      techName="Flutter"
      badgeText="FLUTTER MULTI-PLATFORM SERVICES"
      LogoComponent={FlutterLogo}
      heroTitleSpan1="Multi-Platform, Fluid "
      heroTitleSpan2="Flutter Mobile & Desktop Apps"
      heroDescription="Develop pixel-perfect cross-platform applications across iOS, Android, Web, and Desktop powered by Flutter and Dart."
      services={FLUTTER_SERVICES}
      faqs={FLUTTER_FAQS}
    />
  );
}
