import ServicePageTemplate from '../../../components/services/ServicePageTemplate';
import { testingQaConfig } from '../../../data/servicePagesData';

export const metadata = {
  title: 'QA Automation & Software Testing Services | Emperor Smart Solutions',
  description: 'Automated end-to-end regression testing, API performance benchmarking, mobile device testing, and zero-defect QA verification.',
};

export default function TestingQAPage() {
  return <ServicePageTemplate config={testingQaConfig} />;
}
