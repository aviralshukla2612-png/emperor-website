'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { 
  ArrowRight, 
  ArrowUpRight,
  ChevronRight, 
  Coins, 
  Scale, 
  TrendingUp, 
  HeartHandshake, 
  CheckCircle2, 
  MapPin, 
  Clock, 
  Briefcase,
  X,
  UploadCloud,
  Star,
  Info,
  ShieldCheck,
  AlertCircle,
  FileText
} from 'lucide-react';
import Navbar from '../Navbar';
import Footer from '../Footer';

// =========================================================================
// ACCREDITATION & CERTIFICATION BRAND LOGOS (AUTO-SCROLL LOOP)
// =========================================================================

const GreatPlaceToWorkLogo = () => (
  <svg className="h-9 sm:h-11 w-auto select-none" viewBox="0 0 110 52" fill="none">
    <rect width="110" height="52" rx="4" fill="#D9383A" />
    <text x="55" y="17" fontFamily="system-ui, -apple-system, sans-serif" fontWeight="900" fontSize="10" fill="#FFFFFF" textAnchor="middle" letterSpacing="0.8">
      GREAT
    </text>
    <text x="55" y="29" fontFamily="system-ui, -apple-system, sans-serif" fontWeight="900" fontSize="10" fill="#FFFFFF" textAnchor="middle" letterSpacing="0.8">
      PLACE
    </text>
    <text x="55" y="41" fontFamily="system-ui, -apple-system, sans-serif" fontWeight="900" fontSize="10" fill="#FFFFFF" textAnchor="middle" letterSpacing="0.8">
      TO WORK
    </text>
    <text x="55" y="48.5" fontFamily="system-ui, -apple-system, sans-serif" fontWeight="700" fontSize="5" fill="#FFFFFF" textAnchor="middle" letterSpacing="1" opacity="0.85">
      CERTIFIED
    </text>
  </svg>
);

const Iso9001Logo = () => (
  <svg className="h-9 sm:h-11 w-auto select-none" viewBox="0 0 145 52" fill="none">
    <circle cx="26" cy="26" r="22" stroke="#C8CDD4" strokeWidth="2" strokeDasharray="3 2" />
    <circle cx="26" cy="26" r="17" stroke="#C8CDD4" strokeWidth="1" />
    <text x="26" y="23" fontFamily="system-ui, sans-serif" fontWeight="900" fontSize="9" fill="#FFFFFF" textAnchor="middle">ISO</text>
    <text x="26" y="33" fontFamily="system-ui, sans-serif" fontWeight="800" fontSize="8" fill="#C8CDD4" textAnchor="middle">9001</text>
    <text x="58" y="24" fontFamily="system-ui, sans-serif" fontWeight="900" fontSize="13" fill="#FFFFFF" letterSpacing="0.5">ISO 9001:2015</text>
    <text x="58" y="36" fontFamily="system-ui, sans-serif" fontWeight="700" fontSize="8" fill="#8E97A6" letterSpacing="1">QUALITY CERTIFIED</text>
  </svg>
);

const Iso27001Logo = () => (
  <svg className="h-9 sm:h-11 w-auto select-none" viewBox="0 0 155 52" fill="none">
    <circle cx="26" cy="26" r="22" stroke="#C8CDD4" strokeWidth="2" />
    <polygon points="26,11 38,18 38,30 26,41 14,30 14,18" stroke="#C8CDD4" strokeWidth="1.2" fill="none" opacity="0.6" />
    <text x="26" y="24" fontFamily="system-ui, sans-serif" fontWeight="900" fontSize="9" fill="#FFFFFF" textAnchor="middle">ISO</text>
    <text x="26" y="33" fontFamily="system-ui, sans-serif" fontWeight="800" fontSize="7.5" fill="#C8CDD4" textAnchor="middle">27001</text>
    <text x="58" y="24" fontFamily="system-ui, sans-serif" fontWeight="900" fontSize="13" fill="#FFFFFF" letterSpacing="0.5">ISO 27001:2022</text>
    <text x="58" y="36" fontFamily="system-ui, sans-serif" fontWeight="700" fontSize="8" fill="#8E97A6" letterSpacing="1">SECURITY CERTIFIED</text>
  </svg>
);

const ClutchGlobalLogo = () => (
  <svg className="h-9 sm:h-11 w-auto select-none" viewBox="0 0 140 52" fill="none">
    <circle cx="24" cy="26" r="19" fill="#1E293B" stroke="#38BDF8" strokeWidth="2" />
    <path d="M19 26 C19 21.5 22.5 19 26.5 19 C29 19 30.8 20.2 31.6 21.5 L29 23 C28.5 22.2 27.6 21.5 26.5 21.5 C24.2 21.5 22.2 23.3 22.2 26 C22.2 28.7 24.2 30.5 26.5 30.5 C27.6 30.5 28.5 29.8 29 29 L31.6 30.5 C30.8 31.8 29 33 26.5 33 C22.5 33 19 30.5 19 26 Z" fill="#38BDF8" />
    <text x="52" y="24" fontFamily="system-ui, sans-serif" fontWeight="900" fontSize="14" fill="#FFFFFF" letterSpacing="0.5">Clutch</text>
    <text x="52" y="36" fontFamily="system-ui, sans-serif" fontWeight="800" fontSize="8" fill="#38BDF8" letterSpacing="1.2">GLOBAL LEADER</text>
  </svg>
);

const BbbAccreditedLogo = () => (
  <svg className="h-9 sm:h-11 w-auto select-none" viewBox="0 0 140 52" fill="none">
    <rect x="4" y="8" width="34" height="36" rx="4" fill="#005A9C" />
    <text x="21" y="31" fontFamily="system-ui, sans-serif" fontWeight="900" fontSize="13" fill="#FFFFFF" textAnchor="middle" letterSpacing="0.5">BBB</text>
    <text x="48" y="24" fontFamily="system-ui, sans-serif" fontWeight="900" fontSize="12" fill="#FFFFFF" letterSpacing="0.5">ACCREDITED</text>
    <text x="48" y="36" fontFamily="system-ui, sans-serif" fontWeight="700" fontSize="8" fill="#8E97A6" letterSpacing="1">BUSINESS A+</text>
  </svg>
);

const AwsPartnerLogo = () => (
  <svg className="h-9 sm:h-11 w-auto select-none" viewBox="0 0 135 52" fill="none">
    <text x="6" y="28" fontFamily="system-ui, sans-serif" fontWeight="900" fontSize="17" fill="#FF9900" letterSpacing="1">aws</text>
    <path d="M6 34 Q 28 42, 50 36" stroke="#FF9900" strokeWidth="2.2" fill="none" strokeLinecap="round" />
    <path d="M48 33 L52 36 L47 38" fill="#FF9900" />
    <text x="62" y="24" fontFamily="system-ui, sans-serif" fontWeight="900" fontSize="11" fill="#FFFFFF" letterSpacing="0.5">PARTNER</text>
    <text x="62" y="36" fontFamily="system-ui, sans-serif" fontWeight="700" fontSize="8" fill="#8E97A6" letterSpacing="1">NETWORK</text>
  </svg>
);

const ACCREDITATION_LOGOS = [
  { id: 'gptw', component: GreatPlaceToWorkLogo, name: 'Great Place to Work' },
  { id: 'iso9001', component: Iso9001Logo, name: 'ISO 9001' },
  { id: 'iso27001', component: Iso27001Logo, name: 'ISO 27001' },
  { id: 'clutch', component: ClutchGlobalLogo, name: 'Clutch Global' },
  { id: 'bbb', component: BbbAccreditedLogo, name: 'BBB Accredited' },
  { id: 'aws', component: AwsPartnerLogo, name: 'AWS Partner' }
];

const JOB_OPENINGS = [
  {
    id: 'digital-marketing-manager',
    title: 'Digital Marketing Manager',
    department: 'Marketing',
    type: 'Full Time',
    workMode: 'On-Site',
    location: 'Ahmedabad, India',
    experience: '5 - 8 years',
    image: '/images/job_marketing_manager.jpg',
    description: 'Join Our Trailblazing Team as a Digital Marketing Leader to shape the future of brand storytelling, customer acquisition funnels, and enterprise outreach at Emperor.',
    tags: ['Brand Strategy', 'Performance Marketing', 'SEO / SEM', 'Lead Gen']
  },
  {
    id: 'senior-business-analyst',
    title: 'Senior Business Analyst',
    department: 'Project Management',
    type: 'Full Time',
    workMode: 'On-Site',
    location: 'Ahmedabad, India',
    experience: '4+ years',
    image: '/images/job_business_analyst.jpg',
    description: 'You will have the opportunity to collaborate with some of the brightest technical minds on our team. We are looking for enthusiastic individuals with dynamic skills who are excited to join us.',
    tags: ['Business Modeling', 'Requirement Scoping', 'Agile / Scrum', 'Client Strategy']
  },
  {
    id: 'project-manager-delivery',
    title: 'Technical Project Manager',
    department: 'Project Management',
    type: 'Full Time',
    workMode: 'On-Site',
    location: 'Ahmedabad, India',
    experience: '5+ years',
    image: '/images/job_project_manager.jpg',
    description: 'Lead agile sprint planning, oversee technical cross-team alignment, manage stakeholder communications, and guarantee on-time delivery across multi-disciplinary squads.',
    tags: ['Sprint Planning', 'Risk Mitigation', 'Jira / Confluence', 'Delivery SLA']
  },
  {
    id: 'fullstack-sr',
    title: 'Senior Full Stack Engineer',
    department: 'Development',
    type: 'Full Time',
    workMode: 'On-Site',
    location: 'Ahmedabad, India',
    experience: '4 - 7 years',
    image: '/images/job_fullstack_dev.jpg',
    description: 'Architect and scale high-concurrency enterprise web platforms using Next.js, Node.js, and high-performance distributed databases with zero-downtime CI/CD.',
    tags: ['Next.js', 'React', 'Node.js', 'TypeScript', 'PostgreSQL']
  },
  {
    id: 'ai-architect',
    title: 'Frontier AI & LLM Systems Architect',
    department: 'Development',
    type: 'Full Time',
    workMode: 'On-Site',
    location: 'Ahmedabad, India',
    experience: '4+ years',
    image: '/images/job_ai_architect.jpg',
    description: 'Design production RAG pipelines, fine-tune open-weights models, and build deterministic agentic workflows with low latency and rigorous observability.',
    tags: ['Python', 'PyTorch', 'LangChain', 'Vector DB', 'Claude API']
  },
  {
    id: 'growth-marketer',
    title: 'Growth & Performance Marketer',
    department: 'Marketing',
    type: 'Full Time',
    workMode: 'On-Site',
    location: 'Ahmedabad, India',
    experience: '3 - 5 years',
    image: '/images/job_marketing_manager.jpg',
    description: 'Execute high-ROI paid media campaigns, optimize conversion rate metrics across ad channels, and supercharge enterprise inbound pipelines.',
    tags: ['Google Ads', 'Meta Ads', 'CRO', 'Data Analytics']
  },
  {
    id: 'ui-ux-designer',
    title: 'Senior Product UI/UX Designer',
    department: 'Design',
    type: 'Full Time',
    workMode: 'On-Site',
    location: 'Ahmedabad, India',
    experience: '3 - 5 years',
    image: '/images/job_uiux_designer.jpg',
    description: 'Craft enterprise design systems, interactive high-fidelity Figma prototypes, and intuitive software user flows for next-gen global digital experiences.',
    tags: ['Figma', 'Design Systems', 'Micro-interactions', 'Prototyping']
  }
];

const CULTURE_CLUSTERS = [
  { id: 'cluster-1' },
  { id: 'cluster-2' },
  { id: 'cluster-3' },
  { id: 'cluster-4' }
];

const TESTIMONIALS = [
  {
    quote: "Emperor has been our trusted technology and engineering partner for the past four years, seamlessly integrating as an extension of our team. Throughout this period, they have consistently delivered high-quality solutions that have significantly enhanced and innovated our business operations. Their unwavering commitment and proactive approach have been particularly impressive, demonstrating their dedication to our success.",
    name: "Dan Milczarski",
    role: "CTO",
    company: "CQ Fluency"
  },
  {
    quote: "Partnering with Emperor accelerated our engineering velocity by 3x. Their engineers demonstrated exceptional architectural discipline, proactive communication, and rapid turnaround across our critical cloud workloads.",
    name: "Marcus Vance",
    role: "VP of Engineering",
    company: "Apex Global Systems"
  },
  {
    quote: "The talent calibre at Emperor is exceptional. Every engineer we worked with brought deep domain expertise, high technical ownership, and an agile delivery mindset that exceeded our expectations.",
    name: "Elena Rostova",
    role: "Head of Product",
    company: "Vanguard Logic"
  }
];

// =========================================================================
// INTERSECTION-OBSERVER ANIMATED COUNTER (RE-TRIGGERS ON SCROLL)
// =========================================================================
function AnimatedCounter({ end, duration = 1600, suffix = '+' }) {
  const [count, setCount] = useState(0);
  const elementRef = useRef(null);

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return;

    let startTime = null;
    let animationFrame = null;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          // Restart counter from 0 every time user scrolls it into view
          setCount(0);
          startTime = null;
          if (animationFrame) cancelAnimationFrame(animationFrame);

          const step = (timestamp) => {
            if (!startTime) startTime = timestamp;
            const progress = Math.min((timestamp - startTime) / duration, 1);
            // Ease out cubic
            const easeOut = 1 - Math.pow(1 - progress, 3);
            const currentVal = Math.floor(easeOut * end);
            setCount(currentVal);

            if (progress < 1) {
              animationFrame = requestAnimationFrame(step);
            } else {
              setCount(end);
            }
          };

          animationFrame = requestAnimationFrame(step);
        } else {
          // Reset to 0 when scrolled away so it animates again on next view
          setCount(0);
          if (animationFrame) cancelAnimationFrame(animationFrame);
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(element);

    return () => {
      observer.disconnect();
      if (animationFrame) cancelAnimationFrame(animationFrame);
    };
  }, [end, duration]);

  return (
    <span ref={elementRef} className="tabular-nums">
      {count}{suffix}
    </span>
  );
}

export default function CareersContent() {
  const [selectedDept, setSelectedDept] = useState('All');
  const [appliedRole, setAppliedRole] = useState(null);
  const [applyModalOpen, setApplyModalOpen] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', portfolio: '', notes: '' });
  const [submitted, setSubmitted] = useState(false);
  const [isCulturePaused, setIsCulturePaused] = useState(false);

  // Dedicated Apply For A Position Form State
  const [formName, setFormName] = useState('');
  const [formEmail, setFormEmail] = useState('');
  const [formCompany, setFormCompany] = useState('');
  const [formPhone, setFormPhone] = useState('');
  const [phoneError, setPhoneError] = useState('');
  const [currentlyWorking, setCurrentlyWorking] = useState('Yes');
  const [selectedRole, setSelectedRole] = useState('');
  const [formMessage, setFormMessage] = useState('');
  const [uploadedFile, setUploadedFile] = useState(null);
  const [fileError, setFileError] = useState('');
  const [captchaNum1, setCaptchaNum1] = useState(7);
  const [captchaNum2, setCaptchaNum2] = useState(9);
  const [captchaAnswer, setCaptchaAnswer] = useState('');
  const [captchaError, setCaptchaError] = useState('');
  const [newsletterConsent, setNewsletterConsent] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const [isTestimonialPaused, setIsTestimonialPaused] = useState(false);
  const [liveJobs, setLiveJobs] = useState(JOB_OPENINGS);
  const [isSubmittingApp, setIsSubmittingApp] = useState(false);
  const fileInputRef = useRef(null);

  useEffect(() => {
    const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api/v1';
    fetch(`${apiUrl}/public/jobs`)
      .then((res) => {
        if (!res.ok) throw new Error('API failed');
        return res.json();
      })
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) {
          setLiveJobs(data);
        }
      })
      .catch(() => {});
  }, []);

  // Auto-scroll testimonials in a continuous infinite loop (pauses on hover)
  useEffect(() => {
    if (isTestimonialPaused) return;

    const timer = setInterval(() => {
      setActiveTestimonial((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 4500);

    return () => clearInterval(timer);
  }, [isTestimonialPaused]);

  const MAX_FILE_SIZE = 1 * 1024 * 1024; // Strictly 1 MB

  const handlePhoneChange = (e) => {
    // Only allow numeric digits, max 10 digits
    const cleaned = e.target.value.replace(/\D/g, '').slice(0, 10);
    setFormPhone(cleaned);
    if (cleaned.length === 10) {
      setPhoneError('');
    }
  };

  const handlePhoneBlur = () => {
    if (formPhone.length > 0 && formPhone.length !== 10) {
      setPhoneError('Phone number must be exactly 10 digits.');
    } else {
      setPhoneError('');
    }
  };

  const validateAndSetFile = (file) => {
    if (!file) return;
    if (file.size > MAX_FILE_SIZE) {
      setFileError('File exceeds 1MB limit. Please upload a file of 1MB or less.');
      setUploadedFile(null);
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    } else {
      setFileError('');
      setUploadedFile(file);
    }
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    validateAndSetFile(file);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    const file = e.dataTransfer?.files?.[0];
    validateAndSetFile(file);
  };

  const handleRemoveFile = (e) => {
    e.stopPropagation();
    setUploadedFile(null);
    setFileError('');
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleApplicationSubmit = async (e) => {
    e.preventDefault();

    // Validate 10-digit phone number
    if (formPhone.length !== 10) {
      setPhoneError('Phone number must be exactly 10 digits.');
      return;
    }

    // Validate file upload
    if (!uploadedFile) {
      setFileError('Please upload your resume/CV (Max 5MB).');
      return;
    }

    // Validate math captcha
    if (parseInt(captchaAnswer, 10) !== captchaNum1 + captchaNum2) {
      setCaptchaError('Incorrect math answer. Please try again.');
      setCaptchaNum1(Math.floor(Math.random() * 9) + 1);
      setCaptchaNum2(Math.floor(Math.random() * 9) + 1);
      setCaptchaAnswer('');
      return;
    }

    setPhoneError('');
    setFileError('');
    setCaptchaError('');
    setIsSubmittingApp(true);

    try {
      const formDataToSend = new FormData();
      formDataToSend.append('fullName', formName.trim());
      formDataToSend.append('email', formEmail.trim());
      formDataToSend.append('phone', formPhone.trim());
      formDataToSend.append('company', formCompany.trim());
      formDataToSend.append('currentlyWorking', currentlyWorking);
      formDataToSend.append('roleTitle', selectedRole || 'General Application');
      formDataToSend.append('message', formMessage.trim());
      formDataToSend.append('resume', uploadedFile);

      const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api/v1';
      const response = await fetch(`${apiUrl}/public/applications`, {
        method: 'POST',
        body: formDataToSend,
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.message || 'Submission failed');
      }

      setFormSubmitted(true);
    } catch (err) {
      alert('Unable to submit career application: ' + err.message);
    } finally {
      setIsSubmittingApp(false);
    }
  };

  const departments = ['All', 'Marketing', 'Project Management', 'Development', 'Design'];

  const filteredJobs = selectedDept === 'All' 
    ? liveJobs 
    : liveJobs.filter(j => j.department === selectedDept);

  const handleApplyClick = (job) => {
    setSelectedRole(job.title);
    const formSection = document.getElementById('apply-form-section');
    if (formSection) {
      formSection.scrollIntoView({ behavior: 'smooth' });
    } else {
      setAppliedRole(job);
      setSubmitted(false);
      setApplyModalOpen(true);
    }
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setApplyModalOpen(false);
      setSubmitted(false);
    }, 2200);
  };

  // Duplicate logos array 3x for seamless continuous infinite rotation
  const loopLogos = [...ACCREDITATION_LOGOS, ...ACCREDITATION_LOGOS, ...ACCREDITATION_LOGOS];

  return (
    <div className="min-h-screen bg-[#06070A] text-white selection:bg-white/20 selection:text-white">
      <Navbar />

      {/* =========================================================================
          SECTION 1: HERO SECTION (SCREENSHOT 1)
          ========================================================================= */}
      <section className="relative pt-36 pb-24 sm:pt-44 sm:pb-32 px-4 sm:px-6 lg:px-12 bg-[#06070A] overflow-hidden border-b border-white/[0.08]">
        {/* Background Image with Arrows & Innovator Finger Glow */}
        <div className="absolute inset-0 pointer-events-none select-none overflow-hidden" aria-hidden="true">
          <img 
            src="/images/career.png" 
            alt="Careers Hero" 
            className="w-full h-full object-cover object-center opacity-45 mix-blend-screen scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#06070A] via-[#06070A]/85 to-[#06070A]/30" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#06070A] via-transparent to-[#06070A]/70" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-xs sm:text-sm text-[#8E97A6] font-medium mb-8">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <span>/</span>
            <span className="text-[#C8CDD4]">Join Our Team</span>
          </div>

          <div className="max-w-4xl">
            {/* Tagline / Eyebrow Heading */}
            <div className="mb-3">
              <span className="text-2xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-gradient-silver block leading-tight">
                Innovate and Succeed with Team Emperor!
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black tracking-tight text-white leading-tight mb-6">
              Join our team
            </h1>

            {/* Subtitle */}
            <p className="text-lg sm:text-xl text-[#A6B0BE] leading-relaxed max-w-2xl font-normal mb-10">
              Be part of our team of tech innovators and shape the future with forward-thinking ideas.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center gap-4">
              <a 
                href="#openings"
                className="inline-flex items-center gap-2.5 px-8 py-4 rounded-full bg-white text-[#090A0D] hover:bg-[#C8CDD4] font-bold text-sm shadow-[0_10px_30px_rgba(255,255,255,0.15)] hover:scale-105 transition-all duration-300"
              >
                <span>View Openings</span>
                <ChevronRight className="w-4 h-4" />
              </a>

              <a 
                href="#why-join-us"
                className="inline-flex items-center gap-2.5 px-7 py-4 rounded-full bg-[#11141B] hover:bg-[#171B25] border border-white/15 text-[#C8CDD4] hover:text-white font-semibold text-sm transition-all duration-300"
              >
                <span>Why Join Emperor?</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 2: ACCREDITATION LOGOS AUTO-SCROLL LOOP (SCREENSHOT 2)
          ========================================================================= */}
      <section className="py-6 sm:py-8 bg-[#0B0D12] border-b border-white/[0.08] overflow-hidden">
        <div className="relative w-full overflow-hidden">
          {/* Edge fade overlays for dark infinite carousel appearance */}
          <div className="absolute left-0 top-0 bottom-0 w-16 sm:w-32 bg-gradient-to-r from-[#0B0D12] via-[#0B0D12]/90 to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-16 sm:w-32 bg-gradient-to-l from-[#0B0D12] via-[#0B0D12]/90 to-transparent z-10 pointer-events-none" />

          {/* Continuous Loop Marquee Track */}
          <div className="flex items-center overflow-hidden py-2">
            <div className="animate-logo-loop flex items-center gap-12 sm:gap-16 lg:gap-24">
              {loopLogos.map((item, idx) => {
                const LogoComp = item.component;
                return (
                  <div
                    key={`${item.id}-${idx}`}
                    className="flex items-center justify-center shrink-0 opacity-80 hover:opacity-100 transition-opacity duration-300 select-none group cursor-pointer"
                  >
                    <div className="transform group-hover:scale-105 transition-transform duration-300">
                      <LogoComp />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 3: WHY JOIN US? & PERKS (SCREENSHOT 3 & 4)
          ========================================================================= */}
      <section id="why-join-us" className="py-20 sm:py-28 px-4 sm:px-6 lg:px-12 bg-[#090A0E] border-b border-white/[0.08]">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Left Content */}
            <div className="lg:col-span-7">
              <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white mb-6">
                Why Join Us?
              </h2>

              <p className="text-base sm:text-lg text-[#A6B0BE] leading-relaxed font-normal mb-12">
                We&apos;re Emperor Smart Solutions, where your unique skills and talents are celebrated in a dynamic and inclusive environment. Here, you&apos;re not just another employee; you&apos;re a valued partner in our journey. Together, we forge strong bonds that empower us to consistently surpass our goals and lead the way in the industry.
              </p>

              {/* 4 Pillars Grid (Screenshot 1: Pure icons and clean typography, NO square boxes) */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 sm:gap-x-12 gap-y-10 sm:gap-y-12">
                {/* 1. Competitive Remuneration */}
                <div className="flex flex-col items-start">
                  <div className="mb-3.5 select-none">
                    <svg className="w-10 h-10" viewBox="0 0 48 48" fill="none">
                      <defs>
                        <linearGradient id="perk-grad-1" x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor="#C084FC" />
                          <stop offset="100%" stopColor="#F472B6" />
                        </linearGradient>
                      </defs>
                      <ellipse cx="20" cy="11" rx="12" ry="5.5" stroke="url(#perk-grad-1)" strokeWidth="2.4" />
                      <path d="M8 11 V17 C8 20 13.4 22.5 20 22.5 C26.6 22.5 32 20 32 17 V11" stroke="url(#perk-grad-1)" strokeWidth="2.4" />
                      <path d="M8 17 V23 C8 26 13.4 28.5 20 28.5 C26.6 28.5 32 26 32 23 V17" stroke="url(#perk-grad-1)" strokeWidth="2.4" />
                      <path d="M8 23 V29 C8 32 13.4 34.5 20 34.5 C26.6 34.5 32 32 32 29 V23" stroke="url(#perk-grad-1)" strokeWidth="2.4" />
                      <circle cx="36" cy="32" r="10" stroke="url(#perk-grad-1)" strokeWidth="2.4" fill="#090A0E" />
                      <path d="M36 27 V37 M33.5 29.5 C33.5 28.5 34.5 28 36 28 C37.5 28 38.5 28.8 38.5 30 C38.5 31.5 37 32 36 32 C35 32 33.5 32.5 33.5 34 C33.5 35.2 34.5 36 36 36 C37.5 36 38.5 35.5 38.5 34.5" stroke="url(#perk-grad-1)" strokeWidth="1.8" strokeLinecap="round" />
                    </svg>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight mb-2.5">
                    Competitive Remuneration
                  </h3>
                  <p className="text-sm sm:text-base text-[#94A3B8] leading-relaxed font-normal">
                    Be rewarded for your hard work with a competitive salary that truly reflects your talent and experience.
                  </p>
                </div>

                {/* 2. Work-Life Balance */}
                <div className="flex flex-col items-start">
                  <div className="mb-3.5 select-none">
                    <svg className="w-10 h-10" viewBox="0 0 48 48" fill="none">
                      <defs>
                        <linearGradient id="perk-grad-2" x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor="#C084FC" />
                          <stop offset="100%" stopColor="#F472B6" />
                        </linearGradient>
                      </defs>
                      <path d="M24 10 V38" stroke="url(#perk-grad-2)" strokeWidth="2.4" strokeLinecap="round" />
                      <path d="M16 40 H32" stroke="url(#perk-grad-2)" strokeWidth="2.4" strokeLinecap="round" />
                      <polygon points="24,34 20,40 28,40" stroke="url(#perk-grad-2)" strokeWidth="1.8" fill="none" />
                      <path d="M10 14 H38" stroke="url(#perk-grad-2)" strokeWidth="2.4" strokeLinecap="round" />
                      <path d="M10 14 L5 24 H15 Z" stroke="url(#perk-grad-2)" strokeWidth="1.8" strokeLinejoin="round" fill="none" />
                      <rect x="7" y="16.5" width="6" height="5" rx="1" stroke="url(#perk-grad-2)" strokeWidth="1.5" />
                      <path d="M38 14 L33 24 H43 Z" stroke="url(#perk-grad-2)" strokeWidth="1.8" strokeLinejoin="round" fill="none" />
                      <path d="M38 17.5 C37 16 35 16 35 17.5 C35 19.5 38 21.5 38 21.5 C38 21.5 41 19.5 41 17.5 C41 16 39 16 38 17.5 Z" stroke="url(#perk-grad-2)" strokeWidth="1.5" fill="none" />
                    </svg>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight mb-2.5">
                    Work-Life Balance
                  </h3>
                  <p className="text-sm sm:text-base text-[#94A3B8] leading-relaxed font-normal">
                    With flexible working hours and supportive policies, we ensure your life outside the office is as important as your time in it.
                  </p>
                </div>

                {/* 3. Growth Opportunity */}
                <div className="flex flex-col items-start">
                  <div className="mb-3.5 select-none">
                    <svg className="w-10 h-10" viewBox="0 0 48 48" fill="none">
                      <defs>
                        <linearGradient id="perk-grad-3" x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor="#C084FC" />
                          <stop offset="100%" stopColor="#F472B6" />
                        </linearGradient>
                      </defs>
                      <circle cx="12" cy="18" r="4" stroke="url(#perk-grad-3)" strokeWidth="2" />
                      <path d="M6 32 C6 27 9 25 12 25 C14 25 16 26 17 28" stroke="url(#perk-grad-3)" strokeWidth="2" strokeLinecap="round" />
                      <circle cx="22" cy="14" r="5" stroke="url(#perk-grad-3)" strokeWidth="2.4" />
                      <path d="M14 32 C14 26 18 24 22 24 C26 24 30 26 30 32" stroke="url(#perk-grad-3)" strokeWidth="2.4" strokeLinecap="round" />
                      <path d="M29 23 L41 11 M41 11 H33 M41 11 V19" stroke="url(#perk-grad-3)" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight mb-2.5">
                    Growth Opportunity
                  </h3>
                  <p className="text-sm sm:text-base text-[#94A3B8] leading-relaxed font-normal">
                    Everyday is an opportunity to enhance your skills, climb the ladder, and fuel your professional development.
                  </p>
                </div>

                {/* 4. Comprehensive Benefits */}
                <div className="flex flex-col items-start">
                  <div className="mb-3.5 select-none">
                    <svg className="w-10 h-10" viewBox="0 0 48 48" fill="none">
                      <defs>
                        <linearGradient id="perk-grad-4" x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor="#C084FC" />
                          <stop offset="100%" stopColor="#F472B6" />
                        </linearGradient>
                      </defs>
                      <path d="M10 26 C8 28 8 32 11 34 L21 40 C23 41 25 41 27 40 L37 34 C40 32 40 28 38 26" stroke="url(#perk-grad-4)" strokeWidth="2.2" strokeLinecap="round" fill="none" />
                      <path d="M24 10 C21 7 16 9 16 13 C16 18 24 23 24 23 C24 23 32 18 32 13 C32 9 27 7 24 10 Z" stroke="url(#perk-grad-4)" strokeWidth="2" strokeLinejoin="round" fill="none" />
                      <path d="M24 13 V17 M22 15 H26" stroke="url(#perk-grad-4)" strokeWidth="1.8" strokeLinecap="round" />
                    </svg>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight mb-2.5">
                    Comprehensive Benefits
                  </h3>
                  <p className="text-sm sm:text-base text-[#94A3B8] leading-relaxed font-normal">
                    From top-tier health insurance to a solid retirement plan and an array of perks, we always prioritize your well-being.
                  </p>
                </div>
              </div>
            </div>

            {/* Right Architectural Lounge Image (Screenshot 1: Clean rounded image, NO overlay card) */}
            <div className="lg:col-span-5 relative">
              <div className="relative rounded-[32px] overflow-hidden shadow-[0_25px_60px_rgba(0,0,0,0.6)]">
                <img 
                  src="/images/career2.png" 
                  alt="Emperor Smart Solutions Modern Workspace Lounge" 
                  className="w-full h-auto object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 4: BECOME PART OF OUR TEAM - AUTO-LOOP CULTURE MARQUEE (SAME AS ABOUT)
          ========================================================================= */}
      <section className="py-20 sm:py-28 px-4 sm:px-6 lg:px-12 bg-black text-white border-b border-white/[0.08] overflow-hidden relative">
        <div className="max-w-7xl mx-auto mb-10 sm:mb-12">
          <div className="max-w-3xl">
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white mb-4">
              Become part of our team
            </h2>
            <p className="text-base sm:text-lg text-slate-400 leading-relaxed font-normal">
              Life at Emperor goes beyond code. We celebrate major sprint milestones, sponsor global developer summits, and cultivate a community of passionate builders.
            </p>
          </div>
        </div>

        {/* Continuous Auto-Loop Marquee Gallery (1 BIG CARD + 4 SMALL CARDS (2x2 GRID)) */}
        <div className="relative w-full overflow-hidden py-4">
          {/* Soft Left & Right Fade Edges in PURE BLACK */}
          <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-20 sm:w-36 bg-gradient-to-r from-black via-black/85 to-transparent z-20" />
          <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-20 sm:w-36 bg-gradient-to-l from-black via-black/85 to-transparent z-20" />

          {/* Infinite Smooth Scroll Marquee Track (Pauses on Hover) */}
          <div 
            className="animate-culture-marquee flex gap-5 sm:gap-6 items-center"
            style={{ animationPlayState: isCulturePaused ? 'paused' : 'running' }}
            onMouseEnter={() => setIsCulturePaused(true)}
            onMouseLeave={() => setIsCulturePaused(false)}
          >
            {[...CULTURE_CLUSTERS, ...CULTURE_CLUSTERS].map((cluster, cIdx) => (
              <div
                key={`${cluster.id}-${cIdx}`}
                className="flex items-center gap-4 sm:gap-5 shrink-0"
                onMouseEnter={() => setIsCulturePaused(true)}
                onMouseLeave={() => setIsCulturePaused(false)}
              >
                {/* 1 BIG CARD (LEFT) - WHITE BOX BG, BLACK COMING SOON TEXT */}
                <div
                  onMouseEnter={() => setIsCulturePaused(true)}
                  onMouseLeave={() => setIsCulturePaused(false)}
                  className="w-[320px] sm:w-[440px] lg:w-[460px] h-[360px] sm:h-[420px] shrink-0 rounded-2xl sm:rounded-3xl bg-white border border-slate-200 relative overflow-hidden flex items-center justify-center group cursor-pointer shadow-2xl transition-all duration-300 hover:border-slate-300"
                >
                  {/* Corner-to-Corner Slanted COMING SOON text in BLACK */}
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden">
                    <span className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-[0.2em] sm:tracking-[0.26em] text-black uppercase -rotate-45 whitespace-nowrap drop-shadow-[0_2px_10px_rgba(0,0,0,0.15)]">
                      COMING SOON
                    </span>
                  </div>
                </div>

                {/* 4 SMALL CARDS (RIGHT - 2x2 GRID) - WHITE BOX BG, BLACK COMING SOON TEXT */}
                <div 
                  className="w-[320px] sm:w-[440px] lg:w-[460px] h-[360px] sm:h-[420px] shrink-0 grid grid-cols-2 grid-rows-2 gap-3 sm:gap-4"
                >
                  {[0, 1, 2, 3].map((sIdx) => (
                    <div
                      key={sIdx}
                      onMouseEnter={() => setIsCulturePaused(true)}
                      onMouseLeave={() => setIsCulturePaused(false)}
                      className="w-full h-full rounded-xl sm:rounded-2xl bg-white border border-slate-200 relative overflow-hidden flex items-center justify-center group cursor-pointer shadow-lg transition-all duration-300 hover:border-slate-300"
                    >
                      {/* Corner-to-Corner Slanted COMING SOON text in BLACK */}
                      <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden">
                        <span className="text-sm sm:text-base lg:text-lg font-black tracking-[0.16em] sm:tracking-[0.2em] text-black uppercase -rotate-45 whitespace-nowrap drop-shadow-[0_1px_6px_rgba(0,0,0,0.15)]">
                          COMING SOON
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 5: WHAT DRIVES YOUR PASSION? (SCREENSHOT 1 & 2)
          ========================================================================= */}
      <section className="py-20 sm:py-28 px-4 sm:px-6 lg:px-12 bg-[#090A0E] border-b border-white/[0.08]">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Left Column: 6 Career Domains (2 columns x 3 rows, clean typography with teal underlines) */}
            <div className="lg:col-span-7">
              <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white mb-6">
                What drives your passion?
              </h2>

              <p className="text-base sm:text-lg text-[#A6B0BE] leading-relaxed font-normal mb-12">
                At Emperor, we believe in empowering individuals to pursue their passions and drive impactful change. Whether you&apos;re a tech enthusiast, a creative visionary, or a people connector, there&apos;s a place for you here. Join us to transform ideas into reality and elevate your career to new heights.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 sm:gap-x-12 gap-y-8 sm:gap-y-10">
                {/* 1. Technology Development */}
                <div className="flex flex-col items-start">
                  <h3 className="text-lg sm:text-xl font-bold text-white tracking-tight">
                    Technology Development
                  </h3>
                  <div className="w-8 h-[3.5px] bg-[#14B8A6] rounded-full my-2.5" />
                  <p className="text-sm text-[#8E97A6] leading-relaxed font-normal">
                    Push innovation boundaries and build robust solutions that shape digital experiences.
                  </p>
                </div>

                {/* 2. Talent Team & HR */}
                <div className="flex flex-col items-start">
                  <h3 className="text-lg sm:text-xl font-bold text-white tracking-tight">
                    Talent Team &amp; HR
                  </h3>
                  <div className="w-8 h-[3.5px] bg-[#14B8A6] rounded-full my-2.5" />
                  <p className="text-sm text-[#8E97A6] leading-relaxed font-normal">
                    Be the backbone of our organization by fostering talent and driving employee growth.
                  </p>
                </div>

                {/* 3. Marketing & Growth */}
                <div className="flex flex-col items-start">
                  <h3 className="text-lg sm:text-xl font-bold text-white tracking-tight">
                    Marketing &amp; Growth
                  </h3>
                  <div className="w-8 h-[3.5px] bg-[#14B8A6] rounded-full my-2.5" />
                  <p className="text-sm text-[#8E97A6] leading-relaxed font-normal">
                    Fuel growth with campaigns, client connections, and impactful solution showcases.
                  </p>
                </div>

                {/* 4. Sales & Client Services */}
                <div className="flex flex-col items-start">
                  <h3 className="text-lg sm:text-xl font-bold text-white tracking-tight">
                    Sales &amp; Client Services
                  </h3>
                  <div className="w-8 h-[3.5px] bg-[#14B8A6] rounded-full my-2.5" />
                  <p className="text-sm text-[#8E97A6] leading-relaxed font-normal">
                    Build lasting client relationships through strategic partnerships and exceptional service.
                  </p>
                </div>

                {/* 5. Operations */}
                <div className="flex flex-col items-start">
                  <h3 className="text-lg sm:text-xl font-bold text-white tracking-tight">
                    Operations
                  </h3>
                  <div className="w-8 h-[3.5px] bg-[#14B8A6] rounded-full my-2.5" />
                  <p className="text-sm text-[#8E97A6] leading-relaxed font-normal">
                    Optimize workflows, align strategies with goals to deliver consistent and exceptional results.
                  </p>
                </div>

                {/* 6. Admin & Finance */}
                <div className="flex flex-col items-start">
                  <h3 className="text-lg sm:text-xl font-bold text-white tracking-tight">
                    Admin &amp; Finance
                  </h3>
                  <div className="w-8 h-[3.5px] bg-[#14B8A6] rounded-full my-2.5" />
                  <p className="text-sm text-[#8E97A6] leading-relaxed font-normal">
                    Ensure seamless operations by managing resources, strategic planning to drive fiscal efficiency.
                  </p>
                </div>
              </div>
            </div>

            {/* Right Column: 8 Individual Rounded Portrait Cards (2 columns x 4 rows) + Floating Yellow Card */}
            <div className="lg:col-span-5 relative flex items-center justify-center">
              <div className="relative w-full max-w-[430px]">
                {/* 2-column by 4-row Grid of individual cards (No outer container frame/office background) */}
                <div className="grid grid-cols-2 gap-3 sm:gap-3.5">
                  {[1, 2, 3, 4, 5, 6, 7, 8].map((num) => (
                    <div 
                      key={num} 
                      className="rounded-2xl sm:rounded-3xl overflow-hidden transition-transform duration-300 hover:scale-[1.03] shadow-md"
                    >
                      <img 
                        src={`/images/team_card_${num}.png`} 
                        alt={`Emperor Team Member ${num}`} 
                        className="w-full h-auto object-cover block"
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          TECHNICAL REVOLUTION BANNER WITH CIRCULAR ROTATING STATS & SCAM ADVISORY
          ========================================================================= */}
      <section className="relative overflow-hidden py-16 sm:py-20 px-4 sm:px-6 lg:px-12 bg-gradient-to-b from-[#090A0D] via-[#0E1118] to-[#090A0D] border-y border-white/[0.08]">
        {/* Ambient atmospheric glows */}
        <div className="absolute -top-32 -left-32 w-96 h-96 bg-white/[0.04] rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-32 right-1/4 w-96 h-96 bg-[#C8CDD4]/[0.05] rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -top-20 -right-20 w-96 h-96 bg-white/[0.03] rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-10 items-center">
            
            {/* Left Column: Heading, Subtitle & Apply Now Button */}
            <div className="xl:col-span-5 space-y-6">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white leading-[1.12] tracking-tight">
                Be the center of the<br />
                <span className="bg-gradient-to-r from-white via-[#C8CDD4] to-[#A2A9B5] bg-clip-text text-transparent">technical revolution!</span>
              </h2>

              <p className="text-base sm:text-lg text-[#C8CDD4] max-w-xl font-normal leading-relaxed">
                Build your career in a fast-paced, growth-centric environment that celebrates you and your achievements.
              </p>

              <div className="pt-2">
                <a
                  href="#openings"
                  className="inline-flex items-center gap-3 px-8 py-3.5 rounded-full bg-white/[0.08] hover:bg-white text-white hover:text-black border border-white/20 hover:border-white shadow-[0_0_25px_rgba(200,205,212,0.18)] transition-all duration-300 font-semibold text-base group cursor-pointer"
                >
                  <span>Apply Now</span>
                  <ChevronRight className="w-4 h-4 text-[#C8CDD4] group-hover:text-black group-hover:translate-x-1 transition-all" />
                </a>
              </div>
            </div>

            {/* Right Column: 3 Circular Rotating Stats Badges */}
            <div className="xl:col-span-7 flex flex-wrap sm:flex-nowrap items-center justify-center xl:justify-end gap-6 sm:gap-10">
              
              {/* Stat 1: 1+ Year in Service with Rotating Circular Text */}
              <div className="relative w-32 h-32 sm:w-36 sm:h-36 flex items-center justify-center shrink-0">
                <svg className="absolute inset-0 w-full h-full animate-[spin_28s_linear_infinite]" viewBox="0 0 150 150">
                  <path
                    id="circle-text-1"
                    d="M 75, 75 m -53, 0 a 53,53 0 1,1 106,0 a 53,53 0 1,1 -106,0"
                    fill="none"
                  />
                  <text className="text-[9px] font-mono uppercase tracking-[3px] fill-[#C8CDD4]/60 font-semibold">
                    <textPath href="#circle-text-1" startOffset="0%">
                      YEARS OF EXP IN THIS FIELD • 
                    </textPath>
                  </text>
                </svg>
                <div className="text-center z-10 px-1 pointer-events-none">
                  <div className="text-2xl sm:text-3xl font-black bg-gradient-to-b from-white via-[#C8CDD4] to-[#A2A9B5] bg-clip-text text-transparent tracking-tight">1+</div>
                  <div className="text-[10.5px] sm:text-xs text-[#C8CDD4] font-medium leading-tight mt-0.5">Year in Service</div>
                </div>
              </div>

              {/* Stat 2: 100+ Clients with Rotating Circular Text */}
              <div className="relative w-32 h-32 sm:w-36 sm:h-36 flex items-center justify-center shrink-0">
                <svg className="absolute inset-0 w-full h-full animate-[spin_28s_linear_infinite]" viewBox="0 0 150 150">
                  <path
                    id="circle-text-2"
                    d="M 75, 75 m -53, 0 a 53,53 0 1,1 106,0 a 53,53 0 1,1 -106,0"
                    fill="none"
                  />
                  <text className="text-[8.5px] font-mono uppercase tracking-[2.4px] fill-[#C8CDD4]/60 font-semibold">
                    <textPath href="#circle-text-2" startOffset="0%">
                      TOTAL NO. OF SATISFIED CUSTOMERS • 
                    </textPath>
                  </text>
                </svg>
                <div className="text-center z-10 px-1 pointer-events-none">
                  <div className="text-2xl sm:text-3xl font-black bg-gradient-to-b from-white via-[#C8CDD4] to-[#A2A9B5] bg-clip-text text-transparent tracking-tight">100+</div>
                  <div className="text-[10.5px] sm:text-xs text-[#C8CDD4] font-medium leading-tight mt-0.5">Clients</div>
                </div>
              </div>

              {/* Stat 3: 100+ Projects Executed with Rotating Circular Text */}
              <div className="relative w-32 h-32 sm:w-36 sm:h-36 flex items-center justify-center shrink-0">
                <svg className="absolute inset-0 w-full h-full animate-[spin_28s_linear_infinite]" viewBox="0 0 150 150">
                  <path
                    id="circle-text-3"
                    d="M 75, 75 m -53, 0 a 53,53 0 1,1 106,0 a 53,53 0 1,1 -106,0"
                    fill="none"
                  />
                  <text className="text-[9px] font-mono uppercase tracking-[3px] fill-[#C8CDD4]/60 font-semibold">
                    <textPath href="#circle-text-3" startOffset="0%">
                      TOTAL EXECUTED PROJECTS • 
                    </textPath>
                  </text>
                </svg>
                <div className="text-center z-10 px-1 pointer-events-none">
                  <div className="text-2xl sm:text-3xl font-black bg-gradient-to-b from-white via-[#C8CDD4] to-[#A2A9B5] bg-clip-text text-transparent tracking-tight">100+</div>
                  <div className="text-[10.5px] sm:text-xs text-[#C8CDD4] font-medium leading-tight mt-0.5">Projects Executed</div>
                </div>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 6: CURRENT OPEN POSITIONS (#openings)
          ========================================================================= */}
      <section id="openings" className="py-20 sm:py-28 px-4 sm:px-6 lg:px-12 bg-[#06070A] border-b border-white/[0.08]">
        <div className="max-w-7xl mx-auto">
          
          {/* Header Row: Title on Left, Description on Right */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
            <div className="max-w-xl">
              <h2 className="text-3xl sm:text-5xl lg:text-[52px] font-black tracking-tight text-white leading-[1.12]">
                Explore <span className="bg-gradient-to-r from-white via-[#C8CDD4] to-[#A2A9B5] bg-clip-text text-transparent">Open Positions</span><br className="hidden sm:inline" /> at Emperor
              </h2>
            </div>
            <div className="max-w-lg">
              <p className="text-base sm:text-lg text-[#A6B0BE] leading-relaxed font-normal">
                Explore exciting career opportunities with Emperor and join a team of innovative professionals dedicated to driving success and delivering excellence.
              </p>
            </div>
          </div>

          {/* Department Filter Tabs with Dynamic Count Badges */}
          <div className="flex flex-wrap items-center gap-3 sm:gap-4 mb-14">
            {departments.map((dept) => {
              const count = dept === 'All' ? JOB_OPENINGS.length : JOB_OPENINGS.filter(j => j.department === dept).length;
              const isSelected = selectedDept === dept;
              return (
                <button
                  key={dept}
                  onClick={() => setSelectedDept(dept)}
                  className={`px-6 py-2.5 rounded-full text-xs sm:text-sm font-bold uppercase tracking-wider transition-all flex items-center gap-3 cursor-pointer ${
                    isSelected 
                      ? 'bg-white text-black shadow-xl ring-2 ring-white/20' 
                      : 'bg-[#0E1118] text-white/80 hover:text-white border border-white/20 hover:border-white/40'
                  }`}
                >
                  <span>{dept}</span>
                  <span className={`w-5 h-5 rounded-full text-[11px] font-black flex items-center justify-center ${
                    isSelected ? 'bg-black/15 text-black' : 'bg-white/15 text-white'
                  }`}>
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Job Cards Grid with White Background and Top Cover Images */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredJobs.map((job) => (
              <div 
                key={job.id}
                onClick={() => handleApplyClick(job)}
                className="group rounded-[22px] sm:rounded-[24px] overflow-hidden bg-white text-gray-900 shadow-md border border-gray-100 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl cursor-pointer"
              >
                {/* Top Image with Rounded Top Corners */}
                <div className="relative h-44 sm:h-48 w-full overflow-hidden bg-gray-100">
                  <img 
                    src={job.image} 
                    alt={job.title} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>

                {/* Card Inner Body */}
                <div className="p-5 sm:p-6 flex flex-col flex-1 justify-between">
                  <div>
                    {/* Work Mode & Type Row: On-Site Pill + Full Time */}
                    <div className="flex items-center gap-2 mb-2.5">
                      <span className="px-3 py-0.5 rounded-full border border-gray-300 text-gray-700 text-[10.5px] font-bold tracking-wide uppercase bg-gray-100">
                        {job.workMode || 'On-Site'}
                      </span>
                      <span className="text-gray-300 text-xs">•</span>
                      <span className="text-gray-600 text-[11.5px] font-semibold">
                        {job.type}
                      </span>
                    </div>

                    {/* Job Title */}
                    <h3 className="text-lg sm:text-xl font-black text-gray-900 group-hover:text-black tracking-tight mb-2.5 transition-colors leading-snug">
                      {job.title}
                    </h3>

                    {/* Description */}
                    <p className="text-xs sm:text-[13px] text-gray-600 leading-relaxed mb-4 font-normal line-clamp-3">
                      {job.description}
                    </p>
                  </div>

                  {/* Bottom Footer Info: Experience, Location & Arrow Action */}
                  <div className="pt-3.5 border-t border-gray-100 flex items-center justify-between text-xs text-gray-700 mt-auto">
                    <div className="flex items-center gap-1.5 font-medium">
                      <Briefcase className="w-3.5 h-3.5 text-gray-400 shrink-0" />
                      <span>Exp ({job.experience})</span>
                    </div>

                    <div className="flex items-center gap-1 font-medium">
                      <MapPin className="w-3.5 h-3.5 text-gray-400 shrink-0" />
                      <span>🇮🇳 {job.location}</span>
                    </div>

                    <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-gray-700 group-hover:bg-[#090A0D] group-hover:text-white transition-all shadow-sm shrink-0">
                      <ArrowRight className="w-3.5 h-3.5 transform group-hover:translate-x-0.5 transition-transform" />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {filteredJobs.length === 0 && (
            <div className="p-12 text-center rounded-3xl bg-[#0E1118] border border-white/10">
              <p className="text-base text-[#8E97A6]">No openings currently available in this department.</p>
              <button 
                onClick={() => setSelectedDept('All')} 
                className="mt-4 px-6 py-2 rounded-full bg-white text-black text-xs font-bold"
              >
                View All Departments
              </button>
            </div>
          )}
        </div>
      </section>

      {/* =========================================================================
          SECTION 7: READY TO EMBRACE DIGITAL CHANGE? & APPLY FOR A POSITION FORM
          ========================================================================= */}
      <section id="apply-form-section" className="py-20 sm:py-28 px-4 sm:px-6 lg:px-12 bg-[#06070A] border-b border-white/[0.08] relative">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            
            {/* Left Column: Heading, Metrics & Testimonial Card */}
            <div className="lg:col-span-5 space-y-10">
              <div>
                <span className="text-xs font-mono uppercase tracking-widest text-[#C8CDD4] block mb-3">
                  JOIN OUR ENGINEERING FORCE
                </span>
                <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-[1.12]">
                  Ready to Embrace<br />
                  <span className="bg-gradient-to-r from-white via-[#C8CDD4] to-[#A2A9B5] bg-clip-text text-transparent">
                    Digital Change?
                  </span>
                </h2>
                <p className="text-base sm:text-lg text-[#A6B0BE] mt-4 font-normal leading-relaxed">
                  Contact us today to schedule a project discussion or take the next leap in your engineering career with Emperor.
                </p>
              </div>

              {/* Metrics Grid (2x2) with Scroll Animated Counters (re-triggers on every scroll) */}
              <div className="grid grid-cols-2 gap-6 sm:gap-8 pt-2">
                <div>
                  <div className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
                    <AnimatedCounter end={1} duration={1200} suffix="+" />
                  </div>
                  <div className="text-xs sm:text-sm text-[#8E97A6] font-medium mt-1.5 leading-snug">
                    Year in Service
                  </div>
                </div>

                <div>
                  <div className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
                    <AnimatedCounter end={100} duration={1600} suffix="+" />
                  </div>
                  <div className="text-xs sm:text-sm text-[#8E97A6] font-medium mt-1.5 leading-snug">
                    Clients
                  </div>
                </div>

                <div>
                  <div className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
                    <AnimatedCounter end={100} duration={1600} suffix="+" />
                  </div>
                  <div className="text-xs sm:text-sm text-[#8E97A6] font-medium mt-1.5 leading-snug">
                    Projects Executed
                  </div>
                </div>

                <div>
                  <div className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
                    <AnimatedCounter end={98} duration={1600} suffix="%" />
                  </div>
                  <div className="text-xs sm:text-sm text-[#8E97A6] font-medium mt-1.5 leading-snug">
                    Customer Retention
                  </div>
                </div>
              </div>

              {/* Client Testimonial Card (Auto-scrolling infinite loop, pauses on hover) */}
              <div 
                className="relative rounded-2xl sm:rounded-3xl p-6 sm:p-8 bg-[#0E1118] border border-white/10 shadow-xl overflow-hidden transition-all duration-300 hover:border-white/20"
                onMouseEnter={() => setIsTestimonialPaused(true)}
                onMouseLeave={() => setIsTestimonialPaused(false)}
              >
                {/* Subtle metallic silver ambient accent */}
                <div className="absolute top-0 right-0 w-48 h-48 bg-white/[0.03] rounded-full blur-2xl pointer-events-none" />

                {/* 5 Stars */}
                <div className="flex items-center gap-1 mb-4 text-[#C8CDD4]">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-[#C8CDD4] text-[#C8CDD4]" />
                  ))}
                </div>

                {/* Animated Testimonial Body (with smooth key-based fade and slide transition) */}
                <div key={activeTestimonial} className="animate-in fade-in slide-in-from-right-3 duration-500">
                  {/* Quote */}
                  <p className="text-xs sm:text-sm text-[#C8CDD4] leading-relaxed italic mb-6 font-normal min-h-[110px]">
                    &ldquo;{TESTIMONIALS[activeTestimonial].quote}&rdquo;
                  </p>

                  {/* Author Info & Dots */}
                  <div className="flex items-center justify-between pt-4 border-t border-white/10">
                    <div>
                      <h4 className="text-sm font-bold text-white tracking-tight">
                        {TESTIMONIALS[activeTestimonial].name}
                      </h4>
                      <p className="text-xs text-[#8E97A6] font-medium">
                        {TESTIMONIALS[activeTestimonial].role} • {TESTIMONIALS[activeTestimonial].company}
                      </p>
                    </div>

                    {/* Carousel Dots */}
                    <div className="flex items-center gap-1.5">
                      {TESTIMONIALS.map((_, idx) => (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => setActiveTestimonial(idx)}
                          aria-label={`View testimonial ${idx + 1}`}
                          className={`h-2 transition-all duration-300 rounded-full cursor-pointer ${
                            activeTestimonial === idx 
                              ? 'w-6 bg-white shadow-[0_0_8px_rgba(255,255,255,0.6)]' 
                              : 'w-2 bg-white/20 hover:bg-white/45'
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Apply For A Position Form */}
            <div className="lg:col-span-7">
              <div className="rounded-3xl p-6 sm:p-10 bg-[#0E1118] border border-white/15 shadow-2xl relative overflow-hidden">
                
                {formSubmitted ? (
                  <div className="py-16 text-center">
                    <div className="w-16 h-16 rounded-full bg-white/10 text-white border border-white/20 mx-auto flex items-center justify-center mb-5">
                      <CheckCircle2 className="w-8 h-8 text-[#C8CDD4]" />
                    </div>
                    <h3 className="text-2xl sm:text-3xl font-bold text-white tracking-tight mb-3">
                      Application Submitted!
                    </h3>
                    <p className="text-sm sm:text-base text-[#A6B0BE] max-w-md mx-auto leading-relaxed mb-8">
                      Thank you for applying to Emperor. Our technical recruiting team will review your profile and reach out within 48 hours.
                    </p>
                    <button
                      onClick={() => {
                        setFormSubmitted(false);
                        setFormName('');
                        setFormEmail('');
                        setFormCompany('');
                        setFormPhone('');
                        setSelectedRole('');
                        setFormMessage('');
                        setUploadedFile(null);
                        setCaptchaAnswer('');
                      }}
                      className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-white text-black font-bold text-sm hover:bg-[#C8CDD4] transition-colors cursor-pointer"
                    >
                      Submit Another Application
                    </button>
                  </div>
                ) : (
                  <>
                    <div className="mb-8">
                      <span className="text-xs font-mono text-[#C8CDD4] uppercase tracking-wider block mb-1">
                        JOIN OUR TEAM
                      </span>
                      <h3 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
                        Apply For A Position
                      </h3>
                    </div>

                    <form onSubmit={handleApplicationSubmit} className="space-y-5">
                      {/* Name * */}
                      <div>
                        <label className="block text-xs font-semibold text-[#C8CDD4] mb-1.5 uppercase tracking-wider">
                          Name *
                        </label>
                        <input
                          type="text"
                          required
                          value={formName}
                          onChange={(e) => setFormName(e.target.value)}
                          placeholder="Your full name"
                          className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/10 text-white placeholder-white/30 text-sm focus:outline-none focus:border-white/40 transition-colors"
                        />
                      </div>

                      {/* Email * */}
                      <div>
                        <label className="block text-xs font-semibold text-[#C8CDD4] mb-1.5 uppercase tracking-wider">
                          Email *
                        </label>
                        <input
                          type="email"
                          required
                          value={formEmail}
                          onChange={(e) => setFormEmail(e.target.value)}
                          placeholder="name@company.com"
                          className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/10 text-white placeholder-white/30 text-sm focus:outline-none focus:border-white/40 transition-colors"
                        />
                      </div>

                      {/* Row: Company Name & Phone Number * (10-Digit strictly validated) */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <div>
                          <label className="block text-xs font-semibold text-[#C8CDD4] mb-1.5 uppercase tracking-wider">
                            Company Name
                          </label>
                          <input
                            type="text"
                            value={formCompany}
                            onChange={(e) => setFormCompany(e.target.value)}
                            placeholder="Current / Previous company"
                            className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/10 text-white placeholder-white/30 text-sm focus:outline-none focus:border-white/40 transition-colors"
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-semibold text-[#C8CDD4] mb-1.5 uppercase tracking-wider">
                            Phone Number * (10 Digits)
                          </label>
                          <div className="flex">
                            <span className="inline-flex items-center px-3.5 rounded-l-xl bg-white/[0.08] border border-r-0 border-white/10 text-xs sm:text-sm font-semibold text-white select-none shrink-0">
                              🇮🇳 +91
                            </span>
                            <input
                              type="tel"
                              required
                              value={formPhone}
                              onChange={handlePhoneChange}
                              onBlur={handlePhoneBlur}
                              placeholder="9876543210"
                              maxLength={10}
                              className={`w-full px-4 py-3 rounded-r-xl bg-white/[0.04] border text-white placeholder-white/30 text-sm focus:outline-none transition-colors ${
                                phoneError ? 'border-rose-400' : 'border-white/10 focus:border-white/40'
                              }`}
                            />
                          </div>
                          {phoneError && (
                            <p className="text-xs text-rose-400 mt-1.5 flex items-center gap-1 font-medium">
                              <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                              {phoneError}
                            </p>
                          )}
                        </div>
                      </div>

                      {/* Currently Working ?* (Yes / No Radio) */}
                      <div>
                        <label className="block text-xs font-semibold text-[#C8CDD4] mb-2 uppercase tracking-wider">
                          Currently Working ?*
                        </label>
                        <div className="flex items-center gap-6">
                          <label className="flex items-center gap-2.5 cursor-pointer text-sm text-[#C8CDD4] hover:text-white select-none">
                            <input
                              type="radio"
                              name="working"
                              value="Yes"
                              checked={currentlyWorking === 'Yes'}
                              onChange={() => setCurrentlyWorking('Yes')}
                              className="w-4 h-4 accent-white cursor-pointer"
                            />
                            <span>Yes</span>
                          </label>
                          <label className="flex items-center gap-2.5 cursor-pointer text-sm text-[#C8CDD4] hover:text-white select-none">
                            <input
                              type="radio"
                              name="working"
                              value="No"
                              checked={currentlyWorking === 'No'}
                              onChange={() => setCurrentlyWorking('No')}
                              className="w-4 h-4 accent-white cursor-pointer"
                            />
                            <span>No</span>
                          </label>
                        </div>
                      </div>

                      {/* Looking for Job Roles?* */}
                      <div>
                        <label className="block text-xs font-semibold text-[#C8CDD4] mb-1.5 uppercase tracking-wider">
                          Looking for Job Roles?*
                        </label>
                        <select
                          required
                          value={selectedRole}
                          onChange={(e) => setSelectedRole(e.target.value)}
                          className="w-full px-4 py-3 rounded-xl bg-[#11141B] border border-white/10 text-white text-sm focus:outline-none focus:border-white/40 transition-colors cursor-pointer"
                        >
                          <option value="" disabled className="text-gray-400">Select a Role...</option>
                          {JOB_OPENINGS.map((job) => (
                            <option key={job.id} value={job.title} className="bg-[#11141B] text-white">
                              {job.title} ({job.department})
                            </option>
                          ))}
                          <option value="General Technical Application" className="bg-[#11141B] text-white">
                            General Technical Application (Other)
                          </option>
                        </select>
                      </div>

                      {/* Message * with Character Counter */}
                      <div>
                        <div className="flex items-center justify-between mb-1.5">
                          <label className="text-xs font-semibold text-[#C8CDD4] uppercase tracking-wider">
                            Message *
                          </label>
                          <span className="text-[11px] font-mono text-[#8E97A6]">
                            {formMessage.length}/4000 Characters
                          </span>
                        </div>
                        <textarea
                          rows={4}
                          required
                          maxLength={4000}
                          value={formMessage}
                          onChange={(e) => setFormMessage(e.target.value)}
                          placeholder="Tell us about your background, relevant projects, and why you want to join Emperor..."
                          className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/10 text-white placeholder-white/30 text-sm focus:outline-none focus:border-white/40 resize-none transition-colors"
                        />
                      </div>

                      {/* Drag & Drop File Upload (Strictly 1MB Limit) */}
                      <div>
                        <div className="flex items-center justify-between mb-1.5">
                          <label className="text-xs font-semibold text-[#C8CDD4] uppercase tracking-wider flex items-center gap-1.5">
                            <span>Upload Resume / CV *</span>
                            <span className="text-[10px] text-[#8E97A6] font-normal">(Max 1MB: PDF, DOC, DOCX)</span>
                          </label>
                          <span className="text-[11px] font-mono text-[#8E97A6]">
                            {uploadedFile ? '1' : '0'} of 1
                          </span>
                        </div>

                        <input
                          ref={fileInputRef}
                          type="file"
                          accept=".pdf,.doc,.docx"
                          onChange={handleFileChange}
                          className="hidden"
                        />

                        <div
                          onDragOver={(e) => e.preventDefault()}
                          onDrop={handleDrop}
                          onClick={() => fileInputRef.current?.click()}
                          className={`border-2 border-dashed rounded-2xl p-6 text-center cursor-pointer transition-all duration-300 ${
                            fileError 
                              ? 'border-rose-400 bg-rose-500/5' 
                              : uploadedFile
                              ? 'border-white/40 bg-white/[0.04]'
                              : 'border-white/15 bg-white/[0.02] hover:border-white/30 hover:bg-white/[0.04]'
                          }`}
                        >
                          {uploadedFile ? (
                            <div className="flex items-center justify-between gap-3 px-3 py-2 bg-white/10 rounded-xl max-w-md mx-auto">
                              <div className="flex items-center gap-2.5 truncate">
                                <FileText className="w-5 h-5 text-[#C8CDD4] shrink-0" />
                                <div className="text-left truncate">
                                  <p className="text-xs font-semibold text-white truncate">{uploadedFile.name}</p>
                                  <p className="text-[10px] text-[#A6B0BE]">{(uploadedFile.size / 1024).toFixed(1)} KB (Within 1MB limit)</p>
                                </div>
                              </div>
                              <button
                                type="button"
                                onClick={handleRemoveFile}
                                className="p-1 rounded-full hover:bg-white/20 text-[#A6B0BE] hover:text-white transition-colors cursor-pointer"
                              >
                                <X className="w-4 h-4" />
                              </button>
                            </div>
                          ) : (
                            <div className="space-y-2">
                              <div className="w-10 h-10 rounded-full bg-white/5 mx-auto flex items-center justify-center text-[#C8CDD4]">
                                <UploadCloud className="w-5 h-5" />
                              </div>
                              <div className="text-sm font-semibold text-white">
                                Drag &amp; Drop Files Here
                              </div>
                              <p className="text-xs text-[#8E97A6] flex items-center justify-center gap-1">
                                <span>Drag and drop or browse to upload your file(s) *</span>
                                <Info className="w-3.5 h-3.5 text-[#C8CDD4]" />
                              </p>
                            </div>
                          )}
                        </div>

                        {fileError && (
                          <p className="text-xs text-rose-400 mt-2 flex items-center gap-1 font-medium">
                            <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                            {fileError}
                          </p>
                        )}
                      </div>

                      {/* Math Captcha: Please answer this to continue * */}
                      <div>
                        <label className="block text-xs font-semibold text-[#C8CDD4] mb-1.5 uppercase tracking-wider">
                          Please answer this to continue *
                        </label>
                        <div className="flex items-center gap-3">
                          <div className="px-4 py-2.5 rounded-xl bg-white/[0.08] border border-white/15 text-white font-mono text-base font-bold select-none tracking-wider">
                            {captchaNum1} + {captchaNum2} =
                          </div>
                          <input
                            type="number"
                            required
                            value={captchaAnswer}
                            onChange={(e) => setCaptchaAnswer(e.target.value)}
                            placeholder="Answer"
                            className="w-28 px-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/15 text-white font-mono text-center font-bold text-base focus:outline-none focus:border-white/40 transition-colors"
                          />
                        </div>
                        {captchaError && (
                          <p className="text-xs text-rose-400 mt-1.5 flex items-center gap-1 font-medium">
                            <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                            {captchaError}
                          </p>
                        )}
                      </div>

                      {/* Newsletter / Privacy Checkbox */}
                      <div className="pt-2">
                        <label className="flex items-start gap-3 cursor-pointer text-xs text-[#A6B0BE] select-none group">
                          <input
                            type="checkbox"
                            checked={newsletterConsent}
                            onChange={(e) => setNewsletterConsent(e.target.checked)}
                            className="mt-0.5 rounded border-white/20 bg-white/5 text-black focus:ring-0 cursor-pointer"
                          />
                          <span className="leading-relaxed">
                            Tick to stay informed with newsletters. Read our{' '}
                            <Link href="/privacy-policy" className="underline text-white hover:text-[#C8CDD4]">
                              privacy policy
                            </Link>
                            .
                          </span>
                        </label>
                      </div>

                      {/* Submit Button */}
                      <div className="pt-4">
                        <button
                          type="submit"
                          className="inline-flex items-center justify-center gap-3 px-10 py-4 rounded-full bg-gradient-to-r from-white via-[#C8CDD4] to-[#A2A9B5] text-[#090A0D] font-bold text-base hover:shadow-[0_0_30px_rgba(200,205,212,0.25)] hover:scale-[1.02] transition-all duration-300 cursor-pointer group"
                        >
                          <span>Submit</span>
                          <ChevronRight className="w-4 h-4 text-[#090A0D] group-hover:translate-x-1 transition-transform" />
                        </button>
                      </div>
                    </form>
                  </>
                )}

              </div>
            </div>

          </div>
        </div>

      </section>

      {/* =========================================================================
          FAST APPLY MODAL
          ========================================================================= */}
      {applyModalOpen && appliedRole && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="relative w-full max-w-lg rounded-3xl bg-[#11141B] border border-white/20 p-8 sm:p-10 shadow-2xl text-white">
            <button 
              onClick={() => setApplyModalOpen(false)}
              className="absolute top-6 right-6 p-2 rounded-full bg-white/10 hover:bg-white/20 text-[#C8CDD4] hover:text-white transition-colors cursor-pointer"
              aria-label="Close dialog"
            >
              <X className="w-5 h-5" />
            </button>

            {submitted ? (
              <div className="py-12 text-center">
                <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 mx-auto flex items-center justify-center mb-4">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">Application Received!</h3>
                <p className="text-sm text-[#A6B0BE]">Our technical recruiting team will review your profile and reach out within 48 hours.</p>
              </div>
            ) : (
              <>
                <div className="mb-6">
                  <span className="text-xs font-mono text-[#C8CDD4] uppercase tracking-wider">APPLY FOR POSITION</span>
                  <h3 className="text-2xl font-bold text-white tracking-tight mt-1">{appliedRole.title}</h3>
                  <p className="text-xs text-[#8E97A6] mt-0.5">{appliedRole.department} • {appliedRole.location}</p>
                </div>

                <form onSubmit={handleFormSubmit} className="space-y-4">
                  <div>
                    <label className="block text-xs font-medium text-[#C8CDD4] mb-1.5">Full Name *</label>
                    <input 
                      type="text" 
                      required 
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Jane Doe" 
                      className="w-full px-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-white placeholder-white/30 text-sm focus:outline-none focus:border-white/40"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-[#C8CDD4] mb-1.5">Email Address *</label>
                      <input 
                        type="email" 
                        required 
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="jane@example.com" 
                        className="w-full px-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-white placeholder-white/30 text-sm focus:outline-none focus:border-white/40"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-[#C8CDD4] mb-1.5">Phone Number</label>
                      <input 
                        type="tel" 
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="+1 (555) 000-0000" 
                        className="w-full px-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-white placeholder-white/30 text-sm focus:outline-none focus:border-white/40"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-[#C8CDD4] mb-1.5">LinkedIn or GitHub URL *</label>
                    <input 
                      type="url" 
                      required 
                      value={formData.portfolio}
                      onChange={(e) => setFormData({ ...formData, portfolio: e.target.value })}
                      placeholder="https://linkedin.com/in/..." 
                      className="w-full px-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-white placeholder-white/30 text-sm focus:outline-none focus:border-white/40"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-[#C8CDD4] mb-1.5">Brief Note / Highlights</label>
                    <textarea 
                      rows={3} 
                      value={formData.notes}
                      onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                      placeholder="Tell us about your recent engineering projects..." 
                      className="w-full px-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-white placeholder-white/30 text-sm focus:outline-none focus:border-white/40 resize-none"
                    />
                  </div>

                  <div className="pt-2">
                    <button 
                      type="submit" 
                      className="w-full py-3.5 rounded-full bg-white text-black font-bold text-sm hover:bg-[#C8CDD4] transition-colors shadow-lg cursor-pointer"
                    >
                      Submit Application
                    </button>
                  </div>
                </form>
              </>
            )}
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}
