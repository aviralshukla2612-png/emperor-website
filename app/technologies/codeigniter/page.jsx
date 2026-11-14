import TechnologyPageContent from '../../../components/services/TechnologyPageContent';

export const metadata = {
  title: 'CodeIgniter PHP Development | Emperor Smart Solutions',
  description: 'Lightweight CodeIgniter 4 PHP application development, API integration, and legacy CodeIgniter upgrade services.',
};

const CODEIGNITER_SERVICES = [
  {
    icon: 'Code2',
    title: 'CodeIgniter 4 Web Development',
    subtitle: 'Lightweight PHP Framework',
    description: 'Build fast, lightweight web applications and REST APIs with CodeIgniter 4 MVC architecture.'
  },
  {
    icon: 'RefreshCw',
    title: 'CodeIgniter Legacy Upgrade',
    subtitle: 'v2/v3 to CodeIgniter 4',
    description: 'Modernize outdated CodeIgniter 2.x and 3.x installations to PHP 8.2+ compatible CodeIgniter 4.'
  },
  {
    icon: 'Database',
    title: 'Database & Active Record Tuning',
    subtitle: 'MySQL & PostgreSQL Optimization',
    description: 'Optimize CodeIgniter database queries, active record abstractions, and schema migrations.'
  }
];

const CODEIGNITER_FAQS = [
  {
    question: 'Why select CodeIgniter for web projects?',
    answer: 'CodeIgniter features an ultra-small footprint, minimal configuration, fast execution speed, and simple deployment on shared or cloud hosting.'
  }
];

export default function CodeIgniterPage() {
  return (
    <TechnologyPageContent 
      techName="CodeIgniter"
      badgeText="CODEIGNITER PHP SERVICES"
      LogoComponent="CodeIgniterLogo"
      bgImage="/images/codeigniter_hero.jpg"
      heroTitleSpan1="Fast, Lightweight "
      heroTitleSpan2="CodeIgniter Web Apps"
      heroDescription="Develop lightweight PHP applications and REST APIs using CodeIgniter 4 with low server overhead and ultra-fast page execution."
      services={CODEIGNITER_SERVICES}
      faqs={CODEIGNITER_FAQS}
    />
  );
}
