import CompanyContent from '../../../components/services/CompanyContent';

export const metadata = {
  title: 'Engineering Upskilling & AI Training | Emperor Smart Solutions',
  description: 'Continuous technical training, AI certification labs, and skill advancement programs at Emperor Smart Solutions.',
};

const UPSKILLING_ITEMS = [
  {
    title: 'AI & Generative LLM Certification Labs',
    description: 'Hands-on training in RAG architectures, agentic AI workflows, and cloud AI infrastructure.'
  },
  {
    title: 'Cloud & Kubernetes Mastery',
    description: 'AWS Certified Solutions Architect and Certified Kubernetes Administrator (CKA) study groups.'
  },
  {
    title: 'Senior Mentorship Programs',
    description: 'Direct 1-on-1 engineering mentorship pairing junior developers with principal software architects.'
  }
];

export default function UpskillingPage() {
  return (
    <CompanyContent 
      pageTitle="Engineer Upskilling" 
      eyebrowText="CONTINUOUS TECHNICAL ADVANCEMENT" 
      heroSpan1="Continuous Learning & " 
      heroSpan2="Technical Upskilling" 
      heroDescription="We invest continuously in our engineers through certified AI training labs, cloud architecture courses, and technical workshops." 
      items={UPSKILLING_ITEMS} 
    />
  );
}
