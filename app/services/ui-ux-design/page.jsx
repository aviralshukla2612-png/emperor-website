import ServicePageTemplate from '../../../components/services/ServicePageTemplate';
import { uiUxConfig } from '../../../data/servicePagesData';

export const metadata = {
  title: 'UI/UX Design & Enterprise Design Systems | Emperor Smart Solutions',
  description: 'Figma design system engineering, complex SaaS dashboard design, mobile app ergonomics, and accessible user experiences.',
};

export default function UIUXDesignPage() {
  return <ServicePageTemplate config={uiUxConfig} />;
}
