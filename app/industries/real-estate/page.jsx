import IndustryPageContent from '../../../components/services/IndustryPageContent';

export const metadata = {
  title: 'Real Estate & PropTech Software Solutions | Emperor Smart Solutions',
  description: 'Enterprise PropTech software engineering, real estate MLS integrations, property management portals, and 3D virtual tour platforms.',
};

const REAL_ESTATE_SERVICES = [
  {
    icon: 'Building2',
    title: 'Property Management Portals',
    subtitle: 'Tenant & Owner Portals',
    description: 'Construct automated tenant rent collection portals, maintenance ticket dispatching, and lease agreement automation.'
  },
  {
    icon: 'Database',
    title: 'MLS Data Sync & RETS/RESO Web API',
    subtitle: 'Real-Time Listing Aggregation',
    description: 'Integrate RESO Web API and RETS feeds for multi-region MLS property listing synchronization.'
  },
  {
    icon: 'Zap',
    title: '3D Virtual Tours & Interactive Floor Plans',
    subtitle: 'WebGL & Matterport Integration',
    description: 'Embed interactive 3D virtual walkthroughs, floor plan rendering, and augmented reality (AR) staging.'
  },
  {
    icon: 'ShieldCheck',
    title: 'Digital Lease Signing & Escrow Integration',
    subtitle: 'DocuSign & Secure Escrow',
    description: 'Automate digital lease agreement generation, e-signatures via DocuSign/HelloSign API, and escrow payment processing.'
  },
  {
    icon: 'Server',
    title: 'Real Estate CRM & Lead Nurturing',
    subtitle: 'Automated Agent Pipeline',
    description: 'Deploy real estate CRM systems with lead scoring, automated email drip campaigns, and agent commission tracking.'
  },
  {
    icon: 'RefreshCw',
    title: 'AI Property Valuation & Analytics',
    subtitle: 'Automated Valuation Models (AVM)',
    description: 'Utilize machine learning algorithms to estimate property market value based on historical sales and neighborhood data.'
  }
];

const REAL_ESTATE_FAQS = [
  {
    question: 'How do custom PropTech solutions connect with regional MLS platforms?',
    answer: 'We utilize RESO Web API and RETS standard data pipelines, normalizing property photos, price updates, and listing status across multiple MLS regions into a unified database.'
  },
  {
    question: 'Can property management portals handle recurring rent collection?',
    answer: 'Yes, we integrate ACH bank transfers, credit card payments, automatic recurring billing, and accounting ledger sync with QuickBooks or Xero.'
  }
];

export default function RealEstatePage() {
  return (
    <IndustryPageContent 
      industryKey="real-estate"
      industryTitle="Real Estate & PropTech"
      eyebrowBadge="PROPTECH & REAL ESTATE SOLUTIONS"
      heroSpan1="Transformative "
      heroSpan2="Real Estate & PropTech Software"
      heroDescription="Engineer property management platforms, RESO Web API MLS listing integrations, 3D virtual walkthroughs, and automated tenant payment portals."
      services={REAL_ESTATE_SERVICES}
      faqs={REAL_ESTATE_FAQS}
    />
  );
}
