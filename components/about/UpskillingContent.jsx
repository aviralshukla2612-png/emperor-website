'use client';

import { useState } from 'react';
import Link from 'next/link';
import { 
  Users, 
  Smile, 
  Sparkles, 
  Layers, 
  Cpu, 
  TrendingUp, 
  Award, 
  ShieldCheck, 
  Rocket, 
  RefreshCw, 
  GraduationCap, 
  Coins, 
  BookOpen, 
  HeartHandshake, 
  ArrowRight,
  ArrowUpRight,
  Calendar,
  CheckCircle2,
  ChevronRight
} from 'lucide-react';
import Navbar from '../Navbar';
import Footer from '../Footer';

// 5 Main Benefit Pillars (Screenshots 2 & 3)
const DETAILED_BENEFITS = [
  {
    title: 'Upskilling/Reskilling improves Employee Satisfaction',
    description: "Most of the time, people change jobs if they find their job responsibilities stagnant or monotonous. Enthusiastic employees who always look for challenging job roles can be encouraged to work with an organization for a longer time by offering continuous learning and development. Emperor offers great opportunities to the employees for upskilling and reskilling to keep their productivity and quality of output high.",
    icon: Smile,
    gradient: 'from-white/20 via-white/10 to-transparent',
    shadowColor: 'rgba(0,0,0,0.5)',
    iconBg: 'from-white/10 to-white/5',
    iconBorder: 'border-white/15',
    iconColor: 'text-[#C8CDD4]'
  },
  {
    title: 'Employees can diversify their offerings',
    description: "With the ever-changing business demands, new technologies and high competition in the industry, upskilling becomes important to keep pace. One can acquire new skills or learn new technologies to stay agile in the competitive market. Upskilling and reskilling allows the employees to future-proof their career and stay ahead of the competition.",
    icon: Layers,
    gradient: 'from-white/20 via-white/10 to-transparent',
    shadowColor: 'rgba(0,0,0,0.5)',
    iconBg: 'from-white/10 to-white/5',
    iconBorder: 'border-white/15',
    iconColor: 'text-[#C8CDD4]'
  },
  {
    title: 'Stay updated with the latest tools and technologies',
    description: "With advancements in technology, the latest tools and techniques have been reshaping the workplace in multiple ways. Modern technologies have eliminated repetitive tasks and most of the jobs are likely to be replaced by the future-ready technologies. Certification courses provide deeper learning for professionals who want to grow beyond their current expertise.",
    icon: Cpu,
    gradient: 'from-white/20 via-white/10 to-transparent',
    shadowColor: 'rgba(0,0,0,0.5)',
    iconBg: 'from-white/10 to-white/5',
    iconBorder: 'border-white/15',
    iconColor: 'text-[#C8CDD4]'
  },
  {
    title: "Improved workers' productivity",
    description: "One of the obvious benefits of upskilling is to increase the employees' productivity, which ultimately helps in the overall development and personal as well as professional growth of an individual. The employees need to have the best knowledge and skills to do their best at their job. Upskilling can upgrade their knowledge and boost their productivity.",
    icon: TrendingUp,
    gradient: 'from-white/20 via-white/10 to-transparent',
    shadowColor: 'rgba(0,0,0,0.5)',
    iconBg: 'from-white/10 to-white/5',
    iconBorder: 'border-white/15',
    iconColor: 'text-[#C8CDD4]'
  },
  {
    title: 'Client Satisfaction',
    description: "Upskilled and happy employees would work with their efficiency to make your customers satisfied and happy. Loyal employees will leave no stone unturned to deliver excellent service to the clients that results in repeat business from old and existing customers.",
    icon: Award,
    gradient: 'from-white/20 via-white/10 to-transparent',
    shadowColor: 'rgba(0,0,0,0.5)',
    iconBg: 'from-white/10 to-white/5',
    iconBorder: 'border-white/15',
    iconColor: 'text-[#C8CDD4]'
  }
];

// Employee Benefits (Screenshot 4)
const EMPLOYEE_BENEFITS = [
  {
    title: 'Perform their jobs better',
    icon: Award,
    color: 'text-[#C8CDD4]',
    bgColor: 'bg-white/[0.05]',
    borderColor: 'border-white/15'
  },
  {
    title: 'Boosted confidence and morale',
    icon: Rocket,
    color: 'text-[#C8CDD4]',
    bgColor: 'bg-white/[0.05]',
    borderColor: 'border-white/15'
  },
  {
    title: 'Career growth',
    icon: TrendingUp,
    color: 'text-[#C8CDD4]',
    bgColor: 'bg-white/[0.05]',
    borderColor: 'border-white/15'
  },
  {
    title: 'Increased adaptability & flexibility',
    icon: RefreshCw,
    color: 'text-[#C8CDD4]',
    bgColor: 'bg-white/[0.05]',
    borderColor: 'border-white/15'
  }
];

// Employer Benefits (Screenshot 4)
const EMPLOYER_BENEFITS = [
  {
    title: 'Well-equipped workforce',
    icon: Users,
    color: 'text-[#C8CDD4]',
    bgColor: 'bg-white/[0.05]',
    borderColor: 'border-white/15'
  },
  {
    title: 'Employee retention and engagement',
    icon: HeartHandshake,
    color: 'text-[#C8CDD4]',
    bgColor: 'bg-white/[0.05]',
    borderColor: 'border-white/15'
  },
  {
    title: 'Cost savings',
    icon: Coins,
    color: 'text-[#C8CDD4]',
    bgColor: 'bg-white/[0.05]',
    borderColor: 'border-white/15'
  },
  {
    title: 'A culture of learning and development',
    icon: GraduationCap,
    color: 'text-[#C8CDD4]',
    bgColor: 'bg-white/[0.05]',
    borderColor: 'border-white/15'
  }
];

// Blog Posts (Matching User Screenshot)
const LATEST_BLOGS = [
  {
    title: 'How to Choose the Best Website Development Company for Your Business in 2026',
    image: '/images/how-to-choose-best-website-development-company.jpeg',
    slug: 'how-to-choose-the-best-website-development-company-for-your-business-in-2026'
  },
  {
    title: 'Laravel 11 vs ASP.NET Core 8: Enterprise Performance Benchmarks',
    image: '/images/coming_soon_blog.jpg',
    slug: ''
  },
  {
    title: 'Designing Zero-Downtime Microservices with Event-Driven Kafka',
    image: '/images/coming_soon_blog.jpg',
    slug: ''
  }
];

export default function UpskillingContent() {
  return (
    <div className="bg-[#06070A] text-white min-h-screen selection:bg-white/20 selection:text-white">
      <Navbar />

      <main className="relative pt-[72px]">

        {/* =========================================================================
            SECTION 1: HERO BANNER (WITH /images/upskill.png BG AND /images/us1.svg)
            ========================================================================= */}
        <section 
          className="relative pt-16 sm:pt-24 pb-20 sm:pb-28 px-4 sm:px-6 lg:px-12 bg-cover bg-center overflow-hidden border-b border-white/10"
          style={{ backgroundImage: "url('/images/upskill.png')" }}
        >
          {/* Deep dark backdrop overlay for ultra contrast */}
          <div className="absolute inset-0 bg-[#06070A]/85 backdrop-blur-[2px] pointer-events-none" />
          
          {/* Ambient Lighting Orbs */}
          <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[320px] bg-[#38BDF8]/10 blur-[130px] pointer-events-none rounded-full" />
          <div className="absolute bottom-10 right-1/4 w-[400px] h-[280px] bg-[#818CF8]/10 blur-[120px] pointer-events-none rounded-full" />

          <div className="relative z-10 max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
              
              {/* Left Column: Heading & Content */}
              <div className="lg:col-span-6 xl:col-span-7 space-y-6">
                
                {/* Clean Breadcrumb */}
                <div className="flex items-center gap-2 text-xs sm:text-sm text-[#8E97A6] font-medium tracking-wide">
                  <Link href="/" className="hover:text-white transition-colors">Home</Link>
                  <ChevronRight className="w-3.5 h-3.5" />
                  <Link href="/about" className="hover:text-white transition-colors">About</Link>
                  <ChevronRight className="w-3.5 h-3.5" />
                  <span className="text-[#C8CDD4]">Upskilling</span>
                </div>

                <h1 className="text-3xl sm:text-5xl lg:text-[54px] font-extrabold text-white tracking-tight leading-[1.12]">
                  Upskilling and{' '}
                  <span className="bg-gradient-to-r from-white via-[#C8CDD4] to-[#8E97A6] bg-clip-text text-transparent">
                    Reskilling
                  </span>
                </h1>

                <p className="text-sm sm:text-base lg:text-[17px] text-[#A6B0BE] leading-relaxed font-normal max-w-2xl">
                  The latest technological advancements bring in new opportunities but also create challenges and skill gaps. Investing in skills improves the performance and reliability of their employees and so, our company has been creating varied learning opportunities for our workforce. When employees are offered and encouraged to advance their careers by augmenting their knowledge for their personal and professional growth, they are likely to work with the organization that provided them with support for upskilling or reskilling.
                </p>

                <div className="pt-2 flex flex-wrap items-center gap-4">
                  <Link
                    href="/contact"
                    className="btn-unified-gradient inline-flex items-center justify-center px-8 py-3.5 rounded-full text-[#090A0D] font-bold text-sm sm:text-base shadow-lg hover:scale-[1.02] active:scale-[0.98] transition-all"
                  >
                    <span>Connect with our team</span>
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Link>
                  <Link
                    href="/hire/ai-developers"
                    className="inline-flex items-center justify-center px-7 py-3.5 rounded-full border border-white/20 hover:border-white/40 text-white font-medium text-sm sm:text-base hover:bg-white/[0.05] transition-all"
                  >
                    Explore our engineers
                  </Link>
                </div>
              </div>

              {/* Right Column: Isometric Illustration (/images/us1.svg) */}
              <div className="lg:col-span-6 xl:col-span-5 flex items-center justify-center">
                <div className="w-full max-w-[460px] sm:max-w-[500px] relative">
                  <div className="absolute inset-0 bg-gradient-to-tr from-white/10 via-slate-400/5 to-transparent blur-3xl pointer-events-none rounded-full" />
                  <img
                    src="/images/us1.svg"
                    alt="Upskilling and Reskilling Workforce"
                    className="w-full h-auto object-contain mx-auto select-none relative z-10 drop-shadow-[0_20px_45px_rgba(0,0,0,0.6)]"
                  />
                </div>
              </div>

            </div>
          </div>
        </section>


        {/* =========================================================================
            SECTION 2: WHAT ARE THE BENEFITS OF UPSKILLING? (5 COLORFUL BORDER CARDS)
            ========================================================================= */}
        <section className="py-20 sm:py-26 px-4 sm:px-6 lg:px-12 bg-[#090A0E] border-b border-white/10 relative overflow-hidden">
          <div className="absolute top-1/3 right-10 w-[450px] h-[300px] bg-white/[0.02] blur-[120px] pointer-events-none rounded-full" />

          <div className="relative z-10 max-w-7xl mx-auto">
            
            <div className="mb-14 sm:mb-18">
              <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-extrabold text-white tracking-tight leading-tight mb-4">
                What are the benefits of{' '}
                <span className="bg-gradient-to-r from-white via-[#C8CDD4] to-[#8E97A6] bg-clip-text text-transparent">
                  upskilling?
                </span>
              </h2>
              <p className="text-sm sm:text-base lg:text-[17px] text-[#8E97A6] max-w-3xl leading-relaxed font-normal">
                Continuous education empowers engineering talent to excel, adapt rapidly to modern frameworks, and deliver world-class client solutions.
              </p>
            </div>

            {/* Grid of 5 Detailed Cards with Vibrant Colorful Gradient Borders */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {DETAILED_BENEFITS.map((benefit, idx) => {
                const Icon = benefit.icon;
                return (
                  <div 
                    key={idx}
                    className={`p-[1.5px] rounded-2xl bg-gradient-to-br ${benefit.gradient} shadow-[0_4px_25px_${benefit.shadowColor}] hover:shadow-[0_8px_35px_${benefit.shadowColor}] transition-all duration-300 hover:-translate-y-1 group flex flex-col`}
                  >
                    <div className="bg-[#0B0E17] rounded-[14.5px] p-7 sm:p-8 h-full flex flex-col justify-between">
                      <div>
                        <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${benefit.iconBg} border ${benefit.iconBorder} text-white flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                          <Icon className={`w-6 h-6 ${benefit.iconColor}`} />
                        </div>
                        <h3 className="text-lg sm:text-xl font-bold text-white mb-3.5 tracking-tight leading-snug">
                          {benefit.title}
                        </h3>
                        <p className="text-sm sm:text-[14.5px] text-[#8E97A6] leading-relaxed font-normal">
                          {benefit.description}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

          </div>
        </section>


        {/* =========================================================================
            SECTION 3: EMPEROR UPSKILLING PROGRAM (WITH /images/us2.svg ILLUSTRATION)
            ========================================================================= */}
        <section className="py-20 sm:py-26 px-4 sm:px-6 lg:px-12 bg-[#06070A] border-b border-white/10 relative overflow-hidden">
          <div className="absolute top-1/2 left-10 w-[450px] h-[320px] bg-white/[0.02] blur-[130px] pointer-events-none rounded-full" />

          <div className="relative z-10 max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
              
              {/* Left Column: Heading & Comprehensive Text */}
              <div className="lg:col-span-7 space-y-6">
                <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-extrabold text-white tracking-tight leading-tight">
                  Emperor{' '}
                  <span className="bg-gradient-to-r from-white via-[#C8CDD4] to-[#8E97A6] bg-clip-text text-transparent">
                    Upskilling Program
                  </span>
                </h2>

                <p className="text-sm sm:text-base lg:text-[16.5px] text-[#A6B0BE] leading-relaxed font-normal">
                  We have introduced a culture of learning in the workplace to help employees grasp new technologies and gain knowledge about the latest advancements in different technologies. We encourage our employees to learn new skills, enhance their skills and knowledge through online courses, and we conduct training sessions for our people.
                </p>

                <p className="text-sm sm:text-base lg:text-[16.5px] text-[#A6B0BE] leading-relaxed font-normal">
                  We have extended the learning budgets for making a commitment to upskill and reskill our workforce. We love to equip our employees with exciting learning opportunities. Whether the employees want to be trained in a different department or enhance their skills in the field they are currently working in, we provide exceptional support to them to help them upgrade their skills and knowledge.
                </p>

                <div className="pt-2 flex items-center gap-6">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-lg bg-white/10 border border-white/20 flex items-center justify-center text-[#C8CDD4]">
                      <CheckCircle2 className="w-5 h-5" />
                    </div>
                    <span className="text-sm font-semibold text-slate-200">100% Course Fee Reimbursement</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-lg bg-white/10 border border-white/20 flex items-center justify-center text-[#C8CDD4]">
                      <CheckCircle2 className="w-5 h-5" />
                    </div>
                    <span className="text-sm font-semibold text-slate-200">Official Cloud & AI Labs</span>
                  </div>
                </div>
              </div>

              {/* Right Column: Isometric Illustration (/images/us2.svg) */}
              <div className="lg:col-span-5 flex items-center justify-center">
                <div className="w-full max-w-[480px] sm:max-w-[520px] relative flex items-center justify-center">
                  <div className="absolute inset-0 bg-gradient-to-tr from-white/10 via-slate-400/5 to-transparent blur-3xl pointer-events-none rounded-full" />
                  <img
                    src="/images/us2.svg"
                    alt="Emperor Upskilling Program Lifecycle & Metrics"
                    className="w-full h-auto object-contain mx-auto select-none relative z-10 drop-shadow-[0_20px_45px_rgba(0,0,0,0.6)]"
                  />
                </div>
              </div>

            </div>
          </div>
        </section>


        {/* =========================================================================
            SECTION 4: THE BENEFITS OF UPSKILLING (CATEGORIZED BADGES)
            ========================================================================= */}
        <section className="py-20 sm:py-26 px-4 sm:px-6 lg:px-12 bg-[#090A0E] border-b border-white/10 relative overflow-hidden">
          <div className="relative z-10 max-w-7xl mx-auto">
            
            <div className="mb-14 sm:mb-18">
              <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-extrabold text-white tracking-tight leading-tight mb-4">
                The Benefits of{' '}
                <span className="bg-gradient-to-r from-white via-[#C8CDD4] to-[#8E97A6] bg-clip-text text-transparent">
                  Upskilling
                </span>
              </h2>
              <p className="text-sm sm:text-base lg:text-[17px] text-[#8E97A6] max-w-3xl leading-relaxed font-normal">
                How our commitment to employee growth creates dual value for both our software engineers and enterprise clients.
              </p>
            </div>

            {/* Dual Benefits Categorized: For Employees & For Employer */}
            <div className="space-y-12">
              
              {/* Category 1: For Employees */}
              <div className="space-y-5">
                <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight flex items-center gap-3">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#C8CDD4]" />
                  For Employees
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
                  {EMPLOYEE_BENEFITS.map((item, idx) => {
                    const Icon = item.icon;
                    return (
                      <div 
                        key={idx}
                        className="bg-[#0E1118]/85 hover:bg-[#131822] rounded-2xl p-5 sm:p-6 border border-white/10 hover:border-white/25 shadow-lg transition-all duration-300 hover:-translate-y-1 group flex items-center gap-4"
                      >
                        <div className={`w-12 h-12 rounded-xl ${item.bgColor} border ${item.borderColor} ${item.color} flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform duration-300`}>
                          <Icon className="w-6 h-6" />
                        </div>
                        <span className="text-sm sm:text-[15px] font-semibold text-slate-200 group-hover:text-white transition-colors leading-snug">
                          {item.title}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Category 2: For Employer */}
              <div className="space-y-5 pt-4">
                <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight flex items-center gap-3">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#C8CDD4]" />
                  For Employer
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
                  {EMPLOYER_BENEFITS.map((item, idx) => {
                    const Icon = item.icon;
                    return (
                      <div 
                        key={idx}
                        className="bg-[#0E1118]/85 hover:bg-[#131822] rounded-2xl p-5 sm:p-6 border border-white/10 hover:border-white/25 shadow-lg transition-all duration-300 hover:-translate-y-1 group flex items-center gap-4"
                      >
                        <div className={`w-12 h-12 rounded-xl ${item.bgColor} border ${item.borderColor} ${item.color} flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform duration-300`}>
                          <Icon className="w-6 h-6" />
                        </div>
                        <span className="text-sm sm:text-[15px] font-semibold text-slate-200 group-hover:text-white transition-colors leading-snug">
                          {item.title}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

            </div>

          </div>
        </section>


        {/* =========================================================================
            SECTION 5: HOW DOES THE UPSKILLING PROGRAM WORK? (WITH /images/us3.png BG)
            ========================================================================= */}
        <section 
          className="relative py-20 sm:py-28 px-4 sm:px-6 lg:px-12 bg-cover bg-center overflow-hidden border-y border-slate-200/60 shadow-inner"
          style={{ backgroundImage: "url('/images/us3.png')" }}
        >
          {/* Subtle soft backdrop layer to ensure optimal text contrast against waves */}
          <div className="absolute inset-0 bg-white/30 backdrop-blur-[1px] pointer-events-none" />
          
          <div className="relative z-10 max-w-5xl mx-auto text-center space-y-6">
            <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-extrabold text-[#0B0E17] tracking-tight leading-tight">
              How Does the{' '}
              <span className="bg-gradient-to-r from-slate-900 via-slate-700 to-slate-500 bg-clip-text text-transparent">
                Upskilling Program Work?
              </span>
            </h2>

            <p className="text-sm sm:text-base lg:text-[17px] text-[#1E293B] leading-relaxed max-w-4xl mx-auto font-medium">
              Employees associated with us can opt for online or offline courses related to their field expertise and once they obtain the certificates, we reimburse the fees for the course. Some employees have already completed courses related to Flutter, Kotlin, Python, Artificial Intelligence (AI), Big data, and digital marketing already.
            </p>

            <p className="text-sm sm:text-base lg:text-[17px] text-[#334155] leading-relaxed max-w-4xl mx-auto font-medium">
              Employees can enjoy bonuses and incentives for availing the courses. We have prepared a list of courses from Udemy, Coursera, etc. and employees can pick them by getting approval from the Reporting manager. Enhance your skills without worrying about the fees. We've got you covered! Employees take care of gaining new skills and we will take care of the fees. Learn and grow with us.
            </p>

            <div className="pt-4 flex items-center justify-center">
              <Link
                href="/about/careers"
                className="inline-flex items-center justify-center px-8 py-3.5 rounded-full bg-[#0B0E17] hover:bg-slate-800 text-white font-bold text-sm sm:text-base shadow-xl hover:scale-[1.02] active:scale-[0.98] transition-all"
              >
                <span>Join our engineering team</span>
                <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </div>
          </div>
        </section>


        {/* =========================================================================
            SECTION 6: LATEST INSIGHTS IN AI (OUR BLOG AT THE END)
            ========================================================================= */}
        <section className="py-20 sm:py-26 px-4 sm:px-6 lg:px-12 bg-[#06070A] border-b border-white/10 relative overflow-hidden">
          <div className="relative z-10 max-w-7xl mx-auto">
            
            {/* Header with Heading & View All Button */}
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12 sm:mb-16">
              <div>
                <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-extrabold text-white tracking-tight leading-tight mb-2">
                  Latest Insights in{' '}
                  <span className="bg-gradient-to-r from-white via-[#C8CDD4] to-slate-400 bg-clip-text text-transparent">
                    AI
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

            {/* 3 Blog Cards Grid (Matching User Screenshot) */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {LATEST_BLOGS.map((blog, idx) => {
                const itemHref = blog.slug ? `/blog/${blog.slug}` : '/blog';
                return (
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
                        href={itemHref}
                        className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#000000] text-white text-xs font-bold border border-white/20 hover:bg-white hover:text-black transition-all shadow-sm"
                      >
                        <span>Read More</span>
                        <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>

          </div>
        </section>


        {/* =========================================================================
            SECTION 7: CLOSING CALL TO ACTION BANNER (HIGH-TECH DISPATCH)
            ========================================================================= */}
        <section className="py-20 sm:py-24 px-4 sm:px-6 lg:px-12 bg-[#090A0E] relative overflow-hidden">
          <div className="max-w-5xl mx-auto text-center space-y-6">
            <h2 className="text-3xl sm:text-4xl lg:text-[46px] font-extrabold text-white tracking-tight leading-tight">
              Ready to build with{' '}
              <span className="bg-gradient-to-r from-white via-[#C8CDD4] to-slate-400 bg-clip-text text-transparent">
                top engineering talent?
              </span>
            </h2>
            <p className="text-sm sm:text-base lg:text-lg text-[#8E97A6] max-w-2xl mx-auto leading-relaxed">
              Our upskilled engineers are ready for immediate deployment to scale your software products, AI platforms, and cloud infrastructure.
            </p>
            <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
              <Link
                href="/contact"
                className="btn-unified-gradient inline-flex items-center justify-center px-9 py-4 rounded-full text-[#090A0D] font-bold text-base shadow-xl hover:scale-[1.02] active:scale-[0.98] transition-all"
              >
                <span>Hire Developers Now</span>
                <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
              <Link
                href="/about/methodology"
                className="inline-flex items-center justify-center px-8 py-4 rounded-full border border-white/20 hover:border-white/40 text-white font-medium text-base hover:bg-white/[0.05] transition-all"
              >
                Explore Methodology
              </Link>
            </div>
          </div>
        </section>

      </main>

      <Footer />
    </div>
  );
}
