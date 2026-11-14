import TechnologyPageContent from '../../../components/services/TechnologyPageContent';

export const metadata = {
  title: 'Native iOS & Swift App Development | Emperor Smart Solutions',
  description: 'Native Swift iOS applications, SwiftUI design, Combine state streams, and Apple App Store deployment.',
};

const IOS_SERVICES = [
  {
    icon: 'Smartphone',
    title: 'Native Swift Mobile Apps',
    subtitle: 'SwiftUI & Combine Framework',
    description: 'Build native iOS applications using Swift 5.10+, SwiftUI declarative interfaces, and Combine reactive streams.'
  },
  {
    icon: 'ShieldCheck',
    title: 'Apple Ecosystem Integration',
    subtitle: 'CoreData, CloudKit & Keychain',
    description: 'Integrate biometric Face ID / Touch ID authentication, CoreData persistence, and Apple Pay.'
  }
];

const IOS_FAQS = [
  {
    question: 'Why build native iOS applications with Swift?',
    answer: 'Native Swift provides full access to iOS hardware APIs, maximum performance, fluid animations, and tight integration with Apple ecosystem.'
  }
];

export default function IosPage() {
  return (
    <TechnologyPageContent 
      techName="iOS"
      badgeText="NATIVE IOS SERVICES"
      LogoComponent="AppleLogo"
      bgImage="/images/ios_hero.jpg"
      heroTitleSpan1="Native, High-Precision "
      heroTitleSpan2="iOS Applications"
      heroDescription="Engineer native Swift and SwiftUI iOS applications tailored for iPhone, iPad, and Apple Watch with fluid UX and biometric security."
      services={IOS_SERVICES}
      faqs={IOS_FAQS}
    />
  );
}
