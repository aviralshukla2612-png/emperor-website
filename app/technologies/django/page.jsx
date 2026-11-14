import TechnologyPageContent from '../../../components/services/TechnologyPageContent';

export const metadata = {
  title: 'Django Python Development | Emperor Smart Solutions',
  description: 'Secure Django web applications, Django REST Framework APIs, AI model integrations, and scalable Python backends.',
};

const DJANGO_SERVICES = [
  {
    icon: 'Server',
    title: 'Django & DRF Web Applications',
    subtitle: 'Batteries-Included Python Framework',
    description: 'Develop secure web portals and RESTful APIs using Django, Django REST Framework (DRF), and PostgreSQL.'
  },
  {
    icon: 'Cpu',
    title: 'AI & Data Model Integration',
    subtitle: 'Python Ecosystem Synergy',
    description: 'Integrate PyTorch, Scikit-learn, and OpenAI LLM pipelines directly into Django application backends.'
  },
  {
    icon: 'ShieldCheck',
    title: 'Django Security Architecture',
    subtitle: 'Built-in CSRF, XSS & Auth',
    description: 'Leverage Django ORM parameterized queries, automated CSRF protection, and robust user authorization.'
  }
];

const DJANGO_FAQS = [
  {
    question: 'Why choose Django for Python web applications?',
    answer: 'Django provides a battle-tested, secure "batteries-included" web framework ideal for rapid development and AI/ML model integration.'
  }
];

export default function DjangoPage() {
  return (
    <TechnologyPageContent 
      techName="Django"
      badgeText="DJANGO PYTHON SERVICES"
      LogoComponent="DjangoLogo"
      bgImage="/images/django_hero.jpg"
      heroTitleSpan1="Secure, AI-Ready "
      heroTitleSpan2="Django Web Systems"
      heroDescription="Build secure, scalable Python backends and REST APIs with Django and Django REST Framework, seamless AI model integration, and robust ORM architecture."
      services={DJANGO_SERVICES}
      faqs={DJANGO_FAQS}
    />
  );
}
