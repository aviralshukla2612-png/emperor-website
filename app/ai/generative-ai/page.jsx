import ServicePageTemplate from '../../../components/services/ServicePageTemplate';
import { generativeAiConfig } from '../../../data/servicePagesData';

export const metadata = {
  title: 'Generative AI & LLM Fine-Tuning | Emperor Smart Solutions',
  description: 'Fine-tune domain large language models (Llama 3, Mistral), deploy high-throughput inference servers, and implement enterprise content guardrails.',
};

export default function GenerativeAIPage() {
  return <ServicePageTemplate config={generativeAiConfig} />;
}
