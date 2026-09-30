import TechnologyPageContent from '../../../components/services/TechnologyPageContent';
import { NextJsLogo } from '../../../components/ui/TechLogos';

export const metadata = {
  title: 'Next.js Web & App Router Engineering | Emperor Smart Solutions',
  description: 'Enterprise Next.js 14/15 App Router solutions, Server Components, SSR/SSG rendering, and Vercel cloud deployments.',
};

const NEXTJS_SERVICES = [
  {
    icon: 'Zap',
    title: 'Next.js App Router Architecture',
    subtitle: 'Server Components & Streaming',
    description: 'Build enterprise web platforms using Next.js App Router, React Server Components (RSC), and selective hydration.'
  },
  {
    icon: 'Server',
    title: 'Server-Side Rendering (SSR) & Edge API',
    subtitle: 'Ultra-Fast Page Loads',
    description: 'Optimize page load performance with dynamic SSR, Incremental Static Regeneration (ISR), and Edge Middleware.'
  },
  {
    icon: 'Code2',
    title: 'Full-Stack Next.js Applications',
    subtitle: 'Server Actions & Database Access',
    description: 'Develop full-stack web solutions utilizing Next.js Server Actions, Prisma ORM, and PostgreSQL/MongoDB databases.'
  },
  {
    icon: 'Layers',
    title: 'Headless CMS & Commerce Integration',
    subtitle: 'Sanity, Strapi & Shopify',
    description: 'Connect Next.js frontends to headless CMS platforms for lightning-fast digital storefronts and publishing platforms.'
  },
  {
    icon: 'ShieldCheck',
    title: 'NextAuth & Enterprise SSO Security',
    subtitle: 'Secure Identity Management',
    description: 'Implement secure OAuth2, Auth0, Clerk, and NextAuth.js authentication with role-based access control.'
  },
  {
    icon: 'Cpu',
    title: 'Vercel & Multi-Cloud Infrastructure',
    subtitle: 'CI/CD Deployment Pipelines',
    description: 'Set up zero-downtime deployment workflows on Vercel, AWS Amplify, or Docker Kubernetes clusters.'
  }
];

const NEXTJS_FAQS = [
  {
    question: 'Why choose Next.js for enterprise web development?',
    answer: 'Next.js combines React Server Components, automatic code splitting, built-in image optimization, and server-side rendering for top-tier SEO and speed.'
  },
  {
    question: 'What is the advantage of Next.js App Router over Pages Router?',
    answer: 'App Router leverages React Server Components, reducing JavaScript bundle size sent to the client while improving initial page load times and data fetching efficiency.'
  }
];

export default function NextJsPage() {
  return (
    <TechnologyPageContent 
      techName="Next.js"
      badgeText="NEXT.JS FULL-STACK SERVICES"
      LogoComponent={NextJsLogo}
      heroTitleSpan1="High-Performance "
      heroTitleSpan2="Next.js Web Applications"
      heroDescription="Architect modern Next.js App Router platforms, server-rendered web portals, and full-stack solutions optimized for Core Web Vitals."
      services={NEXTJS_SERVICES}
      faqs={NEXTJS_FAQS}
    />
  );
}
