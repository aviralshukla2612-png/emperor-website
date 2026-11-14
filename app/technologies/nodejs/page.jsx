import TechnologyPageContent from '../../../components/services/TechnologyPageContent';

export const metadata = {
  title: 'Node.js Backend & Microservices | Emperor Smart Solutions',
  description: 'Scalable Node.js async backends, Express & NestJS microservices, WebSockets, and real-time event-driven systems.',
};

const NODEJS_SERVICES = [
  {
    icon: 'Server',
    title: 'High-Throughput Node.js APIs',
    subtitle: 'Express & NestJS Frameworks',
    description: 'Engineer high-throughput REST and GraphQL backend services using Node.js event loops and TypeScript.'
  },
  {
    icon: 'RefreshCw',
    title: 'Real-Time Event Architecture',
    subtitle: 'WebSockets & Socket.io',
    description: 'Build bi-directional streaming applications, real-time dashboards, and collaborative web platforms.'
  }
];

const NODEJS_FAQS = [
  {
    question: 'Why choose Node.js for backend microservices?',
    answer: 'Node.js uses non-blocking I/O event loops to handle thousands of concurrent client connections with low RAM overhead.'
  }
];

export default function NodeJsPage() {
  return (
    <TechnologyPageContent 
      techName="Node.js"
      badgeText="NODE.JS BACKEND SERVICES"
      LogoComponent="NodeJsLogo"
      bgImage="/images/nodejs_hero.jpg"
      heroTitleSpan1="Scalable, Async "
      heroTitleSpan2="Node.js Microservices"
      heroDescription="Develop scalable non-blocking Node.js backends, NestJS microservice architectures, and real-time WebSocket communication systems."
      services={NODEJS_SERVICES}
      faqs={NODEJS_FAQS}
    />
  );
}
