import CompanyContent from '../../components/services/CompanyContent';

export const metadata = {
  title: 'Client Testimonials & Reviews | Emperor Smart Solutions',
  description: 'Read reviews and testimonials from CTOs, product leaders, and enterprise founders who trust Emperor Smart Solutions.',
};

const TESTIMONIAL_ITEMS = [
  {
    title: '"Unmatched Technical Velocity"',
    description: 'Emperor delivered our AI recommendation engine 3 weeks ahead of schedule with immaculate test coverage and documentation. — VP of Engineering, Global Retail Group'
  },
  {
    title: '"Flawless Cloud POS Migration"',
    description: 'Our legacy POS refactoring went completely live across 150 locations with zero downtime or transaction drops. — Chief Technology Officer, FinTech Corp'
  },
  {
    title: '"Exceptional Dedicated Developers"',
    description: 'The React and Node.js developers we hired integrated seamlessly into our daily Scrum sprints like full-time employees. — Product Director, HealthTech Enterprise'
  }
];

export default function TestimonialsPage() {
  return (
    <CompanyContent 
      pageTitle="Client Testimonials" 
      eyebrowText="CLIENT REVIEWS & TESTIMONIALS" 
      heroSpan1="Trusted by CTOs & " 
      heroSpan2="Enterprise Leaders" 
      heroDescription="Read how engineering directors, CTOs, and product leaders evaluate our software quality, communication, and delivery speed." 
      items={TESTIMONIAL_ITEMS} 
    />
  );
}
