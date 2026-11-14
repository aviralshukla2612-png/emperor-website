import ServicePageTemplate from '../../../components/services/ServicePageTemplate';
import { realEstateConfig } from '../../../data/servicePagesData';

export const metadata = {
  title: 'PropTech & Real Estate Marketplace Development | Emperor Smart Solutions',
  description: 'MLS/IDX synchronization, interactive polygon map search, 3D virtual tour integrations, and automated property management portals.',
};

export default function RealEstatePage() {
  return <ServicePageTemplate config={realEstateConfig} />;
}
