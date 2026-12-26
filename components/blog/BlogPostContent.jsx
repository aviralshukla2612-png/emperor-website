'use client';

import { useState } from 'react';
import Link from 'next/link';
import Navbar from '../Navbar';
import Footer from '../Footer';
import ContactSection from '../ContactSection';
import AnimatedButton from '../ui/AnimatedButton';
import { 
  Clock, 
  Calendar, 
  User, 
  Sparkles, 
  CheckCircle2, 
  AlertTriangle, 
  ArrowRight, 
  ChevronRight, 
  Share2, 
  Bookmark, 
  HelpCircle, 
  Layers, 
  ShieldAlert, 
  TrendingUp, 
  Building, 
  ExternalLink,
  ChevronDown
} from 'lucide-react';

import EcommerceBlogContent from './EcommerceBlogContent';

export default function BlogPostContent({ post }) {
  const [openFaq, setOpenFaq] = useState(null);

  if (!post) {
    return (
      <div className="min-h-screen bg-white text-slate-900">
        <Navbar />
        <div className="max-w-4xl mx-auto py-40 px-6 text-center">
          <h1 className="text-3xl font-extrabold text-slate-950 mb-4">Article Not Found</h1>
          <p className="text-slate-600 mb-8">The requested article could not be found or has moved.</p>
          <AnimatedButton href="/blog">Back to Blog</AnimatedButton>
        </div>
        <Footer />
      </div>
    );
  }

  if (post.slug === 'how-to-choose-ecommerce-website-development-company') {
    return <EcommerceBlogContent post={post} />;
  }

  const toggleFaq = (idx) => {
    setOpenFaq(openFaq === idx ? null : idx);
  };

  const jsonLdArticle = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    'headline': post.metaTitle || post.title,
    'description': post.metaDescription || post.excerpt,
    'author': {
      '@type': 'Organization',
      'name': 'Emperor Smart Solutions',
      'url': 'https://www.emperorsmartsolutions.com/'
    },
    'publisher': {
      '@type': 'Organization',
      'name': 'Emperor Smart Solutions',
      'url': 'https://www.emperorsmartsolutions.com/'
    },
    'datePublished': '2026-10-23',
    'dateModified': '2026-10-23',
    'mainEntityOfPage': `https://www.emperorsmartsolutions.com/blog/${post.slug}`
  };

  const jsonLdFaq = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    'mainEntity': [
      {
        '@type': 'Question',
        'name': 'How do I choose the best website development company?',
        'acceptedAnswer': {
          '@type': 'Answer',
          'text': 'Start by defining your goals and budget. Then shortlist companies with relevant portfolios, strong reviews and a clear process. Compare itemized proposals, ask about SEO, security, ownership and support, and choose the team that communicates openly and understands your business, not just the one with the lowest price.'
        }
      },
      {
        '@type': 'Question',
        'name': 'What is the difference between a web development company and a web design company?',
        'acceptedAnswer': {
          '@type': 'Answer',
          'text': 'Web design focuses on how a site looks and feels: layout, colors, typography and user experience. Web development focuses on how it works: code, features, databases, integrations and speed. A full-service website development company usually offers both.'
        }
      },
      {
        '@type': 'Question',
        'name': 'How long does it take to build a website?',
        'acceptedAnswer': {
          '@type': 'Answer',
          'text': 'A simple business website can take a few weeks. Custom websites, web applications and large ecommerce stores can take a few months. The timeline depends on the scope, how ready your content is, and how quickly feedback and approvals come back.'
        }
      },
      {
        '@type': 'Question',
        'name': 'What is custom website development, and is it worth it?',
        'acceptedAnswer': {
          '@type': 'Answer',
          'text': 'Custom website development means building your site from scratch to match your brand, features and workflows. It’s worth it if you need unique functionality, stronger performance, room to scale or a distinctive identity. For very simple needs, a well-built template-based site can be enough.'
        }
      },
      {
        '@type': 'Question',
        'name': 'How much does ecommerce website development cost?',
        'acceptedAnswer': {
          '@type': 'Answer',
          'text': 'It depends on the platform, the number of products, the design, payment and shipping integrations, and any custom features. A small store costs far less than a fully customized marketplace. Ask for an itemized quote based on your exact requirements.'
        }
      },
      {
        '@type': 'Question',
        'name': 'Will a new website help me rank on Google?',
        'acceptedAnswer': {
          '@type': 'Answer',
          'text': 'A well-built website gives you a strong SEO foundation through speed, mobile-friendliness, clean code and good structure. Ranking also depends on quality content, backlinks and ongoing optimization, so be careful with anyone who guarantees a top spot.'
        }
      },
      {
        '@type': 'Question',
        'name': 'Who owns the website after it is built?',
        'acceptedAnswer': {
          '@type': 'Answer',
          'text': 'You should. Make sure your contract clearly states that you own the design, code, content and domain, and that you receive full admin access once the final payment is made.'
        }
      }
    ]
  };

  return (
    <div className="min-h-screen bg-[#ffffff] text-slate-900 selection:bg-slate-900 selection:text-white">
      {/* Schema.org Article Injection */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdArticle) }}
      />
      {/* Schema.org FAQPage Injection */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdFaq) }}
      />

      <Navbar />

      {/* Hero Section */}
      <header className="relative pt-32 pb-16 sm:pt-40 sm:pb-24 px-4 sm:px-6 lg:px-8 bg-[#090d14] text-white overflow-hidden">
        {/* Atmospheric Cover Image Background */}
        {(post.featuredImage || post.coverImage) && (
          <div className="absolute inset-0 pointer-events-none overflow-hidden select-none" aria-hidden="true">
            <img
              src={post.featuredImage || post.coverImage}
              alt=""
              className="w-full h-full object-cover object-center filter blur-3xl opacity-25 scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-[#090d14]/75 via-[#090d14]/90 to-[#090d14]" />
          </div>
        )}

        <div className="absolute inset-0 pointer-events-none select-none" aria-hidden="true">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[850px] h-[450px] bg-gradient-to-b from-white/10 via-slate-400/5 to-transparent blur-3xl" />
          <div 
            className="absolute inset-0 opacity-[0.05]" 
            style={{ backgroundImage: `radial-gradient(rgba(255, 255, 255, 0.7) 1px, transparent 1px)`, backgroundSize: '24px 24px' }} 
          />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto">
          {/* Breadcrumb Navigation */}
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs sm:text-sm text-slate-400 mb-6">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-600" />
            <Link href="/blog" className="hover:text-white transition-colors">Blog</Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-600" />
            <span className="text-slate-200 truncate max-w-[200px] sm:max-w-xs">{post.category}</span>
          </nav>

          {/* Category Tag & Metadata */}
          <div className="flex flex-wrap items-center gap-3 mb-6">
            <span className="px-3.5 py-1 rounded-full bg-white/10 border border-white/20 text-[#C8CDD4] text-xs font-bold uppercase tracking-wider">
              {post.category}
            </span>
            <div className="flex items-center gap-1.5 text-xs text-slate-400">
              <Calendar className="w-3.5 h-3.5 text-slate-400" />
              <span>{post.date}</span>
            </div>
            <span className="text-slate-600">•</span>
            <div className="flex items-center gap-1.5 text-xs text-slate-400">
              <Clock className="w-3.5 h-3.5 text-slate-400" />
              <span>{post.readTime}</span>
            </div>
          </div>

          {/* H1 Heading */}
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white leading-[1.15] mb-6">
            {post.title}
          </h1>

          {/* Author Badge */}
          <div className="flex items-center gap-3 pt-6 border-t border-white/10">
            <div className="w-11 h-11 rounded-full bg-gradient-to-br from-[#161a22] via-[#202530] to-[#090A0D] p-2 border border-[#C8CDD4]/30 shadow-md flex items-center justify-center shrink-0">
              <img
                src="/logo/e-logoicon.webp"
                alt="Emperor Smart Solutions"
                className="w-full h-full object-contain filter drop-shadow-[0_1px_3px_rgba(255,255,255,0.4)]"
              />
            </div>
            <div>
              <p className="text-sm font-bold text-white tracking-wide">
                By {post.author}
              </p>
              <p className="text-xs text-slate-400">
                {post.authorRole}
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* Featured Cover Image Section */}
      {(post.featuredImage || post.coverImage) && (
        <section className="relative -mt-8 sm:-mt-12 mb-4 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 z-20">
          <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden border border-white/15 bg-[#0B0E14] shadow-2xl shadow-black/80 aspect-[16/9]">
            <img
              src={post.featuredImage || post.coverImage}
              alt={post.title}
              className="w-full h-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />
            <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-[11px] text-slate-300 font-medium pointer-events-none">
              <span className="px-2.5 py-1 rounded-md bg-black/60 backdrop-blur-md border border-white/10">
                {post.category} • Featured Cover
              </span>
              <span className="hidden sm:inline-block px-2.5 py-1 rounded-md bg-black/60 backdrop-blur-md border border-white/10 text-slate-300">
                Emperor Smart Solutions
              </span>
            </div>
          </div>
        </section>
      )}

      {/* Main Article Body */}
      <main className="py-14 sm:py-18 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          
          {/* Quick Jump / Table of Contents */}
          <div className="mb-14 p-6 sm:p-8 rounded-3xl bg-slate-50 border border-slate-200/90 shadow-xs">
            <div className="flex items-center gap-2 mb-4 text-slate-900 font-bold text-sm tracking-wider uppercase">
              <Layers className="w-4 h-4 text-slate-900" />
              <span>Table of Contents</span>
            </div>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm text-slate-700 font-medium">
              {post.sections && post.slug !== 'how-to-choose-the-best-website-development-company-for-your-business-in-2026' ? (
                post.sections.map((sec, idx) => (
                  <li key={sec.id}>
                    <a href={`#${sec.id}`} className="hover:text-slate-950 hover:underline flex items-center gap-2">
                      <span className="text-slate-400 text-xs">{String(idx + 1).padStart(2, '0')}.</span> {sec.heading}
                    </a>
                  </li>
                ))
              ) : (
                <>
              <li>
                <a href="#why-it-matters" className="hover:text-slate-950 hover:underline flex items-center gap-2">
                  <span className="text-slate-400 text-xs">01.</span> Why Choice of Company Matters
                </a>
              </li>
              <li>
                <a href="#what-they-do" className="hover:text-slate-950 hover:underline flex items-center gap-2">
                  <span className="text-slate-400 text-xs">02.</span> What a Web Agency Actually Does
                </a>
              </li>
              <li>
                <a href="#services-needed" className="hover:text-slate-950 hover:underline flex items-center gap-2">
                  <span className="text-slate-400 text-xs">03.</span> Web Services You Actually Need
                </a>
              </li>
              <li>
                <a href="#10-things-to-check" className="hover:text-slate-950 hover:underline flex items-center gap-2">
                  <span className="text-slate-400 text-xs">04.</span> 10 Things to Check Before Hiring
                </a>
              </li>
              <li>
                <a href="#cost-in-2026" className="hover:text-slate-950 hover:underline flex items-center gap-2">
                  <span className="text-slate-400 text-xs">05.</span> Cost Breakdown in 2026
                </a>
              </li>
              <li>
                <a href="#red-flags" className="hover:text-slate-950 hover:underline flex items-center gap-2">
                  <span className="text-slate-400 text-xs">06.</span> Red Flags to Watch Out For
                </a>
              </li>
              <li>
                <a href="#freelancer-agency-inhouse" className="hover:text-slate-950 hover:underline flex items-center gap-2">
                  <span className="text-slate-400 text-xs">07.</span> Freelancer vs Agency vs In-House
                </a>
              </li>
              <li>
                <a href="#faq" className="hover:text-slate-950 hover:underline flex items-center gap-2">
                  <span className="text-slate-400 text-xs">08.</span> Frequently Asked Questions
                </a>
              </li>
                </>
              )}
            </ul>
          </div>

          {/* Article Introduction & Body */}
          <section className="mb-14 space-y-6 text-base sm:text-lg text-slate-700 leading-relaxed font-normal">
            {Array.isArray(post.intro) ? (
              post.intro.map((p, idx) => (
                <p key={idx} className={idx === 0 ? "text-lg sm:text-xl font-medium text-slate-800 leading-relaxed" : ""}>
                  {p}
                </p>
              ))
            ) : post.excerpt ? (
              <p className="text-lg sm:text-xl font-medium text-slate-800 leading-relaxed">
                {post.excerpt}
              </p>
            ) : null}
          </section>

          {/* Database Content if present */}
          {post.content && !post.sections && (
            <div className="mb-16 text-slate-700 leading-relaxed whitespace-pre-wrap font-normal text-base sm:text-lg space-y-4">
              {post.content}
            </div>
          )}

          {/* Dynamic Sections Renderer (for posts with post.sections, e.g. AI Visibility 2027) */}
          {post.sections && post.slug !== 'how-to-choose-the-best-website-development-company-for-your-business-in-2026' ? (
            <div className="space-y-14">
              {post.sections.map((section) => (
                <section key={section.id} id={section.id} className="scroll-mt-24">
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-950 tracking-tight mb-6 pb-3 border-b border-slate-200">
                    {section.heading}
                  </h2>
                  {section.image && (
                    <div className="mb-8 rounded-2xl overflow-hidden border border-slate-200 shadow-sm">
                      <img
                        src={section.image}
                        alt={section.heading}
                        className="w-full h-auto object-cover"
                      />
                    </div>
                  )}
                  {section.content && (
                    <div className="space-y-4 text-base sm:text-lg text-slate-700 leading-relaxed mb-6">
                      {section.content.map((para, pIdx) => (
                        <p key={pIdx}>{para}</p>
                      ))}
                    </div>
                  )}
                  {section.bulletPoints && (
                    <div className="grid grid-cols-1 gap-3 mb-6">
                      {section.bulletPoints.map((bullet, bIdx) => (
                        <div key={bIdx} className="flex items-start gap-3 p-4 rounded-2xl bg-slate-50 border border-slate-200/80">
                          <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                          <span className="text-sm sm:text-base font-medium text-slate-800">{bullet}</span>
                        </div>
                      ))}
                    </div>
                  )}
                  {section.steps && (
                    <div className="space-y-4 mb-6">
                      {section.steps.map((step, sIdx) => (
                        <div key={sIdx} className="p-5 rounded-2xl bg-slate-50 border border-slate-200/80">
                          <h3 className="text-lg font-bold text-slate-950 mb-2">
                            {step.number}. {step.title}
                          </h3>
                          <p className="text-sm sm:text-base text-slate-700 leading-relaxed">{step.description}</p>
                        </div>
                      ))}
                    </div>
                  )}
                  {section.closingText && (
                    <p className="text-base sm:text-lg text-slate-700 leading-relaxed font-medium mt-4">
                      {section.closingText}
                    </p>
                  )}
                </section>
              ))}
            </div>
          ) : (
            <>

          {/* Section: Why Choice of Website Development Company Matters */}
          <section id="why-it-matters" className="mb-16 scroll-mt-24">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-950 tracking-tight mb-6 pb-3 border-b border-slate-200">
              Why Your Choice of Website Development Company Matters So Much
            </h2>
            <div className="space-y-4 text-base sm:text-lg text-slate-700 leading-relaxed mb-6">
              <p>
                Think of your website as your shop window, your salesperson and your receptionist rolled into one. It works around the clock, and for many customers it's the first (and sometimes the only) impression of your business.
              </p>
              <p>
                People decide quickly. If a page loads slowly, looks dated or is awkward on a phone, most visitors won't stick around to give you a second chance. They'll simply open the next result. A weak website quietly costs you enquiries and sales every single day, and you rarely see it happening.
              </p>
              <p className="font-semibold text-slate-900">
                A strong one does the opposite. It helps you:
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 mb-8">
              {[
                'Earn trust the moment someone lands on the page',
                'Show up on Google because it’s fast, mobile-friendly and well structured',
                'Turn visitors into calls, bookings and orders',
                'Grow with your business, without a full rebuild every couple of years'
              ].map((bullet, idx) => (
                <div key={idx} className="flex items-start gap-3 p-4 rounded-2xl bg-slate-50 border border-slate-200/80">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                  <span className="text-sm sm:text-base font-medium text-slate-800">{bullet}</span>
                </div>
              ))}
            </div>

            <p className="text-base sm:text-lg text-slate-700 leading-relaxed">
              The company you hire decides which of those two stories you get. That's why this choice deserves more than a quick glance at the cheapest quote.
            </p>
          </section>

          {/* Section: What Does a Web Development Company Actually Do? */}
          <section id="what-they-do" className="mb-16 scroll-mt-24">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-950 tracking-tight mb-6 pb-3 border-b border-slate-200">
              What Does a Web Development Company Actually Do?
            </h2>
            <p className="text-base sm:text-lg text-slate-700 leading-relaxed mb-8">
              Plenty of business owners assume a web development company just makes a site look nice. Design is only one slice of the job. A good team is closer to an architect, a builder and a safety inspector working together. Here's what the full journey usually looks like:
            </p>

            <div className="space-y-4 mb-8">
              {[
                {
                  num: '1',
                  title: 'Discovery and strategy',
                  desc: 'They learn about your business, your customers and your competitors before they touch a single design.'
                },
                {
                  num: '2',
                  title: 'UI/UX design',
                  desc: 'They plan layouts and user journeys so visitors find what they need without having to think.'
                },
                {
                  num: '3',
                  title: 'Front-end development',
                  desc: 'They build everything people see and click.'
                },
                {
                  num: '4',
                  title: 'Back-end development',
                  desc: 'They create the behind-the-scenes parts: databases, admin panels, forms and integrations.'
                },
                {
                  num: '5',
                  title: 'Testing',
                  desc: 'They check speed, security, forms, payments and how everything behaves on phones, tablets and different browsers.'
                },
                {
                  num: '6',
                  title: 'Launch',
                  desc: 'They take the site live smoothly, ideally without downtime.'
                },
                {
                  num: '7',
                  title: 'Support',
                  desc: 'They handle updates, backups, security and improvements afterwards.'
                }
              ].map((step) => (
                <div key={step.num} className="flex gap-4 p-5 rounded-2xl bg-white border border-slate-200/90 shadow-2xs hover:border-slate-300 transition-colors">
                  <div className="w-9 h-9 rounded-xl bg-slate-900 text-white font-mono font-bold text-sm flex items-center justify-center shrink-0">
                    {step.num}
                  </div>
                  <div>
                    <h3 className="text-base sm:text-lg font-bold text-slate-950 mb-1">
                      {step.title}
                    </h3>
                    <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                      {step.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="p-4 rounded-xl bg-amber-50 border border-amber-200/80 text-amber-900 text-sm sm:text-base flex items-center gap-3">
              <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0" />
              <span>If a company only talks about design and goes quiet on strategy, speed and support, that’s your first warning sign.</span>
            </div>
          </section>

          {/* Section: Which Website Development Services Do You Actually Need? */}
          <section id="services-needed" className="mb-16 scroll-mt-24">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-950 tracking-tight mb-6 pb-3 border-b border-slate-200">
              Which Website Development Services Do You Actually Need?
            </h2>
            <p className="text-base sm:text-lg text-slate-700 leading-relaxed mb-8">
              Before you compare companies, get clear on what you're really buying. Here are the most common web development services, and when each one makes sense.
            </p>

            <div className="space-y-6 mb-8">
              <div className="p-6 sm:p-7 rounded-3xl bg-slate-50 border border-slate-200/90">
                <h3 className="text-xl font-bold text-slate-950 mb-2">
                  Custom Website Development
                </h3>
                <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                  Custom website development means your site is planned and built around your business from scratch, instead of being squeezed into a ready-made template. It's the right call when you want a unique brand look, special features, complex workflows or integrations with other software. It costs more upfront, but you get more flexibility, better performance and no theme holding you back.
                </p>
              </div>

              <div className="p-6 sm:p-7 rounded-3xl bg-slate-50 border border-slate-200/90">
                <h3 className="text-xl font-bold text-slate-950 mb-2">
                  CMS Websites (WordPress, Shopify and More)
                </h3>
                <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                  If you want to update text, images and blog posts yourself without calling a developer, a content management system is a smart choice. WordPress works well for company sites, service businesses and blogs. Shopify and WooCommerce are popular for online stores. A good company recommends a platform based on your goals, not simply the one they find easiest.
                </p>
              </div>

              <div className="p-6 sm:p-7 rounded-3xl bg-slate-50 border border-slate-200/90">
                <h3 className="text-xl font-bold text-slate-950 mb-2">
                  Ecommerce Website Development
                </h3>
                <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                  Ecommerce website development is much more than putting products on a page. A proper store needs easy browsing, secure payments, inventory and order management, shipping and tax rules, and a checkout that works smoothly on a phone. Every unnecessary step at checkout loses customers, so experience really matters here.
                </p>
              </div>

              <div className="p-6 sm:p-7 rounded-3xl bg-slate-50 border border-slate-200/90">
                <h3 className="text-xl font-bold text-slate-950 mb-2">
                  Web Application Development
                </h3>
                <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                  Need a customer portal, a booking system, a dashboard or a marketplace? That's a web application, not a standard website. It calls for stronger back-end skills, careful security planning and an architecture that can scale.
                </p>
              </div>

              <div className="p-6 sm:p-7 rounded-3xl bg-slate-50 border border-slate-200/90">
                <h3 className="text-xl font-bold text-slate-950 mb-2">
                  Website Redesign and Migration
                </h3>
                <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                  If your site feels slow, outdated or painful to manage, a redesign refreshes the look and structure, while migration moves you to a better platform. A skilled team protects your existing Google rankings during the move. Many don't, so ask about it directly.
                </p>
              </div>

              <div className="p-6 sm:p-7 rounded-3xl bg-slate-50 border border-slate-200/90">
                <h3 className="text-xl font-bold text-slate-950 mb-2">
                  Website Maintenance, Hosting and Support
                </h3>
                <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                  A website is never really finished. Software needs updating, backups need running and security needs watching. Ongoing support also means there's a real person to call when something breaks at the worst possible moment.
                </p>
              </div>
            </div>

            <p className="text-base sm:text-lg text-slate-700 leading-relaxed italic">
              Not sure which one fits? Describe your goal in plain words and ask the company what they'd recommend and why. A good partner will happily explain their thinking.
            </p>
          </section>

          {/* Section: 10 Things to Check Before You Hire a Website Development Company */}
          <section id="10-things-to-check" className="mb-16 scroll-mt-24">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-950 tracking-tight mb-6 pb-3 border-b border-slate-200">
              10 Things to Check Before You Hire a Website Development Company
            </h2>
            <p className="text-base sm:text-lg text-slate-700 leading-relaxed mb-8">
              Here's the checklist we'd use ourselves if we were the ones doing the hiring.
            </p>

            <div className="space-y-6 mb-12">
              {[
                {
                  num: '1',
                  title: 'Look at Their Portfolio, Then Look Closer',
                  text: 'A portfolio shows what a company can really deliver. Look for projects close to your industry and size, but don’t stop at how pretty they are. Open the live sites on your phone. Do they load quickly? Are they easy to use? Even better, ask what results the project achieved, such as more enquiries, higher sales or better rankings.'
                },
                {
                  num: '2',
                  title: 'Read Reviews and Talk to Past Clients',
                  text: 'Check Google reviews, Clutch, LinkedIn and the testimonials on their site. Look for patterns. Are clients praising communication and deadlines, or complaining about delays and surprise bills? If you can, ask for a reference and have a short call with a previous client. Honest companies are happy to arrange this.'
                },
                {
                  num: '3',
                  title: 'Check Their Technical Skills (in Plain English)',
                  text: 'A reliable web development company should be able to explain why they recommend a particular technology without hiding behind jargon. Ask which tools they use, how they handle performance and security, and how the site will cope as your business grows. If you can’t follow the answer, that’s their problem to fix, not yours.'
                },
                {
                  num: '4',
                  title: 'Make Sure SEO Is Built In From Day One',
                  text: 'Too many businesses pay for a beautiful website and then discover nobody can find it. Your development partner should build SEO into the foundation: clean code, fast loading, mobile-first design, a proper heading structure, search-friendly URLs, schema markup, optimized images and a sitemap. Fixing these later costs far more than doing them right the first time.'
                },
                {
                  num: '5',
                  title: 'Insist on Mobile-First and Fast Performance',
                  text: 'Most visitors will arrive on a phone, and Google judges your site mainly by its mobile version. Speed also has a direct effect on enquiries and sales. Ask how the company tests speed and what they do to keep pages light.'
                },
                {
                  num: '6',
                  title: 'Ask How They Handle Security',
                  text: 'A hacked website damages customer trust and search visibility almost overnight. Confirm the company includes SSL, secure coding practices, regular backups and protection against common attacks. For online stores, ask how payments and customer data are handled.'
                },
                {
                  num: '7',
                  title: 'Notice How They Communicate',
                  text: 'Pay attention during the sales stage. If replies are slow and answers are vague now, don’t expect that to magically improve later. A good company explains each stage, shares realistic timelines, names a point of contact and keeps you updated without being chased.'
                },
                {
                  num: '8',
                  title: 'Get Transparent Pricing',
                  text: 'Ask for an itemized quote that spells out what’s included: design, development, content, integrations, testing, training and support. Then ask what counts as an extra. Hidden costs are one of the most common complaints business owners have.'
                },
                {
                  num: '9',
                  title: 'Confirm You’ll Own Everything',
                  text: 'You should own your website, code, design files, domain and content. Check that the contract says so, and that you’ll receive admin access when the project ends. Being locked out of your own website is more common than you’d think.'
                },
                {
                  num: '10',
                  title: 'Ask What Happens After Launch',
                  text: 'Is bug fixing covered, and for how long? How quickly do they respond? What do maintenance plans cost? A company that disappears the day after launch is a risk to your business.'
                }
              ].map((item) => (
                <div key={item.num} className="p-6 sm:p-7 rounded-3xl bg-white border border-slate-200/90 shadow-2xs hover:shadow-md transition-shadow">
                  <div className="flex items-baseline gap-3 mb-2">
                    <span className="text-slate-900 font-mono font-bold text-lg">{item.num}.</span>
                    <h3 className="text-lg sm:text-xl font-bold text-slate-950">
                      {item.title}
                    </h3>
                  </div>
                  <p className="text-sm sm:text-base text-slate-700 leading-relaxed pl-7">
                    {item.text}
                  </p>
                </div>
              ))}
            </div>

            {/* Subsection: How Much Does Website Development Cost in 2026? */}
            <div id="cost-in-2026" className="mb-12 p-7 sm:p-9 rounded-3xl bg-slate-900 text-white scroll-mt-24">
              <h3 className="text-xl sm:text-2xl font-black text-white mb-4">
                How Much Does Website Development Cost in 2026?
              </h3>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-6 font-normal">
                Honest answer: it depends. Anyone who quotes a firm price without asking you a single question is guessing. The cost mostly comes down to these things:
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
                {[
                  { title: 'Type of website', desc: 'A simple business site costs far less than a custom web application.' },
                  { title: 'Design complexity', desc: 'Custom UI/UX takes more time than a template-based layout.' },
                  { title: 'Pages and features', desc: 'Booking, user accounts, multiple languages and integrations all add effort.' },
                  { title: 'Ecommerce needs', desc: 'Number of products, payment gateways, inventory sync and shipping rules.' },
                  { title: 'Content', desc: 'Copywriting, photography and graphics, if you need them.' },
                  { title: 'Timeline', desc: 'Rushed projects usually cost more.' },
                  { title: 'Ongoing support', desc: 'Hosting, maintenance and updates.' }
                ].map((factor, idx) => (
                  <div key={idx} className="p-3.5 rounded-xl bg-white/5 border border-white/10 text-xs sm:text-sm">
                    <span className="font-bold text-white block mb-0.5">• {factor.title}</span>
                    <span className="text-slate-300">{factor.desc}</span>
                  </div>
                ))}
              </div>

              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                Try not to chase the lowest price. Compare value instead. A very cheap site that is slow, insecure or impossible to update tends to cost more in the long run, because you end up paying twice. Ask at least three companies for a written, itemized quote so you can compare like with like.
              </p>
            </div>

            {/* Subsection: Red Flags That Should Make You Think Twice */}
            <div id="red-flags" className="p-7 sm:p-9 rounded-3xl bg-rose-50/70 border border-rose-200 scroll-mt-24">
              <div className="flex items-center gap-2.5 mb-3 text-rose-800">
                <ShieldAlert className="w-6 h-6 text-rose-600" />
                <h3 className="text-xl sm:text-2xl font-black text-rose-950">
                  Red Flags That Should Make You Think Twice
                </h3>
              </div>
              <p className="text-sm sm:text-base text-rose-900/90 mb-6">
                None of these automatically means a company is bad, but each one deserves a closer look.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {[
                  { title: 'Guaranteed number one rankings', text: 'Nobody can promise a specific Google position. If they do, walk away.' },
                  { title: 'Prices far below everyone else', text: 'Something has to give, and it’s usually quality, support or surprise extras later.' },
                  { title: 'No portfolio or case studies', text: 'If they can’t show past work, ask why.' },
                  { title: 'A vague proposal', text: 'Unclear scope, timelines or deliverables lead to arguments down the road.' },
                  { title: 'Pressure to sign quickly', text: 'A professional company gives you time to decide.' },
                  { title: 'No questions about your business', text: 'If they jump straight to design, they’re building for themselves, not for you.' },
                  { title: 'Refusing to hand over files or access', text: 'You should always own what you paid for.' },
                  { title: 'Ignoring SEO, speed and security', text: 'These are basics, not optional extras.' }
                ].map((flag, idx) => (
                  <div key={idx} className="p-3.5 rounded-xl bg-white border border-rose-200/80 text-xs sm:text-sm">
                    <span className="font-bold text-rose-950 block mb-1">⚠️ {flag.title}</span>
                    <span className="text-slate-700 leading-normal">{flag.text}</span>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Section: Freelancer, Agency or In-House Team: Which Is Right for You? */}
          <section id="freelancer-agency-inhouse" className="mb-16 scroll-mt-24">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-950 tracking-tight mb-6 pb-3 border-b border-slate-200">
              Freelancer, Agency or In-House Team: Which Is Right for You?
            </h2>
            <p className="text-base sm:text-lg text-slate-700 leading-relaxed mb-8">
              There's no single right answer, but there is usually a best fit for your situation.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
              <div className="p-6 rounded-3xl bg-slate-50 border border-slate-200/90 flex flex-col justify-between">
                <div>
                  <h3 className="text-lg font-bold text-slate-950 mb-2">Hiring a Freelancer</h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    Freelancers can be affordable and flexible for small projects. The catch is that you're relying on one person for design, development and support. If they get busy or unavailable, your project waits.
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-slate-200 text-xs font-semibold text-slate-500">
                  Best for: Solo MVPs &amp; minor fixes
                </div>
              </div>

              <div className="p-6 rounded-3xl bg-slate-50 border border-slate-200/90 flex flex-col justify-between">
                <div>
                  <h3 className="text-lg font-bold text-slate-950 mb-2">Building an In-House Team</h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    An in-house team gives you full control, but hiring, training and keeping good developers is expensive. It usually only makes sense for larger businesses with constant, ongoing work.
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-slate-200 text-xs font-semibold text-slate-500">
                  Best for: Enterprises with massive scale
                </div>
              </div>

              <div className="p-6 rounded-3xl bg-[#090A0D] text-white border border-white/20 flex flex-col justify-between shadow-lg">
                <div>
                  <div className="inline-block px-2.5 py-0.5 rounded-md bg-white text-[#090A0D] font-bold text-[10px] tracking-wider uppercase mb-2">
                    Recommended
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2">Working With a Website Development Company</h3>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    A professional website development company gives you a whole team of designers, developers, testers and strategists, plus defined processes and long-term support. For most growing businesses, that's the most balanced and reliable choice.
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-white/10 text-xs font-bold text-[#C8CDD4]">
                  Best for: Fast growth &amp; end-to-end reliability
                </div>
              </div>
            </div>

            {/* Subsection: Ecommerce Partner Questions */}
            <div className="mb-12 p-7 sm:p-8 rounded-3xl bg-white border border-slate-200/90 shadow-2xs">
              <h3 className="text-xl font-bold text-slate-950 mb-3">
                What to Look For in an Ecommerce Website Development Partner
              </h3>
              <p className="text-sm sm:text-base text-slate-700 leading-relaxed mb-6">
                If you plan to sell online, the stakes are higher, because every slow page or confusing checkout costs you real money. On top of everything above, ask these questions:
              </p>

              <ul className="space-y-3 mb-6">
                {[
                  'Have you built stores in my industry, and do you support the payment gateways my customers prefer?',
                  'How will you make checkout fast and easy on a phone?',
                  'Can the store connect to my inventory, accounting, shipping and CRM tools?',
                  'How will you handle product SEO, category pages and speed as my catalog grows?',
                  'Will the store hold up during sales and busy seasons?'
                ].map((q, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-sm sm:text-base text-slate-800">
                    <span className="w-5 h-5 rounded-full bg-slate-900 text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                      ?
                    </span>
                    <span>{q}</span>
                  </li>
                ))}
              </ul>

              <p className="text-xs sm:text-sm font-semibold text-slate-600 italic">
                A strong ecommerce website development partner thinks about conversions and customer experience, not just a good-looking storefront.
              </p>
            </div>

            {/* Subsection: Website Development Trends Worth Knowing in 2026 */}
            <div className="mb-12 p-7 sm:p-8 rounded-3xl bg-slate-50 border border-slate-200/90">
              <div className="flex items-center gap-2 mb-3 text-slate-900">
                <TrendingUp className="w-5 h-5" />
                <h3 className="text-xl font-bold text-slate-950">
                  Website Development Trends Worth Knowing in 2026
                </h3>
              </div>
              <p className="text-sm sm:text-base text-slate-700 leading-relaxed mb-6">
                You don't need to chase every trend. You do need a partner who can tell you which ones are worth it for your business, and which are just noise.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  { title: 'Mobile-first, performance-first design', text: 'Speed and usability matter to both visitors and search rankings.' },
                  { title: 'AI-assisted features', text: 'Smarter search, chatbots and personalization can help, as long as they solve a real problem for your users.' },
                  { title: 'Accessibility', text: 'Making your site usable for people with different abilities is the right thing to do, and it’s good for business too.' },
                  { title: 'Privacy and security', text: 'Customers care more than ever about how their data is handled.' },
                  { title: 'Scalable architecture', text: 'Your site should be able to grow without a full rebuild.' },
                  { title: 'Clear structure and helpful content', text: 'Well-organised pages are easier for search engines and AI-driven search tools to understand.' }
                ].map((trend, idx) => (
                  <div key={idx} className="p-4 rounded-2xl bg-white border border-slate-200/80">
                    <span className="font-bold text-slate-950 text-sm block mb-1">• {trend.title}</span>
                    <span className="text-xs sm:text-sm text-slate-600 leading-relaxed">{trend.text}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Subsection: A Simple 8-Step Plan to Choose the Right Company */}
            <div className="mb-12 p-7 sm:p-9 rounded-3xl bg-white border border-slate-200/90 shadow-2xs">
              <h3 className="text-xl sm:text-2xl font-black text-slate-950 mb-6">
                A Simple 8-Step Plan to Choose the Right Company
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  { step: '1', title: 'Define your goals', desc: 'Decide what the website must achieve: leads, sales, bookings, credibility, or all of the above.' },
                  { step: '2', title: 'Set a realistic budget and timeline', desc: 'Even a rough range helps companies recommend the right solution.' },
                  { step: '3', title: 'Shortlist three to five companies', desc: 'Use referrals, search results, reviews and portfolios.' },
                  { step: '4', title: 'Review their work and reputation', desc: 'Visit live sites and read what real clients say.' },
                  { step: '5', title: 'Hold discovery calls', desc: 'Notice how well they listen, not just how well they pitch.' },
                  { step: '6', title: 'Compare itemized proposals', desc: 'Look at scope, process, support and value, not just the total.' },
                  { step: '7', title: 'Read the contract', desc: 'Confirm ownership, payment milestones, deadlines and support terms.' },
                  { step: '8', title: 'Start with a clear plan', desc: 'A good kickoff sets expectations, responsibilities and how you’ll communicate.' }
                ].map((item) => (
                  <div key={item.step} className="p-4 rounded-2xl bg-slate-50 border border-slate-200/70">
                    <div className="flex items-center gap-2.5 mb-1.5">
                      <span className="w-6 h-6 rounded-md bg-slate-900 text-white font-mono font-bold text-xs flex items-center justify-center shrink-0">
                        {item.step}
                      </span>
                      <h4 className="font-bold text-slate-900 text-sm sm:text-base">
                        {item.title}
                      </h4>
                    </div>
                    <p className="text-xs sm:text-sm text-slate-600 pl-8 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Subsection: Why Businesses Choose Emperor Smart Solutions */}
            <div className="p-8 sm:p-10 rounded-3xl bg-gradient-to-br from-[#090A0D] via-[#111318] to-black text-white border border-white/15 relative overflow-hidden">
              <div className="relative z-10">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-xs font-bold text-[#C8CDD4] uppercase tracking-wider mb-4">
                  <Sparkles className="w-3.5 h-3.5 text-[#C8CDD4]" />
                  <span>Trusted Digital Partner</span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-white mb-4">
                  Why Businesses Choose Emperor Smart Solutions
                </h3>
                <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-4">
                  At Emperor Smart Solutions, we believe a website should do more than look good. It should work hard for your business. We combine strategy, thoughtful design and clean development so your site is fast, secure, easy to find on Google and built around your goals.
                </p>
                <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-6">
                  Whether you need custom website development, a modern business website, a high-converting online store or ongoing support, we start by understanding your business and your customers. Then we build something that fits, rather than forcing you into a one-size-fits-all package. You'll get clear communication, transparent pricing and results you can measure.
                </p>
                
                <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
                  <p className="text-xs sm:text-sm text-slate-300">
                    Ready to talk about your project?{' '}
                    <a 
                      href="https://www.emperorsmartsolutions.com/" 
                      className="text-white font-bold underline hover:text-[#C8CDD4] transition-colors inline-flex items-center gap-1"
                    >
                      Emperor Smart Solutions <ExternalLink className="w-3.5 h-3.5 inline" />
                    </a>{' '}
                    for a free consultation, and let's build a website that brings in the right customers and grows with you.
                  </p>
                  <AnimatedButton href="/contact" size="sm">
                    Schedule Free Consultation
                  </AnimatedButton>
                </div>
              </div>
            </div>
          </section>

          {/* Section: Frequently Asked Questions About Website Development */}
          <section id="faq" className="mb-16 scroll-mt-24">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-950 tracking-tight mb-6 pb-3 border-b border-slate-200">
              Frequently Asked Questions About Website Development
            </h2>

            <div className="space-y-4">
              {[
                {
                  q: 'How do I choose the best website development company?',
                  a: 'Start by defining your goals and budget. Then shortlist companies with relevant portfolios, strong reviews and a clear process. Compare itemized proposals, ask about SEO, security, ownership and support, and choose the team that communicates openly and understands your business, not just the one with the lowest price.'
                },
                {
                  q: 'What is the difference between a web development company and a web design company?',
                  a: (
                    <>
                      Web design focuses on how a site looks and feels: layout, colors, typography and user experience.{' '}
                      <Link href="/services/web-development" className="text-slate-900 font-semibold underline hover:text-slate-600">
                        Web development
                      </Link>{' '}
                      focuses on how it works: code, features, databases, integrations and speed. A full-service website development company usually offers both.
                    </>
                  )
                },
                {
                  q: 'How long does it take to build a website?',
                  a: 'A simple business website can take a few weeks. Custom websites, web applications and large ecommerce stores can take a few months. The timeline depends on the scope, how ready your content is, and how quickly feedback and approvals come back.'
                },
                {
                  q: 'What is custom website development, and is it worth it?',
                  a: (
                    <>
                      <Link href="/services/crm-development" className="text-slate-900 font-semibold underline hover:text-slate-600">
                        Custom website development
                      </Link>{' '}
                      means building your site from scratch to match your brand, features and workflows. It’s worth it if you need unique functionality, stronger performance, room to scale or a distinctive identity. For very simple needs, a well-built template-based site can be enough.
                    </>
                  )
                },
                {
                  q: 'How much does ecommerce website development cost?',
                  a: 'It depends on the platform, the number of products, the design, payment and shipping integrations, and any custom features. A small store costs far less than a fully customized marketplace. Ask for an itemized quote based on your exact requirements.'
                },
                {
                  q: 'Will a new website help me rank on Google?',
                  a: 'A well-built website gives you a strong SEO foundation through speed, mobile-friendliness, clean code and good structure. Ranking also depends on quality content, backlinks and ongoing optimization, so be careful with anyone who guarantees a top spot.'
                },
                {
                  q: 'Who owns the website after it is built?',
                  a: 'You should. Make sure your contract clearly states that you own the design, code, content and domain, and that you receive full admin access once the final payment is made.'
                }
              ].map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div 
                    key={idx} 
                    className="rounded-2xl border border-slate-200/90 bg-white overflow-hidden transition-all duration-200"
                  >
                    <button
                      type="button"
                      onClick={() => toggleFaq(idx)}
                      className="w-full text-left p-5 sm:p-6 flex items-center justify-between gap-4 cursor-pointer hover:bg-slate-50 transition-colors"
                      aria-expanded={isOpen}
                    >
                      <h3 className="text-base sm:text-lg font-bold text-slate-950 pr-2">
                        {faq.q}
                      </h3>
                      <ChevronDown className={`w-5 h-5 text-slate-500 shrink-0 transition-transform duration-200 ${isOpen ? 'rotate-180 text-slate-900' : ''}`} />
                    </button>
                    {isOpen && (
                      <div className="px-5 pb-6 sm:px-6 pt-1 text-sm sm:text-base text-slate-700 leading-relaxed border-t border-slate-100 bg-slate-50/50">
                        {faq.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>

          {/* Section: Conclusion */}
          <section id="conclusion" className="mb-20 p-8 sm:p-10 rounded-3xl bg-slate-50 border border-slate-200/90 scroll-mt-24">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-950 tracking-tight mb-4">
              Conclusion:
            </h2>
            <div className="space-y-4 text-base sm:text-lg text-slate-700 leading-relaxed mb-6">
              <p>
                Choosing the best website development company in 2026 comes down to fit, trust and long-term value. Look past the price tag and the flashy designs. Focus on experience, honest communication, SEO-ready development, solid security and reliable support.
              </p>
              <p>
                Take your time, ask the right questions and pick a partner who treats your goals like their own. The right team won’t just build you a website. They’ll help you build a stronger, more visible and more profitable business online.
              </p>
              <p className="font-semibold text-slate-950">
                Looking for trusted{' '}
                <Link href="/services/web-development" className="text-slate-900 font-bold underline hover:text-slate-600">
                  website development services
                </Link>
                ? Get in touch with Emperor Smart Solutions today and let’s turn your ideas into a website that works for you.
              </p>
            </div>
            <div>
              <AnimatedButton href="/contact">
                Contact Emperor Smart Solutions
              </AnimatedButton>
            </div>
          </section>
            </>
          )}

        </div>
      </main>

      <ContactSection />
      <Footer />
    </div>
  );
}
