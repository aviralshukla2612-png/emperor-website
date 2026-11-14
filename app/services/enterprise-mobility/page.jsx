import ServicePageTemplate from '../../../components/services/ServicePageTemplate';
import { enterpriseMobilityConfig } from '../../../data/servicePagesData';

export const metadata = {
  title: 'Enterprise Mobility Solutions | Emperor Smart Solutions',
  description: 'Enterprise mobility solutions, MDM, MAM, BYOD policies, and secure workforce app development.',
};

export default function ServicesEnterpriseMobilityPage() {
  return <ServicePageTemplate config={enterpriseMobilityConfig} />;
}
