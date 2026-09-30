'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import AnimatedButton from './ui/AnimatedButton';
import { 
  ChevronDown, 
  Sparkles, 
  Cpu, 
  Building2, 
  ArrowRight, 
  Menu, 
  X,
  Globe,
  BarChart
} from 'lucide-react';

export default function Navbar() {
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const timeoutRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleMouseEnter = (id) => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setActiveDropdown(id);
  };

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => {
      setActiveDropdown(null);
    }, 150);
  };

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-white/95 backdrop-blur-xl border-b border-slate-900/10 shadow-[0_4px_20px_rgba(0,0,0,0.03)] h-[78px]' 
          : 'bg-white/88 backdrop-blur-md border-b border-slate-900/05 h-[84px]'
      }`}
    >
      <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* ===================================================
            LOGO (Emperor E Logo + Text)
           =================================================== */}
        <Link href="/" className="flex items-center gap-3 group shrink-0">
          <div className="relative w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-slate-950 flex items-center justify-center p-1.5 shadow-sm group-hover:scale-105 transition-transform duration-250">
            <Image 
              src="/logo/logo.png" 
              alt="Emperor Smart Solution E Logo" 
              width={36} 
              height={36}
              className="object-contain"
            />
          </div>
          <div className="flex flex-col">
            <span className="text-base sm:text-lg font-black tracking-tight text-slate-950 leading-tight">
              EMPEROR
            </span>
            <span className="text-[10px] sm:text-[11px] font-bold tracking-[0.2em] text-slate-500 uppercase leading-none">
              SMART SOLUTION
            </span>
          </div>
        </Link>

        {/* ===================================================
            DESKTOP PRIMARY NAVIGATION
           =================================================== */}
        <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
          
          {/* NAV ITEM 01: AI */}
          <div 
            className="relative"
            onMouseEnter={() => handleMouseEnter('ai')}
            onMouseLeave={handleMouseLeave}
          >
            <button 
              className={`flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-[14.5px] font-semibold transition-colors ${
                activeDropdown === 'ai' ? 'text-slate-950 bg-slate-100/80' : 'text-slate-700 hover:text-slate-950 hover:bg-slate-50'
              }`}
            >
              <span>AI</span>
              <span className="px-1.5 py-0.5 rounded text-[10px] font-bold bg-slate-950 text-white tracking-wider uppercase">NEW</span>
              <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${activeDropdown === 'ai' ? 'rotate-180' : ''}`} />
            </button>

            {/* AI MEGA MENU */}
            {activeDropdown === 'ai' && (
              <div 
                className="absolute top-full left-0 mt-1 w-[680px] bg-white rounded-2xl border border-slate-200 shadow-xl p-6 grid grid-cols-2 gap-6 animate-in fade-in slide-in-from-top-2 duration-200"
                onMouseEnter={() => handleMouseEnter('ai')}
                onMouseLeave={handleMouseLeave}
              >
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3 flex items-center gap-2">
                    <Sparkles className="w-3.5 h-3.5 text-slate-800" />
                    AI Capabilities & Services
                  </div>
                  <div className="space-y-1">
                    {[
                      { title: 'Generative AI & LLMs', desc: 'Custom LLM fine-tuning, prompts & guardrails', href: '#services' },
                      { title: 'RAG Knowledge Bases', desc: 'Enterprise doc search with vector databases', href: '#services' },
                      { title: 'Autonomous AI Agents', desc: 'Multi-agent task orchestration & tool execution', href: '#services' },
                      { title: 'Computer Vision & OCR', desc: 'Document layout extraction & vision models', href: '#services' },
                    ].map((item, idx) => (
                      <Link 
                        key={idx} 
                        href={item.href}
                        className="block p-2.5 rounded-xl hover:bg-slate-50 transition-colors group"
                        onClick={() => setActiveDropdown(null)}
                      >
                        <div className="text-sm font-bold text-slate-900 group-hover:text-slate-950 flex items-center justify-between">
                          <span>{item.title}</span>
                          <ArrowRight className="w-3.5 h-3.5 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all text-slate-600" />
                        </div>
                        <div className="text-xs text-slate-500 mt-0.5">{item.desc}</div>
                      </Link>
                    ))}
                  </div>
                </div>

                <div className="bg-slate-50 rounded-xl p-4 flex flex-col justify-between border border-slate-100">
                  <div>
                    <div className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                      Enterprise AI Lab
                    </div>
                    <h4 className="text-base font-extrabold text-slate-950 mb-2">
                      Ready to build custom AI workflows?
                    </h4>
                    <p className="text-xs text-slate-600 leading-relaxed mb-4">
                      We deploy private RAG pipelines, fine-tuned Llama & Claude models, and agentic integrations with strict data privacy.
                    </p>
                  </div>
                  <Link 
                    href="/contact" 
                    className="inline-flex items-center justify-between w-full px-4 py-2.5 rounded-lg bg-slate-950 text-white text-xs font-bold hover:bg-slate-800 transition-colors"
                    onClick={() => setActiveDropdown(null)}
                  >
                    <span>Schedule AI Consultation</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            )}
          </div>

          {/* NAV ITEM 02: SERVICES */}
          <div 
            className="relative"
            onMouseEnter={() => handleMouseEnter('services')}
            onMouseLeave={handleMouseLeave}
          >
            <button 
              className={`flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-[14.5px] font-semibold transition-colors ${
                activeDropdown === 'services' ? 'text-slate-950 bg-slate-100/80' : 'text-slate-700 hover:text-slate-950 hover:bg-slate-50'
              }`}
            >
              <span>SERVICES</span>
              <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${activeDropdown === 'services' ? 'rotate-180' : ''}`} />
            </button>

            {/* SERVICES MEGA MENU */}
            {activeDropdown === 'services' && (
              <div 
                className="absolute top-full left-1/2 -translate-x-1/2 mt-1 w-[920px] bg-white rounded-2xl border border-slate-200 shadow-2xl p-7 grid grid-cols-4 gap-6 animate-in fade-in slide-in-from-top-2 duration-200"
                onMouseEnter={() => handleMouseEnter('services')}
                onMouseLeave={handleMouseLeave}
              >
                {/* GROUP 1: DIGITAL PRODUCT DEV */}
                <div>
                  <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-3 flex items-center gap-1.5">
                    <Globe className="w-3.5 h-3.5 text-slate-700" />
                    Digital Product Dev
                  </div>
                  <div className="space-y-1.5">
                    {[
                      { name: 'Web Development', href: '#services' },
                      { name: 'Custom Software', href: '#services' },
                      { name: 'Mobile App Dev', href: '#services' },
                      { name: 'E-commerce Platforms', href: '#services' }
                    ].map((s, i) => (
                      <Link 
                        key={i} 
                        href={s.href} 
                        className="block px-2 py-1.5 rounded-lg text-xs font-semibold text-slate-700 hover:text-slate-950 hover:bg-slate-100 transition-colors"
                        onClick={() => setActiveDropdown(null)}
                      >
                        {s.name}
                      </Link>
                    ))}
                  </div>
                </div>

                {/* GROUP 2: BUSINESS SYSTEMS */}
                <div>
                  <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-3 flex items-center gap-1.5">
                    <Building2 className="w-3.5 h-3.5 text-slate-700" />
                    Business Systems
                  </div>
                  <div className="space-y-1.5">
                    {[
                      { name: 'Custom CRM Dev', href: '#services' },
                      { name: 'ERP Systems (Odoo)', href: '#services' },
                      { name: 'MLM Platforms', href: '#services' },
                      { name: 'Legacy Modernization', href: '#services' }
                    ].map((s, i) => (
                      <Link 
                        key={i} 
                        href={s.href} 
                        className="block px-2 py-1.5 rounded-lg text-xs font-semibold text-slate-700 hover:text-slate-950 hover:bg-slate-100 transition-colors"
                        onClick={() => setActiveDropdown(null)}
                      >
                        {s.name}
                      </Link>
                    ))}
                  </div>
                </div>

                {/* GROUP 3: DIGITAL GROWTH & FINTECH */}
                <div>
                  <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-3 flex items-center gap-1.5">
                    <BarChart className="w-3.5 h-3.5 text-slate-700" />
                    Growth & FinTech
                  </div>
                  <div className="space-y-1.5">
                    {[
                      { name: 'Algo Trading Software', href: '#services' },
                      { name: 'Digital Marketing & SEO', href: '#services' },
                      { name: 'UI/UX Design Systems', href: '#services' },
                      { name: 'Cloud & Infrastructure', href: '#services' }
                    ].map((s, i) => (
                      <Link 
                        key={i} 
                        href={s.href} 
                        className="block px-2 py-1.5 rounded-lg text-xs font-semibold text-slate-700 hover:text-slate-950 hover:bg-slate-100 transition-colors"
                        onClick={() => setActiveDropdown(null)}
                      >
                        {s.name}
                      </Link>
                    ))}
                  </div>
                </div>

                {/* GROUP 4: AI & CONSULTING */}
                <div className="bg-slate-50/80 rounded-xl p-4 border border-slate-100 flex flex-col justify-between">
                  <div>
                    <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-2">
                      Core Engineering
                    </div>
                    <div className="text-xs font-bold text-slate-950 mb-1">
                      13 Core Services Available
                    </div>
                    <p className="text-[11px] text-slate-500 leading-relaxed mb-3">
                      From custom software & algo trading to enterprise AI RAG systems.
                    </p>
                  </div>
                  <Link 
                    href="#services" 
                    className="inline-flex items-center justify-between w-full px-3 py-2 rounded-lg bg-slate-950 text-white text-[11px] font-bold hover:bg-slate-800 transition-colors"
                    onClick={() => setActiveDropdown(null)}
                  >
                    <span>View All Services</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            )}
          </div>

          {/* NAV ITEM 03: TECHNOLOGIES */}
          <div 
            className="relative"
            onMouseEnter={() => handleMouseEnter('technologies')}
            onMouseLeave={handleMouseLeave}
          >
            <button 
              className={`flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-[14.5px] font-semibold transition-colors ${
                activeDropdown === 'technologies' ? 'text-slate-950 bg-slate-100/80' : 'text-slate-700 hover:text-slate-950 hover:bg-slate-50'
              }`}
            >
              <span>TECHNOLOGIES</span>
              <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${activeDropdown === 'technologies' ? 'rotate-180' : ''}`} />
            </button>

            {/* TECHNOLOGIES MEGA MENU */}
            {activeDropdown === 'technologies' && (
              <div 
                className="absolute top-full left-1/2 -translate-x-1/2 mt-1 w-[960px] bg-white rounded-2xl border border-slate-200 shadow-2xl p-7 animate-in fade-in slide-in-from-top-2 duration-200"
                onMouseEnter={() => handleMouseEnter('technologies')}
                onMouseLeave={handleMouseLeave}
              >
                <div className="flex items-center justify-between pb-4 mb-5 border-b border-slate-100">
                  <div className="text-sm font-extrabold text-slate-950 tracking-tight flex items-center gap-2">
                    <Cpu className="w-4 h-4 text-slate-800" />
                    Engineering Stack & Frameworks
                  </div>
                  <Link 
                    href="#technologies" 
                    className="text-xs font-bold text-slate-600 hover:text-slate-950 flex items-center gap-1 transition-colors"
                    onClick={() => setActiveDropdown(null)}
                  >
                    <span>Explore Technology Stack</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>

                <div className="grid grid-cols-5 gap-5">
                  <div>
                    <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2.5">Frontend</div>
                    <div className="space-y-1 text-xs font-semibold text-slate-700">
                      <div>Next.js</div>
                      <div>React</div>
                      <div>TypeScript</div>
                      <div>Tailwind CSS</div>
                      <div>Vue.js</div>
                    </div>
                  </div>

                  <div>
                    <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2.5">Backend</div>
                    <div className="space-y-1 text-xs font-semibold text-slate-700">
                      <div>Node.js</div>
                      <div>Python</div>
                      <div>ASP.NET / .NET</div>
                      <div>Go</div>
                      <div>Laravel / PHP</div>
                      <div>NestJS</div>
                    </div>
                  </div>

                  <div>
                    <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2.5">Mobile</div>
                    <div className="space-y-1 text-xs font-semibold text-slate-700">
                      <div>iOS (Swift)</div>
                      <div>React Native</div>
                      <div>Android (Kotlin)</div>
                      <div>Flutter</div>
                      <div>Ionic</div>
                    </div>
                  </div>

                  <div>
                    <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2.5">AI & Data</div>
                    <div className="space-y-1 text-xs font-semibold text-slate-700">
                      <div>OpenAI / GPT-4o</div>
                      <div>Anthropic Claude</div>
                      <div>LangChain</div>
                      <div>PostgreSQL</div>
                      <div>Qdrant / Redis</div>
                    </div>
                  </div>

                  <div>
                    <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2.5">Cloud & Auto</div>
                    <div className="space-y-1 text-xs font-semibold text-slate-700">
                      <div>AWS</div>
                      <div>Docker</div>
                      <div>Terraform</div>
                      <div>n8n Automation</div>
                      <div>REST / Webhooks</div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* NAV ITEM 04: INDUSTRIES */}
          <div 
            className="relative"
            onMouseEnter={() => handleMouseEnter('industries')}
            onMouseLeave={handleMouseLeave}
          >
            <button 
              className={`flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-[14.5px] font-semibold transition-colors ${
                activeDropdown === 'industries' ? 'text-slate-950 bg-slate-100/80' : 'text-slate-700 hover:text-slate-950 hover:bg-slate-50'
              }`}
            >
              <span>INDUSTRIES</span>
              <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${activeDropdown === 'industries' ? 'rotate-180' : ''}`} />
            </button>

            {/* INDUSTRIES MEGA MENU */}
            {activeDropdown === 'industries' && (
              <div 
                className="absolute top-full left-1/2 -translate-x-1/2 mt-1 w-[720px] bg-white rounded-2xl border border-slate-200 shadow-2xl p-6 animate-in fade-in slide-in-from-top-2 duration-200"
                onMouseEnter={() => handleMouseEnter('industries')}
                onMouseLeave={handleMouseLeave}
              >
                <div className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-4">
                  Domain & Industry Solutions
                </div>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { title: 'Finance & FinTech', desc: 'Trading engines, banking APIs & telemetry', href: '#industries' },
                    { title: 'Healthcare & Life Sciences', desc: 'OPD platforms, EMRs & HIPAA compliance', href: '#industries' },
                    { title: 'Retail & E-commerce', desc: 'Headless storefronts & inventory automation', href: '#industries' },
                    { title: 'Real Estate & PropTech', desc: 'Listing portals, CRM & virtual walkthroughs', href: '#industries' },
                    { title: 'Education & EdTech', desc: 'Learning platforms & student dashboards', href: '#industries' },
                    { title: 'Technology & Media', desc: 'High-throughput portals & content pipelines', href: '#industries' },
                  ].map((ind, i) => (
                    <Link 
                      key={i} 
                      href={ind.href}
                      className="p-3 rounded-xl hover:bg-slate-50 border border-slate-100 transition-colors group"
                      onClick={() => setActiveDropdown(null)}
                    >
                      <div className="text-xs font-bold text-slate-950 group-hover:text-black flex items-center justify-between">
                        <span>{ind.title}</span>
                        <ArrowRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity" />
                      </div>
                      <div className="text-[11px] text-slate-500 mt-0.5">{ind.desc}</div>
                    </Link>
                  ))}
                </div>
                <div className="mt-4 pt-3 border-t border-slate-100 text-center">
                  <Link 
                    href="#industries" 
                    className="text-xs font-bold text-slate-700 hover:text-slate-950 inline-flex items-center gap-1.5"
                    onClick={() => setActiveDropdown(null)}
                  >
                    <span>Explore All Industries</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            )}
          </div>

          {/* NAV ITEM 05: HIRE DEVELOPERS */}
          <div 
            className="relative"
            onMouseEnter={() => handleMouseEnter('hire')}
            onMouseLeave={handleMouseLeave}
          >
            <button 
              className={`flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-[14.5px] font-semibold transition-colors ${
                activeDropdown === 'hire' ? 'text-slate-950 bg-slate-100/80' : 'text-slate-700 hover:text-slate-950 hover:bg-slate-50'
              }`}
            >
              <span>HIRE DEVELOPERS</span>
              <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${activeDropdown === 'hire' ? 'rotate-180' : ''}`} />
            </button>

            {/* HIRE MEGA MENU */}
            {activeDropdown === 'hire' && (
              <div 
                className="absolute top-full right-0 mt-1 w-[820px] bg-white rounded-2xl border border-slate-200 shadow-2xl p-7 grid grid-cols-4 gap-6 animate-in fade-in slide-in-from-top-2 duration-200"
                onMouseEnter={() => handleMouseEnter('hire')}
                onMouseLeave={handleMouseLeave}
              >
                <div>
                  <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2.5">Frontend</div>
                  <div className="space-y-1.5 text-xs font-semibold text-slate-700">
                    <div>React.js Developers</div>
                    <div>Next.js Developers</div>
                    <div>Vue.js Developers</div>
                    <div>Angular Developers</div>
                  </div>
                </div>

                <div>
                  <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2.5">Backend</div>
                  <div className="space-y-1.5 text-xs font-semibold text-slate-700">
                    <div>Node.js Developers</div>
                    <div>Python Developers</div>
                    <div>Django Developers</div>
                    <div>Laravel Developers</div>
                    <div>.NET Developers</div>
                  </div>
                </div>

                <div>
                  <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2.5">Mobile</div>
                  <div className="space-y-1.5 text-xs font-semibold text-slate-700">
                    <div>iOS Developers</div>
                    <div>Android Developers</div>
                    <div>React Native Devs</div>
                    <div>Flutter Developers</div>
                  </div>
                </div>

                <div>
                  <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2.5">AI & Cloud</div>
                  <div className="space-y-1.5 text-xs font-semibold text-slate-700">
                    <div>AI Developers</div>
                    <div>ML Engineers</div>
                    <div>Cloud Architects</div>
                    <div>DevOps Engineers</div>
                  </div>
                </div>

                <div className="col-span-4 bg-slate-50 rounded-xl p-4 border border-slate-100 flex items-center justify-between mt-2">
                  <div>
                    <div className="text-xs font-bold text-slate-950">Have a project idea ready to build?</div>
                    <div className="text-[11px] text-slate-500">Get a scoped estimate and dedicated engineering pod.</div>
                  </div>
                  <Link 
                    href="/contact" 
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-slate-950 text-white text-xs font-bold hover:bg-slate-800 transition-colors"
                    onClick={() => setActiveDropdown(null)}
                  >
                    <span>Connect with us</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            )}
          </div>

          {/* NAV ITEM 06: ABOUT */}
          <div 
            className="relative"
            onMouseEnter={() => handleMouseEnter('about')}
            onMouseLeave={handleMouseLeave}
          >
            <button 
              className={`flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-[14.5px] font-semibold transition-colors ${
                activeDropdown === 'about' ? 'text-slate-950 bg-slate-100/80' : 'text-slate-700 hover:text-slate-950 hover:bg-slate-50'
              }`}
            >
              <span>ABOUT</span>
              <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${activeDropdown === 'about' ? 'rotate-180' : ''}`} />
            </button>

            {/* ABOUT DROPDOWN */}
            {activeDropdown === 'about' && (
              <div 
                className="absolute top-full right-0 mt-1 w-[260px] bg-white rounded-xl border border-slate-200 shadow-xl p-3 animate-in fade-in slide-in-from-top-2 duration-200 space-y-1"
                onMouseEnter={() => handleMouseEnter('about')}
                onMouseLeave={handleMouseLeave}
              >
                {[
                  { name: 'About Emperor', href: '#about' },
                  { name: 'Our Journey', href: '#about' },
                  { name: 'Mission & Vision', href: '#about' },
                  { name: 'Our Values', href: '#about' },
                  { name: 'How We Work', href: '#process' },
                  { name: 'Careers', href: '/contact' }
                ].map((item, idx) => (
                  <Link 
                    key={idx} 
                    href={item.href}
                    className="block px-3 py-2 rounded-lg text-xs font-semibold text-slate-700 hover:text-slate-950 hover:bg-slate-50 transition-colors"
                    onClick={() => setActiveDropdown(null)}
                  >
                    {item.name}
                  </Link>
                ))}
              </div>
            )}
          </div>

        </nav>

        {/* ===================================================
            RIGHT CTA BUTTON (Book a 30 Min Call)
           =================================================== */}
        <div className="hidden lg:flex items-center gap-3">
          <AnimatedButton href="/contact" size="sm" showArrow={true}>
            Book a 30 Min Call
          </AnimatedButton>
        </div>

        {/* ===================================================
            MOBILE MENU TOGGLE
           =================================================== */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden p-2 rounded-lg text-slate-800 hover:bg-slate-100 transition-colors"
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* ===================================================
          MOBILE MENU DRAWER
         =================================================== */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-slate-200 px-4 pt-4 pb-6 space-y-4 max-h-[85vh] overflow-y-auto animate-in slide-in-from-top duration-200">
          <div className="space-y-1">
            <Link 
              href="/" 
              className="block px-3 py-2 rounded-lg text-sm font-bold text-slate-900"
              onClick={() => setMobileMenuOpen(false)}
            >
              Home
            </Link>
            <Link 
              href="#services" 
              className="block px-3 py-2 rounded-lg text-sm font-bold text-slate-900"
              onClick={() => setMobileMenuOpen(false)}
            >
              Services
            </Link>
            <Link 
              href="#technologies" 
              className="block px-3 py-2 rounded-lg text-sm font-bold text-slate-900"
              onClick={() => setMobileMenuOpen(false)}
            >
              Technologies
            </Link>
            <Link 
              href="#industries" 
              className="block px-3 py-2 rounded-lg text-sm font-bold text-slate-900"
              onClick={() => setMobileMenuOpen(false)}
            >
              Industries
            </Link>
            <Link 
              href="#about" 
              className="block px-3 py-2 rounded-lg text-sm font-bold text-slate-900"
              onClick={() => setMobileMenuOpen(false)}
            >
              About Emperor
            </Link>
            <Link 
              href="/contact" 
              className="block px-3 py-2 rounded-lg text-sm font-bold text-slate-900"
              onClick={() => setMobileMenuOpen(false)}
            >
              Contact Us
            </Link>
          </div>

          <div className="pt-2 border-t border-slate-100">
            <Link 
              href="/contact"
              className="block w-full text-center py-3 rounded-xl bg-slate-950 text-white font-bold text-sm"
              onClick={() => setMobileMenuOpen(false)}
            >
              Book a 30 Min Call
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
