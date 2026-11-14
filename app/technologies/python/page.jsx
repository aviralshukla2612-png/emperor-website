import TechnologyPageContent from '../../../components/services/TechnologyPageContent';

export const metadata = {
  title: 'Python & AI Development | Emperor Smart Solutions',
  description: 'Scalable Python backends, FastAPI microservices, data processing pipelines, and AI/ML integrations.',
};

const PYTHON_SERVICES = [
  {
    icon: 'Cpu',
    title: 'FastAPI & Async Microservices',
    subtitle: 'High-Speed Python APIs',
    description: 'Build high-performance asynchronous REST APIs and microservices with FastAPI and Pydantic validation.'
  }
];

const PYTHON_FAQS = [
  {
    question: 'Why select Python for AI and web development?',
    answer: 'Python provides unmatched data science libraries (PyTorch, Pandas, OpenAI) combined with high-speed async web frameworks.'
  }
];

export default function PythonPage() {
  return (
    <TechnologyPageContent 
      techName="Python"
      badgeText="PYTHON & AI SERVICES"
      LogoComponent="PythonLogo"
      bgImage="/images/python_hero.jpg"
      heroTitleSpan1="Scalable Python & "
      heroTitleSpan2="AI Data Pipelines"
      heroDescription="Develop asynchronous FastAPI backends, automated data engineering pipelines, and generative AI model integrations in Python."
      services={PYTHON_SERVICES}
      faqs={PYTHON_FAQS}
    />
  );
}
