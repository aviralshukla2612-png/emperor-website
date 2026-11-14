'use client';

import { useState } from 'react';
import Link from 'next/link';
import { 
  Route, 
  Target, 
  Layers, 
  ArrowRight, 
  ArrowUp,
  ArrowDown,
  Sparkles,
  MessageSquare,
  Wrench,
  Clock,
  BookOpen
} from 'lucide-react';
import Navbar from '../Navbar';
import Footer from '../Footer';
import { INSIGHTS } from '../../data/insights';

const DEVELOPMENT_SERVICES = [
  {
    number: '01',
    title: 'Gather requirements',
    summary: 'We understand your business needs, workflow, challenges, and objectives. Through collaborative interviews, we map out your short-term and long-term objectives.',
    sections: [
      {
        heading: 'Purpose kickoff',
        bullets: [
          'Establish initial communication channels and ground rules, along with a team introduction.',
          'Set up the project overview and goals, establish a logistics and communication plan, determine the ideal custom software development process, and define success criteria.'
        ]
      },
      {
        heading: 'Information gathering & documentation',
        bullets: [
          'Collect all necessary information from existing systems, stakeholders, and documentation to understand the major challenges and pain points, as well as the desired future state.',
          'Conduct collaborative sessions with multiple stakeholders to generate ideas and refine processes to draft a set of functional and non-functional requirements.'
        ]
      },
      {
        heading: 'Requirement validation',
        bullets: [
          "Ensure that the documented requirements are complete and accurately reflect the stakeholders' needs."
        ]
      }
    ]
  },
  {
    number: '02',
    title: 'Planning & design',
    summary: "This is where all the 'whats' from the requirements turn into 'hows'. Our technical experts select the technology and design an architecture that is secure, reliable, and ensures ease of development.",
    sections: [
      {
        heading: 'Planning & resource allocation',
        bullets: [
          'Create a detailed framework for project execution, such as timelines, budget, resources, and risk management.',
          'Review designs and obtain formal approval.'
        ]
      },
      {
        heading: 'Architecture design',
        bullets: [
          'Determine the framework, including its components, major interactions, and tech choices.',
          'Plan scalability & performance design, and illustrate how high-level data flows through major components.'
        ]
      },
      {
        heading: 'User experience design',
        bullets: [
          'Map out user journeys with a step-by-step path and organize and structure content logically.',
          'Create wireframes of pages to screens and apply branding, color schemes, and typography to create an intuitive user interface.'
        ]
      }
    ]
  },
  {
    number: '03',
    title: 'Development activities',
    summary: 'Our developers at Emperor develop software iteratively, delivering usable features quickly and adapting to feedback. The type of development approach (Agile, Waterfall, or Hybrid) depends on your specific needs.',
    sections: [
      {
        heading: 'Coding & implementation',
        bullets: [
          'Our developers write code for individual features or modules as defined in the design phase. Other developers review them to ensure quality and adherence to coding standards.'
        ]
      },
      {
        heading: 'Documentation & integration',
        bullets: [
          'Create and update technical documentation such as API, inline code comments, and design notes.',
          'Connect different modules and the newly built system to existing legacy systems, third-party APIs, and other services.'
        ]
      }
    ]
  },
  {
    number: '04',
    title: 'Quality assurance and testing',
    summary: 'We take quality testing very seriously. At Emperor, we perform quality checks at every stage of the lifecycle and follow the top practices of design, development, and deployment. We identify and fix any errors before the software is deployed for use.',
    sections: [
      {
        heading: 'Strategic testing',
        bullets: [
          'Our teams systematically verify that the software meets all functional and non-functional requirements.',
          'Test the unit, integrations, system, and regression testing to ensure every feature works as intended.'
        ]
      },
      {
        heading: 'User-acceptance testing',
        bullets: [
          'Secure your final approval by confirming the software meets your business needs & expectations.',
          'Involve key stakeholders directly with the software.'
        ]
      }
    ]
  },
  {
    number: '05',
    title: 'Deployment',
    summary: 'We do a final round of detailed testing and user training before releasing your software into the production environment. We handle everything from deployment to versioning and minimizing downtime.',
    sections: [
      {
        heading: 'Strategic deployment planning',
        bullets: [
          'Plan the go-live process and anticipate and mitigate potential risks.',
          'Collaborate with teams to ensure environment readiness, precise timing, data migration plans, and rollback procedures.'
        ]
      },
      {
        heading: 'Automated & phased Release',
        bullets: [
          'Our teams ensure a smooth, controlled, and efficient transition to the live environment.',
          'We use Continuous Delivery (CD) principles and automation tools to streamline the deployment process.'
        ]
      }
    ]
  },
  {
    number: '06',
    title: 'Post-launch maintenance',
    summary: 'We go beyond launch and continue to monitor, support, and enhance your product so it stays secure, up-to-date, and future-ready. We test the software for production tuning, regular backup, scaling, and uptime monitoring.',
    sections: [
      {
        heading: 'Scaling up',
        bullets: [
          'Continuously monitor post-launch, refactor code, and add new features based on your growing business demands.',
          'Look for future performance optimization and infrastructure scaling opportunities.'
        ]
      },
      {
        heading: 'Issue detection & resolution',
        bullets: [
          'We diagnose and resolve any operational or performance issues post launch.',
          'Our support team is equipped to respond rapidly to alerts and reporting tickets.'
        ]
      }
    ]
  }
];

const WORKFLOW_TOOLS = [
  {
    name: 'Cursor',
    icon: (
      <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none">
        <path d="M12 2L3 7v10l9 5 9-5V7l-9-5zm0 2.2l6.9 3.8-3.1 1.7L9 6l3-1.8zM5 8.6l6 3.3v6.7L5 15.3V8.6zm8 10V12l6.2-3.4v6.7L13 18.6z" fill="#C8CDD4" />
      </svg>
    )
  },
  {
    name: 'Figma',
    icon: (
      <svg className="w-8 h-8" viewBox="0 0 38 57" fill="none">
        <path d="M19 28.5C19 23.2533 23.2533 19 28.5 19C33.7467 19 38 23.2533 38 28.5C38 33.7467 33.7467 38 28.5 38C23.2533 38 19 33.7467 19 28.5Z" fill="#1ABCFE"/>
        <path d="M0 47.5C0 42.2533 4.25329 38 9.5 38H19V47.5C19 52.7467 14.7467 57 9.5 57C4.25329 57 0 52.7467 0 47.5Z" fill="#0ACF83"/>
        <path d="M19 0V19H28.5C33.7467 19 38 14.7467 38 9.5C38 4.25329 33.7467 0 28.5 0H19Z" fill="#FF7262"/>
        <path d="M0 9.5C0 14.7467 4.25329 19 9.5 19H19V0H9.5C4.25329 0 0 4.25329 0 9.5Z" fill="#F24E1E"/>
        <path d="M0 28.5C0 33.7467 4.25329 38 9.5 38H19V19H9.5C4.25329 19 0 23.2533 0 28.5Z" fill="#A259FF"/>
      </svg>
    )
  },
  {
    name: 'Jira',
    icon: (
      <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none">
        <path d="M11.53 2C11.53 7.24 7.27 11.5 2.03 11.5C7.27 11.5 11.53 15.76 11.53 21C11.53 15.76 15.79 11.5 21.03 11.5C15.79 11.5 11.53 7.24 11.53 2Z" fill="#2684FF" />
      </svg>
    )
  },
  {
    name: 'Microsoft Teams',
    icon: (
      <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none">
        <circle cx="16.5" cy="7.5" r="2.5" fill="#5059C9"/>
        <circle cx="8.5" cy="9.5" r="3.5" fill="#7B83EB"/>
        <rect x="3" y="14" width="11" height="7" rx="2" fill="#5059C9"/>
        <rect x="14" y="11" width="7" height="10" rx="2" fill="#464EB8"/>
      </svg>
    )
  },
  {
    name: 'Slack',
    icon: (
      <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none">
        <path d="M6 15a2 2 0 1 1-2-2h2v2zm1 0a2 2 0 0 1 2-2 2 2 0 0 1 2 2v5a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-5z" fill="#E01E5A"/>
        <path d="M9 6a2 2 0 1 1 2-2v2H9zm0 1a2 2 0 0 1 2 2 2 2 0 0 1-2 2H4a2 2 0 0 1-2-2 2 2 0 0 1 2-2h5z" fill="#36C5F0"/>
        <path d="M18 9a2 2 0 1 1 2 2h-2V9zm-1 0a2 2 0 0 1-2 2 2 2 0 0 1-2-2V4a2 2 0 0 1 2-2 2 2 0 0 1 2 2v5z" fill="#2EB67D"/>
        <path d="M15 18a2 2 0 1 1-2 2v-2h2zm0-1a2 2 0 0 1-2-2 2 2 0 0 1 2-2h5a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-5z" fill="#ECB22E"/>
      </svg>
    )
  },
  {
    name: 'Vision',
    icon: (
      <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none">
        <rect x="2" y="3" width="20" height="18" rx="3" fill="#3955A3"/>
        <path d="M7 7.5L12 17L17 7.5H14.5L12 13L9.5 7.5H7Z" fill="white"/>
      </svg>
    )
  },
  {
    name: 'Zoho',
    icon: (
      <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none">
        <path d="M4 6h7v7H4z" fill="#D32F2F" rx="1"/>
        <path d="M13 6h7v7h-7z" fill="#1976D2" rx="1"/>
        <path d="M4 15h7v7H4z" fill="#388E3C" rx="1"/>
        <path d="M13 15h7v7h-7z" fill="#FBC02D" rx="1"/>
      </svg>
    )
  }
];

const BLOG_ITEMS = [
  {
    title: 'How to Choose the Best Website Development Company for Your Business in 2026',
    slug: 'how-to-choose-the-best-website-development-company-for-your-business-in-2026',
    image: '/images/how-to-choose-best-website-development-company.jpeg'
  },
  {
    title: 'Laravel 11 vs ASP.NET Core 8: Enterprise Performance Benchmarks',
    image: '/images/coming_soon_blog.jpg'
  },
  {
    title: 'Designing Zero-Downtime Microservices with Event-Driven Kafka',
    image: '/images/coming_soon_blog.jpg'
  }
];

export default function MethodologyContent() {
  // Only 1 item opens at a time (e.g., if 1 is open then 2,3,4,5,6 are closed)
  const [openIndex, setOpenIndex] = useState(0);

  const toggleAccordion = (index) => {
    setOpenIndex(prev => (prev === index ? -1 : index));
  };

  return (
    <div className="min-h-screen bg-[#06070A] text-white selection:bg-white selection:text-black flex flex-col justify-between">
      <Navbar />

      <main className="flex-1">
        {/* =========================================================================
            SECTION 1: HERO (COMPACT, ELEGANT PROPORTIONS WITH abg.png)
            ========================================================================= */}
        <section 
          className="relative pt-28 sm:pt-34 pb-12 sm:pb-16 px-4 sm:px-6 lg:px-12 bg-cover bg-center bg-no-repeat overflow-hidden border-b border-white/10"
          style={{ backgroundImage: "url('/images/abg.png')" }}
        >
          <div className="absolute inset-0 bg-[#06070A]/70 backdrop-blur-[1px] pointer-events-none" />
          <div className="absolute top-1/3 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[450px] h-[280px] bg-white/[0.04] blur-[120px] pointer-events-none rounded-full" />

          <div className="relative z-10 max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              
              {/* Left Column: Heading & Subtitle */}
              <div className="lg:col-span-6 xl:col-span-6">
                <h1 className="text-3xl sm:text-5xl lg:text-[50px] font-extrabold tracking-tight leading-[1.12] mb-3.5">
                  <span className="bg-gradient-to-r from-white via-[#C8CDD4] to-slate-400 bg-clip-text text-transparent">
                    Methodology
                  </span>
                </h1>

                <p className="text-sm sm:text-base lg:text-[17px] text-[#A6B0BE] max-w-lg leading-relaxed font-normal">
                  Inside our Agile approach to delivering high-impact technology solutions
                </p>
              </div>

              {/* Right Column: Isometric Team Illustration (md1.svg) */}
              <div className="lg:col-span-6 xl:col-span-6 flex items-center justify-center">
                <div className="w-full max-w-[420px] sm:max-w-[450px] relative">
                  <div className="absolute inset-0 bg-gradient-to-tr from-white/10 to-transparent blur-2xl pointer-events-none rounded-full" />
                  <img
                    src="/images/md1.svg"
                    alt="Emperor Agile Methodology Illustration"
                    className="w-full h-auto object-contain drop-shadow-[0_15px_35px_rgba(0,0,0,0.45)] select-none relative z-10"
                  />
                </div>
              </div>

            </div>
          </div>
        </section>


        {/* =========================================================================
            SECTION 2: STRATEGY INTRO & 3 VALUE PILLARS (DARK LUXURY CARDS)
            ========================================================================= */}
        <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-12 bg-[#090A0E] border-b border-white/10 relative overflow-hidden">
          <div className="absolute top-1/2 right-10 w-[400px] h-[300px] bg-white/[0.02] blur-[120px] pointer-events-none rounded-full" />

          <div className="relative z-10 max-w-7xl mx-auto">
            
            <div className="max-w-5xl mb-12 sm:mb-16">
              <p className="text-base sm:text-lg lg:text-[18.5px] text-[#C8CDD4] leading-relaxed font-normal">
                At Emperor, we strongly emphasize understanding your objectives from day one. By clearly defining requirements upfront, we ensure every solution is tailored to your needs and delivered on time and within budget. Our development methodology is less a process and more of a strategy. We align design, technology, and execution to ensure each project is delivered with efficiency. How we deliver with precision
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
              
              {/* Card 1: Blue -> Purple -> Pink Colorful Border */}
              <div className="p-[1.5px] rounded-2xl bg-gradient-to-br from-[#3B82F6] via-[#8B5CF6] to-[#EC4899] shadow-[0_4px_25px_rgba(139,92,246,0.18)] hover:shadow-[0_8px_35px_rgba(139,92,246,0.35)] transition-all duration-300 hover:-translate-y-1 group">
                <div className="bg-[#0B0E17] rounded-[14.5px] p-7 sm:p-8 h-full flex flex-col">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#3B82F6]/20 to-[#8B5CF6]/20 border border-[#8B5CF6]/40 text-white flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                    <Route className="w-6 h-6 text-[#A5B4FC]" />
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold text-white mb-3 tracking-tight">
                    Proven development journey
                  </h3>
                  <p className="text-sm sm:text-[15px] text-[#8E97A6] leading-relaxed font-normal">
                    Our development process moves through inception, transition, and deployment phases, all guided by modern software engineering practices.
                  </p>
                </div>
              </div>

              {/* Card 2: Pink -> Rose -> Amber Colorful Border */}
              <div className="p-[1.5px] rounded-2xl bg-gradient-to-br from-[#EC4899] via-[#F43F5E] to-[#F59E0B] shadow-[0_4px_25px_rgba(236,72,153,0.18)] hover:shadow-[0_8px_35px_rgba(236,72,153,0.35)] transition-all duration-300 hover:-translate-y-1 group">
                <div className="bg-[#0B0E17] rounded-[14.5px] p-7 sm:p-8 h-full flex flex-col">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#EC4899]/20 to-[#F59E0B]/20 border border-[#EC4899]/40 text-white flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                    <Target className="w-6 h-6 text-[#F472B6]" />
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold text-white mb-3 tracking-tight">
                    Focused execution
                  </h3>
                  <p className="text-sm sm:text-[15px] text-[#8E97A6] leading-relaxed font-normal">
                    With each iteration, we prioritize what matters most, whether it's design, development, or testing. Teams work in sync to remove bottlenecks and address issues early.
                  </p>
                </div>
              </div>

              {/* Card 3: Emerald -> Cyan -> Blue Colorful Border */}
              <div className="p-[1.5px] rounded-2xl bg-gradient-to-br from-[#10B981] via-[#06B6D4] to-[#3B82F6] shadow-[0_4px_25px_rgba(6,182,212,0.18)] hover:shadow-[0_8px_35px_rgba(6,182,212,0.35)] transition-all duration-300 hover:-translate-y-1 group">
                <div className="bg-[#0B0E17] rounded-[14.5px] p-7 sm:p-8 h-full flex flex-col">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#10B981]/20 to-[#06B6D4]/20 border border-[#06B6D4]/40 text-white flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                    <Layers className="w-6 h-6 text-[#67E8F9]" />
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold text-white mb-3 tracking-tight">
                    Visual & adaptive
                  </h3>
                  <p className="text-sm sm:text-[15px] text-[#8E97A6] leading-relaxed font-normal">
                    Through visual modeling and constant monitoring, we ensure your solution adapts and evolves with your business processes and operations.
                  </p>
                </div>
              </div>

            </div>
          </div>
        </section>


        {/* =========================================================================
            SECTION 3: THE DEVELOPMENT PROCESS (AGILE, WATERFALL, HYBRID)
            ========================================================================= */}
        <section className="py-20 sm:py-26 px-4 sm:px-6 lg:px-12 bg-[#06070A] border-b border-white/10 relative">
          <div className="max-w-7xl mx-auto">
            
            <div className="mb-14 sm:mb-20">
              <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-extrabold text-white tracking-tight leading-tight mb-4">
                The development process:{' '}
                <span className="bg-gradient-to-r from-white via-[#C8CDD4] to-slate-400 bg-clip-text text-transparent">
                  We build it your way
                </span>
              </h2>
              <p className="text-base sm:text-lg text-[#8E97A6] max-w-3xl leading-relaxed font-normal">
                Our development process is rooted in flexibility, where we adopt a method suitable for your project's needs, scale and budget.
              </p>
            </div>

            {/* Process 1: Agile */}
            <div className="mb-20 sm:mb-26">
              <div className="max-w-4xl mb-8">
                <h3 className="text-2xl sm:text-3xl font-bold text-white tracking-tight mb-4">
                  Agile Development
                </h3>
                <p className="text-sm sm:text-[15.5px] text-[#A6B0BE] leading-relaxed font-normal">
                  Ideal if your project requirements evolve or require iterative releases. We build software in small, manageable sprints, enabling continuous feedback, faster turnaround, and the flexibility to shift priorities. Instead of waiting for complete requirements, we focus on what's crucial for your next needed release plan. With a strong focus on quality, we follow Test-Driven Development (TDD), where we write automated tests before the actual code. This way, we catch issues early, build reliable features faster, and keep the codebase clean. We keep you involved at every step to ensure we're building in the right direction.
                </p>
              </div>

              <div className="w-full p-[2px] rounded-2xl sm:rounded-3xl bg-gradient-to-r from-[#3B82F6] via-[#8B5CF6] to-[#EC4899] shadow-[0_10px_40px_rgba(139,92,246,0.22)]">
                <div className="w-full bg-white rounded-[14px] sm:rounded-[22px] p-5 sm:p-10 overflow-x-auto">
                  <div className="min-w-[680px]">
                    <img
                      src="/images/md2.svg"
                      alt="Agile Sprint Cycle & Delivery Roadmap"
                      className="w-full h-auto object-contain mx-auto select-none"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Process 2: Waterfall */}
            <div className="mb-20 sm:mb-26 pt-10 border-t border-white/10">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
                <div className="lg:col-span-6 space-y-4">
                  <h3 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                    Waterfall Development
                  </h3>
                  <p className="text-sm sm:text-[15px] text-[#A6B0BE] leading-relaxed font-normal">
                    If your requirements are clearly defined from the start, we adopt a Waterfall approach where each phase is executed in a structured and sequential manner, leaving no room for surprises later. This approach provides comprehensive documentation, accurate timelines, and predictable deliverables.
                  </p>
                  <p className="text-sm sm:text-[15px] text-[#A6B0BE] leading-relaxed font-normal">
                    Our development team ensures that each phase is completed before moving on to the next. This way, we can adhere to strict project timelines, compliance, and heavy documentation needs. We rigorously plan so that the timeline and project costs are known upfront, giving you full confidence in your project's delivery.
                  </p>
                </div>

                <div className="lg:col-span-6 p-[2px] rounded-2xl sm:rounded-3xl bg-gradient-to-r from-[#EC4899] via-[#F43F5E] to-[#F59E0B] shadow-[0_10px_40px_rgba(236,72,153,0.22)]">
                  <div className="w-full h-full flex items-center justify-center bg-white rounded-[14px] sm:rounded-[22px] p-5 sm:p-8">
                    <img
                      src="/images/md3.svg"
                      alt="Waterfall Sequential Lifecycle and Stages"
                      className="w-full max-w-[620px] h-auto object-contain mx-auto select-none"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Process 3: Hybrid */}
            <div className="pt-10 border-t border-white/10">
              <div className="max-w-4xl mb-8">
                <h3 className="text-2xl sm:text-3xl font-bold text-white tracking-tight mb-4">
                  Hybrid Development
                </h3>
                <p className="text-sm sm:text-[15.5px] text-[#A6B0BE] leading-relaxed font-normal">
                  For complex projects that require a mix of fixed requirements and evolving components, we employ a hybrid approach. This methodology combines the best of both methods – the predictability of Waterfall with the adaptability of Agile. It provides an ideal balance for enterprise solutions with multi-phased implementations. A hybrid solution allows us to maintain reliability where it matters most and remain Agile where priorities may shift. In the end, you are presented with a development process that supports complex implementations while staying aligned with your business needs.
                </p>
              </div>

              <div className="w-full p-[2px] rounded-2xl sm:rounded-3xl bg-gradient-to-r from-[#10B981] via-[#06B6D4] to-[#3B82F6] shadow-[0_10px_40px_rgba(6,182,212,0.22)]">
                <div className="w-full bg-white rounded-[14px] sm:rounded-[22px] p-5 sm:p-10 overflow-x-auto">
                  <div className="min-w-[680px]">
                    <img
                      src="/images/md4.svg"
                      alt="Hybrid Development Lifecycle & Workflow"
                      className="w-full h-auto object-contain mx-auto select-none"
                    />
                  </div>
                </div>
              </div>
            </div>

          </div>
        </section>


        {/* =========================================================================
            SECTION 4: SOFTWARE DEVELOPMENT SERVICES: WHAT WE DO (STEPS 01 TO 06)
            ========================================================================= */}
        <section className="py-20 sm:py-28 px-4 sm:px-6 lg:px-12 bg-[#090A0E] border-b border-white/10 relative">
          <div className="max-w-7xl mx-auto">
            
            <div className="mb-14 sm:mb-20">
              <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-extrabold text-white tracking-tight leading-tight mb-4">
                Software development services:{' '}
                <span className="bg-gradient-to-r from-white via-[#C8CDD4] to-slate-400 bg-clip-text text-transparent">
                  What we do
                </span>
              </h2>
              <p className="text-base sm:text-lg text-[#8E97A6] max-w-3xl leading-relaxed font-normal">
                Is your question not here? No Problem, We're waiting for you with more answers! Do not hesitate to contact us if your inquiry was not included in the list.
              </p>
            </div>

            {/* Accordion List (Divider-based clean list matching user screenshot, single open at a time) */}
            <div className="border-t border-white/10">
              {DEVELOPMENT_SERVICES.map((step, idx) => {
                const isOpen = openIndex === idx;
                return (
                  <div
                    key={step.number}
                    className={`border-b border-white/10 transition-colors duration-200 ${
                      isOpen ? 'bg-[#0E1118]/70' : 'hover:bg-white/[0.015]'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => toggleAccordion(idx)}
                      className="w-full py-6 sm:py-7 px-2 sm:px-6 flex items-center justify-between text-left gap-4 cursor-pointer focus:outline-none group"
                    >
                      <div className="flex items-center gap-6 sm:gap-10">
                        <span className={`text-2xl sm:text-3xl lg:text-4xl font-black font-mono shrink-0 transition-colors duration-200 ${
                          isOpen 
                            ? 'text-white' 
                            : 'text-[#5A6474] group-hover:text-[#8E97A6]'
                        }`}>
                          {step.number}
                        </span>
                        <h3 className={`text-lg sm:text-xl lg:text-[22px] font-bold tracking-tight transition-colors duration-200 ${
                          isOpen ? 'text-white' : 'text-slate-200 group-hover:text-white'
                        }`}>
                          {step.title}
                        </h3>
                      </div>

                      <div className={`p-2 transition-transform duration-200 shrink-0 ${
                        isOpen ? 'text-white' : 'text-[#6B7688] group-hover:text-white'
                      }`}>
                        {isOpen ? (
                          <ArrowUp className="w-5 h-5 sm:w-6 sm:h-6" />
                        ) : (
                          <ArrowDown className="w-5 h-5 sm:w-6 sm:h-6" />
                        )}
                      </div>
                    </button>

                    {isOpen && (
                      <div className="px-2 sm:px-6 pb-8 sm:pb-10 pt-1">
                        <p className="text-sm sm:text-base text-[#A6B0BE] leading-relaxed mb-6 font-normal max-w-5xl pl-0 sm:pl-16">
                          {step.summary}
                        </p>

                        <div className="space-y-6 pt-2 pl-0 sm:pl-16">
                          {step.sections.map((sec, secIdx) => (
                            <div key={secIdx} className="space-y-2.5">
                              <h4 className="text-sm sm:text-base font-bold text-white tracking-wide">
                                {sec.heading}
                              </h4>
                              <ul className="space-y-2">
                                {sec.bullets.map((bullet, bIdx) => (
                                  <li key={bIdx} className="flex items-start gap-3 text-sm sm:text-[14.5px] text-[#8E97A6] leading-relaxed">
                                    <span className="w-1.5 h-1.5 rounded-full bg-[#C8CDD4] mt-2 shrink-0" />
                                    <span>{bullet}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

          </div>
        </section>


        {/* =========================================================================
            SECTION 5: TOOLS THAT MAKE IT POSSIBLE (IN EMPEROR BRAND COLORS)
            ========================================================================= */}
        <section className="pt-20 sm:pt-24 pb-14 px-4 sm:px-6 lg:px-12 bg-[#06070A] relative overflow-hidden">
          <div className="max-w-7xl mx-auto">
            
            <div className="mb-10 sm:mb-12">
              <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-white tracking-tight leading-tight mb-3">
                Tools that make it{' '}
                <span className="bg-gradient-to-r from-white via-[#C8CDD4] to-slate-400 bg-clip-text text-transparent">
                  possible
                </span>
              </h2>
              <p className="text-sm sm:text-base text-[#8E97A6] max-w-3xl leading-relaxed font-normal">
                We rely on a list of powerful tools that help us enhance workflows, improve communication, and deliver quick results.
              </p>
            </div>

            {/* Tools Row: Pill on Left + Tools Grid on Right */}
            <div className="flex flex-col lg:flex-row items-start gap-8 lg:gap-14">
              
              {/* Left "Tools ->" Pill in Emperor Obsidian & Metallic Silver Brand Colors */}
              <div className="w-[240px] sm:w-[280px] h-[64px] px-7 rounded-2xl bg-gradient-to-r from-[#121622] via-[#1B2232] to-[#121622] border border-white/20 hover:border-white/40 flex items-center justify-between text-white shadow-[0_10px_30px_rgba(0,0,0,0.7)] shrink-0 transition-all duration-300 group">
                <span className="text-base sm:text-lg font-bold tracking-wide bg-gradient-to-r from-white via-[#C8CDD4] to-slate-300 bg-clip-text text-transparent">
                  Tools
                </span>
                <div className="w-9 h-9 rounded-full bg-white text-[#06070A] flex items-center justify-center font-bold shadow-md group-hover:scale-105 transition-transform">
                  <ArrowRight className="w-4 h-4 text-[#06070A]" />
                </div>
              </div>

              {/* Tools Items: Row 1 (Cursor, Figma, Jira, Microsoft Teams, Slack, Vision) + Row 2 (Zoho) */}
              <div className="flex-1 w-full grid grid-cols-3 sm:grid-cols-6 gap-x-8 sm:gap-x-12 gap-y-8 items-start">
                {WORKFLOW_TOOLS.map((tool) => (
                  <div key={tool.name} className="flex flex-col items-center gap-3 group cursor-default">
                    <div className="w-12 h-12 flex items-center justify-center transition-transform duration-200 group-hover:scale-110">
                      {tool.icon}
                    </div>
                    <span className="text-xs sm:text-[13px] font-medium text-slate-300 group-hover:text-white transition-colors text-center leading-tight">
                      {tool.name}
                    </span>
                  </div>
                ))}
              </div>

            </div>

          </div>
        </section>


        {/* =========================================================================
            SECTION 6: CORE PILLARS OF ENGINEERING BLOG (MATCHES USER SCREENSHOT)
            ========================================================================= */}
        <section className="py-16 sm:py-24 px-4 sm:px-6 lg:px-10 bg-[#f8fafc] text-slate-950 border-t border-slate-200/80">
          <div className="max-w-7xl mx-auto">
            
            <div className="max-w-3xl mb-12 sm:mb-14">
              <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-950">
                <span>Core Pillars of </span>
                <span className="bg-gradient-to-r from-slate-950 via-slate-700 to-slate-400 bg-clip-text text-transparent">
                  Engineering Blog
                </span>
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {BLOG_ITEMS.map((item, idx) => {
                const itemHref = item.slug ? `/blog/${item.slug}` : '/blog';
                return (
                  <div
                    key={idx}
                    className="group p-6 sm:p-7 rounded-3xl bg-white border border-slate-200/90 shadow-[0_4px_20px_rgba(0,0,0,0.03)] hover:shadow-[0_16px_36px_-10px_rgba(0,0,0,0.08)] hover:border-slate-300 transition-all duration-300 flex flex-col justify-between"
                  >
                    <div>
                      <div className="w-full aspect-[16/10] rounded-2xl overflow-hidden mb-6 border border-slate-100 shadow-sm bg-slate-50 group-hover:shadow-md transition-all">
                        <img
                          src={item.image}
                          alt={item.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      </div>
                      <h3 className="text-lg sm:text-xl font-bold text-slate-950 mb-3 tracking-tight group-hover:text-black leading-snug">
                        {item.title}
                      </h3>
                    </div>

                    <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
                      <Link
                        href={itemHref}
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-slate-950 text-white text-xs font-bold hover:bg-slate-800 transition-all shadow-sm"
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
            SECTION 7: FINAL CALL TO ACTION (START A CONVERSATION)
            ========================================================================= */}
        <section className="py-20 sm:py-28 px-4 sm:px-6 lg:px-12 bg-[#06070A] text-white relative overflow-hidden">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-white/[0.04] blur-[140px] pointer-events-none rounded-full" />
          
          <div className="relative z-10 max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.05] border border-white/15 text-[#C8CDD4] font-mono text-xs uppercase tracking-widest mb-6">
              <Sparkles className="w-3.5 h-3.5 text-white" />
              <span>CUSTOM DELIVERY FRAMEWORK</span>
            </div>

            <h2 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white leading-tight mb-6">
              Have an idea <span className="bg-gradient-to-r from-white via-[#C8CDD4] to-slate-400 bg-clip-text text-transparent">worth building?</span>
            </h2>

            <p className="max-w-2xl mx-auto text-base sm:text-lg text-[#929BAA] leading-relaxed mb-10 font-normal">
              Tell us what you are working toward. Let's align on the ideal Agile or Hybrid engineering model to move your business forward.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2.5 px-8 py-4 rounded-full bg-white text-[#06070A] font-bold text-base hover:bg-[#C8CDD4] transition-all shadow-[0_10px_30px_rgba(255,255,255,0.15)] hover:scale-105"
              >
                <span>Let's Talk</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <a
                href="https://wa.me/916359120081"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 px-8 py-4 rounded-full bg-white/10 border border-white/20 text-white font-bold text-base hover:bg-white/15 transition-all hover:scale-105"
              >
                <MessageSquare className="w-4 h-4 text-emerald-400" />
                <span>WhatsApp Us</span>
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
