import ServicePageTemplate from '../../../components/services/ServicePageTemplate';
import { webDevConfig } from '../../../data/servicePagesData';

export const metadata = {
  title: 'Next.js 15 Web Development & Cloud Platforms | Emperor Smart Solutions',
  description: 'Scalable Next.js 15 web applications, headless frontends, progressive web apps, and enterprise portals engineered for perfect Core Web Vitals.',
};

export default function WebDevelopmentPage() {
  return <ServicePageTemplate config={webDevConfig} />;
}
