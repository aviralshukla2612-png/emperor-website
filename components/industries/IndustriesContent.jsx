'use client';

import React from 'react';
import Link from 'next/link';
import Navbar from '../Navbar';
import Footer from '../Footer';
import ContactSection from '../ContactSection';
import {
  ChevronRight,
  ArrowRight,
  Building2,
  Landmark,
  HeartPulse,
  Truck,
  ShoppingBag,
  GraduationCap,
  HeartHandshake,
  FileSpreadsheet,
  MapPin,
  Users2,
  ShieldCheck,
  Zap,
  Award,
  ArrowUpRight,
  HandCoins,
  Code2,
  BadgeDollarSign,
  Workflow,
  ClipboardCheck,
  Headset
} from 'lucide-react';

const INDUSTRIES_LIST = [
  {
    id: 'real-estate',
    title: 'Real estate',
    icon: Building2,
    iconColor: 'text-[#C8CDD4]',
    iconBg: 'bg-white/[0.05]',
    iconBorder: 'border-white/15',
    hoverBorder: 'hover:border-white/30',
    description:
      'The real estate industry is increasingly relying on digital platforms to meet customer expectations for transparency, accessibility, and faster decision-making. We provide solutions that empower real estate businesses with smart property management solutions, lead management, and AI-driven analytics that streamline operations.',
    href: '/industries/real-estate',
    badge: 'PropTech'
  },
  {
    id: 'fintech',
    title: 'Fintech',
    icon: Landmark,
    iconColor: 'text-[#C8CDD4]',
    iconBg: 'bg-white/[0.05]',
    iconBorder: 'border-white/15',
    hoverBorder: 'hover:border-white/30',
    description:
      'Fintech innovation is about trust, speed, and compliance. At Emperor, we bring our expertise in building robust digital platforms, loan management systems, payment solutions, and intelligent analytics to help fintech companies combat fraud, streamline their operations, and ensure regulatory compliance.',
    href: '/industries/fintech',
    badge: 'Banking & DeFi'
  },
  {
    id: 'healthcare',
    title: 'Healthcare',
    icon: HeartPulse,
    iconColor: 'text-[#C8CDD4]',
    iconBg: 'bg-white/[0.05]',
    iconBorder: 'border-white/15',
    hoverBorder: 'hover:border-white/30',
    description:
      'Healthcare is evolving fast, and technology and AI play a vital role in making care more accessible and affordable. We help healthcare organizations modernize operations, enhance patient experiences, and ensure compliance with global standards like HIPAA, HITECH, and DICOM, empowering a healthier, data-driven future.',
    href: '/industries/healthcare',
    badge: 'HealthTech & HIPAA'
  },
  {
    id: 'logistics',
    title: 'Supply Chain & Logistics',
    icon: Truck,
    iconColor: 'text-[#C8CDD4]',
    iconBg: 'bg-white/[0.05]',
    iconBorder: 'border-white/15',
    hoverBorder: 'hover:border-white/30',
    description:
      'Modern logistics demands visibility, accuracy, and speed. Emperor has niche experience fostering collaborative supply chain software customized for your business. Our solutions optimize inventory, automate processes, and ensure smarter decisions and seamless coordination from production to delivery.',
    href: '/industries/logistics',
    badge: 'TMS & Fleet AI'
  },
  {
    id: 'retail',
    title: 'Retail & eCommerce',
    icon: ShoppingBag,
    iconColor: 'text-[#C8CDD4]',
    iconBg: 'bg-white/[0.05]',
    iconBorder: 'border-white/15',
    hoverBorder: 'hover:border-white/30',
    description:
      'Retail success today is driven by personalization and agility. At Emperor, we build AI-powered, omnichannel eCommerce solutions that boost engagement, streamline post-purchase experiences, and automate workflows, helping brands deliver consistent customer delight across digital and physical touchpoints.',
    href: '/industries/retail',
    badge: 'Omnichannel & POS'
  },
  {
    id: 'education',
    title: 'Education',
    icon: GraduationCap,
    iconColor: 'text-[#C8CDD4]',
    iconBg: 'bg-white/[0.05]',
    iconBorder: 'border-white/15',
    hoverBorder: 'hover:border-white/30',
    description:
      'We partner with institutions and EdTech companies to build inclusive, data-driven platforms that enhance learning experiences, improve accessibility, and support academic transformation. We help learners, educators, and businesses transform into a performant, accessible, and affordable experience for people.',
    href: '/industries/education',
    badge: 'EdTech & LMS'
  },
  {
    id: 'non-profit',
    title: 'Non-profit',
    icon: HeartHandshake,
    iconColor: 'text-[#C8CDD4]',
    iconBg: 'bg-white/[0.05]',
    iconBorder: 'border-white/15',
    hoverBorder: 'hover:border-white/30',
    description:
      'Non-profits need technology that stretches every dollar further. We build donor management systems, volunteer coordination platforms, and impact tracking dashboards that reduce administrative overhead. Our AI-driven solutions help mission-led organizations automate outreach, streamline fundraising, and measure impact with data they can trust.',
    href: '/contact?service=non-profit',
    badge: 'Donor Management'
  },
  {
    id: 'procurement',
    title: 'Procurement',
    icon: FileSpreadsheet,
    iconColor: 'text-[#C8CDD4]',
    iconBg: 'bg-white/[0.05]',
    iconBorder: 'border-white/15',
    hoverBorder: 'hover:border-white/30',
    description:
      'Expand procurement capacities to a digital tipping point that cuts costs, improves productivity, and centralizes data at the maximum scale. Our tech geeks use AI development tools to help you score high on purchase requisitions, PO generation, vendor management, invoice approvals, and predict demand and supply accurately.',
    href: '/contact?service=procurement',
    badge: 'Spend Analytics'
  },
  {
    id: 'gis',
    title: 'GIS (Geographical Information System)',
    icon: MapPin,
    iconColor: 'text-[#C8CDD4]',
    iconBg: 'bg-white/[0.05]',
    iconBorder: 'border-white/15',
    hoverBorder: 'hover:border-white/30',
    description:
      'Location intelligence is transforming how businesses plan, operate, and grow. We build GIS-powered platforms that map assets, analyze spatial data, and visualize territories. Our solutions help organizations make smarter location-based decisions and unlock geographic insights that drive growth.',
    href: '/industries/gis',
    badge: 'Spatial Intelligence'
  },
  {
    id: 'human-resource',
    title: 'Human Resource',
    icon: Users2,
    iconColor: 'text-[#C8CDD4]',
    iconBg: 'bg-white/[0.05]',
    iconBorder: 'border-white/15',
    hoverBorder: 'hover:border-white/30',
    description:
      'Human resource teams are under pressure to attract, retain, and engage talent efficiently. We build AI-powered HR platforms that streamline recruitment, automate onboarding, and personalize employee experiences. Our solutions help organizations reduce administrative overhead and build a more productive, more engaged workforce.',
    href: '/contact?service=human-resource',
    badge: 'HRTech & HCM'
  }
];

const TRUSTED_PILLARS = [
  {
    label: 'Gain Full Value for Money',
    icon: HandCoins,
    iconColor: 'text-[#C8CDD4]',
    circleBg: 'bg-[#0E1118]',
    circleBorder: 'border-white/15'
  },
  {
    label: 'You Have Complete Code Ownership',
    icon: Code2,
    iconColor: 'text-[#C8CDD4]',
    circleBg: 'bg-[#0E1118]',
    circleBorder: 'border-white/15'
  },
  {
    label: 'Optimum Development Costs',
    icon: BadgeDollarSign,
    iconColor: 'text-[#C8CDD4]',
    circleBg: 'bg-[#0E1118]',
    circleBorder: 'border-white/15'
  },
  {
    label: 'Agile Project Management',
    icon: Workflow,
    iconColor: 'text-[#C8CDD4]',
    circleBg: 'bg-[#0E1118]',
    circleBorder: 'border-white/15'
  },
  {
    label: 'Documented Deliverables',
    icon: ClipboardCheck,
    iconColor: 'text-[#C8CDD4]',
    circleBg: 'bg-[#0E1118]',
    circleBorder: 'border-white/15'
  },
  {
    label: '360 Tech Support',
    icon: Headset,
    iconColor: 'text-[#C8CDD4]',
    circleBg: 'bg-[#0E1118]',
    circleBorder: 'border-white/15'
  }
];


const BLOG_POSTS = [
  {
    title: 'How to Choose the Best Website Development Company for Your Business in 2026',
    image: '/images/how-to-choose-best-website-development-company.jpeg',
    href: '/blog/how-to-choose-the-best-website-development-company-for-your-business-in-2026'
  },
  {
    title: 'Laravel 11 vs ASP.NET Core 8: Enterprise Performance Benchmarks',
    image: '/images/coming_soon_blog.jpg',
    href: '/blog'
  },
  {
    title: 'Designing Zero-Downtime Microservices with Event-Driven Kafka',
    image: '/images/coming_soon_blog.jpg',
    href: '/blog'
  }
];

export default function IndustriesContent() {
  return (
    <div className="min-h-screen bg-[#06070A] text-white selection:bg-blue-600/30 selection:text-white">
      <Navbar />

      <main className="relative z-10">
        
        {/* =========================================================================
            SECTION 1: HERO SECTION (WITH /images/indus1.png BG & industries.svg ILLUSTRATION)
            ========================================================================= */}
        <section className="relative pt-32 pb-20 sm:pt-40 sm:pb-28 px-4 sm:px-6 lg:px-12 border-b border-white/10 overflow-hidden bg-[#06070A]">
          {/* Hero Background Panoramic Banner (/images/indus1.png) */}
          <div className="absolute inset-0 pointer-events-none select-none overflow-hidden">
            <img
              src="/images/indus1.png"
              alt=""
              className="w-full h-full object-cover object-center opacity-45 sm:opacity-55 scale-105"
            />
            {/* Subtle Gradient Overlays for High Legibility & Seamless Header/Border Blending */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#06070A]/95 via-[#06070A]/85 to-[#06070A]/50" />
            <div className="absolute inset-0 bg-gradient-to-b from-[#06070A]/90 via-transparent to-[#06070A]" />
          </div>

          {/* Ambient Lighting Gradients */}
          <div className="absolute top-1/4 left-1/4 w-[500px] h-[400px] bg-blue-600/[0.04] blur-[150px] pointer-events-none rounded-full" />
          <div className="absolute bottom-10 right-10 w-[450px] h-[350px] bg-purple-600/[0.04] blur-[150px] pointer-events-none rounded-full" />

          {/* Subtle Grid Lines */}
          <div 
            className="absolute inset-0 opacity-[0.03] pointer-events-none"
            style={{
              backgroundImage: 'radial-gradient(rgba(255, 255, 255, 0.7) 1px, transparent 1px)',
              backgroundSize: '32px 32px'
            }}
          />

          <div className="relative z-10 max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
              
              {/* Left Column: Heading, Paragraph, CTA */}
              <div className="lg:col-span-7 space-y-6">
                
                {/* Breadcrumbs */}
                <div className="flex items-center gap-2 text-xs sm:text-sm text-[#8E97A6] font-medium tracking-wide">
                  <Link href="/" className="hover:text-white transition-colors">Home</Link>
                  <ChevronRight className="w-3.5 h-3.5" />
                  <span className="text-[#C8CDD4]">Industries</span>
                </div>

                <h1 className="text-3xl sm:text-5xl lg:text-[56px] font-extrabold text-white tracking-tight leading-[1.12]">
                  Industry-Led Digital{' '}
                  <span className="bg-gradient-to-r from-white via-[#C8CDD4] to-[#8E97A6] bg-clip-text text-transparent">
                    Innovations
                  </span>
                </h1>

                <p className="text-base sm:text-lg lg:text-[18px] text-[#A6B0BE] leading-relaxed font-normal max-w-2xl">
                  We help you navigate the heart of your business challenges, delivering end-to-end digital transformation specific to your industry needs.
                </p>

                <div className="pt-2 flex flex-wrap items-center gap-4">
                  <Link
                    href="/contact"
                    className="btn-unified-gradient inline-flex items-center justify-center px-8 py-4 rounded-full text-[#090A0D] font-bold text-sm sm:text-base shadow-lg hover:scale-[1.02] active:scale-[0.98] transition-all"
                  >
                    <span>Talk To Our Experts</span>
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Link>
                  <a
                    href="#industries-grid"
                    className="inline-flex items-center justify-center px-7 py-4 rounded-full border border-white/20 hover:border-white/40 text-white font-medium text-sm sm:text-base hover:bg-white/[0.05] transition-all"
                  >
                    Explore Sectors
                  </a>
                </div>

                {/* Trust Badges */}
                <div className="pt-6 border-t border-white/10 flex flex-wrap items-center gap-6 text-xs text-[#8E97A6]">
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-emerald-400" />
                    <span>Regulatory & Compliance Built-In</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Zap className="w-4 h-4 text-amber-400" />
                    <span>AI-Driven Automation</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Award className="w-4 h-4 text-blue-400" />
                    <span>Enterprise SLAs</span>
                  </div>
                </div>

              </div>

              {/* Right Column: Isometric Illustration (/images/industries.svg) */}
              <div className="lg:col-span-5 flex items-center justify-center">
                <div className="w-full max-w-[500px] relative flex items-center justify-center">
                  <div className="absolute inset-0 bg-gradient-to-tr from-white/10 via-slate-400/5 to-transparent blur-3xl pointer-events-none rounded-full" />
                  <img
                    src="/images/industries.svg"
                    alt="Industry-Led Digital Innovations"
                    className="w-full h-auto object-contain mx-auto select-none relative z-10 drop-shadow-[0_20px_45px_rgba(0,0,0,0.6)] hover:scale-[1.02] transition-transform duration-500"
                  />
                </div>
              </div>

            </div>
          </div>
        </section>


        {/* =========================================================================
            SECTION 2: INDUSTRIES WE SERVE (10 BESPOKE INDUSTRY CARDS)
            ========================================================================= */}
        <section id="industries-grid" className="py-20 sm:py-28 px-4 sm:px-6 lg:px-12 bg-[#090A0E] border-b border-white/10 relative overflow-hidden">
          <div className="relative z-10 max-w-7xl mx-auto">
            
            {/* Section Header */}
            <div className="mb-14 sm:mb-20 max-w-3xl">
              <h2 className="text-3xl sm:text-4xl lg:text-[46px] font-extrabold text-white tracking-tight leading-tight mb-4">
                Industries We{' '}
                <span className="bg-gradient-to-r from-white via-[#C8CDD4] to-[#8E97A6] bg-clip-text text-transparent">
                  Serve
                </span>
              </h2>
              <p className="text-sm sm:text-base lg:text-[17px] text-[#8E97A6] leading-relaxed font-normal">
                Explore industry-specific solutions where we dive deep into your challenges, design tailored workflows, and enhance your business processes for maximum efficiency.
              </p>
            </div>

            {/* 10 Industry Cards Grid (2 Columns, Matching User Screenshots) */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
              {INDUSTRIES_LIST.map((ind) => {
                const Icon = ind.icon;
                return (
                  <Link
                    key={ind.id}
                    href={ind.href}
                    className={`group relative p-7 sm:p-9 rounded-3xl bg-[#0E1118]/90 hover:bg-[#121622] border border-white/10 ${ind.hoverBorder} shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-1.5 flex flex-col justify-between`}
                  >
                    <div>
                      {/* Top Row: Icon & Badge */}
                      <div className="flex items-center justify-between mb-6">
                        <div className="flex items-center gap-4">
                          <div className={`w-14 h-14 rounded-2xl ${ind.iconBg} border ${ind.iconBorder} ${ind.iconColor} flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform duration-300 shadow-sm`}>
                            <Icon className="w-7 h-7" />
                          </div>
                          <div>
                            <h3 className="text-xl sm:text-2xl font-bold text-white group-hover:text-[#C8CDD4] transition-colors tracking-tight">
                              {ind.title}
                            </h3>
                            <span className="text-xs font-semibold text-[#8E97A6] tracking-wider uppercase">
                              {ind.badge}
                            </span>
                          </div>
                        </div>

                        <div className="w-9 h-9 rounded-full bg-white/[0.04] border border-white/10 flex items-center justify-center text-[#8E97A6] group-hover:text-white group-hover:bg-white/10 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all">
                          <ArrowUpRight className="w-4 h-4" />
                        </div>
                      </div>

                      {/* Card Content Description */}
                      <p className="text-sm sm:text-[15.5px] text-[#A6B0BE] leading-relaxed font-normal">
                        {ind.description}
                      </p>
                    </div>

                    {/* Bottom Link Footnote */}
                    <div className="mt-8 pt-5 border-t border-white/[0.08] flex items-center justify-between text-xs sm:text-sm font-semibold text-[#8E97A6] group-hover:text-white transition-colors">
                      <span>Explore {ind.title} Solutions</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </Link>
                );
              })}
            </div>

          </div>
        </section>


        {/* =========================================================================
            SECTION 3: YOUR TRUSTED SOFTWARE DEVELOPMENT FIRM (6 CIRCULAR FEATURES)
            ========================================================================= */}
        <section className="py-20 sm:py-28 px-4 sm:px-6 lg:px-12 bg-[#06070A] border-b border-white/10 relative overflow-hidden">
          <div className="relative z-10 max-w-7xl mx-auto text-center">
            
            <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-extrabold text-white tracking-tight leading-tight mb-16 sm:mb-20">
              Your Trusted Software{' '}
              <span className="bg-gradient-to-r from-white via-[#C8CDD4] to-[#8E97A6] bg-clip-text text-transparent">
                Development
              </span>{' '}
              Firm
            </h2>

            {/* Circular Feature Grid: 5 on top row, 1 centered in bottom row */}
            <div className="max-w-6xl mx-auto">
              {/* Top 5 Items */}
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-8 sm:gap-10 justify-items-center mb-10 sm:mb-14">
                {TRUSTED_PILLARS.slice(0, 5).map((pillar, idx) => {
                  const Icon = pillar.icon;
                  return (
                    <div key={idx} className="group flex flex-col items-center text-center space-y-4 max-w-[170px]">
                      <div className={`w-24 h-24 sm:w-28 sm:h-28 rounded-full ${pillar.circleBg} border ${pillar.circleBorder} flex items-center justify-center shadow-[0_10px_30px_rgba(0,0,0,0.5)] group-hover:scale-110 group-hover:shadow-[0_15px_35px_rgba(0,0,0,0.7)] transition-all duration-300 relative`}>
                        <div className="absolute inset-0 rounded-full bg-white/[0.02] group-hover:bg-white/[0.06] transition-colors" />
                        <Icon className={`w-10 h-10 sm:w-11 sm:h-11 ${pillar.iconColor} transition-transform duration-300 group-hover:scale-105`} strokeWidth={1.75} />
                      </div>
                      <p className="text-sm sm:text-base font-semibold text-slate-200 group-hover:text-white transition-colors leading-snug">
                        {pillar.label}
                      </p>
                    </div>
                  );
                })}
              </div>

              {/* Bottom Centered Item (360 Tech Support) */}
              <div className="flex justify-center">
                {TRUSTED_PILLARS.slice(5).map((pillar, idx) => {
                  const Icon = pillar.icon;
                  return (
                    <div key={idx} className="group flex flex-col items-center text-center space-y-4 max-w-[170px]">
                      <div className={`w-24 h-24 sm:w-28 sm:h-28 rounded-full ${pillar.circleBg} border ${pillar.circleBorder} flex items-center justify-center shadow-[0_10px_30px_rgba(0,0,0,0.5)] group-hover:scale-110 group-hover:shadow-[0_15px_35px_rgba(0,0,0,0.7)] transition-all duration-300 relative`}>
                        <div className="absolute inset-0 rounded-full bg-white/[0.02] group-hover:bg-white/[0.06] transition-colors" />
                        <Icon className={`w-10 h-10 sm:w-11 sm:h-11 ${pillar.iconColor} transition-transform duration-300 group-hover:scale-105`} strokeWidth={1.75} />
                      </div>
                      <p className="text-sm sm:text-base font-semibold text-slate-200 group-hover:text-white transition-colors leading-snug">
                        {pillar.label}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

          </div>
        </section>




        {/* =========================================================================
            SECTION 5: LATEST INSIGHTS & ENGINEERING BLOGS (MATCHING USER SCREENSHOT)
            ========================================================================= */}
        <section className="py-20 sm:py-26 px-4 sm:px-6 lg:px-12 bg-[#06070A] border-b border-white/10 relative overflow-hidden">
          <div className="relative z-10 max-w-7xl mx-auto">
            
            {/* Header with Heading & View All Button */}
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12 sm:mb-16">
              <div>
                <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-extrabold text-white tracking-tight leading-tight mb-2">
                  Latest Insights in{' '}
                  <span className="bg-gradient-to-r from-white via-[#C8CDD4] to-slate-400 bg-clip-text text-transparent">
                    Tech & AI
                  </span>
                </h2>
                <p className="text-sm sm:text-base text-[#8E97A6] font-normal">
                  Articles, framework comparisons, and engineering playbooks written by our team.
                </p>
              </div>

              <Link
                href="/blog"
                className="btn-unified-gradient inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-[#090A0D] font-bold text-sm shadow-md hover:scale-[1.02] active:scale-[0.98] transition-all self-start sm:self-auto"
              >
                <span>View All</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>

            {/* 3 Blog Cards Grid (Matching User Screenshot 2) */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {BLOG_POSTS.map((blog, idx) => (
                <div
                  key={idx}
                  className="group p-6 sm:p-7 rounded-3xl bg-[#0E1118] border border-white/10 hover:border-white/25 shadow-xl transition-all duration-300 hover:-translate-y-1.5 flex flex-col justify-between"
                >
                  <div>
                    <div className="w-full aspect-[16/10] rounded-2xl overflow-hidden mb-6 border border-white/10 bg-black/40 shadow-sm group-hover:shadow-md transition-all">
                      <img
                        src={blog.image}
                        alt={blog.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <h3 className="text-lg sm:text-xl font-bold text-white mb-3 tracking-tight group-hover:text-[#C8CDD4] transition-colors leading-snug">
                      {blog.title}
                    </h3>
                  </div>

                  <div className="mt-6 pt-4 border-t border-white/[0.08] flex items-center justify-between">
                    <Link
                      href={blog.href}
                      className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#000000] text-white text-xs font-bold border border-white/20 hover:bg-white hover:text-black transition-all shadow-sm"
                    >
                      <span>Read More</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>

          </div>
        </section>


        {/* =========================================================================
            SECTION 6: CONTACT & CONSULTATION BANNER
            ========================================================================= */}
        <ContactSection />

      </main>

      <Footer />
    </div>
  );
}
