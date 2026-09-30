'use client';

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import ServiceIcon from './ServiceIcon';

export default function ServiceCard({ service, index = 0 }) {
  return (
    <div
      className="group relative flex flex-col justify-between h-full min-h-[380px] sm:min-h-[400px] p-7 sm:p-8 rounded-[24px] bg-white border border-slate-200/90 shadow-[0_4px_20px_rgba(0,0,0,0.03)] hover:shadow-[0_20px_45px_-12px_rgba(15,23,42,0.1)] hover:border-slate-300 transition-all duration-300 ease-out hover:-translate-y-1.5 select-none overflow-hidden"
    >
      {/* Subtle Top Border Accent on Hover */}
      <div 
        className="absolute inset-x-0 top-0 h-1 rounded-t-[24px] opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{
          background: `linear-gradient(90deg, transparent, ${service.accentColor}, transparent)`
        }}
      />

      {/* Top Section: Category Badge + Title + Description + Capabilities */}
      <div>
        {/* Category Pill */}
        <div className="mb-4">
          <span className={`inline-flex items-center px-3 py-1 rounded-full text-[11px] font-bold tracking-[0.14em] uppercase border ${service.badgeColor}`}>
            {service.category}
          </span>
        </div>

        {/* Main Title */}
        <h3 className="text-xl sm:text-[22px] font-bold tracking-tight text-slate-950 mb-3 group-hover:text-black transition-colors">
          {service.title}
        </h3>

        {/* Description */}
        <p className="text-sm sm:text-[14.5px] text-slate-600 leading-relaxed font-normal mb-6">
          {service.description}
        </p>

        {/* Capabilities Chips */}
        <div className="flex flex-wrap gap-1.5 sm:gap-2 mb-6">
          {service.capabilities.map((cap, cIdx) => (
            <span
              key={cIdx}
              className="inline-flex items-center text-[11.5px] sm:text-[12px] font-medium text-slate-600 bg-slate-50 border border-slate-200/70 px-2.5 py-1 rounded-lg group-hover:bg-slate-100 group-hover:text-slate-800 transition-colors"
            >
              {cap}
            </span>
          ))}
        </div>
      </div>

      {/* Bottom Row: Colorful Logo + Service Title + Circular Arrow Button (Matches Screenshot) */}
      <div className="pt-5 border-t border-slate-100 flex items-center justify-between gap-4 mt-auto">
        <Link
          href={service.href}
          className="inline-flex items-center gap-3 text-base sm:text-[16.5px] font-bold tracking-tight transition-colors group/link"
        >
          {/* Colorful Logo */}
          <div className="w-8 h-8 flex items-center justify-center transition-transform duration-300 group-hover/link:scale-110">
            <ServiceIcon type={service.iconType} className="w-6 h-6" />
          </div>
          {/* Service Title */}
          <span className={service.textColor}>
            {service.shortTitle}
          </span>
        </Link>

        {/* Circular Arrow Button */}
        <Link
          href={service.href}
          aria-label={`Explore ${service.title}`}
          className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white border border-slate-200 flex items-center justify-center text-slate-800 shadow-xs group-hover:bg-[#090d16] group-hover:border-[#090d16] group-hover:text-white group-hover:shadow-md transition-all duration-300 shrink-0"
        >
          <ArrowRight 
            className="w-4 h-4 transition-transform duration-300 ease-out group-hover:translate-x-[3px]" 
            strokeWidth={2.2} 
          />
        </Link>
      </div>
    </div>
  );
}
