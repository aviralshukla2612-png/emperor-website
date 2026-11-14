'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import ContactSection from '../../components/ContactSection';
import { ArrowRight, ArrowUpRight, FolderGit2, Sparkles, Filter, ExternalLink, ShieldCheck, CheckCircle2 } from 'lucide-react';

const FALLBACK_PROJECTS = [
  {
    slug: 'ai-powered-healthcare-diagnostic-platform',
    title: 'AI-Powered Clinical Diagnostic Assistant',
    shortDescription: 'High-throughput computer vision and HIPAA-compliant patient management system for diagnostic imaging centers.',
    clientName: 'MediScan Global Health',
    industry: 'Healthcare & Life Sciences',
    services: ['Custom Software Engineering', 'AI Solutions', 'Cloud Infrastructure & DevOps'],
    technologies: ['Python', 'PyTorch', 'FastAPI', 'Next.js', 'PostgreSQL', 'AWS HealthLake'],
    coverImage: '/images/solutions/healthcare_solution.jpg',
  },
  {
    slug: 'fintech-real-time-fraud-prevention-ledger',
    title: 'Next-Gen Core Banking & Fraud Prevention Ledger',
    shortDescription: 'Distributed multi-currency clearing system processing 25,000+ transactions per second with sub-50ms latency.',
    clientName: 'Apex Global Financial Services',
    industry: 'FinTech & Banking',
    services: ['Custom Software Engineering', 'Enterprise Mobility', 'Cloud Infrastructure & DevOps'],
    technologies: ['Node.js', 'NestJS', 'PostgreSQL', 'Kafka', 'Redis', 'Docker'],
    coverImage: '/images/fintech_advantage.jpg',
  },
  {
    slug: 'enterprise-fleet-iot-telematics-system',
    title: 'Global Fleet IoT & Predictive Maintenance Telematics',
    shortDescription: 'Connected telematics dashboard streaming sensor telemetry across 14,000 commercial logistics assets.',
    clientName: 'Vanguard Translogistics',
    industry: 'Logistics & Supply Chain',
    services: ['Web Application Development', 'Mobile App Development', 'Cloud Infrastructure & DevOps'],
    technologies: ['React Native', 'Next.js', 'Go', 'TimescaleDB', 'MQTT', 'Kubernetes'],
    coverImage: '/images/enterprise_mobility_hero.jpg',
  },
  {
    slug: 'smart-city-gis-spatial-analytics-engine',
    title: 'Spatial GIS Asset Mapping & Urban Analytics Portal',
    shortDescription: 'Interactive spatial GIS portal delivering real-time geospatial asset modeling and municipal resource planning.',
    clientName: 'Municipal Development Authority',
    industry: 'Government & Smart Cities',
    services: ['Custom Software Engineering', 'Web Application Development'],
    technologies: ['Next.js', 'PostGIS', 'Deck.gl', 'Mapbox GL', 'TypeScript', 'Node.js'],
    coverImage: '/images/solutions/gis_solution.jpg',
  },
];

export default function PortfolioPage() {
  const [projects, setProjects] = useState(FALLBACK_PROJECTS);
  const [selectedIndustry, setSelectedIndustry] = useState('All');
  const [industries, setIndustries] = useState(['All', 'Healthcare & Life Sciences', 'FinTech & Banking', 'Logistics & Supply Chain', 'Government & Smart Cities']);

  useEffect(() => {
    const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api/v1';
    fetch(`${apiUrl}/public/projects`)
      .then((res) => {
        if (!res.ok) throw new Error('API failed');
        return res.json();
      })
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) {
          setProjects(data);
          const distinct = ['All', ...new Set(data.map((p) => p.industry).filter(Boolean))];
          setIndustries(distinct);
        }
      })
      .catch(() => {});
  }, []);

  const filteredProjects = selectedIndustry === 'All'
    ? projects
    : projects.filter((p) => p.industry === selectedIndustry);

  return (
    <main className="min-h-screen bg-[#06070A] text-white selection:bg-indigo-500/30 selection:text-white">
      <Navbar />

      {/* Hero Banner Header */}
      <section className="relative pt-32 pb-20 sm:pt-40 sm:pb-28 px-4 sm:px-6 lg:px-10 bg-[#090D16] border-b border-white/10 overflow-hidden text-center">
        <div className="absolute inset-0 pointer-events-none select-none overflow-hidden" aria-hidden="true">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[350px] bg-gradient-to-b from-indigo-500/15 via-violet-500/5 to-transparent blur-3xl" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/20 text-white text-xs font-bold tracking-wider uppercase mb-4 backdrop-blur-md">
            <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
            <span>PROVEN ENTERPRISE IMPACT</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-tight">
            <span>Engineering Mission-Critical </span>
            <span className="bg-gradient-to-r from-white via-slate-200 to-indigo-300 bg-clip-text text-transparent">
              Digital Solutions
            </span>
          </h1>

          <p className="mt-4 text-base sm:text-lg text-slate-300 max-w-2xl mx-auto font-normal leading-relaxed">
            Explore how Emperor Smart Solutions delivers production-grade architecture, intelligent AI workflows, and enterprise platforms across global industries.
          </p>
        </div>
      </section>

      {/* Filter Tabs Section */}
      <section className="py-8 px-4 sm:px-6 lg:px-10 bg-[#090A0E] border-b border-white/5 sticky top-[72px] z-30 backdrop-blur-md bg-[#090A0E]/90">
        <div className="max-w-7xl mx-auto flex items-center justify-center gap-2 overflow-x-auto py-1">
          {industries.map((ind) => (
            <button
              key={ind}
              onClick={() => setSelectedIndustry(ind)}
              className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                selectedIndustry === ind
                  ? 'bg-gradient-to-r from-indigo-600 to-violet-600 text-white shadow-lg shadow-indigo-600/25'
                  : 'bg-white/5 text-slate-400 hover:text-white hover:bg-white/10 border border-white/5'
              }`}
            >
              {ind}
            </button>
          ))}
        </div>
      </section>

      {/* Projects Grid Section */}
      <section className="py-16 sm:py-24 px-4 sm:px-6 lg:px-10 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredProjects.map((proj) => (
            <div
              key={proj.slug}
              className="group rounded-3xl bg-[#0B0E14] border border-white/10 hover:border-indigo-500/40 shadow-xl overflow-hidden transition-all duration-300 hover:-translate-y-1.5 flex flex-col justify-between"
            >
              <div>
                {/* Cover Thumbnail */}
                <div className="relative aspect-[16/9] w-full overflow-hidden bg-slate-900 border-b border-white/5">
                  <img
                    src={proj.coverImage || '/images/solutions/healthcare_solution.jpg'}
                    alt={proj.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    onError={(e) => {
                      e.currentTarget.src = '/images/solutions/healthcare_solution.jpg';
                    }}
                  />
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 rounded-full bg-[#06070A]/85 backdrop-blur-md border border-white/15 text-indigo-300 text-xs font-semibold">
                      {proj.industry}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 sm:p-8">
                  <div className="text-xs text-slate-400 font-medium mb-2 flex items-center gap-2">
                    <span>Client:</span>
                    <span className="text-slate-200 font-semibold">{proj.clientName || 'Confidential Enterprise'}</span>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-bold text-white group-hover:text-indigo-300 transition-colors leading-snug tracking-tight mb-3">
                    {proj.title}
                  </h3>

                  <p className="text-sm text-slate-400 leading-relaxed font-normal mb-6">
                    {proj.shortDescription}
                  </p>

                  {/* Tech tags */}
                  <div className="flex flex-wrap gap-1.5 pt-4 border-t border-white/5">
                    {proj.technologies?.map((tech, idx) => (
                      <span
                        key={idx}
                        className="px-2.5 py-1 rounded-md bg-white/[0.04] border border-white/5 text-[11px] text-slate-300 font-medium"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Card Footer CTA */}
              <div className="p-6 sm:px-8 sm:pb-8 pt-0">
                <Link
                  href={`/portfolio/${proj.slug}`}
                  className="w-full py-3 px-4 rounded-xl bg-white/5 hover:bg-indigo-600/20 hover:border-indigo-500/40 border border-white/10 text-white font-semibold text-xs transition-all flex items-center justify-center gap-2 group-hover:border-indigo-500/50"
                >
                  <span>Explore Case Study</span>
                  <ArrowRight className="w-4 h-4 text-indigo-400 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Contact Section Integration */}
      <ContactSection />

      <Footer />
    </main>
  );
}
