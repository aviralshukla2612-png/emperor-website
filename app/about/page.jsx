import CompanyContent from '../../components/services/CompanyContent';

export const metadata = {
  title: 'About Emperor Smart Solutions | Global Software Engineering Firm',
  description: 'Learn about Emperor Smart Solutions, our vision, leadership, and enterprise engineering capabilities across web, mobile, and artificial intelligence.',
};

const ABOUT_ITEMS = [
  {
    title: 'Our Mission',
    description: 'To empower global enterprises with production-grade web applications, AI models, and cloud infrastructure engineered for longevity.'
  },
  {
    title: 'Global Delivery Excellence',
    description: 'Serving clients across the United States, Europe, and Asia with 24/7 continuous engineering and dedicated support SLAs.'
  },
  {
    title: 'ISO Certified Standards',
    description: 'Certified ISO 27001 Information Security Management and ISO 9001 Quality Management standards.'
  }
];

export default function AboutPage() {
  return (
    <CompanyContent 
      pageTitle="About Emperor" 
      eyebrowText="ABOUT EMPEROR SMART SOLUTIONS" 
      heroSpan1="Engineering Excellence & " 
      heroSpan2="Enterprise Innovation" 
      heroDescription="Emperor Smart Solutions is a global technology consultancy delivering high-performance software systems, AI pipelines, and custom cloud solutions." 
      items={ABOUT_ITEMS} 
    />
  );
}
