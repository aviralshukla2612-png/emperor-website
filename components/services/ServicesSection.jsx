'use client';

import { useState } from 'react';
import Link from 'next/link';
import { 
  ArrowRight, 
  Sparkles, 
  CheckCircle2, 
  Globe, 
  Cpu, 
  ShieldCheck, 
  Database, 
  Building2, 
  BarChart, 
  Zap, 
  Code2, 
  Smartphone,
  Layers
} from 'lucide-react';
import { SERVICE_CATEGORIES } from '../../data/services';
import AnimatedButton from '../ui/AnimatedButton';

export default function ServicesSection() {
  const [activeCategoryIndex, setActiveCategoryIndex] = useState(0);
  const [activeServiceId, setActiveServiceId] = useState(
    SERVICE_CATEGORIES[0]?.services[0]?.id || null
  );

  const activeCategory = SERVICE_CATEGORIES[activeCategoryIndex] || SERVICE_CATEGORIES[0];
  const activeService = activeCategory.services.find(s => s.id === activeServiceId) || activeCategory.services[0];

  return (
    <section 
      id="services"
      className="relative py-20 sm:py-24 px-4 sm:px-6 lg:px-8 bg-[#fcfdfe] text-slate-900 border-t border-slate-200/80 overflow-hidden"
    >
      {/* Light Sheen Ambient Glows */}
      <div className="absolute inset-0 pointer-events-none select-none -z-0" aria-hidden="true">
        <div className="absolute top-1/3 left-0 w-[500px] h-[500px] bg-slate-100/60 rounded-full blur-3xl opacity-70" />
        <div className="absolute bottom-10 right-0 w-[600px] h-[600px] bg-slate-200/40 rounded-full blur-3xl opacity-50" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* SECTION HEADER */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-16">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-100 border border-slate-200 text-slate-800 text-xs font-bold tracking-wider uppercase mb-4 shadow-2xs">
              <Sparkles className="w-3.5 h-3.5 text-slate-700" />
              <span>ENTERPRISE ENGINEERING & IT CAPABILITIES</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-slate-950 leading-tight">
              <span>Services Engineered for </span>
              <span className="bg-gradient-to-r from-slate-950 via-slate-700 to-slate-500 bg-clip-text text-transparent">
                Digital Scale
              </span>
            </h2>
          </div>

          <p className="max-w-xl text-sm sm:text-base text-slate-600 leading-relaxed font-normal">
            From bespoke full-stack software and enterprise RAG AI pipelines to ultra-low latency algo trading engines and digital growth platforms.
          </p>
        </div>

        {/* EDITORIAL 2-COLUMN LAYOUT */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* LEFT COLUMN: CATEGORY SELECTION TABS & CATEGORY DETAIL */}
          <div className="lg:col-span-5 space-y-3">
            <div className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
              Select Service Domain
            </div>

            {SERVICE_CATEGORIES.map((cat, idx) => {
              const isActive = activeCategoryIndex === idx;

              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => {
                    setActiveCategoryIndex(idx);
                    if (cat.services[0]) setActiveServiceId(cat.services[0].id);
                  }}
                  className={`w-full text-left p-5 rounded-2xl border transition-all duration-250 cursor-pointer ${
                    isActive
                      ? 'bg-slate-950 text-white border-slate-900 shadow-lg scale-[1.01]'
                      : 'bg-white text-slate-800 border-slate-200 hover:border-slate-400 hover:bg-slate-50'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span className={`font-mono text-xs font-extrabold ${isActive ? 'text-slate-400' : 'text-slate-400'}`}>
                        {cat.number}
                      </span>
                      <h3 className={`text-base font-extrabold tracking-tight ${isActive ? 'text-white' : 'text-slate-950'}`}>
                        {cat.title}
                      </h3>
                    </div>
                    <ArrowRight className={`w-4 h-4 transition-transform ${isActive ? 'translate-x-1 text-white' : 'opacity-0 text-slate-400'}`} />
                  </div>
                  {isActive && (
                    <p className="mt-3 text-xs text-slate-300 leading-relaxed pl-6 border-l border-slate-700">
                      {cat.description}
                    </p>
                  )}
                </button>
              );
            })}
          </div>

          {/* RIGHT COLUMN: INTERACTIVE SERVICE LIST & CAPABILITY PREVIEW */}
          <div className="lg:col-span-7 bg-white rounded-3xl border border-slate-200 shadow-sm p-6 sm:p-8">
            <div className="flex items-center justify-between pb-4 mb-6 border-b border-slate-100">
              <div className="text-xs font-extrabold uppercase tracking-wider text-slate-400 flex items-center gap-2">
                <Layers className="w-4 h-4 text-slate-700" />
                <span>{activeCategory.title} Capabilities</span>
              </div>
              <span className="text-xs font-mono font-bold text-slate-500">
                {activeCategory.services.length} Services
              </span>
            </div>

            {/* SERVICE ROWS */}
            <div className="space-y-3">
              {activeCategory.services.map((service) => {
                const isServiceActive = activeServiceId === service.id;

                return (
                  <div
                    key={service.id}
                    onMouseEnter={() => setActiveServiceId(service.id)}
                    className={`p-4 sm:p-5 rounded-2xl border transition-all duration-200 cursor-pointer ${
                      isServiceActive
                        ? 'bg-slate-50 border-slate-400 shadow-xs'
                        : 'bg-white border-slate-100 hover:border-slate-300 hover:bg-slate-50/50'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className={`w-2 h-2 rounded-full transition-all ${isServiceActive ? 'bg-slate-950 scale-125' : 'bg-slate-300'}`} />
                        <h4 className="text-base font-bold text-slate-950">
                          {service.title}
                        </h4>
                      </div>
                      <ArrowRight className={`w-4 h-4 transition-transform duration-200 ${isServiceActive ? 'translate-x-1 text-slate-950' : 'text-slate-400'}`} />
                    </div>

                    <p className="mt-2.5 text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                      {service.description}
                    </p>

                    {/* CAPABILITY BADGES */}
                    {service.capabilities && (
                      <div className="mt-3.5 pt-3 border-t border-slate-200/60 flex flex-wrap gap-1.5">
                        {service.capabilities.map((cap, i) => (
                          <span 
                            key={i} 
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-white border border-slate-200 text-[11px] font-semibold text-slate-700 shadow-2xs"
                          >
                            <CheckCircle2 className="w-3 h-3 text-slate-800" />
                            {cap}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* BOTTOM SECTION CTA */}
            <div className="mt-6 pt-5 border-t border-slate-100 flex items-center justify-between">
              <span className="text-xs text-slate-500 font-medium">
                Need bespoke custom module engineering?
              </span>
              <Link 
                href="/contact"
                className="inline-flex items-center gap-2 text-xs font-bold text-slate-950 hover:underline"
              >
                <span>Scope Your Deliverable</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
