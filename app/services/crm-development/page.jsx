import ServicePageTemplate from '../../../components/services/ServicePageTemplate';
import { crmDevelopmentConfig } from '../../../data/servicePagesData';

export const metadata = {
  title: 'Custom CRM Development & Salesforce Architecture | Emperor Smart Solutions',
  description: 'Bespoke CRM software systems, Salesforce integrations, Apex automation, and customer pipeline management.',
};

export default function CRMDevelopmentPage() {
  return <ServicePageTemplate config={crmDevelopmentConfig} />;
}
