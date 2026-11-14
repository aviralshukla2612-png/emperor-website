import ServicePageTemplate from '../../../components/services/ServicePageTemplate';
import { gisConfig } from '../../../data/servicePagesData';

export const metadata = {
  title: 'GIS Mapping & Spatial Computing Software | Emperor Smart Solutions',
  description: 'Interactive WebGL vector tile mapping, PostGIS spatial intelligence databases, satellite imagery analysis, and offline GPS inspection tools.',
};

export default function GisPage() {
  return <ServicePageTemplate config={gisConfig} />;
}
