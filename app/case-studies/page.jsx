import CompanyContent from '../../components/services/CompanyContent';

export const metadata = {
  title: 'Case Studies & Client Success Stories | Emperor Smart Solutions',
  description: 'Read real-world case studies detailing how Emperor Smart Solutions delivered enterprise web apps, AI systems, and cloud migrations.',
};

const CASE_ITEMS = [
  {
    title: 'Omnichannel Retail & Cloud POS Transformation',
    description: 'Scaled a 150-store retail chain with an integrated cloud POS, offline transaction sync, and 99.99% uptime.'
  },
  {
    title: 'AI-Powered FinTech Loan Approval Engine',
    description: 'Reduced loan processing latency from 48 hours to under 3 minutes with automated credit scoring ML models.'
  },
  {
    title: 'HIPAA-Compliant Telehealth & WebRTC Platform',
    description: 'Built a secure video consultation app handling over 50,000 monthly active patient appointments.'
  }
];

export default function CaseStudiesPage() {
  return (
    <CompanyContent 
      pageTitle="Client Case Studies" 
      eyebrowText="REAL-WORLD ENGINEERING IMPACT" 
      heroSpan1="Proven Success & " 
      heroSpan2="Enterprise Case Studies" 
      heroDescription="Discover how our engineering solutions solved complex operational challenges for enterprises across retail, fintech, and healthcare." 
      items={CASE_ITEMS} 
    />
  );
}
