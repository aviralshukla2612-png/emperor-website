import ServicePageTemplate from '../../../components/services/ServicePageTemplate';
import { vibeCodingConfig } from '../../../data/servicePagesData';

export const metadata = {
  title: 'AI-Native Vibe Coding & Rapid Prototyping | Emperor Smart Solutions',
  description: 'Ship 5x faster with AI coding orchestrators, Cursor workflows, and Claude 3.5 Sonnet backed by senior engineering governance.',
};

export default function VibeCodingPage() {
  return <ServicePageTemplate config={vibeCodingConfig} />;
}
