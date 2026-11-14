'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { 
  Building2, 
  Users, 
  Award, 
  Briefcase, 
  Heart, 
  BookOpen, 
  Sparkles, 
  CheckCircle2, 
  ArrowRight,
  ShieldCheck,
  Zap,
  Server
} from 'lucide-react';
import Navbar from '../Navbar';
import Footer from '../Footer';
import ContactSection from '../ContactSection';
import AnimatedButton from '../ui/AnimatedButton';

export default function CompanyContent({
  pageTitle = 'About Emperor Smart Solutions',
  eyebrowText = 'ABOUT EMPEROR SMART SOLUTIONS',
  heroSpan1 = 'Engineering the Future of ',
  heroSpan2 = 'Enterprise Technology',
  heroDescription = 'Emperor Smart Solutions is a global enterprise software engineering and AI consultancy partner. We partner with forward-thinking enterprises, startups, and Fortune 500 companies to build scalable web platforms, AI systems, and cloud infrastructure.',
  heroImage = null,
  heroBgImage = null,
  isTransparentGraphic = false,
  items = []
}) {
  return (
    <div className="min-h-screen bg-[#06070A] text-white selection:bg-white/20 selection:text-white">
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 sm:pt-40 sm:pb-28 px-4 sm:px-6 lg:px-10 bg-[#090d14] text-white overflow-hidden">
        <div className="absolute inset-0 pointer-events-none select-none overflow-hidden" aria-hidden="true">
          {heroBgImage ? (
            <>
              <img
                src={heroBgImage}
                alt=""
                className="w-full h-full object-cover object-center opacity-40 mix-blend-luminosity scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#090d14] via-[#090d14]/80 to-[#090d14]/25" />
              <div className="absolute inset-0 bg-gradient-to-b from-[#090d14]/90 via-transparent to-[#090d14]" />
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[400px] bg-gradient-to-b from-white/10 via-slate-400/5 to-transparent blur-3xl" />
            </>
          ) : (
            <>
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[400px] bg-gradient-to-b from-white/10 via-slate-400/5 to-transparent blur-3xl" />
              <div className="absolute inset-0 opacity-[0.04]" style={{ backgroundImage: `radial-gradient(rgba(255, 255, 255, 0.7) 1px, transparent 1px)`, backgroundSize: '28px 28px' }} />
            </>
          )}
        </div>

        <div className="relative z-10 max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/10 border border-white/20 backdrop-blur-md mb-6">
                <Sparkles className="w-4 h-4 text-[#C8CDD4]" />
                <span className="text-[11.5px] font-bold tracking-[0.22em] text-[#C8CDD4] uppercase">
                  {eyebrowText}
                </span>
              </div>

              <h1 className="text-4xl sm:text-6xl lg:text-[60px] font-extrabold tracking-tight text-white leading-[1.1]">
                <span>{heroSpan1}</span>
                <span className="bg-gradient-to-r from-white via-[#C8CDD4] to-[#8E97A6] bg-clip-text text-transparent">
                  {heroSpan2}
                </span>
              </h1>

              <p className="mt-6 text-lg sm:text-xl text-slate-300 leading-relaxed font-normal">
                {heroDescription}
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-4 sm:gap-6">
                <AnimatedButton href="/contact" size="md" showArrow={true}>
                  Connect With Our Leadership
                </AnimatedButton>
                <div className="flex items-center gap-2 text-sm text-slate-300 font-medium">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>ISO 27001 &amp; ISO 9001 Certified Enterprise</span>
                </div>
              </div>
            </div>

            {/* Right Column: Hero Illustration or Floating 3D Vector Graphic */}
            <div className="lg:col-span-5 flex justify-center lg:justify-end items-center relative py-6">
              <div className="absolute w-72 h-72 sm:w-96 sm:h-96 rounded-full bg-gradient-to-tr from-white/10 via-slate-400/5 to-transparent blur-3xl pointer-events-none select-none" />
              {isTransparentGraphic || (heroImage && (heroImage.includes('testimonial') || heroImage.endsWith('.webp') || heroImage.endsWith('.svg'))) ? (
                <div className="relative z-10 w-full flex items-center justify-center py-2">
                  <img 
                    src={heroImage || "/images/testimonial.webp"}
                    alt={`${pageTitle} Illustration`}
                    className="w-full max-w-[420px] sm:max-w-[480px] h-auto object-contain drop-shadow-[0_25px_50px_rgba(0,0,0,0.6)] transform hover:scale-105 transition-transform duration-500"
                  />
                </div>
              ) : (
                <div className="relative z-10 w-full max-w-lg rounded-3xl overflow-hidden border border-white/20 shadow-[0_25px_60px_rgba(0,0,0,0.5)] transform hover:scale-[1.02] transition-transform duration-500 bg-[#0d121d]">
                  <Image 
                    src={heroImage || "/images/about_hero_illustration.jpg"}
                    alt={`${pageTitle} Illustration`}
                    width={600}
                    height={450}
                    className="w-full h-auto object-cover"
                    priority
                  />
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Section */}
      {items.length > 0 && (
        <section className="py-20 sm:py-28 px-4 sm:px-6 lg:px-10 bg-[#090A0E] border-t border-white/10 text-white">
          <div className="max-w-7xl mx-auto">
            <div className="max-w-3xl mb-14">
              <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
                <span>{pageTitle === 'Client Testimonials' ? 'Verified ' : 'Core Pillars of '}</span>
                <span className="bg-gradient-to-r from-white via-[#C8CDD4] to-[#8E97A6] bg-clip-text text-transparent">
                  {pageTitle}
                </span>
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {items.map((item, idx) => {
                const itemHref = item.href || (item.slug ? `/blog/${item.slug}` : null);
                const CardWrapper = itemHref ? Link : 'div';
                const wrapperProps = itemHref ? { href: itemHref } : {};
                const isTestimonialCard = Boolean(item.author || item.name || pageTitle === 'Client Testimonials');

                return (
                  <CardWrapper 
                    key={idx}
                    {...wrapperProps}
                    className={`group p-8 sm:p-9 rounded-3xl bg-[#0E1118] border border-white/10 hover:border-white/25 shadow-xl transition-all duration-300 flex flex-col justify-between ${itemHref ? 'cursor-pointer' : ''}`}
                  >
                    {isTestimonialCard ? (
                      <div className="flex flex-col justify-between h-full">
                        <div>
                          {/* Large SVG Quote Mark Matching Screenshot */}
                          <svg 
                            className="w-10 h-10 sm:w-12 sm:h-12 text-white/20 group-hover:text-white/40 mb-6 transition-colors flex-shrink-0" 
                            viewBox="0 0 24 24" 
                            fill="currentColor"
                            aria-hidden="true"
                          >
                            <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                          </svg>

                          {/* Review Text */}
                          <p className="text-base sm:text-[16.5px] text-[#C8CDD4] leading-relaxed font-normal mb-8">
                            {item.description || item.quote}
                          </p>
                        </div>

                        {/* Author Info */}
                        <div className="pt-5 border-t border-white/[0.08]">
                          <h3 className="text-lg sm:text-xl font-bold text-white tracking-tight group-hover:text-[#C8CDD4] transition-colors">
                            {item.author || item.name || item.title}
                          </h3>
                          {(item.role || item.company) && (
                            <p className="text-xs text-[#8E97A6] font-medium mt-1">
                              {[item.role, item.company].filter(Boolean).join(' • ')}
                            </p>
                          )}
                        </div>
                      </div>
                    ) : (
                      <>
                        <div>
                          {item.image ? (
                            <div className="w-full aspect-[16/10] rounded-2xl overflow-hidden mb-6 border border-white/10 shadow-sm bg-black/40 group-hover:shadow-md transition-all">
                              <img 
                                src={item.image} 
                                alt={item.title} 
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                              />
                            </div>
                          ) : (
                            <div className="w-12 h-12 rounded-2xl bg-white/10 border border-white/15 text-[#C8CDD4] flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                              <Sparkles className="w-6 h-6 text-[#C8CDD4]" />
                            </div>
                          )}
                          <h3 className="text-xl font-bold text-white mb-2 tracking-tight group-hover:text-[#C8CDD4] transition-colors">
                            {item.title}
                          </h3>
                          {item.description && (
                            <p className="text-sm text-[#A6B0BE] leading-relaxed font-normal">
                              {item.description}
                            </p>
                          )}
                        </div>

                        {(itemHref || item.showButton || item.buttonText) && !item.hideFooter && (
                          <div className="mt-6 pt-4 border-t border-white/[0.08] flex items-center justify-between">
                            <span className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#000000] text-white text-xs font-bold border border-white/20 group-hover:bg-white group-hover:text-black transition-all shadow-sm">
                              <span>{item.buttonText || 'Read More'}</span>
                              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                            </span>
                          </div>
                        )}
                      </>
                    )}
                  </CardWrapper>
                );
              })}
            </div>
          </div>
        </section>
      )}

      <ContactSection />
      <Footer />
    </div>
  );
}
