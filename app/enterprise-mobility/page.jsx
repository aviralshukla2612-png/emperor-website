import ServicePageTemplate from '../../components/services/ServicePageTemplate';
import { enterpriseMobilityConfig } from '../../data/servicePagesData';

export const metadata = {
  title: 'Enterprise Mobility Solutions | Secure Workforce Apps | Emperor Smart Solutions',
  description: 'Enable a seamless, secure mobile workforce with Emperor Smart Solutions Enterprise Mobility Solutions. High-performance, scalable mobile apps that enhance productivity.',
};

export default function EnterpriseMobilityPage() {
  return <ServicePageTemplate config={enterpriseMobilityConfig} />;
}
