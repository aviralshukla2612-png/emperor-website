import TechnologyPageContent from '../../../components/services/TechnologyPageContent';
import { NodeJsLogo } from '../../../components/ui/TechLogos';

export const metadata = {
  title: 'Node.js Backend & Microservice Development | Emperor Smart Solutions',
  description: 'Scalable Node.js microservices, asynchronous APIs, real-time WebSocket communication, and distributed cloud backends.',
};

const NODEJS_SERVICES = [
  {
    icon: 'Server',
    title: 'High-Throughput Node.js Microservices',
    subtitle: 'Asynchronous Architecture',
    description: 'Construct event-driven, non-blocking Node.js backends using Express, NestJS, and Fastify for scalable enterprise traffic.'
  },
  {
    icon: 'Zap',
    title: 'Real-Time WebSockets & Streaming',
    subtitle: 'Socket.io & Event Bus',
    description: 'Build real-time messaging, live tracking dashboards, and streaming notification pipelines with WebSocket connections.'
  },
  {
    icon: 'Database',
    title: 'MongoDB & PostgreSQL Integrations',
    subtitle: 'ORM & NoSQL Data Layers',
    description: 'Optimize MongoDB aggregation pipelines, Prisma/TypeORM queries, and Redis distributed caching for ultra-fast response times.'
  },
  {
    icon: 'ShieldCheck',
    title: 'Node.js Security & Authentication',
    subtitle: 'OAuth2, JWT & Rate-Limiting',
    description: 'Implement enterprise OAuth2 login, JWT token management, helmet headers, and DDoS rate-limiting protection.'
  },
  {
    icon: 'Cpu',
    title: 'Serverless Node.js Functions',
    subtitle: 'AWS Lambda & GCP Functions',
    description: 'Architect cost-efficient serverless micro-endpoints that automatically scale to match traffic spikes on AWS and GCP.'
  },
  {
    icon: 'RefreshCw',
    title: 'Legacy Monolith to Node.js Microservices',
    subtitle: 'Decoupled Backend Refactoring',
    description: 'Break down complex legacy server monoliths into independent Node.js containerized microservices.'
  }
];

const NODEJS_FAQS = [
  {
    question: 'Why build enterprise backends with Node.js?',
    answer: 'Node.js features an asynchronous non-blocking event loop capable of handling tens of thousands of concurrent connections with extremely low latency.'
  },
  {
    question: 'Do you build Node.js applications with TypeScript?',
    answer: 'Yes, we use NestJS and TypeScript for strong compile-time type safety, automated OpenAPI/Swagger documentation, and maintainable enterprise code bases.'
  }
];

export default function NodeJsPage() {
  return (
    <TechnologyPageContent 
      techName="Node.js"
      badgeText="NODE.JS BACKEND SERVICES"
      LogoComponent={NodeJsLogo}
      heroTitleSpan1="Scalable, Event-Driven "
      heroTitleSpan2="Node.js Backends & APIs"
      heroDescription="Architect ultra-fast, asynchronous Node.js microservices, real-time WebSocket backends, and serverless cloud systems engineered for scale."
      services={NODEJS_SERVICES}
      faqs={NODEJS_FAQS}
    />
  );
}
