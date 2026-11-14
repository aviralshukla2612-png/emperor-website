import ServicePageTemplate from '../../../components/services/ServicePageTemplate';
import { onDemandAppConfig } from '../../../data/servicePagesData';

export const metadata = {
  title: 'On-Demand App Development Solutions | Emperor Smart Solutions',
  description: 'Scalable on-demand mobile applications, real-time GPS tracking, automated dispatching, and instant payment gateways.',
};

export default function OnDemandAppPage() {
  return <ServicePageTemplate config={onDemandAppConfig} />;
}
