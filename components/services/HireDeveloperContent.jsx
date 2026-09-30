'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { 
  Users, 
  CheckCircle2, 
  Plus, 
  Minus, 
  ArrowRight,
  ShieldCheck,
  Zap,
  Clock,
  Code2,
  Server,
  Sparkles,
  Award,
  Calendar
} from 'lucide-react';
import Navbar from '../Navbar';
import Footer from '../Footer';
import ContactSection from '../ContactSection';
import AnimatedButton from '../ui/AnimatedButton';

export default function HireDeveloperContent({ roleSlug = 'developers', roleTitle = 'Dedicated Developers', heroImage = null }) {
  const [openFaq, setOpenFaq] = useState(0);

  // Format title from slug
  const formattedRoleName = roleTitle || roleSlug
    .split('-')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');

  const BENEFITS = [
    {
      icon: Users,
      title: 'Top 1% Vetted Talent',
      subtitle: 'Rigorous Technical Screening',
      description: `Hire senior ${formattedRoleName} with proven track records in enterprise software development and production deployments.`
    },
    {
      icon: Clock,
      title: 'Instant Onboarding in 48 Hours',
      subtitle: 'Zero Recruitment Overhead',
      description: 'Skip months of recruiting. Scale your team up or down on demand with pre-vetted engineers ready to join your team.'
    },
    {
      icon: ShieldCheck,
      title: '100% Code Ownership & IP Protection',
      subtitle: 'Strict NDA & Security Standards',
      description: 'Your Intellectual Property is completely protected with strict NDAs, secure Git workflows, and SOC-2 data standards.'
    },
    {
      icon: Zap,
      title: 'Time Zone Alignment',
      subtitle: 'Overlapping Business Hours',
      description: 'Enjoy seamless daily communication, daily standup participation, and real-time Slack/Teams collaboration in your time zone.'
    },
    {
      icon: Award,
      title: 'Flexible Engagement Models',
      subtitle: 'Dedicated, Hourly or Project',
      description: 'Choose between full-time dedicated developer engagement, part-time hourly retainers, or milestone-based project delivery.'
    },
    {
      icon: Code2,
      title: 'Agile & Test-Driven Code Quality',
      subtitle: 'Clean Code Architecture',
      description: 'Our developers enforce strict code reviews, CI/CD automated testing, clean SOLID principles, and comprehensive documentation.'
    }
  ];

  const FAQS = [
    {
      question: `How quickly can I hire and onboard ${formattedRoleName}?`,
      answer: `We can match pre-vetted ${formattedRoleName} with your tech stack requirements and initiate onboarding within 48 hours.`
    },
    {
      question: 'What engagement models do you offer for hiring developers?',
      answer: 'We offer Dedicated Full-Time (160 hrs/mo), Part-Time Hourly, and Managed Team engagement models tailored to your sprint roadmap.'
    },
    {
      question: 'How do you ensure daily communication and progress tracking?',
      answer: 'Developers participate in daily Scrum standups, submit daily Git commits, track tasks in Jira/Trello, and collaborate directly in your Slack workspace.'
    }
  ];

  return (
    <div className="min-h-screen bg-[#ffffff] text-slate-900 selection:bg-slate-900 selection:text-white">
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 sm:pt-40 sm:pb-28 px-4 sm:px-6 lg:px-10 bg-[#090d14] text-white overflow-hidden">
        <div className="absolute inset-0 pointer-events-none select-none" aria-hidden="true">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[400px] bg-gradient-to-b from-white/10 via-slate-400/5 to-transparent blur-3xl" />
          <div className="absolute inset-0 opacity-[0.04]" style={{ backgroundImage: `radial-gradient(rgba(255, 255, 255, 0.7) 1px, transparent 1px)`, backgroundSize: '28px 28px' }} />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/10 border border-white/20 backdrop-blur-md mb-6">
                <Users className="w-4 h-4 text-cyan-400" />
                <span className="text-[11.5px] font-bold tracking-[0.22em] text-slate-200 uppercase">
                  HIRE DEDICATED DEVELOPERS
                </span>
              </div>

              <h1 className="text-4xl sm:text-6xl lg:text-[60px] font-extrabold tracking-tight text-white leading-[1.1]">
                <span>Hire Top 1% </span>
                <span className="bg-gradient-to-r from-blue-400 via-indigo-300 to-rose-400 bg-clip-text text-transparent">
                  {formattedRoleName}
                </span>
              </h1>

              <p className="mt-6 text-lg sm:text-xl text-slate-300 leading-relaxed font-normal">
                Scale your engineering capacity with senior, pre-vetted {formattedRoleName}. Get dedicated expertise, transparent daily communication, and zero hiring risk.
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-4 sm:gap-6">
                <AnimatedButton href="/contact" size="md" showArrow={true}>
                  Hire {formattedRoleName} Now
                </AnimatedButton>
                <div className="flex items-center gap-2 text-sm text-slate-300 font-medium">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>Onboard in 48 Hours &amp; 14-Day Risk-Free Trial</span>
                </div>
              </div>
            </div>

            {/* Right Column: 3D Developer Team Illustration */}
            <div className="lg:col-span-5 flex justify-center lg:justify-end items-center relative py-6">
              <div className="absolute w-72 h-72 sm:w-96 sm:h-96 rounded-full bg-gradient-to-tr from-blue-500/20 via-indigo-500/10 to-transparent blur-3xl pointer-events-none select-none" />
              <div className="relative z-10 w-full max-w-lg rounded-3xl overflow-hidden border border-white/20 shadow-[0_25px_60px_rgba(0,0,0,0.5)] transform hover:scale-[1.02] transition-transform duration-500 bg-[#0d121d]">
                <Image 
                  src={heroImage || "/images/hire_developers_hero_illustration.jpg"}
                  alt={`Hire ${formattedRoleName} Illustration`}
                  width={600}
                  height={450}
                  className="w-full h-auto object-cover"
                  priority
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16 sm:py-24 px-4 sm:px-6 lg:px-10 bg-[#f8fafc] border-t border-slate-200/80">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl mb-14">
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-950">
              <span>Why Hire </span>
              <span className="bg-gradient-to-r from-slate-950 via-slate-700 to-slate-400 bg-clip-text text-transparent">
                {formattedRoleName} from Emperor?
              </span>
            </h2>
            <p className="mt-4 text-base sm:text-lg text-slate-600 font-normal">
              Empower your product development with vetted engineers committed to production excellence.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {BENEFITS.map((item, idx) => {
              const IconComp = item.icon || Users;
              return (
                <div 
                  key={idx}
                  className="group p-8 rounded-3xl bg-white border border-slate-200/90 shadow-[0_4px_20px_rgba(0,0,0,0.03)] hover:shadow-[0_16px_36px_-10px_rgba(0,0,0,0.08)] hover:border-slate-300 transition-all duration-300"
                >
                  <div className="w-12 h-12 rounded-2xl bg-slate-900 text-white flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                    <IconComp className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-950 mb-1 tracking-tight">
                    {item.title}
                  </h3>
                  <span className="inline-block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">
                    {item.subtitle}
                  </span>
                  <p className="text-sm text-slate-600 leading-relaxed font-normal">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-20 sm:py-28 px-4 sm:px-6 lg:px-10 bg-[#f8fafc] border-t border-slate-200">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-5xl font-extrabold text-slate-950 tracking-tight">
              Hiring FAQs
            </h2>
          </div>

          <div className="space-y-4">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div 
                  key={idx}
                  className={`rounded-2xl border transition-all duration-200 overflow-hidden ${
                    isOpen ? 'bg-white border-slate-300 shadow-md' : 'bg-white/80 border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full p-6 text-left flex items-center justify-between gap-4 font-bold text-slate-950 text-base sm:text-lg cursor-pointer"
                  >
                    <span>{faq.question}</span>
                    <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center shrink-0 text-slate-700">
                      {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                    </div>
                  </button>

                  {isOpen && (
                    <div className="px-6 pb-6 text-slate-600 text-sm sm:text-base leading-relaxed font-normal border-t border-slate-100 pt-4">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <ContactSection />
      <Footer />
    </div>
  );
}
