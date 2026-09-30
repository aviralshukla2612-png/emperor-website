import CompanyContent from '../../../components/services/CompanyContent';

export const metadata = {
  title: 'Life at Emperor Smart Solutions | Work Culture & Innovation',
  description: 'Discover the work culture, collaborative team spirit, continuous learning, and life at Emperor Smart Solutions.',
};

const LIFE_ITEMS = [
  {
    title: 'Culture of Ownership',
    description: 'We encourage autonomy, deep technical mastery, and creative problem solving.'
  },
  {
    title: 'Work-Life Harmony',
    description: 'Flexible hybrid working hours, wellness programs, and supportive team environments.'
  },
  {
    title: 'Hackathons & AI Labs',
    description: 'Quarterly internal hackathons exploring generative AI, agentic systems, and spatial computing.'
  }
];

export default function LifeAtEmperorPage() {
  return (
    <CompanyContent 
      pageTitle="Life at Emperor" 
      eyebrowText="LIFE AT EMPEROR SMART SOLUTIONS" 
      heroSpan1="Innovation, Collaboration & " 
      heroSpan2="Engineering Growth" 
      heroDescription="Explore our vibrant work culture where curiosity is celebrated and team members build impactful technology together." 
      items={LIFE_ITEMS} 
    />
  );
}
