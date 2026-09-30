import CompanyContent from '../../components/services/CompanyContent';

export const metadata = {
  title: 'Engineering Blog & Tech Insights | Emperor Smart Solutions',
  description: 'Deep dives, architectural benchmarks, AI tutorials, and software engineering insights from the Emperor Smart Solutions team.',
};

const BLOG_ITEMS = [
  {
    title: 'Building High-Throughput RAG Backends with Neon & Next.js 15',
    description: 'Learn how to construct sub-second vector search pipelines using pgvector and serverless Postgres.'
  },
  {
    title: 'Laravel 11 vs ASP.NET Core 8: Enterprise Performance Benchmarks',
    description: 'A detailed breakdown of execution speed, memory footprint, and scaling patterns across modern frameworks.'
  },
  {
    title: 'Designing Zero-Downtime Microservices with Event-Driven Kafka',
    description: 'Best practices for event streaming, idempotency headers, and circuit breaker fault tolerance.'
  }
];

export default function BlogPage() {
  return (
    <CompanyContent 
      pageTitle="Engineering Blog" 
      eyebrowText="TECH INSIGHTS & BENCHMARKS" 
      heroSpan1="Engineering Insights & " 
      heroSpan2="Technical Architecture" 
      heroDescription="Explore technical articles, framework benchmarks, AI tutorials, and enterprise software design patterns written by our core architects." 
      items={BLOG_ITEMS} 
    />
  );
}
