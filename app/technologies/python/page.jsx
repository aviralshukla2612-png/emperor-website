import TechnologyPageContent from '../../../components/services/TechnologyPageContent';
import { PythonLogo } from '../../../components/ui/TechLogos';

export const metadata = {
  title: 'Python Development & AI Solutions | Emperor Smart Solutions',
  description: 'Enterprise Python engineering, FastAPI microservices, Django web applications, machine learning integration, and data pipelines.',
};

const PYTHON_SERVICES = [
  {
    icon: 'Cpu',
    title: 'Custom Python & AI Engineering',
    subtitle: 'Machine Learning & Automation',
    description: 'Build enterprise AI applications, PyTorch/TensorFlow machine learning models, and intelligent automated workflows with Python.'
  },
  {
    icon: 'Server',
    title: 'FastAPI Microservice Endpoints',
    subtitle: 'High-Speed Async APIs',
    description: 'Develop lightweight, high-performance asynchronous REST microservices using FastAPI and Pydantic validation.'
  },
  {
    icon: 'Database',
    title: 'Python Data Engineering & Analytics',
    subtitle: 'ETL Pipelines & Pandas/Polars',
    description: 'Architect distributed data pipelines, web scrapers, data processing automation, and analytics backends.'
  },
  {
    icon: 'ShieldCheck',
    title: 'Enterprise Security & Compliance',
    subtitle: 'Secure Backend Architecture',
    description: 'Harden Python backends against vulnerability vectors with automated static analysis, JWT tokens, and encryption.'
  },
  {
    icon: 'RefreshCw',
    title: 'Legacy Python 2 to 3 Refactoring',
    subtitle: 'Codebase Upgrades & Typing',
    description: 'Refactor monolithic legacy Python code to modern Python 3.12 with strict static type hints and automated testing.'
  },
  {
    icon: 'Zap',
    title: '24/7 Managed Python Support',
    subtitle: 'SLA Monitoring & Maintenance',
    description: 'Continuous server telemetry, Celery task queue monitoring, and guaranteed incident SLAs for critical systems.'
  }
];

const PYTHON_FAQS = [
  {
    question: 'Why is Python the leading choice for AI and Enterprise Web Backends?',
    answer: 'Python provides an unmatched ecosystem for AI/ML (PyTorch, LangChain), combined with fast web frameworks like FastAPI and Django.'
  },
  {
    question: 'How fast is FastAPI compared to Node.js or Go?',
    answer: 'FastAPI is built on Starlette and Pydantic, achieving benchmark speeds on par with NodeJS and Go for asynchronous I/O microservices.'
  }
];

export default function PythonPage() {
  return (
    <TechnologyPageContent 
      techName="Python"
      badgeText="PYTHON DEVELOPMENT & AI SERVICES"
      LogoComponent={PythonLogo}
      heroTitleSpan1="Enterprise Python & "
      heroTitleSpan2="AI-Powered Platforms"
      heroDescription="Engineer scalable Python web backends, FastAPI microservices, data processing pipelines, and enterprise AI solutions."
      services={PYTHON_SERVICES}
      faqs={PYTHON_FAQS}
    />
  );
}
