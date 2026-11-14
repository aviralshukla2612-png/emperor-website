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
  Sparkles, 
  CheckCircle2, 
  AlertTriangle, 
  ArrowRight, 
  ChevronRight, 
  ChevronDown, 
  Layers, 
  ExternalLink,
  ShoppingBag,
  ShieldCheck,
  Zap,
  Globe,
  Check,
  Search,
  Building2,
  Server,
  Smartphone,
  HelpCircle,
  TrendingUp
} from 'lucide-react';

export default function EcommerceBlogContent({ post }) {
  const [openFaq, setOpenFaq] = useState(null);

  const toggleFaq = (idx) => {
    setOpenFaq(openFaq === idx ? null : idx);
  };

  const title = post?.title || "How to Choose an eCommerce Website Development Company for Your Online Store";
  const slug = post?.slug || "how-to-choose-ecommerce-website-development-company";
  const featuredImage = post?.featuredImage || "/images/how-to-choose-ecommerce-website-development-company.jpeg";
  const category = post?.category || "Ecommerce Development";
  const date = post?.date || "October 28, 2026";
  const readTime = post?.readTime || "9 min read";
  const author = post?.author || "Emperor Smart Solutions";
  const authorRole = post?.authorRole || "Enterprise Web & AI Consultancy";
  const metaDescription = post?.metaDescription || "Learn how to choose an ecommerce website development company by comparing platforms, pricing, services, SEO expertise, security, and long-term support.";

  const jsonLdArticle = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    'headline': post?.metaTitle || title,
    'description': metaDescription,
    'author': {
      '@type': 'Organization',
      'name': 'Emperor Smart Solutions',
      'url': 'https://emperorsmartsolutions.com/'
    },
    'publisher': {
      '@type': 'Organization',
      'name': 'Emperor Smart Solutions',
      'url': 'https://emperorsmartsolutions.com/'
    },
    'datePublished': '2026-10-28',
    'dateModified': '2026-10-28',
    'mainEntityOfPage': `https://emperorsmartsolutions.com/blog/${slug}`,
    'image': `https://emperorsmartsolutions.com${featuredImage}`
  };

  const faqs = [
    {
      q: "1. How do I choose the right ecommerce website development company?",
      a: "Review the company's portfolio, platform expertise, technical SEO knowledge, communication process, pricing, and post-launch support. Request a detailed proposal and verify that the company understands your business requirements."
    },
    {
      q: "2. What services does an ecommerce website development company provide?",
      a: "Services may include ecommerce planning, UI/UX design, frontend and backend development, payment integration, shipping configuration, product migration, technical SEO, testing, launch support, and maintenance."
    },
    {
      q: "3. How much does ecommerce website development cost?",
      a: "The cost depends on your chosen platform, product catalog, design requirements, integrations, custom features, and support needs. Request a quotation based on a clearly defined scope."
    },
    {
      q: "4. Which platform is best for an online store?",
      a: "Shopify, WooCommerce, Adobe Commerce, and custom development are potential options. The right choice depends on your budget, technical requirements, desired flexibility, and plans for future growth."
    },
    {
      q: "5. Why consider an ecommerce website development company in Ahmedabad?",
      a: "An Ahmedabad-based provider may offer convenient meetings, local collaboration, and familiarity with the regional business environment. You should still compare its experience, technical capabilities, pricing, and support with other providers."
    },
    {
      q: "6. Can an ecommerce website development company in India build an international online store?",
      a: "Yes. Depending on its capabilities, a company in India can build stores with multiple currencies, localized content, international shipping integrations, and region-specific payment options. Applicable tax, privacy, and consumer protection requirements should also be considered."
    },
    {
      q: "7. Does ecommerce website development include SEO?",
      a: "Not always. Some packages include technical SEO foundations, while others offer SEO separately. Confirm whether the scope includes metadata, crawlability, indexing considerations, structured data, redirects, and analytics configuration."
    },
    {
      q: "8. How long does it take to build an ecommerce website?",
      a: "A straightforward store may take a few weeks, while a complex custom platform can take several months. The actual timeline depends on functionality, integrations, product data, design approvals, and testing."
    },
    {
      q: "9. What should I check before launching an online store?",
      a: "Test product pages, search, filters, cart functionality, checkout, payment processing, notifications, mobile layouts, redirects, analytics, and essential SEO settings. Verify security, backups, account ownership, and maintenance arrangements."
    },
    {
      q: "10. How can I identify the best ecommerce website development company for my business?",
      a: "Compare companies against your requirements, review relevant projects, request transparent proposals, clarify ownership terms, and assess their ability to support your store after launch. Choose based on demonstrated suitability rather than price or promotional claims alone."
    }
  ];

  const jsonLdFaq = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    'mainEntity': faqs.map(item => ({
      '@type': 'Question',
      'name': item.q,
      'acceptedAnswer': {
        '@type': 'Answer',
        'text': item.a
      }
    }))
  };

  const tocItems = [
    { id: 'understand-requirements', label: '1. Understand Business Requirements' },
    { id: 'review-portfolio', label: '2. Review Portfolio & Experience' },
    { id: 'choose-platform', label: '3. Choose the Right Platform' },
    { id: 'evaluate-design-ux', label: '4. Evaluate Design, Nav & UX' },
    { id: 'speed-mobile-seo', label: '5. Website Speed, Mobile & Technical SEO' },
    { id: 'compare-services', label: '6. Compare Services Included' },
    { id: 'pricing-timelines', label: '7. Compare Pricing & Timelines' },
    { id: 'assess-communication', label: '8. Assess Project Management' },
    { id: 'security-payments', label: '9. Security, Payments & Maintenance' },
    { id: 'scalability-support', label: '10. Scalability & Long-Term Support' },
    { id: 'company-india-ahmedabad', label: '11. Company in India or Ahmedabad' },
    { id: 'questions-to-ask', label: '12. Questions to Ask Before Hiring' },
    { id: 'conclusion', label: 'Conclusion' },
    { id: 'faq', label: 'Frequently Asked Questions' }
  ];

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
            <span className="text-slate-200 truncate max-w-[200px] sm:max-w-xs">{category}</span>
          </nav>

          {/* Category Tag & Metadata */}
          <div className="flex flex-wrap items-center gap-3 mb-6">
            <span className="px-3.5 py-1 rounded-full bg-white/10 border border-white/20 text-[#C8CDD4] text-xs font-bold uppercase tracking-wider flex items-center gap-1.5">
              <ShoppingBag className="w-3.5 h-3.5 text-[#C8CDD4]" />
              {category}
            </span>
            <div className="flex items-center gap-1.5 text-xs text-slate-400">
              <Calendar className="w-3.5 h-3.5 text-slate-400" />
              <span>{date}</span>
            </div>
            <span className="text-slate-600">•</span>
            <div className="flex items-center gap-1.5 text-xs text-slate-400">
              <Clock className="w-3.5 h-3.5 text-slate-400" />
              <span>{readTime}</span>
            </div>
          </div>

          {/* H1 Heading */}
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white leading-[1.15] mb-6">
            {title}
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
                By {author}
              </p>
              <p className="text-xs text-slate-400">
                {authorRole}
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Article Body */}
      <main className="py-14 sm:py-18 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          
          {/* Quick Jump / Table of Contents */}
          <nav aria-label="Table of contents" className="mb-14 p-6 sm:p-8 rounded-3xl bg-slate-50 border border-slate-200/90 shadow-xs">
            <div className="flex items-center gap-2 mb-4 text-slate-900 font-bold text-sm tracking-wider uppercase">
              <Layers className="w-4 h-4 text-slate-900" />
              <span>Table of Contents</span>
            </div>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm text-slate-700 font-medium">
              {tocItems.map((item, idx) => (
                <li key={item.id}>
                  <a href={`#${item.id}`} className="hover:text-slate-950 hover:underline flex items-center gap-2">
                    <span className="text-slate-400 text-xs">{String(idx + 1).padStart(2, '0')}.</span>
                    <span className="truncate">{item.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Article Introduction */}
          <section className="mb-14 space-y-6 text-base sm:text-lg text-slate-700 leading-relaxed font-normal">
            <p className="text-lg sm:text-xl font-medium text-slate-800 leading-relaxed">
              Starting an online store is an important step for any business that wants to reach more customers, showcase its products, and grow beyond traditional sales channels. But building a successful ecommerce website involves much more than choosing a design and uploading product images. Your website needs to make shopping convenient, protect customer information, support secure payments, and provide a reliable experience across different devices.
            </p>
            <p>
              This is where choosing the right ecommerce website development company becomes important.
            </p>
            <p>
              The right development partner can help you build an online store that reflects your brand, meets your customers' expectations, and supports your long-term business goals. On the other hand, choosing a company without evaluating its experience, technical capabilities, and support services can lead to unexpected expenses and avoidable website problems.
            </p>
            <p>
              With so many agencies offering ecommerce website development services, how do you decide which one is right for your business?
            </p>
            <p className="p-4 rounded-2xl bg-slate-100/80 border border-slate-200 text-slate-800 font-medium">
              In this guide, we will explain the important factors to consider, the questions to ask before hiring a developer, and the features your online store needs to deliver a smooth shopping experience.
            </p>
          </section>

          {/* H2 Section 1: Understand Your Business Requirements Before Hiring */}
          <section id="understand-requirements" className="mb-16 scroll-mt-24">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-950 tracking-tight mb-6 pb-3 border-b border-slate-200">
              1. Understand Your Business Requirements Before Hiring
            </h2>
            <div className="space-y-4 text-base sm:text-lg text-slate-700 leading-relaxed mb-6">
              <p>
                Before approaching a development company, take some time to define what you want your online store to achieve.
              </p>
              <p>
                Every business has different requirements. A small clothing brand may need product variations, size guides, and customer reviews. A business selling industrial equipment may require detailed specifications, bulk ordering, quotation requests, and connections with inventory software.
              </p>
              <p className="font-semibold text-slate-900">
                Understanding your requirements helps you compare proposals and avoid paying for features you do not need.
              </p>
            </div>

            <div className="mb-8 p-6 sm:p-7 rounded-3xl bg-slate-50 border border-slate-200/90">
              <h3 className="text-base sm:text-lg font-bold text-slate-950 mb-4 flex items-center gap-2">
                <HelpCircle className="w-5 h-5 text-slate-800" />
                Start by considering the following questions:
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[
                  "What products or services will you sell online?",
                  "How many products and categories will your store contain?",
                  "Will you sell locally, nationally, or internationally?",
                  "Which payment methods should customers be able to use?",
                  "Do you need inventory, shipping, accounting, or CRM integrations?",
                  "Will customers need accounts, wishlists, subscriptions, or discount codes?",
                  "Do you require multiple languages or currencies?",
                  "Who will manage products, orders, and website content after launch?"
                ].map((q, idx) => (
                  <div key={idx} className="flex items-start gap-2.5 p-3.5 rounded-xl bg-white border border-slate-200/80 text-xs sm:text-sm text-slate-800">
                    <span className="w-5 h-5 rounded-full bg-slate-900 text-white text-[11px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                      {idx + 1}
                    </span>
                    <span className="font-medium">{q}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-4 text-base sm:text-lg text-slate-700 leading-relaxed">
              <p>
                You should also consider your future plans. For example, if you currently sell 50 products but expect to expand to 500, your website should be able to accommodate that growth without requiring an unnecessary rebuild.
              </p>
              <p>
                A reliable development partner will discuss these requirements before recommending a platform, estimating the budget, or setting a delivery date.
              </p>
              <div className="p-4 rounded-2xl bg-blue-50/70 border border-blue-200/80 text-blue-950 text-sm sm:text-base">
                If you are still deciding which features your business needs, explore our{' '}
                <Link href="/services/ecommerce" className="font-bold underline hover:text-blue-700">
                  ecommerce website development services
                </Link>{' '}
                to understand the available options.
              </div>
            </div>
          </section>

          {/* H2 Section 2: Review the Company's Portfolio and Ecommerce Experience */}
          <section id="review-portfolio" className="mb-16 scroll-mt-24">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-950 tracking-tight mb-6 pb-3 border-b border-slate-200">
              2. Review the Company's Portfolio and Ecommerce Experience
            </h2>
            <p className="text-base sm:text-lg text-slate-700 leading-relaxed mb-6">
              A company's portfolio can tell you much more about its capabilities than a list of services on its website.
            </p>
            <p className="text-base sm:text-lg text-slate-700 leading-relaxed mb-8">
              Before hiring an agency, visit some of its live ecommerce projects and experience them as a customer would. Browse product categories, use the search function, add an item to the cart, and check whether the checkout process is easy to follow.
            </p>

            <div className="mb-8">
              <h3 className="text-base sm:text-lg font-bold text-slate-950 mb-4">
                Look for:
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {[
                  "Consistent branding and professional design.",
                  "Clear product descriptions and high-quality images.",
                  "Simple navigation and useful product filters.",
                  "Mobile-friendly layouts.",
                  "Smooth cart and checkout functionality.",
                  "Reasonable page-loading performance.",
                  "Clear shipping, return, and contact information."
                ].map((item, idx) => (
                  <div key={idx} className="flex items-start gap-3 p-4 rounded-2xl bg-slate-50 border border-slate-200/80">
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                    <span className="text-sm sm:text-base font-medium text-slate-800">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-4 text-base sm:text-lg text-slate-700 leading-relaxed mb-6">
              <p>
                Relevant industry experience can also be valuable. A company that has worked on fashion stores may understand product variations and size selection, while a developer experienced in B2B ecommerce may be more familiar with bulk pricing and quotation workflows.
              </p>
              <p>
                Ask potential providers to share case studies or explain how they addressed specific challenges in previous projects.
              </p>
              <p className="text-slate-600 italic">
                For example, did a previous project require migrating products from an old platform? Did the team integrate a payment gateway or connect the store to inventory software?
              </p>
              <p>
                Practical examples help you understand whether the company can handle your requirements.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200/80 text-amber-950 text-sm sm:text-base flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
              <span>
                <strong>Warning:</strong> Do not rely exclusively on impressive screenshots. A website may look attractive in a portfolio image but perform poorly when customers actually use it.
              </span>
            </div>
          </section>

          {/* H2 Section 3: Choose the Right Ecommerce Platform */}
          <section id="choose-platform" className="mb-16 scroll-mt-24">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-950 tracking-tight mb-6 pb-3 border-b border-slate-200">
              3. Choose the Right Ecommerce Platform
            </h2>
            <div className="space-y-4 text-base sm:text-lg text-slate-700 leading-relaxed mb-8">
              <p>
                The technology behind your online store affects its flexibility, maintenance requirements, operating costs, and future development options.
              </p>
              <p className="font-semibold text-slate-900">
                A good ecommerce website development company should recommend a platform based on your business needs rather than automatically choosing the technology it uses for every project.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              {/* Shopify */}
              <div className="p-6 sm:p-7 rounded-3xl bg-slate-50 border border-slate-200/90 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-xl font-bold text-slate-950">Shopify</h3>
                    <span className="px-2.5 py-0.5 rounded-full bg-slate-200 text-slate-800 text-xs font-bold uppercase tracking-wider">Hosted SaaS</span>
                  </div>
                  <p className="text-sm text-slate-700 leading-relaxed mb-4">
                    Shopify is a hosted ecommerce platform suitable for businesses that want to manage products, orders, and online sales through an integrated system. It offers themes, apps, and options for customizing storefronts.
                  </p>
                  <p className="text-xs text-slate-600 mb-4 bg-white p-3 rounded-xl border border-slate-200/70">
                    <strong>Cost considerations:</strong> Subscription charges, app expenses, and specific customization requirements should be considered when calculating the total cost.
                  </p>
                </div>
                <div className="pt-3 border-t border-slate-200 text-xs">
                  <a 
                    href="https://shopify.dev/docs" 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="inline-flex items-center gap-1 font-semibold text-slate-900 hover:text-slate-600 underline"
                  >
                    Official resource: Shopify Developer Documentation <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>

              {/* WooCommerce */}
              <div className="p-6 sm:p-7 rounded-3xl bg-slate-50 border border-slate-200/90 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-xl font-bold text-slate-950">WooCommerce</h3>
                    <span className="px-2.5 py-0.5 rounded-full bg-slate-200 text-slate-800 text-xs font-bold uppercase tracking-wider">Open Source</span>
                  </div>
                  <p className="text-sm text-slate-700 leading-relaxed mb-4">
                    WooCommerce is an open-source ecommerce platform built on WordPress. It can be suitable for businesses that want flexibility over their storefront, content, and customization.
                  </p>
                  <p className="text-xs text-slate-600 mb-4 bg-white p-3 rounded-xl border border-slate-200/70">
                    <strong>Maintenance note:</strong> Hosting, plugin compatibility, security updates, backups, and ongoing maintenance need to be managed appropriately.
                  </p>
                </div>
                <div className="pt-3 border-t border-slate-200 text-xs">
                  <a 
                    href="https://woocommerce.com/documentation/" 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="inline-flex items-center gap-1 font-semibold text-slate-900 hover:text-slate-600 underline"
                  >
                    Official resource: WooCommerce Documentation <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>

              {/* Adobe Commerce */}
              <div className="p-6 sm:p-7 rounded-3xl bg-slate-50 border border-slate-200/90 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-xl font-bold text-slate-950">Adobe Commerce</h3>
                    <span className="px-2.5 py-0.5 rounded-full bg-slate-200 text-slate-800 text-xs font-bold uppercase tracking-wider">Enterprise B2B</span>
                  </div>
                  <p className="text-sm text-slate-700 leading-relaxed mb-4">
                    Adobe Commerce can support more complex ecommerce requirements, including extensive product catalogs, sophisticated business workflows, and advanced integrations.
                  </p>
                  <p className="text-xs text-slate-600 mb-4 bg-white p-3 rounded-xl border border-slate-200/70">
                    <strong>Implementation:</strong> Its suitability depends on your operational needs, technical resources, implementation scope, and budget.
                  </p>
                </div>
                <div className="pt-3 border-t border-slate-200 text-xs">
                  <a 
                    href="https://developer.adobe.com/commerce/docs/" 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="inline-flex items-center gap-1 font-semibold text-slate-900 hover:text-slate-600 underline"
                  >
                    Official resource: Adobe Commerce Developer Documentation <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>

              {/* Custom Ecommerce Development */}
              <div className="p-6 sm:p-7 rounded-3xl bg-[#090A0D] text-white border border-white/20 flex flex-col justify-between shadow-lg">
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-xl font-bold text-white">Custom Ecommerce Development</h3>
                    <span className="px-2.5 py-0.5 rounded-full bg-white/20 text-[#C8CDD4] text-xs font-bold uppercase tracking-wider">Full Freedom</span>
                  </div>
                  <p className="text-sm text-slate-300 leading-relaxed mb-4">
                    Custom development may be appropriate when your business requires specialized workflows, unique pricing logic, complex integrations, or functionality that standard platforms cannot easily provide.
                  </p>
                  <p className="text-xs text-slate-400 mb-4 bg-white/10 p-3 rounded-xl border border-white/10">
                    <strong>Capability:</strong> It can offer greater control over specific features, but development, testing, documentation, and maintenance costs must be considered.
                  </p>
                </div>
                <div className="pt-3 border-t border-white/10 text-xs text-[#C8CDD4]">
                  Built bespoke with modern stacks like Next.js, Node.js, and Laravel.
                </div>
              </div>
            </div>

            <p className="text-base sm:text-lg text-slate-700 leading-relaxed italic">
              The right choice is the one that fits your business today while allowing practical improvements in the future.
            </p>
          </section>

          {/* H2 Section 4: Evaluate Design, Navigation, and User Experience */}
          <section id="evaluate-design-ux" className="mb-16 scroll-mt-24">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-950 tracking-tight mb-6 pb-3 border-b border-slate-200">
              4. Evaluate Design, Navigation, and User Experience
            </h2>
            <div className="space-y-4 text-base sm:text-lg text-slate-700 leading-relaxed mb-8">
              <p>
                Your online store should make it easy for customers to find products, understand their benefits, and complete purchases.
              </p>
              <p>
                Even a well-stocked store can struggle if visitors cannot navigate its categories or find essential information.
              </p>
              <p className="font-semibold text-slate-900">
                Professional ecommerce website development services should therefore include planning for the customer journey, not just the appearance of individual pages.
              </p>
            </div>

            <div className="mb-8 p-6 sm:p-8 rounded-3xl bg-slate-50 border border-slate-200/90">
              <h3 className="text-lg font-bold text-slate-950 mb-6">
                Pay attention to these core elements:
              </h3>
              <div className="space-y-4">
                {[
                  {
                    title: "Simple navigation",
                    desc: "Organize products into meaningful categories and subcategories."
                  },
                  {
                    title: "Informative product pages",
                    desc: "Include clear descriptions, prices, product specifications, availability, and delivery information."
                  },
                  {
                    title: "High-quality product images",
                    desc: "Show products clearly and provide additional views where useful."
                  },
                  {
                    title: "Visible calls to action",
                    desc: "Make buttons such as “Add to Cart” and “Buy Now” easy to identify."
                  },
                  {
                    title: "Convenient checkout",
                    desc: "Avoid unnecessary steps and communicate shipping charges, taxes, and payment options clearly."
                  },
                  {
                    title: "Mobile responsiveness",
                    desc: "Ensure that menus, forms, product images, and buttons work properly on smaller screens."
                  },
                  {
                    title: "Trust-building information",
                    desc: "Make contact details, return policies, privacy information, and shipping terms accessible."
                  }
                ].map((elem, idx) => (
                  <div key={idx} className="flex gap-4 p-4 rounded-2xl bg-white border border-slate-200/80">
                    <span className="w-8 h-8 rounded-xl bg-slate-900 text-white font-mono font-bold text-xs flex items-center justify-center shrink-0">
                      0{idx + 1}
                    </span>
                    <div>
                      <h4 className="text-base font-bold text-slate-950 mb-1">{elem.title}</h4>
                      <p className="text-sm text-slate-600 leading-relaxed">{elem.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-3 text-base sm:text-lg text-slate-700 leading-relaxed">
              <p>
                Ask the company how it plans designs, collects feedback, handles revisions, and tests usability before launch.
              </p>
              <p className="font-medium text-slate-900">
                A clear design process helps identify issues early, when they are usually easier to correct.
              </p>
            </div>
          </section>

          {/* H2 Section 5: Prioritize Website Speed, Mobile Performance, and Technical SEO */}
          <section id="speed-mobile-seo" className="mb-16 scroll-mt-24">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-950 tracking-tight mb-6 pb-3 border-b border-slate-200">
              5. Prioritize Website Speed, Mobile Performance, and Technical SEO
            </h2>
            <div className="space-y-4 text-base sm:text-lg text-slate-700 leading-relaxed mb-8">
              <p>
                A successful online store needs to work well for both customers and search engines.
              </p>
              <p>
                Slow pages, confusing navigation, broken links, and poorly configured product URLs can create unnecessary obstacles for visitors and search engine crawlers.
              </p>
              <p>
                During development, ask how the team will approach performance optimization and technical SEO.
              </p>
            </div>

            {/* H3 Website Speed and Core Web Vitals */}
            <div className="mb-10 p-6 sm:p-8 rounded-3xl bg-slate-50 border border-slate-200/90">
              <div className="flex items-center gap-2 mb-3 text-slate-900">
                <Zap className="w-5 h-5 text-amber-500" />
                <h3 className="text-xl font-bold text-slate-950">
                  Website Speed and Core Web Vitals
                </h3>
              </div>
              <p className="text-sm sm:text-base text-slate-700 leading-relaxed mb-6">
                Large images, excessive scripts, and poorly managed third-party applications can affect loading performance. Ask the developer how images will be optimized, which scripts are necessary, and how performance will be tested before launch.
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="p-4 rounded-2xl bg-white border border-slate-200/80">
                  <span className="font-mono text-xs font-bold text-slate-400 block mb-1">METRIC 1</span>
                  <h4 className="font-bold text-slate-950 text-sm mb-1">Largest Contentful Paint (LCP)</h4>
                  <p className="text-xs text-slate-600">Measures loading performance of main content.</p>
                </div>
                <div className="p-4 rounded-2xl bg-white border border-slate-200/80">
                  <span className="font-mono text-xs font-bold text-slate-400 block mb-1">METRIC 2</span>
                  <h4 className="font-bold text-slate-950 text-sm mb-1">Interaction to Next Paint (INP)</h4>
                  <p className="text-xs text-slate-600">Measures responsiveness to user interactions.</p>
                </div>
                <div className="p-4 rounded-2xl bg-white border border-slate-200/80">
                  <span className="font-mono text-xs font-bold text-slate-400 block mb-1">METRIC 3</span>
                  <h4 className="font-bold text-slate-950 text-sm mb-1">Cumulative Layout Shift (CLS)</h4>
                  <p className="text-xs text-slate-600">Measures visual stability during loading.</p>
                </div>
              </div>
            </div>

            {/* H3 Technical SEO for Ecommerce Websites */}
            <div className="mb-10 p-6 sm:p-8 rounded-3xl bg-slate-50 border border-slate-200/90">
              <div className="flex items-center gap-2 mb-3 text-slate-900">
                <Search className="w-5 h-5 text-blue-600" />
                <h3 className="text-xl font-bold text-slate-950">
                  Technical SEO for Ecommerce Websites
                </h3>
              </div>
              <p className="text-sm sm:text-base text-slate-700 leading-relaxed mb-6">
                Search engines need to discover, crawl, and understand your important pages. Your development team should consider:
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
                {[
                  "Search-friendly URLs.",
                  "Logical product and category structures.",
                  "Editable page titles and meta descriptions.",
                  "Appropriate heading structures.",
                  "XML sitemaps and robots.txt configuration.",
                  "Canonical URLs and duplicate-content management.",
                  "Internal links between categories and products.",
                  "Descriptive image alt text.",
                  "Product structured data where appropriate.",
                  "Redirects when migrating an existing website."
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center gap-2.5 p-3 rounded-xl bg-white border border-slate-200/70 text-xs sm:text-sm font-medium text-slate-800">
                    <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed bg-white p-4 rounded-2xl border border-slate-200/70">
                <strong>Faceted Navigation Alert:</strong> Ecommerce filters and sorting options can generate many URL variations. The development team should determine which pages should be discoverable and indexable rather than allowing every URL variation to create unnecessary crawling problems.
              </p>
            </div>

            {/* H3 Product Structured Data */}
            <div className="p-6 sm:p-8 rounded-3xl bg-slate-900 text-white">
              <h3 className="text-xl font-bold text-white mb-3">
                Product Structured Data
              </h3>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed mb-4">
                Structured data helps search engines interpret information on your pages. For ecommerce websites, relevant markup may describe products, prices, availability, product variations, and other supported details.
              </p>
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                When implemented correctly and in accordance with Google's requirements, product structured data can make pages eligible for certain enhanced search appearances. Eligibility does not guarantee that Google will display them.
              </p>
            </div>
          </section>

          {/* H2 Section 6: Compare the Ecommerce Website Development Services Included */}
          <section id="compare-services" className="mb-16 scroll-mt-24">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-950 tracking-tight mb-6 pb-3 border-b border-slate-200">
              6. Compare the Ecommerce Website Development Services Included
            </h2>
            <div className="space-y-4 text-base sm:text-lg text-slate-700 leading-relaxed mb-8">
              <p>
                Not every agency includes the same deliverables in its package.
              </p>
              <p>
                One company may offer a basic storefront, while another may include custom design, integrations, product migration, analytics configuration, testing, and post-launch support.
              </p>
              <p className="font-semibold text-slate-900">
                Before comparing quotations, understand exactly what each proposal covers.
              </p>
            </div>

            <div className="mb-8 p-6 sm:p-8 rounded-3xl bg-slate-50 border border-slate-200/90">
              <h3 className="text-lg font-bold text-slate-950 mb-4">
                Common services include:
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[
                  "Business requirements and website planning.",
                  "UI/UX design and responsive layouts.",
                  "Frontend and backend development.",
                  "Product catalog and category configuration.",
                  "Payment gateway integration.",
                  "Shipping and tax configuration.",
                  "Inventory and third-party software integrations.",
                  "Product and content migration.",
                  "Technical SEO setup.",
                  "Analytics and conversion tracking.",
                  "Quality assurance and launch support.",
                  "Ongoing maintenance and technical assistance."
                ].map((service, idx) => (
                  <div key={idx} className="flex items-start gap-3 p-3.5 rounded-xl bg-white border border-slate-200/80 text-xs sm:text-sm font-medium text-slate-800">
                    <CheckCircle2 className="w-4 h-4 text-slate-900 shrink-0 mt-0.5" />
                    <span>{service}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-4 text-base sm:text-lg text-slate-700 leading-relaxed">
              <p>
                Your store may not require every service listed above. The important thing is to identify the services that are necessary for your business and confirm whether they are included.
              </p>
              <p className="text-slate-600 italic">
                For example, if you are moving from an existing website, product migration and URL redirects may be important. If you are launching a new store, initial product configuration and analytics setup may be more relevant.
              </p>
              <div className="p-4 rounded-2xl bg-slate-900 text-white text-sm sm:text-base font-medium">
                Request a written scope of work that clearly identifies deliverables, exclusions, responsibilities, and additional charges.
              </div>
            </div>
          </section>

          {/* H2 Section 7: Compare Pricing, Timelines, and Contract Terms */}
          <section id="pricing-timelines" className="mb-16 scroll-mt-24">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-950 tracking-tight mb-6 pb-3 border-b border-slate-200">
              7. Compare Pricing, Timelines, and Contract Terms
            </h2>
            <div className="space-y-4 text-base sm:text-lg text-slate-700 leading-relaxed mb-8">
              <p>
                Budget is an important consideration, but choosing a development company solely because it offers the lowest price can be a costly mistake.
              </p>
              <p>
                A low quotation may cover only a ready-made theme and basic setup. A higher quotation may include custom design, advanced integrations, extensive testing, and maintenance.
              </p>
              <p className="font-semibold text-slate-900">
                Neither price is automatically better. What matters is whether the deliverables justify the investment.
              </p>
            </div>

            <div className="mb-8 p-6 sm:p-8 rounded-3xl bg-slate-50 border border-slate-200/90">
              <h3 className="text-lg font-bold text-slate-950 mb-4">
                Before signing a contract, ask:
              </h3>
              <div className="space-y-2.5">
                {[
                  "What is included in the quoted price?",
                  "Are hosting, themes, apps, and software licenses additional?",
                  "Are payment gateway and third-party service charges separate?",
                  "How many design revisions are included?",
                  "How are additional features priced?",
                  "What is the estimated delivery timeline?",
                  "What happens if project requirements change?",
                  "What are the payment milestones?",
                  "Is post-launch support included?",
                  "Who owns the website, code, design assets, and associated accounts?"
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center gap-3 p-3 rounded-xl bg-white border border-slate-200/70 text-xs sm:text-sm font-medium text-slate-800">
                    <span className="w-5 h-5 rounded-full bg-slate-200 text-slate-800 text-[11px] font-bold flex items-center justify-center shrink-0">
                      {idx + 1}
                    </span>
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-3 text-base sm:text-lg text-slate-700 leading-relaxed">
              <p>
                The development timeline should reflect the complexity of your project, the integrations involved, and the availability of product information and approvals.
              </p>
              <p className="font-medium text-slate-900">
                A professional proposal should explain the major project stages rather than simply promising a website by a particular date.
              </p>
            </div>
          </section>

          {/* H2 Section 8: Assess Communication and Project Management */}
          <section id="assess-communication" className="mb-16 scroll-mt-24">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-950 tracking-tight mb-6 pb-3 border-b border-slate-200">
              8. Assess Communication and Project Management
            </h2>
            <div className="space-y-4 text-base sm:text-lg text-slate-700 leading-relaxed mb-8">
              <p>
                Developing an ecommerce website requires cooperation between your business and the development team.
              </p>
              <p>
                You may need to provide product data, approve designs, supply brand assets, test features, and make decisions about business processes. Clear communication helps prevent delays and misunderstandings.
              </p>
              <p>
                During your initial discussions, observe whether the company asks relevant questions, explains technical decisions clearly, and communicates limitations honestly.
              </p>
            </div>

            <div className="mb-8 p-6 sm:p-8 rounded-3xl bg-slate-50 border border-slate-200/90">
              <h3 className="text-lg font-bold text-slate-950 mb-4">
                A well-organized project should have:
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[
                  "Defined project milestones.",
                  "A clear point of contact.",
                  "Regular progress updates.",
                  "A process for reviewing and approving designs.",
                  "A method for reporting bugs and requesting changes.",
                  "Clear responsibilities for both parties.",
                  "A documented launch and handover process."
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center gap-3 p-3.5 rounded-xl bg-white border border-slate-200/80 text-xs sm:text-sm font-medium text-slate-800">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-3 text-base sm:text-lg text-slate-700 leading-relaxed">
              <p>
                You should also know how to manage products, update content, review orders, and access essential website accounts after launch.
              </p>
              <p className="font-semibold text-slate-900">
                The right development partner should help you understand the system, not make you dependent on the developer for every routine task.
              </p>
            </div>
          </section>

          {/* H2 Section 9: Check Security, Payment Integration, and Maintenance */}
          <section id="security-payments" className="mb-16 scroll-mt-24">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-950 tracking-tight mb-6 pb-3 border-b border-slate-200">
              9. Check Security, Payment Integration, and Maintenance
            </h2>
            <div className="space-y-4 text-base sm:text-lg text-slate-700 leading-relaxed mb-8">
              <p>
                An ecommerce website processes orders and customer information, making security an essential part of the development process.
              </p>
              <p>
                Ask the company how it will protect the website and maintain it after launch.
              </p>
              <p>
                Important considerations include HTTPS, secure payment gateway integration, appropriate user permissions, software updates, regular backups, and a documented recovery process.
              </p>
              <p>
                Use established payment providers and clarify how sensitive customer information will be handled. Your business should also assess the privacy, consumer protection, and payment requirements applicable to its target markets.
              </p>
              <p className="font-medium text-slate-900">
                Do not overlook ongoing maintenance. Platforms, themes, plugins, integrations, and security requirements can change over time.
              </p>
            </div>

            <div className="mb-8 p-6 sm:p-8 rounded-3xl bg-slate-50 border border-slate-200/90">
              <h3 className="text-lg font-bold text-slate-950 mb-4 flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-slate-900" />
                Before hiring a company, clarify:
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[
                  "Who is responsible for updates and backups?",
                  "How are technical issues reported?",
                  "What support hours are available?",
                  "Are urgent issues handled under a separate agreement?",
                  "What maintenance services are included?",
                  "What are the charges for future improvements?"
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center gap-2.5 p-3.5 rounded-xl bg-white border border-slate-200/80 text-xs sm:text-sm font-medium text-slate-800">
                    <span className="w-2 h-2 rounded-full bg-slate-900 shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <p className="text-base sm:text-lg text-slate-700 leading-relaxed font-semibold">
              A website that works properly at launch still needs appropriate monitoring and maintenance to remain reliable.
            </p>
          </section>

          {/* H2 Section 10: Consider Scalability and Long-Term Support */}
          <section id="scalability-support" className="mb-16 scroll-mt-24">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-950 tracking-tight mb-6 pb-3 border-b border-slate-200">
              10. Consider Scalability and Long-Term Support
            </h2>
            <div className="space-y-4 text-base sm:text-lg text-slate-700 leading-relaxed mb-6">
              <p>
                Your website should be able to evolve as your business grows.
              </p>
              <p>
                You might initially sell a limited range of products, then expand into new categories, introduce subscriptions, sell internationally, or connect additional sales channels.
              </p>
              <p>
                Ask the development company how the proposed platform will accommodate future requirements and which changes might require additional investment.
              </p>
              <p className="p-4 rounded-2xl bg-slate-100 border border-slate-200 text-slate-900 font-medium">
                Scalability does not mean building an unnecessarily complex website from the start. It means choosing a sensible foundation that can support realistic future plans.
              </p>
              <p>
                Documentation, appropriate account ownership, and clear handover arrangements are also important. They make it easier to maintain the website or work with a different developer in the future.
              </p>
              <p>
                Look for a provider that can explain its approach to future enhancements, integrations, upgrades, and technical support.
              </p>
            </div>
          </section>

          {/* H2 Section 11: Choosing an Ecommerce Website Development Company in India or Ahmedabad */}
          <section id="company-india-ahmedabad" className="mb-16 scroll-mt-24">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-950 tracking-tight mb-6 pb-3 border-b border-slate-200">
              11. Choosing an Ecommerce Website Development Company in India or Ahmedabad
            </h2>
            <div className="space-y-4 text-base sm:text-lg text-slate-700 leading-relaxed mb-6">
              <p>
                Businesses looking for development support can compare providers across India or focus on agencies in their own city.
              </p>
              <p>
                An <strong>ecommerce website development company in India</strong> may be a suitable option for businesses serving domestic or international customers. However, location alone does not establish the quality of a provider. Technical expertise, communication, project scope, and support arrangements remain essential.
              </p>
              <p>
                If your business operates in Gujarat, an <strong>ecommerce website development company in Ahmedabad</strong> may offer practical advantages, including convenient meetings, easier collaboration, and familiarity with the local business environment.
              </p>
              <p>
                Nevertheless, you should evaluate local providers using the same criteria you would apply to any other agency.
              </p>
              <p>
                Review their portfolios, compare detailed proposals, ask about technical SEO, check their approach to security, and confirm who will support the website after launch.
              </p>
              <p className="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-slate-900 font-semibold">
                When searching for the best ecommerce website development company, focus on the company that best matches your business requirements instead of relying solely on generic rankings or promotional claims.
              </p>
              <p>
                The most suitable partner should be able to explain what it can deliver, how it will approach the project, and what your business will need to maintain the website over time.
              </p>
            </div>
          </section>

          {/* H2 Section 12: Questions to Ask Before Hiring an Ecommerce Development Company */}
          <section id="questions-to-ask" className="mb-16 scroll-mt-24">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-950 tracking-tight mb-6 pb-3 border-b border-slate-200">
              12. Questions to Ask Before Hiring an Ecommerce Development Company
            </h2>
            <p className="text-base sm:text-lg text-slate-700 leading-relaxed mb-8">
              Before making your final decision, ask the following questions:
            </p>

            <div className="space-y-5 mb-8">
              {[
                {
                  num: "1",
                  q: "Have you built websites with requirements similar to mine?",
                  a: "Request relevant examples and ask about the technical challenges involved."
                },
                {
                  num: "2",
                  q: "Which ecommerce platform do you recommend, and why?",
                  a: "The recommendation should reflect your business model, budget, and future requirements."
                },
                {
                  num: "3",
                  q: "What exactly is included in the quotation?",
                  a: "Confirm design, development, integrations, testing, migration, launch, and support deliverables."
                },
                {
                  num: "4",
                  q: "How will you approach technical SEO and performance?",
                  a: "Ask about site architecture, indexing, product structured data, mobile usability, and performance testing."
                },
                {
                  num: "5",
                  q: "Who will own the website and its accounts?",
                  a: "Clarify ownership and access for the domain, hosting, analytics, payment services, design assets, and source code where applicable."
                },
                {
                  num: "6",
                  q: "How will you test the website before launch?",
                  a: "The team should explain how it will test product browsing, cart functionality, payment flows, order notifications, forms, and mobile layouts."
                },
                {
                  num: "7",
                  q: "What happens after launch?",
                  a: "Understand the maintenance agreement, support availability, warranty terms where applicable, and charges for additional development."
                }
              ].map((item) => (
                <div key={item.num} className="p-6 rounded-3xl bg-white border border-slate-200/90 shadow-2xs hover:border-slate-300 transition-colors">
                  <div className="flex items-baseline gap-3 mb-2">
                    <span className="w-7 h-7 rounded-xl bg-slate-900 text-white font-mono font-bold text-xs flex items-center justify-center shrink-0">
                      {item.num}
                    </span>
                    <h3 className="text-lg sm:text-xl font-bold text-slate-950">
                      {item.q}
                    </h3>
                  </div>
                  <p className="text-sm sm:text-base text-slate-700 leading-relaxed pl-10">
                    {item.a}
                  </p>
                </div>
              ))}
            </div>

            <p className="text-base sm:text-lg text-slate-700 leading-relaxed italic">
              The answers will help you compare companies based on their working practices and suitability rather than marketing promises alone.
            </p>
          </section>

          {/* H2 Conclusion: Choose a Partner That Understands Your Business */}
          <section id="conclusion" className="mb-16 scroll-mt-24">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-950 tracking-tight mb-6 pb-3 border-b border-slate-200">
              Conclusion: Choose a Partner That Understands Your Business
            </h2>
            <div className="space-y-4 text-base sm:text-lg text-slate-700 leading-relaxed mb-8">
              <p>
                Choosing an ecommerce development company is an investment in how your business sells products, serves customers, and manages its online operations.
              </p>
              <p>
                Before making a decision, evaluate the company's portfolio, technical expertise, platform knowledge, design process, pricing, security practices, and long-term support.
              </p>
              <p>
                A well-planned store should be easy to navigate, reliable on mobile devices, secure for customers, and structured to support search engine discovery. It should also provide your team with the tools needed to manage products, orders, and future improvements.
              </p>
            </div>

            {/* Emperor Smart Solutions Consultation Banner */}
            <div className="p-8 sm:p-10 rounded-3xl bg-gradient-to-br from-[#090A0D] via-[#111318] to-black text-white border border-white/15 relative overflow-hidden mb-8">
              <div className="relative z-10">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-xs font-bold text-[#C8CDD4] uppercase tracking-wider mb-4">
                  <Sparkles className="w-3.5 h-3.5 text-[#C8CDD4]" />
                  <span>Trusted eCommerce Partner</span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-white mb-4">
                  Build Your Online Store with Emperor Smart Solutions
                </h3>
                <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-4">
                  If you are planning to launch an online store or improve an existing one, Emperor Smart Solutions can be a starting point for discussing your requirements. Review our available services, ask questions about the proposed solution, and request a consultation to determine whether our approach fits your business goals.
                </p>
                <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-6 font-medium">
                  Your online store should do more than display products. It should give customers a convenient shopping experience and provide your business with a practical foundation for long-term growth.
                </p>
                
                <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
                  <p className="text-xs sm:text-sm text-slate-300">
                    Ready to launch or scale your ecommerce store?{' '}
                    <Link 
                      href="/services/ecommerce" 
                      className="text-white font-bold underline hover:text-[#C8CDD4] transition-colors inline-flex items-center gap-1"
                    >
                      Explore eCommerce Services <ExternalLink className="w-3.5 h-3.5 inline" />
                    </Link>
                  </p>
                  <AnimatedButton href="/contact" size="sm">
                    Schedule Free Consultation
                  </AnimatedButton>
                </div>
              </div>
            </div>
          </section>

          {/* Frequently Asked Questions */}
          <section id="faq" className="mb-20 scroll-mt-24">
            <div className="flex items-center gap-2.5 mb-2 text-slate-900">
              <HelpCircle className="w-6 h-6 text-slate-800" />
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-950 tracking-tight">
                Frequently Asked Questions
              </h2>
            </div>
            <p className="text-slate-600 text-sm sm:text-base mb-8">
              Common questions answered about choosing an ecommerce website development partner.
            </p>

            <div className="space-y-4">
              {faqs.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div 
                    key={idx} 
                    className="rounded-2xl border border-slate-200/90 bg-white overflow-hidden transition-all duration-200 shadow-2xs hover:border-slate-300"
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

        </div>
      </main>

      <ContactSection />
      <Footer />
    </div>
  );
}
