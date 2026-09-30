import CompanyContent from '../../../components/services/CompanyContent';

export const metadata = {
  title: 'Social Services & CSR Initiatives | Emperor Smart Solutions',
  description: 'Learn about our corporate social responsibility initiatives, community technical education, and green technology commitments.',
};

const SOCIAL_ITEMS = [
  {
    title: 'Tech Education Bootcamps',
    description: 'Free coding workshops and mentoring programs for underrepresented students entering software engineering.'
  },
  {
    title: 'Green Computing & Sustainability',
    description: 'Optimizing cloud server workloads to minimize carbon footprints and support green energy data centers.'
  },
  {
    title: 'Pro-Bono Non-Profit Software',
    description: 'Building custom web tools and donation management systems for registered non-profit charities.'
  }
];

export default function SocialServicesPage() {
  return (
    <CompanyContent 
      pageTitle="Social Services & CSR" 
      eyebrowText="CORPORATE SOCIAL RESPONSIBILITY" 
      heroSpan1="Giving Back to Our " 
      heroSpan2="Global Communities" 
      heroDescription="We leverage technology and engineering education to uplift local communities and promote environmental sustainability." 
      items={SOCIAL_ITEMS} 
    />
  );
}
