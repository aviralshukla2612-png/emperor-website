import TechnologyPageContent from '../../../components/services/TechnologyPageContent';
import { AppleLogo } from '../../../components/ui/TechLogos';

export const metadata = {
  title: 'Native iOS & Apple Ecosystem Development | Emperor Smart Solutions',
  description: 'Native Swift iOS mobile app engineering, SwiftUI design systems, iPadOS, watchOS, and App Store deployment.',
};

const IOS_SERVICES = [
  {
    icon: 'Cpu',
    title: 'Native Swift & SwiftUI Development',
    subtitle: 'iOS & iPadOS Apps',
    description: 'Construct native iOS applications using Swift 5.10+, SwiftUI, and Async/Await concurrency.'
  },
  {
    icon: 'Layers',
    title: 'Core Data & SwiftData Persistence',
    subtitle: 'Offline Data Caching',
    description: 'Implement offline-first data persistence with SwiftData, CloudKit sync, and encrypted local storage.'
  },
  {
    icon: 'Zap',
    title: 'CoreML & On-Device Vision AI',
    subtitle: 'Intelligent Mobile Feature',
    description: 'Integrate on-device Machine Learning models via CoreML, Vision framework, and LiDAR spatial scanning.'
  },
  {
    icon: 'ShieldCheck',
    title: 'Apple Keychain & Security Standard',
    subtitle: 'Biometric Face ID Security',
    description: 'Secure enterprise credentials with Apple Keychain Services, Secure Enclave, and Face ID / Touch ID auth.'
  },
  {
    icon: 'RefreshCw',
    title: 'Objective-C to Swift Migration',
    subtitle: 'Legacy Code Modernization',
    description: 'Refactor legacy Objective-C codebases into modern Swift with updated Apple design guidelines.'
  },
  {
    icon: 'Server',
    title: 'App Store Submission & TestFlight CI',
    subtitle: 'Automated Build Delivery',
    description: 'Manage Xcode Cloud and Fastlane deployment pipelines for seamless TestFlight beta testing and App Store approval.'
  }
];

const IOS_FAQS = [
  {
    question: 'Why choose native Swift development for iOS?',
    answer: 'Native Swift delivers uncompromised 120Hz ProMotion UI smoothness, direct access to new iOS APIs, and maximum device battery efficiency.'
  },
  {
    question: 'How do you ensure fast App Store approval?',
    answer: 'We rigorously audit apps against Apple Human Interface Guidelines and App Store Review Guidelines prior to submission.'
  }
];

export default function IosPage() {
  return (
    <TechnologyPageContent 
      techName="iOS"
      badgeText="NATIVE IOS DEVELOPMENT SERVICES"
      LogoComponent={AppleLogo}
      heroTitleSpan1="Fluid, Native "
      heroTitleSpan2="iOS & Apple Ecosystem Apps"
      heroDescription="Develop native iOS applications with Swift and SwiftUI, bringing enterprise performance, Apple Human Interface precision, and App Store success."
      services={IOS_SERVICES}
      faqs={IOS_FAQS}
    />
  );
}
