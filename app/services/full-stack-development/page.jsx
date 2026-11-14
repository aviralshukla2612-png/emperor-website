import ServicePageTemplate from '../../../components/services/ServicePageTemplate';
import { fullStackConfig } from '../../../data/servicePagesData';

export const metadata = {
  title: 'Full Stack Web & Cloud Development | Emperor Smart Solutions',
  description: 'Enterprise full stack development, Next.js 15 frontends, high-throughput microservices backends, and cloud-native databases.',
};

export default function FullStackPage() {
  return <ServicePageTemplate config={fullStackConfig} />;
}
