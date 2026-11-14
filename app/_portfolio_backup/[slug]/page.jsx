import React from 'react';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import Navbar from '../../../components/Navbar';
import Footer from '../../../components/Footer';
import ContactSection from '../../../components/ContactSection';
import { ArrowLeft, ExternalLink, Sparkles, CheckCircle2, ShieldCheck, Layers, Cpu } from 'lucide-react';

export const dynamicParams = false;

export async function generateStaticParams() {
  return Object.keys(FALLBACK_PROJECTS).map((slug) => ({
    slug,
  }));
}

const FALLBACK_PROJECTS = {
  'ai-powered-healthcare-diagnostic-platform': {
    slug: 'ai-powered-healthcare-diagnostic-platform',
    title: 'AI-Powered Clinical Diagnostic Assistant',
    shortDescription: 'High-throughput computer vision and HIPAA-compliant patient management system for diagnostic imaging centers.',
    overview: 'Emperor engineered an AI-assisted diagnostic platform processing radiological scans with low latency, automated pathology anomaly highlights, and seamless HL7/FHIR integration.\n\nThe system incorporates hybrid edge-cloud inference pipelines, enabling medical radiologists to reduce preliminary evaluation turnaround by 65% while sustaining strict diagnostic precision benchmarks.',
    clientName: 'MediScan Global Health',
    industry: 'Healthcare & Life Sciences',
    services: ['Custom Software Engineering', 'AI Solutions', 'Cloud Infrastructure & DevOps'],
    technologies: ['Python', 'PyTorch', 'FastAPI', 'Next.js', 'PostgreSQL', 'AWS HealthLake'],
    coverImage: '/images/solutions/healthcare_solution.jpg',
    projectUrl: 'https://emperorsmartsolutions.com/healthcare/',
  },
  'fintech-real-time-fraud-prevention-ledger': {
    slug: 'fintech-real-time-fraud-prevention-ledger',
    title: 'Next-Gen Core Banking & Fraud Prevention Ledger',
    shortDescription: 'Distributed multi-currency clearing system processing 25,000+ transactions per second with sub-50ms latency.',
    overview: 'Engineered an immutable transaction ledger featuring real-time AI anomaly detection, automated regulatory compliance checks, and bank-grade cryptographic security.',
    clientName: 'Apex Global Financial Services',
    industry: 'FinTech & Banking',
    services: ['Custom Software Engineering', 'Enterprise Mobility', 'Cloud Infrastructure & DevOps'],
    technologies: ['Node.js', 'NestJS', 'PostgreSQL', 'Kafka', 'Redis', 'Docker'],
    coverImage: '/images/fintech_advantage.jpg',
    projectUrl: 'https://emperorsmartsolutions.com/fintech/',
  },
  'enterprise-fleet-iot-telematics-system': {
    slug: 'enterprise-fleet-iot-telematics-system',
    title: 'Global Fleet IoT & Predictive Maintenance Telematics',
    shortDescription: 'Connected telematics dashboard streaming sensor telemetry across 14,000 commercial logistics assets.',
    overview: 'Engineered a real-time IoT telematics ingestion and anomaly detection engine tracking 14,000+ commercial vehicles. Streamlines maintenance alerts, fuel efficiency analytics, and driver safety compliance with sub-second dashboard telemetry updates.',
    clientName: 'Vanguard Translogistics',
    industry: 'Logistics & Supply Chain',
    services: ['Web Application Development', 'Mobile App Development', 'Cloud Infrastructure & DevOps'],
    technologies: ['React Native', 'Next.js', 'Go', 'TimescaleDB', 'MQTT', 'Kubernetes'],
    coverImage: '/images/enterprise_mobility_hero.jpg',
    projectUrl: 'https://emperorsmartsolutions.com/logistics/',
  },
  'smart-city-gis-spatial-analytics-engine': {
    slug: 'smart-city-gis-spatial-analytics-engine',
    title: 'Spatial GIS Asset Mapping & Urban Analytics Portal',
    shortDescription: 'Interactive spatial GIS portal delivering real-time geospatial asset modeling and municipal resource planning.',
    overview: 'Developed an enterprise spatial GIS analytics portal combining multi-layered satellite imagery, vector cadastral boundaries, and live IoT sensor feeds to automate municipal infrastructure planning, utility routing, and emergency dispatch.',
    clientName: 'Municipal Development Authority',
    industry: 'Government & Smart Cities',
    services: ['Custom Software Engineering', 'Web Application Development'],
    technologies: ['Next.js', 'PostGIS', 'Deck.gl', 'Mapbox GL', 'TypeScript', 'Node.js'],
    coverImage: '/images/solutions/gis_solution.jpg',
    projectUrl: 'https://emperorsmartsolutions.com/gis/',
  },
};

async function getProject(slug) {
  try {
    const apiUrl = process.env.INTERNAL_API_URL || 'http://localhost:4000/api/v1';
    const res = await fetch(`${apiUrl}/public/projects/${slug}`, { next: { revalidate: 60 } });
    if (res.ok) {
      return await res.json();
    }
  } catch {
    // Fallback
  }
  return FALLBACK_PROJECTS[slug] || null;
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const project = await getProject(slug);

  if (!project) {
    return { title: 'Project Not Found | Emperor Smart Solutions' };
  }

  return {
    title: `${project.title} | Emperor Smart Solutions Portfolio`,
    description: project.shortDescription,
    openGraph: {
      title: project.title,
      description: project.shortDescription,
      images: [project.coverImage || '/images/solutions/healthcare_solution.jpg'],
    },
  };
}

export default async function PortfolioProjectPage({ params }) {
  const { slug } = await params;
  const project = await getProject(slug);

  if (!project) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-[#06070A] text-white selection:bg-indigo-500/30 selection:text-white">
      <Navbar />

      {/* Top Banner */}
      <section className="relative pt-32 pb-16 sm:pt-40 sm:pb-20 px-4 sm:px-6 lg:px-10 bg-[#090D16] border-b border-white/10 overflow-hidden">
        {project.coverImage && (
          <div className="absolute inset-0 pointer-events-none overflow-hidden select-none" aria-hidden="true">
            <img
              src={project.coverImage}
              alt=""
              className="w-full h-full object-cover object-center filter blur-3xl opacity-20 scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-[#090D16]/80 via-[#090D16]/90 to-[#090D16]" />
          </div>
        )}

        <div className="relative z-10 max-w-5xl mx-auto">
          <Link
            href="/portfolio"
            className="inline-flex items-center gap-2 text-xs font-semibold text-slate-400 hover:text-white mb-6 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to All Projects</span>
          </Link>

          <div className="flex flex-wrap items-center gap-2 mb-4">
            <span className="px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-xs font-semibold">
              {project.industry}
            </span>
            <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-slate-300 text-xs font-medium">
              Client: {project.clientName || 'Confidential Enterprise'}
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white leading-tight">
            {project.title}
          </h1>

          <p className="mt-4 text-base sm:text-lg text-slate-300 max-w-3xl leading-relaxed">
            {project.shortDescription}
          </p>

          {project.projectUrl && (
            <div className="mt-6">
              <a
                href={project.projectUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs transition-colors shadow-lg shadow-indigo-600/25"
              >
                <span>Visit Live Platform</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          )}
        </div>
      </section>

      {/* Main Body */}
      <section className="py-16 sm:py-24 px-4 sm:px-6 lg:px-10 max-w-5xl mx-auto space-y-12">
        {/* Cover visual */}
        {project.coverImage && (
          <div className="rounded-3xl overflow-hidden border border-white/10 shadow-2xl bg-slate-900 aspect-[16/9]">
            <img
              src={project.coverImage}
              alt={project.title}
              className="w-full h-full object-cover"
            />
          </div>
        )}

        {/* Project Overview */}
        <div className="p-8 sm:p-10 rounded-3xl bg-[#0B0E14] border border-white/10 space-y-6">
          <div className="flex items-center gap-2.5 text-indigo-400">
            <Sparkles className="w-5 h-5" />
            <h2 className="text-xl font-bold text-white tracking-tight">Case Study Overview & Architecture</h2>
          </div>

          <div className="text-slate-300 text-sm leading-relaxed whitespace-pre-wrap font-normal">
            {project.overview}
          </div>
        </div>

        {/* Technologies & Services Details */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Tech Stack */}
          <div className="p-6 rounded-2xl bg-[#0B0E14] border border-white/10 space-y-4">
            <div className="flex items-center gap-2 text-indigo-400">
              <Cpu className="w-4 h-4" />
              <h3 className="text-sm font-bold text-white uppercase tracking-wider">Technologies Deployed</h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {project.technologies?.map((tech, idx) => (
                <span
                  key={idx}
                  className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-xs text-slate-200 font-medium"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Services Provided */}
          <div className="p-6 rounded-2xl bg-[#0B0E14] border border-white/10 space-y-4">
            <div className="flex items-center gap-2 text-violet-400">
              <Layers className="w-4 h-4" />
              <h3 className="text-sm font-bold text-white uppercase tracking-wider">Engineering Services</h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {project.services?.map((svc, idx) => (
                <span
                  key={idx}
                  className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-xs text-slate-200 font-medium"
                >
                  {svc}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Integrated Contact Section */}
      <ContactSection />

      <Footer />
    </main>
  );
}
