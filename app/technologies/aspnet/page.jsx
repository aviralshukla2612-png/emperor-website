import TechnologyPageContent from '../../../components/services/TechnologyPageContent';
import { AspNetLogo } from '../../../components/ui/TechLogos';

export const metadata = {
  title: 'ASP.NET Enterprise Development Services | Emperor Smart Solutions',
  description: 'Enterprise C# and ASP.NET Core application engineering, Azure cloud integrations, and robust legacy .NET refactoring.',
};

const ASPNET_SERVICES = [
  {
    icon: 'Server',
    title: 'Enterprise ASP.NET Core Web APIs',
    subtitle: 'High-Throughput Microservices',
    description: 'Build scalable RESTful and gRPC microservice APIs using C# 12 and .NET 8/9 with Entity Framework Core and SQL Server.'
  },
  {
    icon: 'RefreshCw',
    title: '.NET Framework to .NET Core Migration',
    subtitle: 'Legacy Modernization',
    description: 'Refactor legacy ASP.NET Web Forms and MVC 5 applications to cross-platform .NET 8/9 with zero system downtime.'
  },
  {
    icon: 'ShieldCheck',
    title: 'Azure Cloud Architecture & Security',
    subtitle: 'Microsoft Azure Solutions',
    description: 'Deploy containerized .NET solutions on Azure Kubernetes Service (AKS), Azure App Services, and Azure SQL Database with KeyVault security.'
  },
  {
    icon: 'Database',
    title: 'High-Performance SQL Server Integration',
    subtitle: 'Relational Data Engineering',
    description: 'Optimize complex stored procedures, implement Redis distributed caching, and optimize Entity Framework Core query execution.'
  },
  {
    icon: 'Cpu',
    title: 'C# Desktop & Hybrid Cross-Platform',
    subtitle: 'WPF & .NET MAUI Apps',
    description: 'Engineer cross-platform desktop and mobile software for Windows, macOS, iOS, and Android using .NET MAUI.'
  },
  {
    icon: 'Zap',
    title: '24/7 Managed .NET Maintenance',
    subtitle: 'Enterprise SLA & Support',
    description: 'Proactive APM performance monitoring, security vulnerability patching, and guaranteed 24/7 emergency incident resolution.'
  }
];

const ASPNET_FAQS = [
  {
    question: 'Why choose ASP.NET Core for enterprise backend development?',
    answer: 'ASP.NET Core is ranked among the fastest web frameworks in TechEmpower benchmarks, providing high throughput, cross-platform deployment, and native Microsoft Azure integration.'
  },
  {
    question: 'Can you migrate legacy ASP.NET WebForms apps to modern .NET 8?',
    answer: 'Yes, we use incremental migration strategies, upgrading back-end logic to modern C# libraries and replacing legacy UI with Web APIs and modern frontends.'
  }
];

export default function AspNetPage() {
  return (
    <TechnologyPageContent 
      techName="ASP.NET Core"
      badgeText="ASP.NET ENTERPRISE SERVICES"
      LogoComponent={AspNetLogo}
      heroTitleSpan1="Enterprise-Grade "
      heroTitleSpan2="ASP.NET Core & C# Engineering"
      heroDescription="Architect secure, high-throughput .NET 8/9 cloud applications, enterprise Web APIs, and Azure microservice backends built for maximum uptime."
      services={ASPNET_SERVICES}
      faqs={ASPNET_FAQS}
    />
  );
}
