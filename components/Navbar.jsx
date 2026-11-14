'use client';

import { useState, useEffect, useRef, useMemo } from 'react';
import Link from 'next/link';
import { useRouter, usePathname } from 'next/navigation';
import AnimatedButton from './ui/AnimatedButton';
import { 
  Search,
  Menu, 
  X, 
  ChevronDown, 
  Command,
  ArrowRight,
  Briefcase,
  Sparkles,
  Code2,
  Cpu,
  Layers,
  Building2,
  FileText
} from 'lucide-react';
import {
  PhpLogo,
  LaravelLogo,
  CodeIgniterLogo,
  NodeJsLogo,
  ReactLogo,
  VueLogo,
  NextJsLogo,
  PythonLogo,
  DjangoLogo,
  AspNetLogo,
  AngularLogo,
  AndroidLogo,
  AppleLogo,
  FlutterLogo
} from './ui/TechLogos';

// COMPLETE NAVIGATION DATA MATCHING EXACT SCREENSHOTS (BLACK, SILVER & WHITE PALETTE)
const NAVIGATION_DATA = [
  // 1. AI DROPDOWN (Screenshot 1)
  {
    id: 'ai',
    name: 'AI',
    type: 'aiMenu',
    title: 'All Services',
    columns: [
      {
        items: [
          { name: 'RAG As A Service', href: '/ai/rag-as-a-service/' },
          { name: 'Applied AI', href: '/ai/applied-ai/' }
        ]
      },
      {
        items: [
          { name: 'Generative AI', href: '/ai/generative-ai/' },
          { name: 'Agentic AI', href: '/ai/agentic-ai/' }
        ]
      },
      {
        items: [
          { name: 'Vibe Coding', href: '/ai/vibe-coding/' }
        ]
      }
    ]
  },

  // 2. SERVICES DROPDOWN (All items unified under Services)
  {
    id: 'services',
    name: 'Services',
    type: 'servicesMenu',
    groups: [
      {
        heading: 'Services',
        columns: [
          [
            { name: 'Software Development', href: '/services/software-development/' },
            { name: 'Mobile Application', href: '/services/mobile-application/' },
            { name: 'Product Engineering', href: '/services/product-engineering/' },
            { name: 'Full Stack Development', href: '/services/full-stack-development/' },
            { name: 'DevOps', href: '/services/devops/' }
          ],
          [
            { name: 'Enterprise Mobility', href: '/services/enterprise-mobility/' },
            { name: 'Web Development', href: '/services/web-development/' },
            { name: 'Testing & QA Services', href: '/services/testing-qa-services/' },
            { name: 'UI/UX Design', href: '/services/ui-ux-design/' },
            { name: 'IoT App Development', href: '/services/iot-app-development/' }
          ],
          [
            { name: 'MERN Stack', href: '/services/mern-stack/' },
            { name: 'MEAN Stack', href: '/services/mean-stack/' },
            { name: 'Digital Transformation', href: '/services/digital-transformation/' }
          ],
          [
            { name: 'Business Intelligence Services', href: '/services/business-intelligence/' },
            { name: 'CRM Development Services', href: '/services/crm-development/' },
            { name: 'On-Demand App Development', href: '/services/on-demand-app/' }
          ],
          [
            { name: 'Non-profit Services', href: '/services/non-profit/' },
            { name: 'eCommerce Services', href: '/services/ecommerce/' },
            { name: 'Video Streaming', href: '/services/video-streaming/' }
          ]
        ]
      }
    ]
  },

  // 3. TECHNOLOGIES DROPDOWN (Screenshot 3)
  {
    id: 'technologies',
    name: 'Technologies',
    type: 'technologiesMenu',
    groups: [
      {
        heading: 'Technologies',
        columns: [
          [
            { name: 'PHP', href: '/technologies/php/', Icon: PhpLogo },
            { name: 'Laravel', href: '/technologies/laravel/', Icon: LaravelLogo },
            { name: 'CodeIgniter', href: '/technologies/codeigniter/', Icon: CodeIgniterLogo }
          ]
        ]
      },
      {
        heading: 'Full Stack',
        columns: [
          [
            { name: 'Node.js Development', href: '/technologies/nodejs/', Icon: NodeJsLogo },
            { name: 'ReactJS Development', href: '/technologies/reactjs/', Icon: ReactLogo },
            { name: 'Vue.js', href: '/technologies/vuejs/', Icon: VueLogo },
            { name: 'Next.js', href: '/technologies/nextjs/', Icon: NextJsLogo }
          ],
          [
            { name: 'Python', href: '/technologies/python/', Icon: PythonLogo },
            { name: 'Django', href: '/technologies/django/', Icon: DjangoLogo },
            { name: 'ASP.NET', href: '/technologies/aspnet/', Icon: AspNetLogo },
            { name: 'Angular', href: '/technologies/angular/', Icon: AngularLogo }
          ]
        ]
      },
      {
        heading: 'Mobile',
        columns: [
          [
            { name: 'Android', href: '/technologies/android/', Icon: AndroidLogo },
            { name: 'iOS', href: '/technologies/ios/', Icon: AppleLogo },
            { name: 'React Native', href: '/technologies/react-native/', Icon: ReactLogo },
            { name: 'Flutter', href: '/technologies/flutter/', Icon: FlutterLogo }
          ]
        ]
      }
    ]
  },

  // 4. INDUSTRIES DROPDOWN (Screenshot 4)
  {
    id: 'industries',
    name: 'Industries',
    type: 'industriesMenu',
    heading: 'Industries',
    columns: [
      [
        { name: 'Retail & eCommerce', href: '/industries/ecommerce/' },
        { name: 'Real Estate', href: '/industries/real-estate/' }
      ],
      [
        { name: 'FinTech', href: '/industries/fintech/' },
        { name: 'Healthcare', href: '/industries/healthcare/' }
      ],
      [
        { name: 'GIS Solutions', href: '/industries/gis/' },
        { name: 'Education', href: '/industries/education/' }
      ],
      [
        { name: 'Supply Chain & Logistics', href: '/industries/logistics/' }
      ]
    ]
  },

  // 5. HIRE DEVELOPERS DROPDOWN (Screenshot 5)
  {
    id: 'hire-developers',
    name: 'Hire Developers',
    type: 'hireMenu',
    groups: [
      {
        heading: 'New Trending',
        columns: [
          [
            { name: 'AI Developers', href: '/hire/ai-developers/' },
            { name: 'Cursor AI Developers', href: '/hire/cursor-ai-developers/' },
            { name: 'Lovable Developers', href: '/hire/lovable-developers/' },
            { name: 'Claude Code Developers', href: '/hire/claude-code-developers/' }
          ],
          [
            { name: 'Gemini AI Developers', href: '/hire/gemini-ai-developers/' },
            { name: 'Vibe Coding Developers', href: '/hire/vibe-coding-developers/' },
            { name: 'MEAN Stack Developers', href: '/hire/mean-stack-developers/' }
          ]
        ]
      },
      {
        heading: 'Frontend Developers',
        columns: [
          [
            { name: 'ReactJS Developers', href: '/hire/reactjs-developers/' },
            { name: 'Next.js Developers', href: '/hire/nextjs-developers/' },
            { name: 'Vue.js Developers', href: '/hire/vuejs-developers/' },
            { name: 'Angular Developers', href: '/hire/angular-developers/' }
          ]
        ]
      },
      {
        heading: 'Backend Developers',
        columns: [
          [
            { name: 'Django Developers', href: '/hire/django-developers/' },
            { name: 'Node.js Developers', href: '/hire/nodejs-developers/' },
            { name: 'Python Developers', href: '/hire/python-developers/' }
          ],
          [
            { name: 'Laravel Developers', href: '/hire/laravel-developers/' },
            { name: 'AWS Certified Developers', href: '/hire/aws-developers/' },
            { name: '.NET Developers', href: '/hire/dotnet-developers/' }
          ]
        ]
      },
      {
        heading: 'Mobile Developers',
        columns: [
          [
            { name: 'iOS Developers', href: '/hire/ios-developers/' },
            { name: 'Android Developers', href: '/hire/android-developers/' },
            { name: 'React Native Developers', href: '/hire/react-native-developers/' },
            { name: 'Flutter Developers', href: '/hire/flutter-developers/' }
          ]
        ]
      }
    ]
  },

  // 6. ABOUT DROPDOWN
  {
    id: 'about',
    name: 'About',
    type: 'aboutCustom',
    columns: [
      {
        heading: 'About',
        items: [
          { name: 'About Emperor', href: '/about/' },
          { name: 'Methodology', href: '/about/methodology/' },
          { name: 'Careers', href: '/about/careers/' }
        ]
      },
      {
        heading: 'About',
        items: [
          { name: 'Upskilling', href: '/about/upskilling/' },
          { name: 'Industries', href: '/industries/' },
          { name: 'Contact Us', href: '/contact/' }
        ]
      },
      {
        heading: 'Resources',
        items: [
          { name: 'Blogs', href: '/blog/' },
          { name: 'Portfolio', href: '/portfolio/' },
          { name: 'Testimonials', href: '/testimonials/' }
        ]
      }
    ],
    bottomBanner: {
      heading: 'The team behind the work',
      subtext: "How we're structured, how we deliver, and where we're hiring.",
      buttonText: 'About Emperor',
      buttonHref: '/about',
      socials: [
        {
          name: 'Facebook',
          href: 'https://facebook.com',
          icon: () => (
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
              <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
            </svg>
          )
        },
        {
          name: 'X (Twitter)',
          href: 'https://x.com',
          icon: () => (
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
            </svg>
          )
        },
        {
          name: 'LinkedIn',
          href: 'https://linkedin.com',
          icon: () => (
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
              <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
            </svg>
          )
        },
        {
          name: 'YouTube',
          href: 'https://youtube.com',
          icon: () => (
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
              <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
            </svg>
          )
        },
        {
          name: 'Instagram',
          href: 'https://instagram.com',
          icon: () => (
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
            </svg>
          )
        }
      ]
    }
  }
];

// REUSABLE UNIFIED INFOTECH BOTTOM BANNER COMPONENT
function DropdownBottomBanner({ onClose }) {
  return (
    <div className="bg-[#0C0E14] border-t border-white/[0.08] px-8 sm:px-10 py-4.5 flex flex-col sm:flex-row items-center justify-between gap-4">
      <div className="text-left">
        <h5 className="text-[14.5px] font-bold text-white tracking-tight">
          Have a project idea you&apos;re ready to build?
        </h5>
        <p className="text-[12.5px] text-[#89919D] mt-0.5">
          Get a scoped estimate and a delivery plan inside 48 hours.
        </p>
      </div>

      <div className="flex items-center gap-6">
        <Link
          href="/contact/"
          onClick={onClose}
          className="btn-unified-gradient inline-flex items-center justify-center px-6 py-2.5 rounded-full text-[#090A0D] font-bold text-[13.5px] shadow-sm hover:scale-[1.02] active:scale-[0.98] transition-all whitespace-nowrap"
        >
          Connect with us
        </Link>

        {/* ISO 27001 Certified Badge */}
        <div className="flex items-center gap-2 text-[#C8CDD4]" title="ISO 27001:2022 Certified Company">
          <div className="w-10 h-10 rounded-full border border-[rgba(200,205,212,0.2)] bg-white/[0.04] p-0.5 flex items-center justify-center text-center leading-tight shrink-0">
            <div className="flex flex-col items-center justify-center">
              <span className="text-[5.5px] uppercase font-bold text-[#C8CDD4] tracking-tighter">CERTIFIED</span>
              <span className="font-extrabold text-[9px] text-white leading-none">ISO</span>
              <span className="text-[5px] text-[#89919D] tracking-tighter">27001</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// =========================================================================
// COMPREHENSIVE SITE-WIDE SEARCH CATALOG
// =========================================================================
const SEARCH_ITEMS = [
  // Careers & Opportunities
  { 
    title: 'Careers & Current Openings', 
    category: 'Careers', 
    href: '/careers/', 
    keywords: 'career careers job jobs hiring openings vacancies work with us engineering apply culture developer roles frontend backend fullstack apply form interview emperor jobs', 
    badge: 'We are Hiring' 
  },
  { 
    title: 'Life at Emperor', 
    category: 'About', 
    href: '/about/life-at-emperor/', 
    keywords: 'culture life team perks values workplace emperor careers benefits work environment', 
    badge: 'Culture' 
  },
  { 
    title: 'Contact Us & Let\'s Talk', 
    category: 'Company', 
    href: '/contact/', 
    keywords: 'contact hire us quote inquiry talk project consultation estimate call email office location', 
    badge: 'Direct' 
  },
  { 
    title: 'About Emperor Smart Solution', 
    category: 'About', 
    href: '/about/', 
    keywords: 'about us company vision mission leadership team history overview emperor', 
    badge: 'Company' 
  },
  { 
    title: 'Engineering Methodology', 
    category: 'About', 
    href: '/about/methodology/', 
    keywords: 'methodology process agile sprint delivery quality sdlc framework devops practices', 
    badge: 'Process' 
  },

  // AI & Next-Gen Solutions
  { 
    title: 'RAG As A Service', 
    category: 'AI Solutions', 
    href: '/ai/rag-as-a-service/', 
    keywords: 'rag retrieval augmented generation vector embeddings llm knowledge base generative ai enterprise search pinecone weaviate', 
    badge: 'Trending' 
  },
  { 
    title: 'Generative AI Solutions', 
    category: 'AI Solutions', 
    href: '/ai/generative-ai/', 
    keywords: 'generative ai genai llm fine tuning prompt engineering diffusion models open source openai claude gemini', 
    badge: 'Trending' 
  },
  { 
    title: 'Agentic AI Architecture', 
    category: 'AI Solutions', 
    href: '/ai/agentic-ai/', 
    keywords: 'agentic ai autonomous agents multi agent workflows langgraph crewai reasoning autogen multi-agent', 
    badge: 'Trending' 
  },
  { 
    title: 'Vibe Coding', 
    category: 'AI Solutions', 
    href: '/ai/vibe-coding/', 
    keywords: 'vibe coding next gen ai rapid prototyping fullstack prompt software accelerated development', 
    badge: 'Trending' 
  },
  { 
    title: 'Applied AI', 
    category: 'AI Solutions', 
    href: '/ai/applied-ai/', 
    keywords: 'applied ai machine learning ml nlp computer vision predictive models automated intelligence', 
    badge: 'AI' 
  },

  // Core Services
  { 
    title: 'Software Development', 
    category: 'Services', 
    href: '/services/software-development/', 
    keywords: 'software development custom engineering enterprise solutions architecture bespoke code delivery', 
    badge: 'Core Service' 
  },
  { 
    title: 'Mobile Application Development', 
    category: 'Services', 
    href: '/services/mobile-application/', 
    keywords: 'mobile application ios android react native flutter apps smartphone cross platform native app', 
    badge: 'Core Service' 
  },
  { 
    title: 'Product Engineering', 
    category: 'Services', 
    href: '/services/product-engineering/', 
    keywords: 'product engineering architecture mvp saas scale roadmap delivery agile product management', 
    badge: 'Service' 
  },
  { 
    title: 'Full Stack Development', 
    category: 'Services', 
    href: '/services/full-stack-development/', 
    keywords: 'full stack development frontend backend web mern mean web development nextjs nodejs', 
    badge: 'Service' 
  },
  { 
    title: 'DevOps & Cloud Engineering', 
    category: 'Services', 
    href: '/services/devops/', 
    keywords: 'devops cloud aws azure kubernetes docker ci cd terraform infrastructure monitoring sre', 
    badge: 'Service' 
  },
  { 
    title: 'Web Development', 
    category: 'Services', 
    href: '/services/web-development/', 
    keywords: 'web development websites modern web applications portals responsive high performance', 
    badge: 'Service' 
  },
  { 
    title: 'UI/UX Design', 
    category: 'Services', 
    href: '/services/ui-ux-design/', 
    keywords: 'ui ux design user interface user experience figma prototyping wireframing design systems user testing', 
    badge: 'Service' 
  },
  { 
    title: 'Testing & QA Services', 
    category: 'Services', 
    href: '/services/testing-qa-services/', 
    keywords: 'testing qa quality assurance automation cypress selenium bug tracking performance load test', 
    badge: 'Service' 
  },
  { 
    title: 'Enterprise Mobility', 
    category: 'Services', 
    href: '/services/enterprise-mobility/', 
    keywords: 'enterprise mobility workforce devices field operations mdm apps tablets security', 
    badge: 'Service' 
  },
  { 
    title: 'IoT App Development', 
    category: 'Services', 
    href: '/services/iot-app-development/', 
    keywords: 'iot internet of things connected sensors hardware firmware smart devices telemetry', 
    badge: 'Service' 
  },
  { 
    title: 'Digital Transformation', 
    category: 'Services', 
    href: '/services/digital-transformation/', 
    keywords: 'digital transformation enterprise modernization cloud automation legacy migration', 
    badge: 'Service' 
  },
  { 
    title: 'MERN Stack Development', 
    category: 'Services', 
    href: '/services/mern-stack/', 
    keywords: 'mern stack mongodb express react nodejs development javascript fullstack', 
    badge: 'Service' 
  },
  { 
    title: 'MEAN Stack Development', 
    category: 'Services', 
    href: '/services/mean-stack/', 
    keywords: 'mean stack mongodb express angular nodejs development typescript fullstack', 
    badge: 'Service' 
  },
  { 
    title: 'Business Intelligence Services', 
    category: 'Services', 
    href: '/services/business-intelligence/', 
    keywords: 'business intelligence bi analytics reporting power bi dashboards data warehouse', 
    badge: 'Service' 
  },
  { 
    title: 'CRM Development Services', 
    category: 'Services', 
    href: '/services/crm-development/', 
    keywords: 'crm development customer relationship management hubspot salesforce custom crm lead pipeline', 
    badge: 'Service' 
  },

  // Hire Dedicated Developers
  { 
    title: 'Hire AI Developers', 
    category: 'Hire Developers', 
    href: '/hire/ai-developers/', 
    keywords: 'hire ai developers machine learning deep learning prompt engineer llm ai engineer', 
    badge: 'Hire' 
  },
  { 
    title: 'Hire Cursor AI Developers', 
    category: 'Hire Developers', 
    href: '/hire/cursor-ai-developers/', 
    keywords: 'hire cursor ai developers ide accelerated workflow fast coder modern prompt coding', 
    badge: 'Hire' 
  },
  { 
    title: 'Hire Claude Code Developers', 
    category: 'Hire Developers', 
    href: '/hire/claude-code-developers/', 
    keywords: 'hire claude code developers anthropic sonnet cli engineer autonomous coding terminal agent', 
    badge: 'Hire' 
  },
  { 
    title: 'Hire Gemini AI Developers', 
    category: 'Hire Developers', 
    href: '/hire/gemini-ai-developers/', 
    keywords: 'hire gemini ai developers google multimodal 1.5 pro flash multimodal agents', 
    badge: 'Hire' 
  },
  { 
    title: 'Hire Lovable Developers', 
    category: 'Hire Developers', 
    href: '/hire/lovable-developers/', 
    keywords: 'hire lovable developers rapid fullstack prototyping web apps fast turnarounds', 
    badge: 'Hire' 
  },
  { 
    title: 'Hire Vibe Coding Developers', 
    category: 'Hire Developers', 
    href: '/hire/vibe-coding-developers/', 
    keywords: 'hire vibe coding developers next gen velocity engineers fullstack ai enabled', 
    badge: 'Hire' 
  },
  { 
    title: 'Hire ReactJS Developers', 
    category: 'Hire Developers', 
    href: '/hire/reactjs-developers/', 
    keywords: 'hire react reactjs developers frontend javascript typescript programmers components ui', 
    badge: 'Hire' 
  },
  { 
    title: 'Hire Next.js Developers', 
    category: 'Hire Developers', 
    href: '/hire/nextjs-developers/', 
    keywords: 'hire nextjs developers ssr fullstack react framework engineers app router server components', 
    badge: 'Hire' 
  },
  { 
    title: 'Hire Node.js Developers', 
    category: 'Hire Developers', 
    href: '/hire/nodejs-developers/', 
    keywords: 'hire node nodejs developers backend api microservices programmers express nestjs', 
    badge: 'Hire' 
  },
  { 
    title: 'Hire Python Developers', 
    category: 'Hire Developers', 
    href: '/hire/python-developers/', 
    keywords: 'hire python developers backend ai data django fastapi flask python engineers', 
    badge: 'Hire' 
  },
  { 
    title: 'Hire Django Developers', 
    category: 'Hire Developers', 
    href: '/hire/django-developers/', 
    keywords: 'hire django developers python web backend database orm rest api', 
    badge: 'Hire' 
  },
  { 
    title: 'Hire Laravel Developers', 
    category: 'Hire Developers', 
    href: '/hire/laravel-developers/', 
    keywords: 'hire laravel developers php backend fullstack web developer livewire filament', 
    badge: 'Hire' 
  },
  { 
    title: 'Hire Vue.js Developers', 
    category: 'Hire Developers', 
    href: '/hire/vuejs-developers/', 
    keywords: 'hire vue vuejs developers frontend javascript spa nuxt vue3', 
    badge: 'Hire' 
  },
  { 
    title: 'Hire Angular Developers', 
    category: 'Hire Developers', 
    href: '/hire/angular-developers/', 
    keywords: 'hire angular developers typescript enterprise frontend rxjs angular 17', 
    badge: 'Hire' 
  },
  { 
    title: 'Hire AWS Certified Developers', 
    category: 'Hire Developers', 
    href: '/hire/aws-developers/', 
    keywords: 'hire aws certified developers cloud devops serverless lambda ecs rds infrastructure', 
    badge: 'Hire' 
  },
  { 
    title: 'Hire .NET Developers', 
    category: 'Hire Developers', 
    href: '/hire/dotnet-developers/', 
    keywords: 'hire dotnet c# asp.net core enterprise backend engineers azure microservices', 
    badge: 'Hire' 
  },
  { 
    title: 'Hire Flutter Developers', 
    category: 'Hire Developers', 
    href: '/hire/flutter-developers/', 
    keywords: 'hire flutter developers dart mobile cross platform app programmers ios android', 
    badge: 'Hire' 
  },
  { 
    title: 'Hire React Native Developers', 
    category: 'Hire Developers', 
    href: '/hire/react-native-developers/', 
    keywords: 'hire react native developers mobile ios android hybrid engineers expo cross platform', 
    badge: 'Hire' 
  },
  { 
    title: 'Hire iOS Developers', 
    category: 'Hire Developers', 
    href: '/hire/ios-developers/', 
    keywords: 'hire ios developers apple swift xcode mobile iphone ipad apps', 
    badge: 'Hire' 
  },
  { 
    title: 'Hire Android Developers', 
    category: 'Hire Developers', 
    href: '/hire/android-developers/', 
    keywords: 'hire android developers kotlin java google play apps mobile', 
    badge: 'Hire' 
  },
  { 
    title: 'Hire MEAN Stack Developers', 
    category: 'Hire Developers', 
    href: '/hire/mean-stack-developers/', 
    keywords: 'hire mean stack developers mongodb express angular node engineers', 
    badge: 'Hire' 
  },

  // Industries
  { 
    title: 'FinTech Solutions', 
    category: 'Industries', 
    href: '/industries/fintech/', 
    keywords: 'fintech finance banking payments compliance trading wallet crypto pci dss ledger', 
    badge: 'Industry' 
  },
  { 
    title: 'Healthcare Solutions', 
    category: 'Industries', 
    href: '/industries/healthcare/', 
    keywords: 'healthcare hipaa medical ehr telemedicine patient healthtech compliance records', 
    badge: 'Industry' 
  },
  { 
    title: 'Retail & eCommerce', 
    category: 'Industries', 
    href: '/industries/ecommerce/', 
    keywords: 'retail ecommerce online store shopify shop cart catalog checkout pos storefront', 
    badge: 'Industry' 
  },
  { 
    title: 'Real Estate Solutions', 
    category: 'Industries', 
    href: '/industries/real-estate/', 
    keywords: 'real estate property proptech listings brokers appraisal mls idx portal', 
    badge: 'Industry' 
  },
  { 
    title: 'Education & EdTech', 
    category: 'Industries', 
    href: '/industries/education/', 
    keywords: 'education edtech learning lms elearning schools academy student portal classroom', 
    badge: 'Industry' 
  },
  { 
    title: 'Supply Chain & Logistics', 
    category: 'Industries', 
    href: '/industries/logistics/', 
    keywords: 'logistics supply chain fleet warehouse tracking freight 3pl inventory wms', 
    badge: 'Industry' 
  },
  { 
    title: 'GIS & Spatial Solutions', 
    category: 'Industries', 
    href: '/industries/gis/', 
    keywords: 'gis mapping geospatial location satellite spatial data esri openstreetmap', 
    badge: 'Industry' 
  },

  // Technologies
  { 
    title: 'ReactJS Development', 
    category: 'Technologies', 
    href: '/technologies/reactjs/', 
    keywords: 'react reactjs frontend component library ui web modern spa', 
    badge: 'Technology' 
  },
  { 
    title: 'Next.js Development', 
    category: 'Technologies', 
    href: '/technologies/nextjs/', 
    keywords: 'next nextjs react ssr app router frontend static generation hybrid', 
    badge: 'Technology' 
  },
  { 
    title: 'Node.js Development', 
    category: 'Technologies', 
    href: '/technologies/nodejs/', 
    keywords: 'node nodejs javascript runtime express api backend servers rest', 
    badge: 'Technology' 
  },
  { 
    title: 'Python Engineering', 
    category: 'Technologies', 
    href: '/technologies/python/', 
    keywords: 'python data ai machine learning backend fast api automation scraping', 
    badge: 'Technology' 
  },
  { 
    title: 'Laravel Development', 
    category: 'Technologies', 
    href: '/technologies/laravel/', 
    keywords: 'laravel php backend framework mvc orm eloquent blade api', 
    badge: 'Technology' 
  },
  { 
    title: 'Flutter App Development', 
    category: 'Technologies', 
    href: '/technologies/flutter/', 
    keywords: 'flutter dart google mobile cross platform app ios android desktop', 
    badge: 'Technology' 
  },

  // Resources
  { 
    title: 'Client Portfolio & Showcase', 
    category: 'Resources', 
    href: '/portfolio/', 
    keywords: 'portfolio client results work projects delivered success enterprise proof showcase', 
    badge: 'Portfolio' 
  },
  { 
    title: 'Client Testimonials & Reviews', 
    category: 'Resources', 
    href: '/testimonials/', 
    keywords: 'testimonials reviews feedback ratings clients reputation proof clutch satisfaction', 
    badge: 'Reviews' 
  },
  { 
    title: 'Engineering Blogs & Insights', 
    category: 'Resources', 
    href: '/blog/', 
    keywords: 'blogs insights tech news articles tutorials architecture updates trends', 
    badge: 'Articles' 
  }
];

const POPULAR_SEARCH_ITEMS = [
  { title: 'Careers & Current Openings', category: 'Careers', href: '/careers/', badge: 'We are Hiring' },
  { title: 'RAG As A Service', category: 'AI Solutions', href: '/ai/rag-as-a-service/', badge: 'Trending' },
  { title: 'Generative AI', category: 'AI Solutions', href: '/ai/generative-ai/', badge: 'Trending' },
  { title: 'Software Development', category: 'Services', href: '/services/software-development/', badge: 'Core' },
  { title: 'ReactJS Developers', category: 'Hire Developers', href: '/hire/reactjs-developers/', badge: 'Popular' },
  { title: 'FinTech Solutions', category: 'Industries', href: '/industries/fintech/', badge: 'Industry' },
  { title: 'Contact Us', category: 'Company', href: '/contact/', badge: 'Direct' }
];

export default function Navbar() {
  const router = useRouter();
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileExpandedSection, setMobileExpandedSection] = useState(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  
  const navContainerRef = useRef(null);
  const searchInputRef = useRef(null);
  const dropdownTimeoutRef = useRef(null);

  // Live filter search items with intelligent ranking
  const trimmedQuery = searchQuery.trim().toLowerCase();

  const searchResults = useMemo(() => {
    if (!trimmedQuery) return [];
    return SEARCH_ITEMS.filter((item) => {
      const titleMatch = item.title.toLowerCase().includes(trimmedQuery);
      const categoryMatch = item.category.toLowerCase().includes(trimmedQuery);
      const keywordsMatch = item.keywords.toLowerCase().includes(trimmedQuery);
      const hrefMatch = item.href.toLowerCase().includes(trimmedQuery);
      return titleMatch || categoryMatch || keywordsMatch || hrefMatch;
    }).sort((a, b) => {
      const aTitle = a.title.toLowerCase();
      const bTitle = b.title.toLowerCase();
      const aStarts = aTitle.startsWith(trimmedQuery);
      const bStarts = bTitle.startsWith(trimmedQuery);
      if (aStarts && !bStarts) return -1;
      if (!aStarts && bStarts) return 1;

      const aInTitle = aTitle.includes(trimmedQuery);
      const bInTitle = bTitle.includes(trimmedQuery);
      if (aInTitle && !bInTitle) return -1;
      if (!aInTitle && bInTitle) return 1;

      return 0;
    });
  }, [trimmedQuery]);

  // Reset selected index whenever search query changes
  useEffect(() => {
    setSelectedIndex(0);
  }, [searchQuery]);

  // Auto-close dropdowns and mobile menu on route change
  useEffect(() => {
    setOpenDropdown(null);
    setMobileMenuOpen(false);
    setSearchOpen(false);
  }, [pathname]);

  // Scroll detection
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 15);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Keyboard shortcut listener (Ctrl+K for search, Escape to close)
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      } else if (e.key === 'Escape') {
        setSearchOpen(false);
        setOpenDropdown(null);
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Focus search input
  useEffect(() => {
    if (searchOpen && searchInputRef.current) {
      setTimeout(() => searchInputRef.current?.focus(), 80);
    }
  }, [searchOpen]);

  // Click outside listener to close dropdowns
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (navContainerRef.current && !navContainerRef.current.contains(e.target)) {
        setOpenDropdown(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Prevent background scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [mobileMenuOpen]);

  // Dropdown hover helpers with resilient debounce and hover bridge
  const handleMouseEnter = (itemId) => {
    if (dropdownTimeoutRef.current) {
      clearTimeout(dropdownTimeoutRef.current);
      dropdownTimeoutRef.current = null;
    }
    setOpenDropdown(itemId);
  };

  const handleMouseLeave = () => {
    if (dropdownTimeoutRef.current) {
      clearTimeout(dropdownTimeoutRef.current);
    }
    dropdownTimeoutRef.current = setTimeout(() => {
      setOpenDropdown(null);
    }, 280);
  };

  const handleButtonClick = (e, itemId) => {
    e.preventDefault();
    e.stopPropagation();
    if (dropdownTimeoutRef.current) {
      clearTimeout(dropdownTimeoutRef.current);
      dropdownTimeoutRef.current = null;
    }
    setOpenDropdown(itemId);
  };

  return (
    <>
      {/* EMPEROR CINEMATIC PURE BLACK NAVBAR */}
      <header 
        ref={navContainerRef}
        onMouseEnter={() => {
          if (dropdownTimeoutRef.current) {
            clearTimeout(dropdownTimeoutRef.current);
            dropdownTimeoutRef.current = null;
          }
        }}
        onMouseLeave={handleMouseLeave}
        className={`fixed top-0 left-0 right-0 z-[100] w-full transition-all duration-300 bg-[#06070a] text-white border-b border-white/[0.08] ${
          isScrolled
            ? 'py-3 shadow-[0_10px_30px_rgba(0,0,0,0.95)]'
            : 'py-3.5 sm:py-4.5'
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between relative">
          {/* =========================================
              LEFT: EMPEROR SMART SOLUTION LOGO
             ========================================= */}
          <div className="flex items-center shrink-0">
            <Link 
              href="/" 
              className="group flex items-center gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C8CDD4] rounded-lg p-1 -m-1 transition-transform active:scale-[0.98]"
              aria-label="Emperor Smart Solution Homepage"
            >
              {/* Metallic Silver Highlighted Logo Asset */}
              <div className="relative w-6 h-6 sm:w-6.5 sm:h-6.5 rounded-lg bg-gradient-to-br from-[#161a22] via-[#202530] to-[#090A0D] p-0.5 border border-[#C8CDD4]/25 shadow-md flex items-center justify-center transition-all duration-300 group-hover:shadow-[0_0_15px_rgba(200,205,212,0.3)] group-hover:border-[#C8CDD4]/60">
                <img
                  src="/logo/e-logoicon.webp"
                  alt="Emperor Smart Solution"
                  className="w-full h-full object-contain filter drop-shadow-[0_1px_3px_rgba(255,255,255,0.4)] transition-transform duration-300 group-hover:scale-105"
                />
              </div>

              {/* Brand Typography */}
              <div className="flex flex-col text-left">
                <span className="text-[13px] sm:text-[14px] font-extrabold tracking-[0.14em] text-white leading-none group-hover:text-[#C8CDD4] transition-colors duration-200">
                  EMPEROR
                </span>
                <span className="text-[7.5px] sm:text-[8px] font-semibold tracking-[0.22em] text-[#C8CDD4] uppercase mt-0.5 leading-none">
                  Smart Solution
                </span>
              </div>
            </Link>
          </div>

          {/* =========================================
              CENTER: DESKTOP NAVIGATION LINKS
             ========================================= */}
          <nav 
            className="hidden lg:flex items-center space-x-1"
            aria-label="Main Navigation"
          >
            <ul className="flex items-center space-x-0.5">
              {NAVIGATION_DATA.map((item) => {
                const isOpen = openDropdown === item.id;
                return (
                  <li 
                    key={item.id}
                    className="relative"
                    onMouseEnter={() => handleMouseEnter(item.id)}
                  >
                    <button
                      type="button"
                      onClick={(e) => handleButtonClick(e, item.id)}
                      className={`group select-none cursor-pointer px-3 py-2 text-[14.5px] font-medium transition-all duration-200 rounded-xl inline-flex items-center gap-1.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C8CDD4] ${
                        isOpen
                          ? 'text-white bg-white/10 font-semibold shadow-xs'
                          : 'text-[#C8CDD4] hover:text-white hover:bg-white/[0.06]'
                      }`}
                      aria-expanded={isOpen}
                      aria-haspopup="true"
                    >
                      <span className="tracking-tight select-none pointer-events-none">{item.name}</span>
                      <ChevronDown 
                        className={`w-3.5 h-3.5 text-[#89919D] group-hover:text-[#C8CDD4] transition-transform duration-250 select-none pointer-events-none ${
                          isOpen ? 'rotate-180 text-white' : 'group-hover:translate-y-0.5'
                        }`} 
                        strokeWidth={2.2}
                      />
                    </button>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* =========================================
              RIGHT: SEARCH BUTTON + CTA BUTTON
             ========================================= */}
          <div className="flex items-center space-x-3 shrink-0">
            {/* Minimal Circular Dark Search Button */}
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="hidden sm:flex w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#000000] border border-white/15 items-center justify-center text-[#C8CDD4] hover:text-white hover:border-white/50 hover:bg-[#111111] hover:scale-[1.03] transition-all duration-200 shadow-xs focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
              aria-label="Search site (Press Ctrl+K)"
              title="Search (Ctrl + K)"
            >
              <Search className="w-4 h-4" strokeWidth={2.1} />
            </button>

            {/* Primary Master Animated CTA: Let's Talk → */}
            <div className="hidden sm:inline-flex">
              <AnimatedButton href="/contact/" size="sm" showArrow={true}>
                Let&apos;s Talk
              </AnimatedButton>
            </div>

            {/* Mobile Hamburger Button */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden w-10 h-10 rounded-xl border border-white/15 bg-[#000000] flex items-center justify-center text-[#C8CDD4] hover:text-white hover:bg-white/10 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-white shadow-xs"
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" strokeWidth={2.2} />
              ) : (
                <Menu className="w-5 h-5" strokeWidth={2.2} />
              )}
            </button>
          </div>

          {/* =========================================
              DESKTOP POPUP DROPDOWN (MEGA-MENUS)
             ========================================= */}
          {openDropdown && (
            <div
              onMouseEnter={() => {
                if (dropdownTimeoutRef.current) {
                  clearTimeout(dropdownTimeoutRef.current);
                  dropdownTimeoutRef.current = null;
                }
              }}
              onMouseLeave={handleMouseLeave}
              className="absolute left-0 right-0 top-full pt-2.5 z-50 dropdown-fade-in text-slate-100"
            >
              {/* Invisible hover bridge to eliminate dead zones between button and menu */}
              <div className="absolute -top-3 left-0 right-0 h-4 w-full" aria-hidden="true" />

              <div className="bg-[#08090D] rounded-3xl shadow-[0_35px_80px_rgba(0,0,0,0.98),0_0_0_1px_rgba(255,255,255,0.12),inset_0_1px_1px_rgba(255,255,255,0.15)] border border-white/15 overflow-hidden">
                {(() => {
                  const activeNav = NAVIGATION_DATA.find((n) => n.id === openDropdown);
                  if (!activeNav) return null;

                  // 1. AI DROPDOWN (Screenshot 1)
                  if (activeNav.type === 'aiMenu') {
                    return (
                      <div>
                        <div className="p-8 sm:p-9">
                          <h4 className="font-mono text-xs font-bold text-[#C8CDD4] uppercase tracking-widest mb-6 pb-2 border-b border-white/[0.08]">
                            {activeNav.title}
                          </h4>
                          <div className="grid grid-cols-3 gap-8">
                            {activeNav.columns.map((col, cIdx) => (
                              <ul key={cIdx} className="space-y-3.5">
                                {col.items.map((item, iIdx) => (
                                  <li key={iIdx}>
                                    <Link
                                      href={item.href}
                                      onClick={() => setOpenDropdown(null)}
                                      className="text-[14.5px] font-medium text-slate-300 hover:text-white hover:translate-x-1 block transition-all"
                                    >
                                      {item.name}
                                    </Link>
                                  </li>
                                ))}
                              </ul>
                            ))}
                          </div>
                        </div>
                        <DropdownBottomBanner onClose={() => setOpenDropdown(null)} />
                      </div>
                    );
                  }

                  // 2. SERVICES DROPDOWN (All unified under Services header)
                  if (activeNav.type === 'servicesMenu') {
                    return (
                      <div>
                        <div className="p-8 sm:p-9 space-y-4">
                          <h4 className="font-mono text-xs font-bold text-[#C8CDD4] uppercase tracking-widest pb-2 border-b border-white/[0.08]">
                            Services
                          </h4>
                          <div className="grid grid-cols-5 gap-6">
                            {activeNav.groups[0].columns.map((col, cIdx) => (
                              <ul key={cIdx} className="space-y-3">
                                {col.map((item, iIdx) => (
                                  <li key={iIdx}>
                                    <Link
                                      href={item.href}
                                      onClick={() => setOpenDropdown(null)}
                                      className="text-[14px] font-medium text-slate-300 hover:text-white hover:translate-x-1 block transition-all leading-snug"
                                    >
                                      {item.name}
                                    </Link>
                                  </li>
                                ))}
                              </ul>
                            ))}
                          </div>
                        </div>
                        <DropdownBottomBanner onClose={() => setOpenDropdown(null)} />
                      </div>
                    );
                  }

                  // 3. TECHNOLOGIES DROPDOWN (Screenshot 3)
                  if (activeNav.type === 'technologiesMenu') {
                    return (
                      <div>
                        <div className="p-8 sm:p-9 grid grid-cols-12 gap-8">
                          {/* Technologies */}
                          <div className="col-span-3 space-y-4">
                            <h4 className="font-mono text-xs font-bold text-[#C8CDD4] uppercase tracking-widest pb-2 border-b border-white/[0.08]">
                              {activeNav.groups[0].heading}
                            </h4>
                            <ul className="space-y-3">
                              {activeNav.groups[0].columns[0].map((item, iIdx) => {
                                const ItemIcon = item.Icon;
                                return (
                                  <li key={iIdx}>
                                    <Link
                                      href={item.href}
                                      onClick={() => setOpenDropdown(null)}
                                      className="inline-flex items-center gap-2.5 text-[14px] font-medium text-slate-300 hover:text-white hover:translate-x-1 transition-all group"
                                    >
                                      {ItemIcon && <ItemIcon className="w-5 h-5 object-contain shrink-0" />}
                                      <span>{item.name}</span>
                                    </Link>
                                  </li>
                                );
                              })}
                            </ul>
                          </div>

                          {/* Full Stack (2 columns) */}
                          <div className="col-span-6 space-y-4">
                            <h4 className="font-mono text-xs font-bold text-[#C8CDD4] uppercase tracking-widest pb-2 border-b border-white/[0.08]">
                              {activeNav.groups[1].heading}
                            </h4>
                            <div className="grid grid-cols-2 gap-5">
                              {activeNav.groups[1].columns.map((col, cIdx) => (
                                <ul key={cIdx} className="space-y-3">
                                  {col.map((item, iIdx) => {
                                    const ItemIcon = item.Icon;
                                    return (
                                      <li key={iIdx}>
                                        <Link
                                          href={item.href}
                                          onClick={() => setOpenDropdown(null)}
                                          className="inline-flex items-center gap-2.5 text-[14px] font-medium text-slate-300 hover:text-white hover:translate-x-1 transition-all group"
                                        >
                                          {ItemIcon && <ItemIcon className="w-5 h-5 object-contain shrink-0" />}
                                          <span>{item.name}</span>
                                        </Link>
                                      </li>
                                    );
                                  })}
                                </ul>
                              ))}
                            </div>
                          </div>

                          {/* Mobile */}
                          <div className="col-span-3 space-y-4">
                            <h4 className="font-mono text-xs font-bold text-[#C8CDD4] uppercase tracking-widest pb-2 border-b border-white/[0.08]">
                              {activeNav.groups[2].heading}
                            </h4>
                            <ul className="space-y-3">
                              {activeNav.groups[2].columns[0].map((item, iIdx) => {
                                const ItemIcon = item.Icon;
                                return (
                                  <li key={iIdx}>
                                    <Link
                                      href={item.href}
                                      onClick={() => setOpenDropdown(null)}
                                      className="inline-flex items-center gap-2.5 text-[14px] font-medium text-slate-300 hover:text-white hover:translate-x-1 transition-all group"
                                    >
                                      {ItemIcon && <ItemIcon className="w-5 h-5 object-contain shrink-0" />}
                                      <span>{item.name}</span>
                                    </Link>
                                  </li>
                                );
                              })}
                            </ul>
                          </div>
                        </div>
                        <DropdownBottomBanner onClose={() => setOpenDropdown(null)} />
                      </div>
                    );
                  }

                  // 4. INDUSTRIES DROPDOWN (Screenshot 4)
                  if (activeNav.type === 'industriesMenu') {
                    return (
                      <div>
                        <div className="p-8 sm:p-9">
                          <h4 className="font-mono text-xs font-bold text-[#C8CDD4] uppercase tracking-widest mb-6 pb-2 border-b border-white/[0.08]">
                            {activeNav.heading}
                          </h4>
                          <div className="grid grid-cols-4 gap-8">
                            {activeNav.columns.map((col, cIdx) => (
                              <ul key={cIdx} className="space-y-3.5">
                                {col.map((item, iIdx) => (
                                  <li key={iIdx}>
                                    <Link
                                      href={item.href}
                                      onClick={() => setOpenDropdown(null)}
                                      className="text-[14.5px] font-medium text-slate-300 hover:text-white hover:translate-x-1 block transition-all"
                                    >
                                      {item.name}
                                    </Link>
                                  </li>
                                ))}
                              </ul>
                            ))}
                          </div>
                        </div>
                        <DropdownBottomBanner onClose={() => setOpenDropdown(null)} />
                      </div>
                    );
                  }

                  // 5. HIRE DEVELOPERS DROPDOWN (Screenshot 5)
                  if (activeNav.type === 'hireMenu') {
                    return (
                      <div>
                        <div className="p-8 sm:p-9 grid grid-cols-12 gap-7">
                          {/* New Trending */}
                          <div className="col-span-4 space-y-4">
                            <h4 className="font-mono text-xs font-bold text-[#C8CDD4] uppercase tracking-widest pb-2 border-b border-white/[0.08]">
                              {activeNav.groups[0].heading}
                            </h4>
                            <div className="grid grid-cols-2 gap-4">
                              {activeNav.groups[0].columns.map((col, cIdx) => (
                                <ul key={cIdx} className="space-y-3">
                                  {col.map((item, iIdx) => (
                                    <li key={iIdx}>
                                      <Link
                                        href={item.href}
                                        onClick={() => setOpenDropdown(null)}
                                        className="text-[13.5px] font-medium text-slate-300 hover:text-white hover:translate-x-1 block transition-all"
                                      >
                                        {item.name}
                                      </Link>
                                    </li>
                                  ))}
                                </ul>
                              ))}
                            </div>
                          </div>

                          {/* Frontend Developers */}
                          <div className="col-span-3 space-y-4">
                            <h4 className="font-mono text-xs font-bold text-[#C8CDD4] uppercase tracking-widest pb-2 border-b border-white/[0.08]">
                              {activeNav.groups[1].heading}
                            </h4>
                            <ul className="space-y-3">
                              {activeNav.groups[1].columns[0].map((item, iIdx) => (
                                <li key={iIdx}>
                                  <Link
                                    href={item.href}
                                    onClick={() => setOpenDropdown(null)}
                                    className="text-[13.5px] font-medium text-slate-300 hover:text-white hover:translate-x-1 block transition-all"
                                  >
                                    {item.name}
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          </div>

                          {/* Backend Developers */}
                          <div className="col-span-3 space-y-4">
                            <h4 className="font-mono text-xs font-bold text-[#C8CDD4] uppercase tracking-widest pb-2 border-b border-white/[0.08]">
                              {activeNav.groups[2].heading}
                            </h4>
                            <div className="grid grid-cols-2 gap-4">
                              {activeNav.groups[2].columns.map((col, cIdx) => (
                                <ul key={cIdx} className="space-y-3">
                                  {col.map((item, iIdx) => (
                                    <li key={iIdx}>
                                      <Link
                                        href={item.href}
                                        onClick={() => setOpenDropdown(null)}
                                        className="text-[13.5px] font-medium text-slate-300 hover:text-white hover:translate-x-1 block transition-all"
                                      >
                                        {item.name}
                                      </Link>
                                    </li>
                                  ))}
                                </ul>
                              ))}
                            </div>
                          </div>

                          {/* Mobile Developers */}
                          <div className="col-span-2 space-y-4">
                            <h4 className="font-mono text-xs font-bold text-[#C8CDD4] uppercase tracking-widest pb-2 border-b border-white/[0.08]">
                              {activeNav.groups[3].heading}
                            </h4>
                            <ul className="space-y-3">
                              {activeNav.groups[3].columns[0].map((item, iIdx) => (
                                <li key={iIdx}>
                                  <Link
                                    href={item.href}
                                    onClick={() => setOpenDropdown(null)}
                                    className="text-[13.5px] font-medium text-slate-300 hover:text-white hover:translate-x-1 block transition-all"
                                  >
                                    {item.name}
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                        <DropdownBottomBanner onClose={() => setOpenDropdown(null)} />
                      </div>
                    );
                  }

                  // 6. ABOUT DROPDOWN
                  if (activeNav.type === 'aboutCustom') {
                    const { columns, bottomBanner } = activeNav;
                    return (
                      <div>
                        {/* 3 Columns Links Grid */}
                        <div className="p-8 sm:p-10 grid grid-cols-3 gap-8">
                          {columns.map((col, cIdx) => (
                            <div key={cIdx} className="space-y-4">
                              <h4 className="font-mono text-xs font-bold text-[#C8CDD4] uppercase tracking-widest pb-2 border-b border-white/[0.08]">
                                {col.heading}
                              </h4>
                              <ul className="space-y-3">
                                {col.items.map((link, lIdx) => {
                                  const isExt = link.href.includes('/portfolio');
                                  return (
                                    <li key={lIdx}>
                                      {isExt ? (
                                        <a
                                          href={link.href}
                                          onClick={() => setOpenDropdown(null)}
                                          className="text-[14.5px] font-medium text-slate-300 hover:text-white hover:translate-x-1 block transition-all"
                                        >
                                          {link.name}
                                        </a>
                                      ) : (
                                        <Link
                                          href={link.href}
                                          onClick={() => setOpenDropdown(null)}
                                          className="text-[14.5px] font-medium text-slate-300 hover:text-white hover:translate-x-1 block transition-all"
                                        >
                                          {link.name}
                                        </Link>
                                      )}
                                    </li>
                                  );
                                })}
                              </ul>
                            </div>
                          ))}
                        </div>

                        {/* Dedicated Bottom Banner ("The team behind the work") */}
                        <div className="bg-[#0C0E14] border-t border-[rgba(200,205,212,0.12)] px-8 sm:px-10 py-5 flex flex-col md:flex-row items-center justify-between gap-5">
                          <div className="text-left">
                            <h5 className="text-[15px] font-bold text-white tracking-tight">
                              {bottomBanner.heading}
                            </h5>
                            <p className="text-[12.5px] text-[#89919D] mt-0.5">
                              {bottomBanner.subtext}
                            </p>
                          </div>

                          <div className="flex items-center gap-6">
                            {/* Pill Button with Metallic Silver Gradient */}
                            <Link
                              href={bottomBanner.buttonHref}
                              onClick={() => setOpenDropdown(null)}
                              className="btn-unified-gradient inline-flex items-center justify-center px-6 py-2.5 rounded-full text-[#090A0D] font-bold text-[13.5px] shadow-sm hover:scale-[1.02] active:scale-[0.98] transition-all whitespace-nowrap"
                            >
                              <span>{bottomBanner.buttonText}</span>
                            </Link>

                            {/* Monochrome Silver Social Media Icons */}
                            <div className="flex items-center gap-3 text-[#89919D]">
                              {bottomBanner.socials.map((social, sIdx) => {
                                const SocialIcon = social.icon;
                                return (
                                  <a
                                    key={sIdx}
                                    href={social.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="w-8 h-8 rounded-full border border-[rgba(200,205,212,0.15)] bg-white/5 hover:bg-[#C8CDD4] hover:text-[#090A0D] hover:scale-110 flex items-center justify-center transition-all shadow-xs"
                                    title={social.name}
                                    aria-label={social.name}
                                  >
                                    <SocialIcon />
                                  </a>
                                );
                              })}
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  }

                  return null;
                })()}
              </div>
            </div>
          )}
        </div>
      </header>

      {/* =========================================
          MOBILE FULL-WIDTH OVERLAY MENU
         ========================================= */}
      <div
        id="mobile-navigation"
        className={`lg:hidden fixed inset-0 z-40 bg-[#090d16] text-white transition-all duration-300 ease-in-out flex flex-col pt-24 pb-6 px-4 overflow-y-auto ${
          mobileMenuOpen
            ? 'opacity-100 pointer-events-auto translate-y-0'
            : 'opacity-0 pointer-events-none -translate-y-4'
        }`}
        aria-hidden={!mobileMenuOpen}
      >
        <div className="flex flex-col justify-between h-full max-w-lg mx-auto w-full">
          {/* Mobile Search Bar */}
          <div className="mb-4">
            <div className="relative">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search services, technologies, solutions..."
                className="w-full pl-10 pr-4 py-3 bg-[#111726] border border-slate-700 rounded-2xl text-sm text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-white transition-all"
              />
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            </div>
          </div>

          {/* Accordion Categories */}
          <nav aria-label="Mobile Navigation" className="flex-1 overflow-y-auto pr-1">
            <div className="space-y-1.5 divide-y divide-slate-800">
              {NAVIGATION_DATA.map((item) => {
                const isExpanded = mobileExpandedSection === item.id;
                return (
                  <div key={item.id} className="pt-2.5 pb-2 first:pt-0">
                    <button
                      type="button"
                      onClick={() => setMobileExpandedSection(isExpanded ? null : item.id)}
                      className={`w-full flex items-center justify-between py-2 px-3 rounded-xl text-base font-semibold transition-all ${
                        isExpanded
                          ? 'text-white bg-white/10 font-bold'
                          : 'text-slate-300 hover:text-white hover:bg-white/[0.05]'
                      }`}
                    >
                      <span>{item.name}</span>
                      <ChevronDown
                        className={`w-4 h-4 text-slate-400 transition-transform duration-200 ${
                          isExpanded ? 'rotate-180 text-white' : ''
                        }`}
                      />
                    </button>

                    {isExpanded && (
                      <div className="mt-2 pl-3 pr-2 space-y-3 animate-in fade-in duration-200">
                        {item.type === 'aiMenu' && (
                          <div className="grid grid-cols-1 gap-1">
                            {item.columns.flatMap(c => c.items).map((link, lIdx) => (
                              <Link
                                key={lIdx}
                                href={link.href}
                                onClick={() => setMobileMenuOpen(false)}
                                className="py-2 px-2.5 text-sm font-medium text-slate-300 hover:text-white rounded-lg hover:bg-white/10 block transition-colors"
                              >
                                {link.name}
                              </Link>
                            ))}
                          </div>
                        )}

                        {item.type === 'industriesMenu' && (
                          <div className="grid grid-cols-1 gap-1">
                            {item.columns.flatMap(c => c).map((link, lIdx) => (
                              <Link
                                key={lIdx}
                                href={link.href}
                                onClick={() => setMobileMenuOpen(false)}
                                className="py-2 px-2.5 text-sm font-medium text-slate-300 hover:text-white rounded-lg hover:bg-white/10 block transition-colors"
                              >
                                {link.name}
                              </Link>
                            ))}
                          </div>
                        )}

                        {item.type === 'aboutCustom' && (
                          <div className="space-y-3">
                            {item.columns.map((col, cIdx) => (
                              <div key={cIdx} className="space-y-1.5">
                                <h5 className="text-[11px] font-bold text-slate-400 uppercase tracking-wider px-2">
                                  {col.heading}
                                </h5>
                                <div className="grid grid-cols-1 gap-1">
                                  {col.items.map((link, lIdx) => {
                                    const isExt = link.href.includes('/portfolio');
                                    return isExt ? (
                                      <a
                                        key={lIdx}
                                        href={link.href}
                                        onClick={() => setMobileMenuOpen(false)}
                                        className="py-1.5 px-2.5 text-sm font-medium text-slate-300 hover:text-white rounded-lg hover:bg-white/10 block transition-colors"
                                      >
                                        {link.name}
                                      </a>
                                    ) : (
                                      <Link
                                        key={lIdx}
                                        href={link.href}
                                        onClick={() => setMobileMenuOpen(false)}
                                        className="py-1.5 px-2.5 text-sm font-medium text-slate-300 hover:text-white rounded-lg hover:bg-white/10 block transition-colors"
                                      >
                                        {link.name}
                                      </Link>
                                    );
                                  })}
                                </div>
                              </div>
                            ))}
                          </div>
                        )}

                        {(item.type === 'servicesMenu' || item.type === 'technologiesMenu' || item.type === 'hireMenu') && (
                          <div className="space-y-3">
                            {item.groups.map((grp, gIdx) => (
                              <div key={gIdx} className="space-y-1.5">
                                <h5 className="text-[11px] font-bold text-slate-400 uppercase tracking-wider px-2">
                                  {grp.heading}
                                </h5>
                                <div className="grid grid-cols-1 gap-1">
                                  {grp.columns.flatMap(c => c).map((link, lIdx) => (
                                    <Link
                                      key={lIdx}
                                      href={link.href}
                                      onClick={() => setMobileMenuOpen(false)}
                                      className="py-1.5 px-2.5 text-sm font-medium text-slate-300 hover:text-white rounded-lg hover:bg-white/10 block transition-colors"
                                    >
                                      {link.name}
                                    </Link>
                                  ))}
                                </div>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </nav>

          {/* Mobile Bottom CTA: Let's Talk → */}
          <div className="pt-4 mt-4 border-t border-slate-800">
            <AnimatedButton 
              href="/contact/" 
              size="md" 
              showArrow={true} 
              className="w-full"
              onClick={() => setMobileMenuOpen(false)}
            >
              Let&apos;s Talk
            </AnimatedButton>
          </div>
        </div>
      </div>

      {/* =========================================
          QUICK SEARCH MODAL (LIVE INTERACTIVE SEARCH POPUP)
         ========================================= */}
      {searchOpen && (
        <div 
          className="fixed inset-0 z-[120] flex items-start justify-center pt-20 sm:pt-24 px-4 bg-black/75 backdrop-blur-md animate-in fade-in duration-200"
          role="dialog"
          aria-modal="true"
          aria-label="Search site dialog"
        >
          <div 
            className="fixed inset-0" 
            onClick={() => {
              setSearchOpen(false);
              setSearchQuery('');
            }} 
            aria-hidden="true"
          />

          <div 
            className="relative w-full max-w-xl bg-[#0F1117] rounded-3xl shadow-[0_25px_70px_rgba(0,0,0,0.9),inset_0_1px_1px_rgba(255,255,255,0.15)] border border-[rgba(200,205,212,0.18)] overflow-hidden z-10 animate-in zoom-in-95 duration-200 text-slate-100 flex flex-col"
            onKeyDown={(e) => {
              const activeList = trimmedQuery ? searchResults : POPULAR_SEARCH_ITEMS;
              if (e.key === 'ArrowDown') {
                e.preventDefault();
                setSelectedIndex((prev) => (activeList.length > 0 ? (prev + 1) % activeList.length : 0));
              } else if (e.key === 'ArrowUp') {
                e.preventDefault();
                setSelectedIndex((prev) => (activeList.length > 0 ? (prev - 1 + activeList.length) % activeList.length : 0));
              } else if (e.key === 'Enter') {
                e.preventDefault();
                if (activeList.length > 0 && activeList[selectedIndex]) {
                  const targetHref = activeList[selectedIndex].href;
                  if (targetHref.includes('/portfolio')) {
                    window.location.href = targetHref;
                  } else {
                    router.push(targetHref);
                  }
                  setSearchOpen(false);
                  setSearchQuery('');
                }
              }
            }}
          >
            {/* Input Bar */}
            <div className="flex items-center px-4.5 py-1 border-b border-white/[0.08] bg-[#090A0D]/80">
              <Search className="w-5 h-5 text-[#C8CDD4] shrink-0" />
              <input
                ref={searchInputRef}
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search careers, AI, services, developers..."
                className="w-full px-3.5 py-4 text-sm sm:text-base text-white placeholder-[#89919D] bg-transparent focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    searchInputRef.current?.focus();
                  }}
                  className="p-1 rounded-md text-[#89919D] hover:text-white hover:bg-white/10 text-xs transition-colors mr-1.5"
                  aria-label="Clear search query"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
              <button
                type="button"
                onClick={() => {
                  setSearchOpen(false);
                  setSearchQuery('');
                }}
                className="p-1 rounded-md text-[#89919D] hover:text-white hover:bg-white/10 text-xs transition-colors"
                aria-label="Close search"
              >
                <kbd className="px-1.5 py-0.5 text-[10px] font-semibold text-[#C8CDD4] bg-white/10 border border-white/20 rounded">
                  ESC
                </kbd>
              </button>
            </div>

            {/* Results or Popular Items Container */}
            <div className="p-3 sm:p-4 bg-[#090A0D]/90 max-h-[380px] overflow-y-auto space-y-1">
              {trimmedQuery ? (
                // Live Search Results
                searchResults.length > 0 ? (
                  <div>
                    <div className="flex items-center justify-between font-mono text-[10px] font-bold text-[#C8CDD4] uppercase tracking-widest mb-2 px-2.5">
                      <span>Matching Results ({searchResults.length})</span>
                      <span className="text-[9px] text-[#89919D]">Press Enter to Visit</span>
                    </div>
                    <div className="space-y-1">
                      {searchResults.map((item, idx) => {
                        const isSelected = selectedIndex === idx;
                        const isExt = item.href.includes('/portfolio');
                        const LinkTag = isExt ? 'a' : Link;
                        return (
                          <LinkTag
                            key={item.href + item.title}
                            href={item.href}
                            onClick={() => {
                              setSearchOpen(false);
                              setSearchQuery('');
                            }}
                            onMouseEnter={() => setSelectedIndex(idx)}
                            className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl transition-all group text-left border ${
                              isSelected
                                ? 'bg-white/10 text-white border-white/20 shadow-sm'
                                : 'text-slate-300 hover:text-white hover:bg-white/[0.06] border-transparent'
                            }`}
                          >
                            <div className="flex items-center gap-3 min-w-0 pr-2">
                              <span className={`w-1.5 h-1.5 rounded-full shrink-0 transition-colors ${
                                isSelected ? 'bg-white' : 'bg-[#C8CDD4]'
                              }`} />
                              <div className="truncate">
                                <div className="text-sm font-semibold tracking-tight text-white">
                                  {item.title}
                                </div>
                                <div className="text-[11px] text-[#89919D] font-mono mt-0.5 truncate">
                                  {item.category} • {item.href}
                                </div>
                              </div>
                            </div>
                            <div className="flex items-center gap-2 shrink-0">
                              <span className="text-[10px] font-mono font-medium px-2 py-0.5 rounded-md bg-white/[0.06] text-[#C8CDD4] border border-white/10">
                                {item.badge}
                              </span>
                              <span className={`text-xs transition-transform ${
                                isSelected ? 'translate-x-0.5 text-white' : 'text-[#89919D]'
                              }`}>
                                &rarr;
                              </span>
                            </div>
                          </LinkTag>
                        );
                      })}
                    </div>
                  </div>
                ) : (
                  // Empty Search State
                  <div className="py-8 px-4 text-center">
                    <div className="w-11 h-11 rounded-full bg-white/[0.05] border border-white/10 flex items-center justify-center mx-auto mb-3 text-[#C8CDD4]">
                      <Search className="w-5 h-5" />
                    </div>
                    <p className="text-sm font-bold text-white">No results found for &ldquo;{searchQuery}&rdquo;</p>
                    <p className="text-xs text-[#89919D] mt-1.5 max-w-sm mx-auto">
                      Looking for engineering careers or hiring developers? Try exploring our top destinations below:
                    </p>
                    <div className="flex items-center justify-center gap-2.5 mt-4">
                      <Link
                        href="/careers/"
                        onClick={() => {
                          setSearchOpen(false);
                          setSearchQuery('');
                        }}
                        className="px-3.5 py-1.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-xs font-semibold text-white transition-colors"
                      >
                        Careers &rarr;
                      </Link>
                      <Link
                        href="/contact/"
                        onClick={() => {
                          setSearchOpen(false);
                          setSearchQuery('');
                        }}
                        className="px-3.5 py-1.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-xs font-semibold text-white transition-colors"
                      >
                        Contact Us &rarr;
                      </Link>
                    </div>
                  </div>
                )
              ) : (
                // Default Popular Topics State
                <div>
                  <div className="font-mono text-[10px] font-bold text-[#C8CDD4] uppercase tracking-widest mb-2 px-2.5">
                    Popular Services &amp; Topics
                  </div>
                  <div className="space-y-1">
                    {POPULAR_SEARCH_ITEMS.map((item, idx) => {
                      const isSelected = selectedIndex === idx;
                      const isExt = item.href.includes('/portfolio');
                      const LinkTag = isExt ? 'a' : Link;
                      return (
                        <LinkTag
                          key={item.href + item.title}
                          href={item.href}
                          onClick={() => {
                            setSearchOpen(false);
                            setSearchQuery('');
                          }}
                          onMouseEnter={() => setSelectedIndex(idx)}
                          className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl transition-all group text-left border ${
                            isSelected
                              ? 'bg-white/10 text-white border-white/20 shadow-sm'
                              : 'text-slate-300 hover:text-white hover:bg-white/[0.06] border-transparent'
                          }`}
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <span className={`w-1.5 h-1.5 rounded-full shrink-0 transition-colors ${
                              isSelected ? 'bg-white' : 'bg-[#C8CDD4]'
                            }`} />
                            <div className="truncate">
                              <span className="text-sm font-medium text-slate-200 group-hover:text-white">
                                {item.title}
                              </span>
                              <span className="text-[10px] text-[#89919D] font-mono ml-2">
                                ({item.category})
                              </span>
                            </div>
                          </div>
                          <div className="flex items-center gap-2 shrink-0">
                            <span className="text-[10px] font-mono font-medium px-2 py-0.5 rounded-md bg-white/[0.06] text-[#C8CDD4] border border-white/10">
                              {item.badge}
                            </span>
                            <span className="text-xs text-[#89919D] group-hover:text-[#C8CDD4] group-hover:translate-x-0.5 transition-all">
                              &rarr;
                            </span>
                          </div>
                        </LinkTag>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* Bottom Footer Tip */}
            <div className="px-4.5 py-2.5 bg-[#090A0D] border-t border-[rgba(200,205,212,0.12)] flex items-center justify-between text-[11px] text-[#89919D]">
              <span className="flex items-center gap-1.5">
                <span>Navigate with</span>
                <kbd className="px-1 py-0.5 bg-white/10 border border-white/20 rounded text-slate-200 text-[10px] font-mono">&uarr;&darr;</kbd>
                <span>and press</span>
                <kbd className="px-1 py-0.5 bg-white/10 border border-white/20 rounded text-slate-200 text-[10px] font-mono">Enter</kbd>
              </span>
              <span className="flex items-center gap-1">
                <Command className="w-3 h-3 text-[#C8CDD4]" />+K to toggle
              </span>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
