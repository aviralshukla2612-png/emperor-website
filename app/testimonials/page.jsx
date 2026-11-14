import CompanyContent from '../../components/services/CompanyContent';

export const metadata = {
  title: 'Client Testimonials & Reviews | Emperor Smart Solutions',
  description: 'Read reviews and testimonials from CTOs, product leaders, and enterprise founders who trust Emperor Smart Solutions.',
};

const TESTIMONIAL_ITEMS = [
  {
    author: 'Neisha Rushton',
    role: 'Operations Director',
    company: 'Creative Media Group',
    description: 'Dealing with Emperor Smart Solutions has been a pleasure. They are quick to respond and act on all our requests and have always met any deadlines we have had. Would absolutely recommend their services to anyone.'
  },
  {
    author: 'Ian Jones',
    role: 'Founder & Principal',
    company: 'Studio Jones UK',
    description: 'I have been working with Emperor for nearly six years. My number one go to people for creating and maintaining my own creative projects.'
  },
  {
    author: 'Brett Susan',
    role: 'Managing Director',
    company: 'Apex Digital Solutions',
    description: 'I sincerely thank Emperor and the team for the wonderful application they have developed for me. I will be keeping in touch with them to do more projects in the future.'
  },
  {
    author: 'Marcus Vance',
    role: 'Head of Engineering',
    company: 'Vance Logic Systems',
    description: 'The team at Emperor is very responsive and cooperative. They are always willing to work for last minute changes and deliver every milestone with high precision.'
  },
  {
    author: 'Sarah Jenkins',
    role: 'VP of Product Strategy',
    company: 'OmniSphere Global',
    description: 'Always accommodating to my concerns and needs. Positive and responsive to my ideas. Responsible in getting every task done.'
  },
  {
    author: 'David Miller',
    role: 'Enterprise Solutions Architect',
    company: 'Miller Cloud Dynamics',
    description: 'This project has been a moving target due to client demands. Emperor has been flexible and consistent on their delivery of an excellent solution.'
  },
  {
    author: 'Elena Rostova',
    role: 'VP of Engineering',
    company: 'Global Retail Group',
    description: 'Emperor delivered our AI recommendation engine 3 weeks ahead of schedule with immaculate test coverage and documentation. Truly unmatched technical velocity.'
  },
  {
    author: 'Gregory Hayes',
    role: 'Chief Technology Officer',
    company: 'FinTech Corp',
    description: 'Our legacy POS refactoring went completely live across 150 locations with zero downtime or transaction drops. Emperor\'s engineering rigor is world-class.'
  },
  {
    author: 'Amara Okafor',
    role: 'Product Director',
    company: 'HealthTech Enterprise',
    description: 'The React and Node.js developers we hired integrated seamlessly into our daily Scrum sprints like full-time employees. Exceptional dedicated developers.'
  },
  {
    author: 'Christian Weber',
    role: 'Director of Cloud Infrastructure',
    company: 'Alpine Cloud Networks',
    description: 'From architecture design to production rollout, Emperor\'s technical leadership guided us through complex cloud compliance with absolute transparency and reliability.'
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
      heroBgImage="/images/testibg.png"
      heroImage="/images/testimonial.webp"
      isTransparentGraphic={true}
      items={TESTIMONIAL_ITEMS} 
    />
  );
}
