import CompanyContent from '../../../components/services/CompanyContent';

export const metadata = {
  title: 'Engineering Methodology & Delivery Framework | Emperor Smart Solutions',
  description: 'Our Agile delivery framework, test-driven development (TDD), continuous integration, and transparent sprint reporting.',
};

const METHODOLOGY_ITEMS = [
  {
    title: 'Agile Scrum & Kanban Sprints',
    description: 'Two-week iterative sprint cycles with daily standups, sprint planning, and transparent burndown charts.'
  },
  {
    title: 'Test-Driven Development (TDD)',
    description: 'Writing automated unit, integration, and E2E tests before code deployment to maintain high reliability.'
  },
  {
    title: 'DevOps & Continuous Deployment',
    description: 'Automated CI/CD pipelines ensuring zero-downtime releases and rapid deployment of hotfixes.'
  }
];

export default function MethodologyPage() {
  return (
    <CompanyContent 
      pageTitle="Agile Methodology" 
      eyebrowText="OUR ENGINEERING METHODOLOGY" 
      heroSpan1="Agile Precision & " 
      heroSpan2="Test-Driven Architecture" 
      heroDescription="Our proven software delivery framework combines Agile Scrum velocity with strict test-driven quality controls." 
      items={METHODOLOGY_ITEMS} 
    />
  );
}
