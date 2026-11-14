import ServicePageTemplate from '../../../components/services/ServicePageTemplate';
import { retailEcommerceConfig } from '../../../data/servicePagesData';

export const metadata = {
  title: 'Omnichannel Retail & eCommerce Software Engineering | Emperor Smart Solutions',
  description: 'Headless eCommerce platforms, real-time inventory synchronization, flash-sale scaling, and AI product recommendation engines.',
};

export default function RetailPage() {
  return <ServicePageTemplate config={retailEcommerceConfig} />;
}
