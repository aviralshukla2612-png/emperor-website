import IndustryPageContent from '../../components/services/IndustryPageContent';

export const metadata = {
  title: 'Industries We Serve | Emperor Smart Solutions',
  description: 'Enterprise software solutions across FinTech, Healthcare, Retail & eCommerce, Supply Chain & Logistics, GIS, Real Estate, and Education.',
};

const INDUSTRIES_OVERVIEW_SERVICES = [
  {
    icon: 'ShoppingBag',
    title: 'Retail & eCommerce',
    subtitle: 'Omnichannel & POS Solutions',
    description: 'Connect stores, warehouses, and e-commerce touchpoints into one unified operational ecosystem.'
  },
  {
    icon: 'Landmark',
    title: 'FinTech & Banking',
    subtitle: 'PCI-DSS Compliant Systems',
    description: 'Bank-grade transaction ledgers, tokenized payment gateways, and real-time AI fraud detection engines.'
  },
  {
    icon: 'HeartPulse',
    title: 'Healthcare & HealthTech',
    subtitle: 'HIPAA Compliant Telehealth',
    description: 'HL7 FHIR EHR integrations, WebRTC video consultations, DICOM PACS imaging, and medical AI.'
  },
  {
    icon: 'Truck',
    title: 'Supply Chain & Logistics',
    subtitle: 'TMS & Warehouse Automation',
    description: 'Automated fleet route planning, last-mile delivery mobile apps, and IoT cold-chain telemetry.'
  },
  {
    icon: 'MapPin',
    title: 'GIS & Spatial Solutions',
    subtitle: 'Geospatial Analytics & Mapping',
    description: 'PostGIS spatial databases, vector tile map servers, satellite remote sensing, and real-time GPS tracking.'
  },
  {
    icon: 'Building2',
    title: 'Real Estate & PropTech',
    subtitle: 'MLS Sync & Virtual Tours',
    description: 'Property management portals, RESO Web API MLS integration, 3D floor plans, and digital leases.'
  },
  {
    icon: 'GraduationCap',
    title: 'Education & EdTech',
    subtitle: 'SCORM LMS & Virtual Classrooms',
    description: 'Interactive WebRTC live classrooms, SCORM/LTI compliant LMS platforms, and AI proctoring tools.'
  }
];

const INDUSTRIES_FAQS = [
  {
    question: 'How do you customize software solutions for industry-specific regulations?',
    answer: 'We build with regulatory compliance at the foundation—enforcing HIPAA for Healthcare, PCI-DSS for FinTech, SOC-2 for Enterprise SaaS, and GDPR/CCPA for global data privacy.'
  }
];

export default function IndustriesOverviewPage() {
  return (
    <IndustryPageContent 
      industryKey="fintech"
      industryTitle="Enterprise Industries"
      eyebrowBadge="ENTERPRISE INDUSTRY SOLUTIONS"
      heroSpan1="Industry-Specific "
      heroSpan2="Enterprise Software Solutions"
      heroDescription="We deliver tailored, compliance-ready enterprise software platforms across FinTech, Healthcare, Retail, Supply Chain, GIS, Real Estate, and Education."
      services={INDUSTRIES_OVERVIEW_SERVICES}
      faqs={INDUSTRIES_FAQS}
    />
  );
}
