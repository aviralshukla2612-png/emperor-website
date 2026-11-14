import ServicePageTemplate from '../../../components/services/ServicePageTemplate';
import { nonProfitConfig } from '../../../data/servicePagesData';

export const metadata = {
  title: 'Non-profit Software & Donor Management Solutions | Emperor Smart Solutions',
  description: 'Custom software for non-profits, donor tracking portals, automated fundraising campaigns, and field worker tools.',
};

export default function NonProfitPage() {
  return <ServicePageTemplate config={nonProfitConfig} />;
}
