import TechnologyPageContent from '../../../components/services/TechnologyPageContent';
import { ReactLogo } from '../../../components/ui/TechLogos';

export const metadata = {
  title: 'React Native Cross-Platform Mobile Apps | Emperor Smart Solutions',
  description: 'Cross-platform iOS and Android mobile app development with React Native, Expo framework, and native C++ bridge integration.',
};

const REACT_NATIVE_SERVICES = [
  {
    icon: 'Layers',
    title: 'Cross-Platform iOS & Android Apps',
    subtitle: 'Single Codebase Mobile Architecture',
    description: 'Develop high-performance cross-platform apps for iOS and Android using React Native and TypeScript.'
  },
  {
    icon: 'Zap',
    title: 'Expo Framework & EAS Cloud Builds',
    subtitle: 'Rapid Development Velocity',
    description: 'Leverage Expo SDK and EAS Build tools for fast iteration, OTA (Over-The-Air) updates, and streamlined deployments.'
  },
  {
    icon: 'Cpu',
    title: 'Native Modules & C++ JSI Bridge',
    subtitle: 'Hardware Integration',
    description: 'Write custom Turbo Modules and C++ JSI bindings for high-speed camera, audio, or bluetooth processing.'
  },
  {
    icon: 'RefreshCw',
    title: 'Reanimated 3 & Fluid UI Motion',
    subtitle: '60 FPS Native Animations',
    description: 'Create fluid gesture-driven UI animations powered by React Native Reanimated and Gesture Handler.'
  },
  {
    icon: 'ShieldCheck',
    title: 'Secure Keychain & Session Management',
    subtitle: 'Enterprise Security Compliance',
    description: 'Implement SecureStore token encryption, SSL pinning, and biometric device lock guards.'
  },
  {
    icon: 'Server',
    title: 'CodePush Over-The-Air (OTA) Updates',
    subtitle: 'Zero-Downtime Bug Fixes',
    description: 'Deploy instant hotfixes and JavaScript updates directly to user devices without waiting for App Store approval.'
  }
];

const REACT_NATIVE_FAQS = [
  {
    question: 'How much cost and time does React Native save?',
    answer: 'React Native allows sharing up to 90% of application logic between iOS and Android, cutting initial development cost and time by 40-50%.'
  },
  {
    question: 'Are React Native apps as fast as native apps?',
    answer: 'With the New Architecture (Fabric renderer & TurboModules JSI), React Native renders native iOS/Android UI components directly at 60-120 FPS.'
  }
];

export default function ReactNativePage() {
  return (
    <TechnologyPageContent 
      techName="React Native"
      badgeText="REACT NATIVE MOBILE SERVICES"
      LogoComponent={ReactLogo}
      heroTitleSpan1="High-Performance "
      heroTitleSpan2="React Native Mobile Applications"
      heroDescription="Build feature-rich cross-platform iOS and Android mobile applications from a unified React codebase with native speed."
      services={REACT_NATIVE_SERVICES}
      faqs={REACT_NATIVE_FAQS}
    />
  );
}
