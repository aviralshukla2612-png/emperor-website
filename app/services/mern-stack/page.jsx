import ServicePageTemplate from '../../../components/services/ServicePageTemplate';
import { mernStackConfig } from '../../../data/servicePagesData';

export const metadata = {
  title: 'MERN Stack Development (MongoDB, Express, React, Node) | Emperor Smart Solutions',
  description: 'Full-stack MERN engineering for real-time web applications, REST/GraphQL APIs, and cloud backends.',
};

export default function MernStackPage() {
  return <ServicePageTemplate config={mernStackConfig} />;
}
