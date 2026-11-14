import ServicePageTemplate from '../../../components/services/ServicePageTemplate';
import { devopsConfig } from '../../../data/servicePagesData';

export const metadata = {
  title: 'DevOps Engineering, Kubernetes & CI/CD Cloud Automation | Emperor Smart Solutions',
  description: 'Automated Terraform infrastructure, containerized Kubernetes orchestration, zero-downtime CI/CD deployment pipelines, and 24/7 site reliability engineering.',
};

export default function DevOpsPage() {
  return <ServicePageTemplate config={devopsConfig} />;
}
