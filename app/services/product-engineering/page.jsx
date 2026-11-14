import ServicePageTemplate from '../../../components/services/ServicePageTemplate';
import { productEngineeringConfig } from '../../../data/servicePagesData';

export const metadata = {
  title: 'Digital Product Engineering Services | Emperor Smart Solutions',
  description: 'Full-lifecycle digital product engineering, MVP to hyper-scale architecture, continuous feature delivery, and enterprise reliability.',
};

export default function ProductEngineeringPage() {
  return <ServicePageTemplate config={productEngineeringConfig} />;
}
