import IndustryPageContent from '../../../components/services/IndustryPageContent';

export const metadata = {
  title: 'Healthcare & HealthTech Software Solutions | Emperor Smart Solutions',
  description: 'HIPAA compliant healthcare software development, EHR/EMR integrations, telemedicine video platforms, and medical AI diagnostics.',
};

const HEALTHCARE_SERVICES = [
  {
    icon: 'HeartPulse',
    title: 'HIPAA-Compliant Telemedicine Apps',
    subtitle: 'Encrypted Video Consultations',
    description: 'Build WebRTC encrypted video consultation portals, online appointment scheduling, and digital prescription workflows.'
  },
  {
    icon: 'ShieldCheck',
    title: 'EHR / EMR Integration & HL7 FHIR APIs',
    subtitle: 'Interoperability & Data Sync',
    description: 'Connect to Epic, Cerner, and Allscripts systems using HL7 FHIR and C-CDA healthcare interoperability standards.'
  },
  {
    icon: 'Database',
    title: 'Medical Imaging & DICOM PACS',
    subtitle: 'Cloud Medical Image Viewers',
    description: 'Construct cloud PACS servers for DICOM medical imaging (X-rays, MRI, CT scans) with zero-footprint web viewers.'
  },
  {
    icon: 'Zap',
    title: 'Remote Patient Monitoring (RPM) & Wearables',
    subtitle: 'IoT Sensor Telemetry',
    description: 'Ingest real-time vital sign telemetry from Apple HealthKit, Google Fit, and Bluetooth medical sensors.'
  },
  {
    icon: 'Cpu',
    title: 'AI Medical Diagnostics & Clinical Decision',
    subtitle: 'Predictive Diagnostic Insights',
    description: 'Deploy AI diagnostic models that assist physicians with image analysis, symptom triaging, and risk prediction.'
  },
  {
    icon: 'Server',
    title: '24/7 Managed Healthcare Telemetry',
    subtitle: 'Zero-Trust HIPAA Cloud Security',
    description: 'Continuous HIPAA compliance audits, BAA agreement coverage, encrypted data storage, and automated backups.'
  }
];

const HEALTHCARE_FAQS = [
  {
    question: 'How do you guarantee HIPAA compliance for healthcare web and mobile apps?',
    answer: 'We enforce end-to-end encryption (TLS 1.3 in transit, AES-256 at rest), Business Associate Agreements (BAA) with AWS/GCP, audit logging, and strict role-based access control.'
  },
  {
    question: 'Can your software interface with major EHR systems like Epic and Cerner?',
    answer: 'Yes, we implement standard HL7 FHIR (Fast Healthcare Interoperability Resources) APIs, enabling secure bi-directional patient data sync.'
  }
];

export default function HealthcarePage() {
  return (
    <IndustryPageContent 
      industryKey="healthcare"
      industryTitle="Healthcare & HealthTech"
      eyebrowBadge="HIPAA COMPLIANT HEALTHTECH SOLUTIONS"
      heroSpan1="HIPAA-Compliant "
      heroSpan2="Healthcare & HealthTech Platforms"
      heroDescription="Develop HIPAA-compliant telemedicine applications, HL7 FHIR EHR integrations, DICOM cloud PACS systems, and AI medical diagnostic tools."
      services={HEALTHCARE_SERVICES}
      faqs={HEALTHCARE_FAQS}
    />
  );
}
