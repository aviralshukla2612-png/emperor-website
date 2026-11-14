import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { 
  Network, 
  Sparkles, 
  Cpu, 
  Code2, 
  Server, 
  Building2, 
  Users, 
  Globe2, 
  FileCode, 
  ArrowUpRight, 
  ShieldCheck, 
  ChevronRight,
  ExternalLink
} from 'lucide-react';

export const metadata = {
  title: 'Sitemap & Site Directory | Emperor Smart Solutions',
  description: 'Explore the complete index of artificial intelligence services, software engineering capabilities, technology stacks, industries, and company resources at Emperor Smart Solutions.',
  alternates: {
    canonical: 'https://emperorsmartsolutions.com/sitemap/',
  },
};

const SITEMAP_SECTIONS = [
  {
    id: 'ai-solutions',
    title: 'Artificial Intelligence & Cognitive',
    icon: Sparkles,
    badge: 'AI Services',
    description: 'Enterprise RAG knowledge bases, autonomous agents, and model customization.',
    links: [
      { name: 'RAG As A Service & Knowledge AI', href: '/ai/rag-as-a-service', desc: 'Hallucination-free document retrieval & enterprise vector search' },
      { name: 'Agentic AI & Multi-Agent Workflows', href: '/ai/agentic-ai', desc: 'Autonomous task delegation & multi-agent swarms' },
      { name: 'Generative AI & LLM Fine-Tuning', href: '/ai/generative-ai', desc: 'Custom fine-tuned open-source & proprietary foundation models' },
      { name: 'Applied AI & Cognitive Systems', href: '/ai/applied-ai', desc: 'Practical machine learning integrated into daily business ops' },
      { name: 'Vibe Coding & Rapid AI Prototyping', href: '/ai/vibe-coding', desc: 'Next-generation AI-assisted agile software shipping' },
      { name: 'Direct RAG Route', href: '/rag-as-a-service', desc: 'Standalone enterprise retrieval-augmented generation page' },
    ]
  },
  {
    id: 'engineering-services',
    title: 'Software & Cloud Engineering',
    icon: Code2,
    badge: 'Core Services',
    description: 'High-performance web, mobile, infrastructure, and full-stack architecture.',
    links: [
      { name: 'All Services Catalog', href: '/services', desc: 'Overview of all technical engineering capabilities' },
      { name: 'Custom Software Development', href: '/services/software-development', desc: 'Bespoke enterprise platforms & operations automation' },
      { name: 'AI Solutions & Autonomous Agents', href: '/services/ai-solutions', desc: 'End-to-end cognitive architectures & multi-agent systems' },
      { name: 'Cloud Architecture & Engineering', href: '/services/cloud-engineering', desc: 'Serverless, container orchestration & hybrid cloud' },
      { name: 'Cybersecurity & Compliance', href: '/services/cybersecurity', desc: 'Penetration testing, zero-trust & regulatory compliance' },
      { name: 'Enterprise Data Solutions', href: '/services/data-solutions', desc: 'Data lakes, Kafka pipelines & predictive analytics' },
      { name: 'Technology Consulting', href: '/services/consulting', desc: 'Fractional CTO, architecture reviews & tech roadmaps' },
      { name: 'Mobile Application Development', href: '/services/mobile-application', desc: 'Native & cross-platform apps for iOS & Android' },
      { name: 'Full-Stack Web Development', href: '/services/full-stack-development', desc: 'Next.js, React, Node.js modern SaaS engineering' },
      { name: 'Enterprise Mobility & BYOD', href: '/services/enterprise-mobility', desc: 'Secure mobile workflows, SSO & device management' },
      { name: 'Cloud & DevOps Infrastructure', href: '/services/devops', desc: 'AWS, Azure, GCP, Kubernetes & zero-downtime CI/CD' },
      { name: 'Enterprise Infrastructure', href: '/services/infrastructure', desc: 'High-availability server clusters & CDN optimization' },
      { name: 'Product Engineering', href: '/services/product-engineering', desc: 'From initial MVP concept to high-scale production systems' },
      { name: 'Testing & QA Automation', href: '/services/testing-qa-services', desc: 'End-to-end automated testing, unit tests & load analysis' },
      { name: 'UI / UX Design & Prototyping', href: '/services/ui-ux-design', desc: 'Modern user experience architecture & design systems' },
      { name: 'IoT Application Development', href: '/services/iot-app-development', desc: 'Connected hardware, sensor telemetry & edge apps' },
      { name: 'MERN Stack Engineering', href: '/services/mern-stack', desc: 'MongoDB, Express, React, Node.js development' },
      { name: 'MEAN Stack Engineering', href: '/services/mean-stack', desc: 'MongoDB, Express, Angular, Node.js development' },
      { name: 'Digital Transformation', href: '/services/digital-transformation', desc: 'Modernizing legacy architectures and operational stacks' },
      { name: 'Laravel Enterprise Development', href: '/laravel-development', desc: 'High-performance Laravel web and API solutions' },
    ]
  },
  {
    id: 'solutions',
    title: 'Enterprise Business Solutions',
    icon: Server,
    badge: 'Solutions',
    description: 'Pre-engineered platforms and specialized business systems.',
    links: [
      { name: 'Business Intelligence & Dashboards', href: '/services/business-intelligence', desc: 'Executive reporting, Tableau & PowerBI integrations' },
      { name: 'CRM Development Services', href: '/services/crm-development', desc: 'Tailored Salesforce and custom CRM pipelines' },
      { name: 'On-Demand App Development', href: '/services/on-demand-app', desc: 'Uber-for-X style dispatch and booking platforms' },
      { name: 'eCommerce & Retail Platforms', href: '/services/ecommerce', desc: 'Multi-store POS, inventory sync & checkout engines' },
      { name: 'Video Streaming & WebRTC', href: '/services/video-streaming', desc: 'Low-latency live video, conferencing & OTT apps' },
      { name: 'Non-Profit Management Systems', href: '/services/non-profit', desc: 'Donor CRM, donation portals & volunteer tracking' },
    ]
  },
  {
    id: 'technologies',
    title: 'Technologies & Frameworks',
    icon: Cpu,
    badge: 'Tech Stack',
    description: 'Our primary languages, runtimes, and engineering frameworks.',
    links: [
      { name: 'All Technologies Master Index', href: '/technologies', desc: 'Comprehensive list of languages and tech frameworks' },
      { name: 'Next.js Development', href: '/technologies/nextjs', desc: 'Server-side rendered React applications & SaaS' },
      { name: 'ReactJS Development', href: '/technologies/reactjs', desc: 'Modern reactive frontend architectures' },
      { name: 'Node.js Engineering', href: '/technologies/nodejs', desc: 'High-throughput asynchronous backend APIs' },
      { name: 'Python & AI Engineering', href: '/technologies/python', desc: 'Data pipelines, LLM scripts & machine learning' },
      { name: 'Django Framework', href: '/technologies/django', desc: 'Secure, scalable Python web systems' },
      { name: 'Flutter App Development', href: '/technologies/flutter', desc: 'Multi-platform fluid 120Hz mobile apps' },
      { name: 'React Native Development', href: '/technologies/react-native', desc: 'Cross-platform native iOS & Android runtimes' },
      { name: 'iOS Swift Development', href: '/technologies/ios', desc: 'Native Apple iOS applications with Apple UX' },
      { name: 'Android Kotlin Development', href: '/technologies/android', desc: 'High-performance Android smartphone apps' },
      { name: 'Laravel Framework', href: '/technologies/laravel', desc: 'Elegant PHP enterprise architectures' },
      { name: 'ASP.NET Core', href: '/technologies/aspnet', desc: 'Microsoft enterprise cloud and C# backends' },
      { name: 'Vue.js Development', href: '/technologies/vuejs', desc: 'Progressive JavaScript user interfaces' },
      { name: 'Angular Framework', href: '/technologies/angular', desc: 'Enterprise-scale TypeScript frontend systems' },
      { name: 'PHP Development', href: '/technologies/php', desc: 'Web applications and backend scripting' },
      { name: 'CodeIgniter Framework', href: '/technologies/codeigniter', desc: 'Lightweight PHP web platform development' },
    ]
  },
  {
    id: 'industries',
    title: 'Sectors & Industry Domains',
    icon: Building2,
    badge: 'Industry Verticals',
    description: 'Tailored technology and domain-specific enterprise implementations.',
    links: [
      { name: 'All Industry Domains', href: '/industries', desc: 'Domain-specific software engineering solutions' },
      { name: 'FinTech & Digital Banking', href: '/industries/fintech', desc: 'Algorithmic trading, loan scoring & digital wallets' },
      { name: 'Retail & eCommerce', href: '/industries/retail', desc: 'Omnichannel POS, inventory sync & retail portals' },
      { name: 'Healthcare & Digital Health', href: '/industries/healthcare', desc: 'Secure telemedicine, hospital EHR & clinical patient apps' },
      { name: 'Logistics & Supply Chain', href: '/industries/logistics', desc: 'Fleet telemetry, route optimization & WMS systems' },
      { name: 'Real Estate & PropTech', href: '/industries/real-estate', desc: 'Property management portals & MLS integrations' },
      { name: 'Education & EdTech', href: '/industries/education', desc: 'LMS platforms, virtual classrooms & proctoring' },
      { name: 'GIS & Location Analytics', href: '/industries/gis', desc: 'Geospatial mapping, spatial queries & interactive maps' },
      { name: 'Human Resources (HR Tech)', href: '/industries/hr', desc: 'Autonomous recruitment agents & employee portals' },
      { name: 'Procurement & B2B', href: '/industries/procurement', desc: 'Supplier portals, RFQ management & purchase orders' },
      { name: 'Non-Profit Organizations', href: '/industries/non-profit', desc: 'Fundraising portals & donor relationship tools' },
    ]
  },
  {
    id: 'hire-developers',
    title: 'Hire Dedicated Developers',
    icon: Users,
    badge: 'Dedicated Talent',
    description: 'Scale your team with pre-vetted senior engineers and dedicated pods.',
    links: [
      { name: 'Hire Developers Overview', href: '/hire', desc: 'Dedicated pods, hourly T&M & sprint milestone models' },
      { name: 'Hire AI Developers', href: '/hire/ai-developers', desc: 'Generative AI, LangChain & ML model developers' },
      { name: 'Hire Cursor AI Developers', href: '/hire/cursor-ai-developers', desc: 'Modern AI-orchestrated rapid developers' },
      { name: 'Hire Lovable Developers', href: '/hire/lovable-developers', desc: 'Rapid prototyping and rapid release engineers' },
      { name: 'Hire Claude Code Developers', href: '/hire/claude-code-developers', desc: 'Anthropic Claude AI-assisted engineers' },
      { name: 'Hire Gemini AI Developers', href: '/hire/gemini-ai-developers', desc: 'Google Gemini integration specialists' },
      { name: 'Hire Vibe Coding Developers', href: '/hire/vibe-coding-developers', desc: 'High-velocity AI-augmented coders' },
      { name: 'Hire Next.js Developers', href: '/hire/nextjs-developers', desc: 'Senior full-stack React and Next.js engineers' },
      { name: 'Hire ReactJS Developers', href: '/hire/reactjs-developers', desc: 'Senior reactive UI and frontend engineers' },
      { name: 'Hire Vue.js Developers', href: '/hire/vuejs-developers', desc: 'Modern Vue 3 and Nuxt.js developers' },
      { name: 'Hire Angular Developers', href: '/hire/angular-developers', desc: 'Enterprise TypeScript Angular engineers' },
      { name: 'Hire MEAN Stack Developers', href: '/hire/mean-stack-developers', desc: 'MongoDB, Express, Angular & Node.js engineers' },
      { name: 'Hire Python Developers', href: '/hire/python-developers', desc: 'Data pipelines, FastAPI & machine learning engineers' },
      { name: 'Hire Django Developers', href: '/hire/django-developers', desc: 'Secure, scalable Django web specialists' },
      { name: 'Hire Node.js Developers', href: '/hire/nodejs-developers', desc: 'Scalable backend API & microservice engineers' },
      { name: 'Hire Laravel Developers', href: '/hire/laravel-developers', desc: 'Enterprise PHP and Laravel specialists' },
      { name: 'Hire .NET Developers', href: '/hire/dotnet-developers', desc: 'C# and ASP.NET Core enterprise architects' },
      { name: 'Hire AWS Certified Developers', href: '/hire/aws-developers', desc: 'Certified cloud architects and DevOps pros' },
      { name: 'Hire iOS Developers', href: '/hire/ios-developers', desc: 'Native Swift and Apple ecosystem specialists' },
      { name: 'Hire Android Developers', href: '/hire/android-developers', desc: 'Native Kotlin and Android OS engineers' },
      { name: 'Hire React Native Developers', href: '/hire/react-native-developers', desc: 'iOS and Android React Native specialists' },
      { name: 'Hire Flutter Mobile Developers', href: '/hire/flutter-developers', desc: 'Cross-platform mobile app developers' },
    ]
  },
  {
    id: 'company-resources',
    title: 'Company, Resources & Governance',
    icon: Globe2,
    badge: 'Company',
    description: 'Corporate leadership, methodology, stories, and legal disclosures.',
    links: [
      { name: 'About Emperor Smart Solutions', href: '/about', desc: 'Our mission, leadership, and engineering philosophy' },
      { name: 'Contact Us & Global Offices', href: '/contact', desc: 'Get in touch, request a quote, or schedule a meeting' },
      { name: 'Client Portfolio', href: '/portfolio', desc: 'Live client projects, showcases, and enterprise delivery proof' },
      { name: 'Case Studies', href: '/case-studies', desc: 'Deep dives into engineering challenges and client ROI' },
      { name: 'Client Testimonials', href: '/testimonials', desc: 'Feedback from enterprise founders and technology leaders' },
      { name: 'Blog & Engineering Insights', href: '/blog', desc: 'Thought leadership on AI, cloud, and engineering' },
      { name: 'Careers & Open Positions', href: '/careers', desc: 'Join our global software engineering team' },
      { name: 'Life at Emperor', href: '/about/life-at-emperor', desc: 'Company culture, values, and community' },
      { name: 'Engineering Methodology', href: '/about/methodology', desc: 'Agile Scrum, Kanban, and test-driven architecture' },
      { name: 'Upskilling & Learning Culture', href: '/about/upskilling', desc: 'Continuous technology training and certifications' },
      { name: 'Social Responsibility', href: '/about/social-services', desc: 'Community initiatives and education support' },
      { name: 'Privacy Policy', href: '/privacy-policy', desc: 'How we collect, use, and protect your data' },
      { name: 'Terms & Conditions', href: '/terms', desc: 'Master terms and conditions of site and services' },
      { name: 'Security Governance', href: '/security', desc: 'ISO 27001 info security, encryption & compliance' },
    ]
  }
];

export default function SitemapPage() {
  const totalLinks = SITEMAP_SECTIONS.reduce((acc, sec) => acc + sec.links.length, 0);

  return (
    <main className="min-h-screen bg-[#fcfdfe] text-slate-900 selection:bg-slate-900 selection:text-white">
      <Navbar />

      {/* Hero Banner */}
      <section className="relative pt-32 pb-16 sm:pt-40 sm:pb-20 px-4 sm:px-6 lg:px-10 bg-[#090d16] text-white text-center overflow-hidden">
        {/* Subtle Ambient Glow */}
        <div className="absolute inset-0 pointer-events-none select-none" aria-hidden="true">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[350px] bg-gradient-to-b from-white/10 via-slate-400/5 to-transparent blur-3xl" />
          <div 
            className="absolute inset-0 opacity-[0.03]" 
            style={{ 
              backgroundImage: `radial-gradient(rgba(255, 255, 255, 0.8) 1px, transparent 1px)`, 
              backgroundSize: '24px 24px' 
            }} 
          />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/20 text-white text-xs font-bold tracking-wider uppercase mb-5 backdrop-blur-md">
            <Network className="w-3.5 h-3.5 text-emerald-400" />
            <span>WEBSITE DIRECTORY & CRAWLER INDEX</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-tight">
            <span>Sitemap &amp; </span>
            <span className="bg-gradient-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-transparent">
              Site Index
            </span>
          </h1>

          <p className="mt-4 text-sm sm:text-base text-slate-300 max-w-2xl mx-auto font-normal leading-relaxed">
            A comprehensive, structured index of all {totalLinks}+ pages, AI capabilities, engineering services, technologies, industry solutions, and company resources at Emperor Smart Solutions.
          </p>

          {/* Quick Actions Bar */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <a
              href="/sitemap.xml"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-xs font-bold text-white transition-all duration-200 backdrop-blur-sm"
            >
              <FileCode className="w-4 h-4 text-emerald-400" />
              <span>View XML Sitemap (sitemap.xml)</span>
              <ExternalLink className="w-3 h-3 text-slate-400" />
            </a>

            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-xs font-bold text-emerald-300">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>{totalLinks} Verified Indexed Pages</span>
            </div>
          </div>
        </div>
      </section>

      {/* Main Sitemap Content Grid */}
      <section className="py-14 sm:py-20 px-4 sm:px-6 lg:px-10 max-w-7xl mx-auto">
        <div className="space-y-12">
          {SITEMAP_SECTIONS.map((section) => {
            const SectionIcon = section.icon;

            return (
              <div 
                key={section.id} 
                id={section.id}
                className="bg-white rounded-3xl border border-slate-200/90 shadow-xl shadow-slate-100/70 p-6 sm:p-10 transition-all duration-300"
              >
                {/* Section Header */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-6 border-b border-slate-100 mb-6">
                  <div className="flex items-center gap-3.5">
                    <div className="w-10 h-10 rounded-2xl bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-900 shrink-0">
                      <SectionIcon className="w-5 h-5 text-slate-800" />
                    </div>
                    <div>
                      <h2 className="text-xl sm:text-2xl font-extrabold text-slate-950 tracking-tight">
                        {section.title}
                      </h2>
                      <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
                        {section.description}
                      </p>
                    </div>
                  </div>

                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 border border-slate-200 text-slate-700 text-xs font-bold self-start sm:self-auto">
                    <span>{section.links.length} Pages</span>
                  </div>
                </div>

                {/* Links Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
                  {section.links.map((link) => (
                    <Link
                      key={link.href + link.name}
                      href={link.href}
                      className="group p-4 rounded-2xl bg-slate-50/70 hover:bg-slate-100/90 border border-slate-200/80 hover:border-slate-300 transition-all duration-200 flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-1.5">
                          <span className="font-extrabold text-xs sm:text-sm text-slate-900 group-hover:text-black transition-colors">
                            {link.name}
                          </span>
                          <ArrowUpRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-slate-950 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform shrink-0" />
                        </div>
                        {link.desc && (
                          <p className="text-[11.5px] text-slate-500 line-clamp-2 leading-relaxed">
                            {link.desc}
                          </p>
                        )}
                      </div>

                      <div className="mt-3 pt-2 border-t border-slate-200/60 flex items-center justify-between text-[10.5px] font-mono text-slate-400 group-hover:text-slate-600">
                        <span className="truncate">{link.href}</span>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Crawling & Contact Callout */}
        <div className="mt-14 p-8 rounded-3xl bg-slate-900 text-white border border-slate-800 flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
          <div>
            <h3 className="text-xl font-bold text-white mb-1.5">
              Looking for something specific or custom?
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 max-w-xl">
              Can’t find the page or solution you’re looking for? Reach out directly to our engineering specialists at Ahmedabad headquarters.
            </p>
          </div>
          <div className="flex items-center gap-3 shrink-0">
            <Link
              href="/contact"
              className="px-5 py-2.5 rounded-full bg-white text-slate-950 text-xs sm:text-sm font-bold hover:bg-slate-100 transition-all shadow-md"
            >
              Contact Our Team
            </Link>
            <a
              href="/sitemap.xml"
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 rounded-full bg-slate-800 hover:bg-slate-700 text-white border border-slate-700 text-xs sm:text-sm font-bold transition-all"
            >
              Raw XML
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
