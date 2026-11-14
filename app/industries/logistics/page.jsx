import ServicePageTemplate from '../../../components/services/ServicePageTemplate';
import { logisticsConfig } from '../../../data/servicePagesData';

export const metadata = {
  title: 'Supply Chain & Logistics Software Development | Emperor Smart Solutions',
  description: 'Transportation management systems (TMS), real-time IoT fleet telematics, dynamic route optimization, and digital freight marketplaces.',
};

export default function LogisticsPage() {
  return <ServicePageTemplate config={logisticsConfig} />;
}
