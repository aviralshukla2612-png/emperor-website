import CompanyContent from '../../../components/services/CompanyContent';

export const metadata = {
  title: 'Careers at Emperor Smart Solutions | Join Our Engineering Team',
  description: 'Explore tech career opportunities at Emperor Smart Solutions. Work on cutting-edge AI models, web platforms, and cloud infrastructure.',
};

const CAREER_ITEMS = [
  {
    title: 'Senior Full Stack Engineer',
    description: 'Lead Next.js and Node.js enterprise microservices for Fortune 500 tech clients.'
  },
  {
    title: 'AI & Machine Learning Architect',
    description: 'Design RAG vector pipelines, LLM fine-tuning, and PyTorch inference systems.'
  },
  {
    title: 'DevOps & Site Reliability Specialist',
    description: 'Manage AWS/GCP Kubernetes clusters, Terraform infrastructure, and zero-downtime CI/CD.'
  }
];

export default function CareersPage() {
  return (
    <CompanyContent 
      pageTitle="Careers at Emperor" 
      eyebrowText="BUILD THE FUTURE WITH US" 
      heroSpan1="Join Our Global " 
      heroSpan2="Engineering Culture" 
      heroDescription="Work alongside brilliant engineers building software that powers modern commerce, healthcare, and artificial intelligence." 
      items={CAREER_ITEMS} 
    />
  );
}
