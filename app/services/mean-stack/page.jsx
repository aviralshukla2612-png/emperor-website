import ServicePageTemplate from '../../../components/services/ServicePageTemplate';
import { meanStackConfig } from '../../../data/servicePagesData';

export const metadata = {
  title: 'MEAN Stack Development (MongoDB, Express, Angular, Node) | Emperor Smart Solutions',
  description: 'Enterprise MEAN stack development for complex corporate web portals and high-scale backends.',
};

export default function MeanStackPage() {
  return <ServicePageTemplate config={meanStackConfig} />;
}
