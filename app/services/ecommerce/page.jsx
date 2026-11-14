import ServicePageTemplate from '../../../components/services/ServicePageTemplate';
import { retailEcommerceConfig } from '../../../data/servicePagesData';

export const metadata = {
  title: 'Custom eCommerce & Retail Solutions | Emperor Smart Solutions',
  description: 'Emperor Smart Solutions builds custom e-commerce platforms, POS integrations, inventory management, and AI-powered retail software.',
};

export default function SolutionsEcommercePage() {
  return <ServicePageTemplate config={retailEcommerceConfig} />;
}
