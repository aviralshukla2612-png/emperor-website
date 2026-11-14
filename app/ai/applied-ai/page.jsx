import ServicePageTemplate from '../../../components/services/ServicePageTemplate';
import { appliedAiConfig } from '../../../data/servicePagesData';

export const metadata = {
  title: 'Applied AI & Predictive Machine Learning | Emperor Smart Solutions',
  description: 'Enterprise machine learning, predictive time-series forecasting, computer vision, and real-time anomaly detection.',
};

export default function AppliedAIPage() {
  return <ServicePageTemplate config={appliedAiConfig} />;
}
