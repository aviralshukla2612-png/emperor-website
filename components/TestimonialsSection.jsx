'use client';

import { useState } from 'react';
import { TESTIMONIALS } from '../data/testimonials';
import { Quote, ChevronLeft, ChevronRight } from 'lucide-react';

export default function TestimonialsSection() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev === 0 ? TESTIMONIALS.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev === TESTIMONIALS.length - 1 ? 0 : prev + 1));
  };

  const current = TESTIMONIALS[currentIndex] || TESTIMONIALS[0];

  return (
    <section className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 bg-[#fcfdfe] text-slate-900 border-t border-slate-200/80">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-16">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-100 border border-slate-200 text-slate-800 text-xs font-bold tracking-wider uppercase mb-4 shadow-2xs">
              <Quote className="w-3.5 h-3.5 text-slate-700" />
              <span>CLIENT TESTIMONIALS & TRUST</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-slate-950 leading-tight">
              What Our Partners Say
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={prevSlide}
              className="p-3 rounded-xl border border-slate-200 bg-white hover:bg-slate-100 text-slate-900 transition-colors shadow-xs"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={nextSlide}
              className="p-3 rounded-xl border border-slate-200 bg-white hover:bg-slate-100 text-slate-900 transition-colors shadow-xs"
              aria-label="Next testimonial"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Current Testimonial Card */}
        <div className="p-8 sm:p-12 rounded-3xl bg-white border border-slate-200/90 shadow-xl relative overflow-hidden">
          <Quote className="w-16 h-16 text-slate-200 absolute top-6 right-6 opacity-60 pointer-events-none" />
          
          <p className="text-lg sm:text-xl lg:text-2xl font-medium text-slate-800 leading-relaxed mb-8 relative z-10">
            &ldquo;{current.quote}&rdquo;
          </p>

          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-slate-950 text-white font-black flex items-center justify-center text-lg">
              {current.author.charAt(0)}
            </div>
            <div>
              <div className="font-extrabold text-slate-950 text-base sm:text-lg">
                {current.author}
              </div>
              <div className="text-xs sm:text-sm font-medium text-slate-500">
                {current.role} • {current.company}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
