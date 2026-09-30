import TechnologyPageContent from '../../../components/services/TechnologyPageContent';
import { AndroidLogo } from '../../../components/ui/TechLogos';

export const metadata = {
  title: 'Native Android App Development | Emperor Smart Solutions',
  description: 'Native Kotlin Android app development, Jetpack Compose UI, Android Auto, and Google Play Store deployment.',
};

const ANDROID_SERVICES = [
  {
    icon: 'Cpu',
    title: 'Native Kotlin Mobile Development',
    subtitle: 'Jetpack Compose Architecture',
    description: 'Engineer high-performance native Android apps using Kotlin, Coroutines, Flow, and modern Jetpack Compose UI.'
  },
  {
    icon: 'Layers',
    title: 'Modern MVVM & Clean Architecture',
    subtitle: 'Maintainable Mobile Code',
    description: 'Structure testable Android codebases with Room DB, Hilt dependency injection, and Retrofit HTTP client.'
  },
  {
    icon: 'Zap',
    title: 'Hardware & IoT Bluetooth Integration',
    subtitle: 'Sensor & BLE Communication',
    description: 'Connect Android apps to external IoT devices via Bluetooth Low Energy (BLE), NFC, GPS, and custom hardware protocols.'
  },
  {
    icon: 'ShieldCheck',
    title: 'Biometric & Data Security Hardening',
    subtitle: 'KeyStore & Encrypted DB',
    description: 'Protect user data with Android KeyStore system, BiometricPrompt authentication, and SQLCipher encrypted databases.'
  },
  {
    icon: 'RefreshCw',
    title: 'Java to Kotlin Code Modernization',
    subtitle: 'Legacy App Upgrades',
    description: 'Refactor legacy Java Android apps to idiomatic Kotlin with zero loss of features or user sessions.'
  },
  {
    icon: 'Server',
    title: 'Play Store CI/CD & Compliance',
    subtitle: 'Automated Deployment',
    description: 'Manage automated Google Play Store release pipelines, AAB package optimization, and policy compliance audits.'
  }
];

const ANDROID_FAQS = [
  {
    question: 'Why choose Kotlin for native Android development?',
    answer: 'Kotlin is Google official recommended language for Android development, offering null safety, coroutine concurrency, and modern Jetpack libraries.'
  },
  {
    question: 'Do you support tablet and foldable Android screen layouts?',
    answer: 'Yes, we build adaptive, responsive UIs with Jetpack Compose that seamlessly scale across Android phones, foldables, and tablets.'
  }
];

export default function AndroidPage() {
  return (
    <TechnologyPageContent 
      techName="Android"
      badgeText="NATIVE ANDROID SERVICES"
      LogoComponent={AndroidLogo}
      heroTitleSpan1="Native, High-Impact "
      heroTitleSpan2="Android Mobile Solutions"
      heroDescription="Develop native Android applications with Kotlin and Jetpack Compose, delivering fluid user experiences, hardware integration, and store compliance."
      services={ANDROID_SERVICES}
      faqs={ANDROID_FAQS}
    />
  );
}
