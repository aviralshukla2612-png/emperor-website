import TechnologyPageContent from '../../../components/services/TechnologyPageContent';

export const metadata = {
  title: 'ASP.NET Core Application Development | Emperor Smart Solutions',
  description: 'Enterprise ASP.NET Core web APIs, C# microservices, Azure integration, and high-concurrency enterprise backend solutions.',
};

const ASPNET_SERVICES = [
  {
    icon: 'Server',
    title: 'ASP.NET Core Web APIs',
    subtitle: 'High-Performance REST & gRPC',
    description: 'Build low-latency backend APIs and microservices using C# 12, ASP.NET Core 8+, and Entity Framework Core.'
  },
  {
    icon: 'Database',
    title: 'SQL Server & EF Core Optimization',
    subtitle: 'Enterprise Data Architecture',
    description: 'Design optimized SQL Server database schemas, LINQ queries, indexed views, and high-volume data pipelines.'
  },
  {
    icon: 'Zap',
    title: 'Azure Cloud Integration',
    subtitle: 'App Services & Azure Functions',
    description: 'Deploy cloud-native .NET applications on Azure App Service, Event Grid, Service Bus, and Azure SQL.'
  },
  {
    icon: 'ShieldCheck',
    title: 'ASP.NET Identity & Security',
    subtitle: 'OAuth2 & Role-Based Access',
    description: 'Enforce enterprise authentication using IdentityServer, OAuth2/OIDC, JWT tokens, and fine-grained claim controls.'
  },
  {
    icon: 'RefreshCw',
    title: 'Legacy .NET Framework Modernization',
    subtitle: 'Migration to .NET 8+',
    description: 'Refactor legacy .NET Framework (v4.x) web applications into modern, cross-platform ASP.NET Core runtimes.'
  },
  {
    icon: 'Cpu',
    title: 'Blazor Full-Stack Applications',
    subtitle: 'Interactive C# Web Interfaces',
    description: 'Develop full-stack web applications using Blazor WebAssembly and Blazor Server without JavaScript overhead.'
  }
];

const ASPNET_FAQS = [
  {
    question: 'Why choose ASP.NET Core for enterprise backends?',
    answer: 'ASP.NET Core offers top-tier execution performance, cross-platform deployment on Linux/Docker, tight Azure integration, and robust C# type safety.'
  },
  {
    question: 'Can you migrate legacy ASP.NET Web Forms to ASP.NET Core?',
    answer: 'Yes, we specialize in modernizing legacy .NET Framework 4.x Web Forms and MVC apps to cross-platform .NET 8+ microservices.'
  }
];

export default function AspNetPage() {
  return (
    <TechnologyPageContent 
      techName="ASP.NET"
      badgeText="ASP.NET CORE ENTERPRISE SERVICES"
      LogoComponent="AspNetLogo"
      bgImage="/images/aspnet_hero.jpg"
      heroTitleSpan1="Resilient, High-Speed "
      heroTitleSpan2="ASP.NET Core Systems"
      heroDescription="Architect cross-platform .NET 8+ microservices, Azure cloud solutions, and enterprise backend APIs with C# and Entity Framework Core."
      services={ASPNET_SERVICES}
      faqs={ASPNET_FAQS}
    />
  );
}
