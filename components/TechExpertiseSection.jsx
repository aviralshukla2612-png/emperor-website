'use client';

import { useState } from 'react';
import { 
  Cpu, 
  Globe, 
  Server, 
  Smartphone, 
  Database, 
  Sparkles, 
  Cloud, 
  Workflow, 
  ArrowRight,
  CheckCircle2
} from 'lucide-react';
import { TECH_CATEGORIES } from '../data/technologies';

const NODE_ICONS = {
  frontend: Globe,
  backend: Server,
  mobile: Smartphone,
  databases: Database,
  aiml: Sparkles,
  cloud: Cloud,
  automation: Workflow
};

export default function TechExpertiseSection() {
  const [activeCategoryId, setActiveCategoryId] = useState(TECH_CATEGORIES[0].id);

  const activeCategory = TECH_CATEGORIES.find(c => c.id === activeCategoryId) || TECH_CATEGORIES[0];

  return (
    <section 
      id="technologies" 
      className="relative py-20 sm:py-24 px-4 sm:px-6 lg:px-8 bg-[#fcfdfe] text-slate-900 border-t border-slate-200/80 overflow-hidden"
    >
      <div className="relative z-10 max-w-7xl mx-auto">
        
        {/* HEADER */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-16">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-100 border border-slate-200 text-slate-800 text-xs font-bold tracking-wider uppercase mb-4 shadow-2xs">
              <Cpu className="w-3.5 h-3.5 text-slate-700" />
              <span>ENGINEERING ECOSYSTEM & TECH RADAR</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-slate-950 leading-tight">
              <span>Technology </span>
              <span className="bg-gradient-to-r from-slate-950 via-slate-700 to-slate-500 bg-clip-text text-transparent">
                Ecosystem
              </span>
            </h2>
          </div>

          <p className="max-w-md text-sm sm:text-base text-slate-600 leading-relaxed font-normal">
            We architect digital solutions using battle-tested frameworks, modern AI runtimes, resilient cloud infrastructure, and zero-downtime microservices.
          </p>
        </div>

        {/* INTERACTIVE CATEGORY NODES BAR */}
        <div className="flex flex-wrap items-center gap-3 mb-10 pb-4 border-b border-slate-200/80">
          {TECH_CATEGORIES.map((cat) => {
            const IconComponent = NODE_ICONS[cat.id] || Cpu;
            const isActive = activeCategoryId === cat.id;

            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategoryId(cat.id)}
                className={`flex items-center gap-2.5 px-5 py-3 rounded-2xl text-xs sm:text-sm font-extrabold transition-all duration-250 cursor-pointer ${
                  isActive
                    ? 'bg-slate-950 text-white shadow-md scale-[1.02]'
                    : 'bg-white text-slate-700 border border-slate-200 hover:border-slate-400 hover:bg-slate-50'
                }`}
              >
                <IconComponent className={`w-4 h-4 ${isActive ? 'text-white' : 'text-slate-700'}`} />
                <span>{cat.label}</span>
                <span className={`ml-1 text-[10px] font-mono px-1.5 py-0.5 rounded ${isActive ? 'bg-slate-800 text-slate-300' : 'bg-slate-100 text-slate-500'}`}>
                  {cat.items.length}
                </span>
              </button>
            );
          })}
        </div>

        {/* REVEALED TECHNOLOGY DETAILS CARD GRID */}
        <div className="bg-slate-50/80 rounded-3xl border border-slate-200/90 p-6 sm:p-8">
          <div className="mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-200/70">
            <div>
              <h3 className="text-xl font-black text-slate-950">
                {activeCategory.label} Stack & Runtimes
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                {activeCategory.description}
              </p>
            </div>
            <span className="text-xs font-mono font-bold text-slate-600 bg-white border border-slate-200 px-3 py-1.5 rounded-xl self-start sm:self-auto">
              Production Verified
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {activeCategory.items.map((tech, idx) => (
              <div 
                key={idx}
                className="p-5 rounded-2xl bg-white border border-slate-200/90 hover:border-slate-400 shadow-2xs hover:shadow-md transition-all duration-200 group"
              >
                <div className="flex items-center justify-between mb-2">
                  <h4 className="text-sm sm:text-base font-extrabold text-slate-950 group-hover:text-black">
                    {tech.name}
                  </h4>
                  <span className="text-[10px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-slate-100 border border-slate-200 text-slate-700">
                    {tech.level}
                  </span>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {tech.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
