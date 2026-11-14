import ServicePageTemplate from '../../../components/services/ServicePageTemplate';
import { digitalTransformationConfig } from '../../../data/servicePagesData';

export const metadata = {
  title: 'Digital Transformation Services & Legacy Modernization | Emperor Smart Solutions',
  description: 'Enterprise digital modernization, legacy system refactoring, cloud migration, and process automation.',
};

export default function DigitalTransformationPage() {
  return <ServicePageTemplate config={digitalTransformationConfig} />;
}
