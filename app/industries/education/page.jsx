import ServicePageTemplate from '../../../components/services/ServicePageTemplate';
import { educationConfig } from '../../../data/servicePagesData';

export const metadata = {
  title: 'EdTech & E-Learning Software Development | Emperor Smart Solutions',
  description: 'Scalable LMS platforms, virtual classroom WebRTC video, AI adaptive tutors, and gamified student assessment portals.',
};

export default function EducationPage() {
  return <ServicePageTemplate config={educationConfig} />;
}
