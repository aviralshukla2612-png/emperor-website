import TechnologyPageContent from '../../../components/services/TechnologyPageContent';

export const metadata = {
  title: 'Next.js React Framework Development | Emperor Smart Solutions',
  description: 'Serverless Next.js App Router applications, Server Components, SSR/SSG rendering, and Vercel edge deployment.',
};

const NEXTJS_SERVICES = [
  {
    icon: 'Zap',
    title: 'Next.js App Router Applications',
    subtitle: 'React Server Components',
    description: 'Build fast web applications using Next.js 14+ App Router, Server Components, and streaming SSR.'
  },
  {
    icon: 'Globe',
    title: 'SEO & Performance Optimization',
    subtitle: 'Global Edge & CDN Deployment',
    description: 'Achieve 100/100 Lighthouse scores with automatic static optimization, image webp conversion, and edge caching.'
  }
];

const NEXTJS_FAQS = [
  {
    question: 'Why choose Next.js for production web applications?',
    answer: 'Next.js combines server-side rendering (SSR), static site generation (SSG), and API routes into a unified React production framework.'
  }
];

export default function NextJsPage() {
  return (
    <TechnologyPageContent 
      techName="Next.js"
      badgeText="NEXT.JS REACT SERVICES"
      LogoComponent="NextJsLogo"
      bgImage="/images/nextjs_hero.jpg"
      heroTitleSpan1="Lightning-Fast "
      heroTitleSpan2="Next.js Applications"
      heroDescription="Engineer production-grade Next.js web portals with App Router architecture, Server Components, streaming SSR, and edge middleware."
      services={NEXTJS_SERVICES}
      faqs={NEXTJS_FAQS}
    />
  );
}
