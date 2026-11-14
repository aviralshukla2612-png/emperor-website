import ServicePageTemplate from '../../../components/services/ServicePageTemplate';
import { agenticAiConfig } from '../../../data/servicePagesData';

export const metadata = {
  title: 'Agentic AI & Autonomous Agent Workflows | Emperor Smart Solutions',
  description: 'Multi-agent AI swarms, LangChain/LlamaIndex task orchestration, autonomous tool calling, and human-in-the-loop verification.',
};

export default function AgenticAIPage() {
  return <ServicePageTemplate config={agenticAiConfig} />;
}
