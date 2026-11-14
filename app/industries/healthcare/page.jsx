import ServicePageTemplate from '../../../components/services/ServicePageTemplate';
import { healthcareConfig } from '../../../data/servicePagesData';

export const metadata = {
  title: 'Digital Health & MedTech Software Development | Emperor Smart Solutions',
  description: 'Enterprise digital health platforms, secure telemedicine software, FHIR/HL7 hospital interoperability, and medical AI diagnostic imaging pipelines.',
};

export default function HealthcarePage() {
  return <ServicePageTemplate config={healthcareConfig} />;
}
