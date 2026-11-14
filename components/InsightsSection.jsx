'use client';

import React from 'react';
import Link from 'next/link';
import { 
  BookOpen, 
  ArrowRight, 
  Clock 
} from 'lucide-react';
import { INSIGHTS } from '../data/insights';

export default function InsightsSection() {
  return (
    <section 
      id="insights" 
      className="relative py-20 sm:py-24 px-4 sm:px-6 lg:px-8 bg-[#090A0D] text-slate-100 border-t border-[rgba(200,205,212,0.1)] overflow-hidden"
    >
      {/* Ambient Lighting */}
      <div className="absolute top-1/3 left-0 w-[500px] h-[500px] bg-gradient-to-br from-[rgba(200,205,212,0.07)] via-transparent to-transparent blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-0 w-[450px] h-[450px] bg-gradient-to-tl from-[rgba(240,235,225,0.04)] via-transparent to-transparent blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto">
        
        {/* HEADER */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-16">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-[rgba(200,205,212,0.15)] text-[#C8CDD4] font-mono text-xs uppercase tracking-widest mb-4 shadow-sm">
              <BookOpen className="w-3.5 h-3.5 text-[#C8CDD4]" />
              <span>TECHNICAL INSIGHTS & ARTICLES</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-white leading-tight">
              <span>Latest Engineering </span>
              <span className="text-gradient-silver">
                Insights
              </span>
            </h2>
          </div>

          <p className="max-w-md text-sm sm:text-base text-[#89919D] leading-relaxed font-normal">
            Deep-dives into agentic AI architecture, algorithmic trading latency optimization, cloud scaling strategies, and software development practices.
          </p>
        </div>

        {/* INSIGHTS CARDS GRID */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {INSIGHTS.map((article) => {
            const isComingSoon = article.isComingSoon || article.date === 'Coming Soon';
            const cardHref = isComingSoon ? '/blog' : `/blog/${article.slug}`;

            return (
              <Link
                key={article.id}
                href={cardHref}
                className="group relative flex flex-col justify-between p-6 sm:p-7 rounded-3xl bg-[#111318]/90 backdrop-blur-xl border border-[rgba(200,205,212,0.12)] hover:border-[rgba(200,205,212,0.35)] hover:shadow-[0_20px_45px_rgba(0,0,0,0.8),0_0_20px_rgba(200,205,212,0.1)] hover:-translate-y-1 transition-all duration-300 cursor-pointer overflow-hidden"
              >
                <div>
                  {/* Featured Thumbnail */}
                  {article.image && (
                    <div className="relative w-full aspect-[16/9] rounded-2xl overflow-hidden mb-5 border border-white/10 bg-black/50 shadow-inner">
                      <img
                        src={article.image}
                        alt={article.title}
                        loading="lazy"
                        className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500 ease-out"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#111318]/60 via-transparent to-transparent pointer-events-none" />
                      {isComingSoon && (
                        <div className="absolute top-3 right-3 px-2.5 py-0.5 rounded-full bg-black/80 border border-white/20 text-[#C8CDD4] font-mono text-[10px] uppercase font-bold tracking-wider backdrop-blur-md">
                          Coming Soon
                        </div>
                      )}
                    </div>
                  )}

                  {/* Meta Header */}
                  <div className="flex items-center justify-between gap-2 mb-3.5">
                    <span className="text-[10px] font-mono font-bold uppercase tracking-wider px-2.5 py-1 rounded-md bg-white/[0.04] border border-[rgba(200,205,212,0.2)] text-[#C8CDD4]">
                      {article.category}
                    </span>
                    <div className="flex items-center gap-1 text-xs font-medium text-[#89919D] font-mono">
                      <Clock className="w-3.5 h-3.5 text-[#89919D]" />
                      <span>{isComingSoon ? `Coming Soon • ${article.readTime}` : article.readTime}</span>
                    </div>
                  </div>

                  {/* Title */}
                  <h3 className="text-lg font-black text-white tracking-tight group-hover:text-[#C8CDD4] mb-3 leading-snug transition-colors line-clamp-2">
                    {article.title}
                  </h3>

                  {/* Excerpt */}
                  <p className="text-xs sm:text-sm text-[#89919D] leading-relaxed mb-6 font-normal line-clamp-3">
                    {article.excerpt}
                  </p>
                </div>

                {/* Read Action Footer */}
                <div className="pt-4 border-t border-[rgba(200,205,212,0.1)] flex items-center justify-between text-xs font-bold text-[#C8CDD4] group-hover:text-white transition-colors">
                  <span>{isComingSoon ? 'Coming Soon' : 'Read Full Article'}</span>
                  <ArrowRight className="w-4 h-4 text-[#C8CDD4] group-hover:text-white group-hover:translate-x-1 transition-all" />
                </div>
              </Link>
            );
          })}
        </div>

      </div>
    </section>
  );
}
