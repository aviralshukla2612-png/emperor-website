'use client';

import React from 'react';
import Link from 'next/link';
import { 
  BookOpen, 
  Sparkles, 
  ArrowRight, 
  Clock, 
  Tag 
} from 'lucide-react';
import { INSIGHTS } from '../data/insights';

export default function InsightsSection() {
  return (
    <section 
      id="insights" 
      className="relative py-20 sm:py-24 px-4 sm:px-6 lg:px-8 bg-[#f7f8fa] text-slate-900 border-t border-slate-200/80 overflow-hidden"
    >
      <div className="relative z-10 max-w-7xl mx-auto">
        
        {/* HEADER */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-16">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-slate-200 text-slate-800 text-xs font-bold tracking-wider uppercase mb-4 shadow-2xs">
              <BookOpen className="w-3.5 h-3.5 text-slate-700" />
              <span>TECHNICAL INSIGHTS & ARTICLES</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-slate-950 leading-tight">
              <span>Latest Engineering </span>
              <span className="bg-gradient-to-r from-slate-950 via-slate-700 to-slate-500 bg-clip-text text-transparent">
                Insights
              </span>
            </h2>
          </div>

          <p className="max-w-md text-sm sm:text-base text-slate-600 leading-relaxed font-normal">
            Deep-dives into agentic AI architecture, algorithmic trading latency optimization, cloud scaling strategies, and software development practices.
          </p>
        </div>

        {/* INSIGHTS CARDS GRID */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {INSIGHTS.map((article) => (
            <Link
              key={article.id}
              href={`/insights/${article.slug}`}
              className="group relative flex flex-col justify-between p-7 rounded-3xl bg-white border border-slate-200/90 hover:border-slate-400 hover:shadow-lg transition-all duration-300 cursor-pointer"
            >
              <div>
                {/* Meta Header */}
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="text-[10px] font-mono font-bold uppercase tracking-wider px-2.5 py-1 rounded-md bg-slate-100 border border-slate-200 text-slate-800">
                    {article.category}
                  </span>
                  <div className="flex items-center gap-1 text-xs font-semibold text-slate-500">
                    <Clock className="w-3.5 h-3.5" />
                    <span>{article.readTime}</span>
                  </div>
                </div>

                {/* Title */}
                <h3 className="text-lg font-black text-slate-950 tracking-tight group-hover:text-black mb-3 leading-snug">
                  {article.title}
                </h3>

                {/* Excerpt */}
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-6 font-normal">
                  {article.excerpt}
                </p>
              </div>

              {/* Read Action Footer */}
              <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-slate-950 group-hover:text-black">
                <span>Read Full Article</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>
          ))}
        </div>

      </div>
    </section>
  );
}
