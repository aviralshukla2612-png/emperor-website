'use client';

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import ServiceIcon from './ServiceIcon';

export default function ServiceCard({ service, index = 0 }) {
  return (
    <div
      className="group relative flex flex-col justify-between h-full min-h-[380px] sm:min-h-[400px] p-7 sm:p-8 rounded-[24px] bg-[#0B0F17]/95 backdrop-blur-md border border-[rgba(200,205,212,0.12)] shadow-[0_10px_30px_rgba(0,0,0,0.6)] hover:border-[#3b82f6]/40 hover:shadow-[0_20px_45px_rgba(0,0,0,0.85),0_0_25px_rgba(59,130,246,0.12)] transition-all duration-300 ease-out hover:-translate-y-1.5 select-none overflow-hidden"
    >
      {/* Subtle Top Border Royal Blue Accent on Hover */}
      <div 
        className="absolute inset-x-0 top-0 h-1 rounded-t-[24px] opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-gradient-to-r from-transparent via-[#3b82f6] to-transparent"
      />

      {/* Top Section: Category Badge + Title + Description + Capabilities */}
      <div>
        {/* Category Pill in Navy Blue & Silver */}
        <div className="mb-4">
          <span className="inline-flex items-center px-3 py-1 rounded-full text-[11px] font-mono font-bold tracking-[0.16em] uppercase border border-[#2563eb]/30 bg-[#131b2e] text-[#3b82f6]">
            {service.category}
          </span>
        </div>

        {/* Main Title */}
        <h3 className="text-xl sm:text-[22px] font-bold tracking-tight text-white mb-3 group-hover:text-white transition-colors">
          {service.title}
        </h3>

        {/* Description in Cool Grey */}
        <p className="text-sm sm:text-[14.5px] text-[#89919D] leading-relaxed font-normal mb-6">
          {service.description}
        </p>

        {/* Capabilities Chips */}
        <div className="flex flex-wrap gap-1.5 sm:gap-2 mb-6">
          {service.capabilities.map((cap, cIdx) => (
            <span
              key={cIdx}
              className="inline-flex items-center text-[11.5px] sm:text-[12px] font-medium text-[#C8CDD4] bg-[#111827] border border-[rgba(200,205,212,0.12)] px-2.5 py-1 rounded-lg group-hover:border-[#3b82f6]/30 group-hover:text-white transition-colors"
            >
              {cap}
            </span>
          ))}
        </div>
      </div>

      {/* Bottom Row: Logo + Service Title + Circular Arrow Button */}
      <div className="pt-5 border-t border-[rgba(200,205,212,0.1)] flex items-center justify-between gap-4 mt-auto">
        <Link
          href={service.href}
          className="inline-flex items-center gap-3 text-base sm:text-[16.5px] font-bold tracking-tight transition-colors group/link"
        >
          {/* Logo */}
          <div className="w-8 h-8 flex items-center justify-center transition-transform duration-300 group-hover/link:scale-110">
            <ServiceIcon type={service.iconType} className="w-6 h-6" />
          </div>
          {/* Service Title */}
          <span className="text-white group-hover/link:text-[#3b82f6] transition-colors">
            {service.shortTitle}
          </span>
        </Link>

        {/* Circular Arrow Button with Royal Blue Hover */}
        <Link
          href={service.href}
          aria-label={`Explore ${service.title}`}
          className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#161a22] border border-[rgba(200,205,212,0.18)] flex items-center justify-center text-[#C8CDD4] shadow-xs group-hover:bg-[#3b82f6] group-hover:text-white group-hover:shadow-[0_0_15px_rgba(59,130,246,0.35)] transition-all duration-300 shrink-0 font-bold"
        >
          <ArrowRight 
            className="w-4 h-4 transition-transform duration-300 ease-out group-hover:translate-x-[3px]" 
            strokeWidth={2.5} 
          />
        </Link>
      </div>
    </div>
  );
}
