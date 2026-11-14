import ServicePageTemplate from '../../../components/services/ServicePageTemplate';
import { fintechConfig } from '../../../data/servicePagesData';

export const metadata = {
  title: 'FinTech & Banking Software Development | Emperor Smart Solutions',
  description: 'Enterprise FinTech software engineering, PCI-DSS compliant payment gateways, core banking integrations, and AI fraud detection systems.',
};

export default function FinTechPage() {
  return <ServicePageTemplate config={fintechConfig} />;
}
