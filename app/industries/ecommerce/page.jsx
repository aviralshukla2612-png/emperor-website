import ServicePageTemplate from '../../../components/services/ServicePageTemplate';
import { retailEcommerceConfig } from '../../../data/servicePagesData';

export const metadata = {
  title: 'Custom Retail & eCommerce Software Solutions | Emperor Smart Solutions',
  description: 'Enterprise retail & eCommerce software engineering, high-throughput checkout architectures, cloud POS systems, inventory management, and AI merchandising.',
};

export default function IndustriesEcommercePage() {
  return <ServicePageTemplate config={retailEcommerceConfig} />;
}

