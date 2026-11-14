import ServicePageTemplate from '../../../components/services/ServicePageTemplate';
import { businessIntelligenceConfig } from '../../../data/servicePagesData';

export const metadata = {
  title: 'Business Intelligence & Data Analytics Solutions | Emperor Smart Solutions',
  description: 'Real-time BI dashboards, automated executive reporting, PowerBI/Tableau integration, and predictive data telemetry.',
};

export default function BusinessIntelligencePage() {
  return <ServicePageTemplate config={businessIntelligenceConfig} />;
}
