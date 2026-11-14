import ServicePageTemplate from '../../../components/services/ServicePageTemplate';
import { ragAsAServiceConfig } from '../../../data/servicePagesData';

export const metadata = {
  title: 'RAG As A Service & Enterprise Knowledge AI | Emperor Smart Solutions',
  description: 'Connect pre-trained LLMs with proprietary enterprise data using Retrieval-Augmented Generation (RAG) and Qdrant vector databases for 100% accurate AI responses.',
};

export default function RagAsAServicePage() {
  return <ServicePageTemplate config={ragAsAServiceConfig} />;
}
