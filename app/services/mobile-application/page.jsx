import ServicePageTemplate from '../../../components/services/ServicePageTemplate';
import { mobileAppConfig } from '../../../data/servicePagesData';

export const metadata = {
  title: 'Mobile Application Development (iOS, Android & Flutter) | Emperor Smart Solutions',
  description: 'Native iOS (Swift), Android (Kotlin), Flutter, and React Native mobile application development with 120Hz smooth UX and biometric security.',
};

export default function MobileApplicationPage() {
  return <ServicePageTemplate config={mobileAppConfig} />;
}
