'use client';

import { useState } from 'react';
import Link from 'next/link';
import { 
  Building2, 
  TrendingUp, 
  ShoppingBag, 
  GraduationCap, 
  Stethoscope, 
  Globe, 
  Plane, 
  Cpu, 
  ArrowRight,
  Sparkles
} from 'lucide-react';

const INDUSTRIES_LIST = [
  {
    number: '01',
    name: 'Finance & FinTech',
    icon: TrendingUp,
    description: 'Ultra-low latency trading engines, automated broker API feeds, risk telemetry, and encrypted payment gateways.',
    href: '/industries/fintech'
  },
  {
    number: '02',
    name: 'Healthcare & Life Sciences',
    icon: Stethoscope,
    description: 'Cloud OPD portals, electronic medical records (EMR), patient queues, and HIPAA compliance hardening.',
    href: '/industries/healthcare'
  },
  {
    number: '03',
    name: 'Retail & E-commerce',
    icon: ShoppingBag,
    description: 'Headless Next.js storefronts, real-time inventory synchronization, Stripe billing, and personalized buyer flows.',
    href: '/industries/ecommerce'
  },
  {
    number: '04',
    name: 'Real Estate & PropTech',
    icon: Building2,
    description: 'Interactive listing portals, virtual 3D walkthroughs, lead routing CRM integrations, and mortgage calculators.',
    href: '/industries/real-estate'
  },
  {
    number: '05',
    name: 'Education & EdTech',
    icon: GraduationCap,
    description: 'Interactive LMS platforms, live virtual classrooms, student performance telemetry, and automated certificate issuance.',
    href: '/industries/education'
  },
  {
    number: '06',
    name: 'Manufacturing & Supply Chain',
    icon: Cpu,
    description: 'IoT asset tracking, ERP warehouse synchronization, automated dispatch workflows, and inventory forecasting.',
    href: '/industries/logistics'
  },
  {
    number: '07',
    name: 'Travel & Hospitality',
    icon: Plane,
    description: 'Cross-platform mobile booking applications, experience curation, dynamic pricing engines, and itinerary sync.',
    href: '/industries/travel'
  },
  {
    number: '08',
    name: 'Technology & Digital Media',
    icon: Globe,
    description: 'High-throughput digital media portals, automated content pipelines, subscriber analytics, and ad server feeds.',
    href: '/industries/media'
  }
];

export default function IndustriesSection() {
  return (
    <section 
      id="industries" 
      className="relative py-20 sm:py-24 px-4 sm:px-6 lg:px-8 bg-[#f7f8fa] text-slate-900 border-t border-slate-200/80 overflow-hidden"
    >
      <div className="relative z-10 max-w-7xl mx-auto">
        
        {/* HEADER */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-16">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-slate-200 text-slate-800 text-xs font-bold tracking-wider uppercase mb-4 shadow-2xs">
              <Building2 className="w-3.5 h-3.5 text-slate-700" />
              <span>SECTOR & DOMAIN EXPERTISE</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-slate-950 leading-tight">
              <span>Tailored for Diverse </span>
              <span className="bg-gradient-to-r from-slate-950 via-slate-700 to-slate-500 bg-clip-text text-transparent">
                Industries
              </span>
            </h2>
          </div>

          <p className="max-w-md text-sm sm:text-base text-slate-600 leading-relaxed font-normal">
            Our team collaborates directly with domain leaders to solve core operational roadblocks through custom software and targeted AI solutions.
          </p>
        </div>

        {/* EDITORIAL 2x4 GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {INDUSTRIES_LIST.map((ind) => {
            const IconComponent = ind.icon;

            return (
              <Link
                key={ind.number}
                href={ind.href}
                className="group relative flex flex-col justify-between p-6 rounded-3xl bg-white border border-slate-200/90 hover:border-slate-400 hover:bg-slate-50/80 hover:shadow-md transition-all duration-300 cursor-pointer"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-mono text-xs font-black text-slate-400">
                      {ind.number}
                    </span>
                    <div className="w-10 h-10 rounded-2xl bg-slate-100 border border-slate-200/80 flex items-center justify-center text-slate-900 group-hover:bg-slate-950 group-hover:text-white transition-colors duration-250">
                      <IconComponent className="w-5 h-5" strokeWidth={1.8} />
                    </div>
                  </div>

                  <h3 className="text-base font-extrabold text-slate-950 tracking-tight group-hover:text-black">
                    {ind.name}
                  </h3>

                  <p className="mt-2 text-xs text-slate-600 leading-relaxed font-normal">
                    {ind.description}
                  </p>
                </div>

                <div className="mt-5 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-slate-900 group-hover:text-black">
                  <span>Explore Sector</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            );
          })}
        </div>

      </div>
    </section>
  );
}
