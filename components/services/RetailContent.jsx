'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { 
  ShoppingBag, 
  Store, 
  PackageCheck, 
  CreditCard, 
  TrendingUp, 
  Smartphone, 
  Sparkles, 
  CheckCircle2, 
  Plus, 
  Minus, 
  ArrowRight,
  ShieldCheck,
  Zap,
  RefreshCw,
  Server,
  Layers,
  Database,
  Cpu
} from 'lucide-react';
import Navbar from '../Navbar';
import Footer from '../Footer';
import ContactSection from '../ContactSection';
import AnimatedButton from '../ui/AnimatedButton';

const RETAIL_SERVICES = [
  {
    icon: ShoppingBag,
    title: 'Omnichannel Commerce Platforms',
    subtitle: 'Unified Cross-Channel Shopping',
    description: 'Connect online stores, mobile apps, and physical retail outlets with unified shopping carts, real-time inventory sync, and BOPIS (Buy Online, Pick Up In-Store).'
  },
  {
    icon: Store,
    title: 'Modern POS & Smart Checkout Systems',
    subtitle: 'Cloud & Mobile Point-of-Sale',
    description: 'Build fast, offline-capable cloud POS systems with mobile receipt printing, barcode scanning, contactless payments, and instant inventory updates.'
  },
  {
    icon: PackageCheck,
    title: 'Inventory & Warehouse Management (WMS)',
    subtitle: 'Real-Time Stock Telemetry',
    description: 'Track multi-location inventory levels in real time, prevent stockouts with automated reordering, and streamline warehouse fulfillment workflows.'
  },
  {
    icon: CreditCard,
    title: 'Custom Payment & Loyalty Systems',
    subtitle: 'Stripe, Square & Customer Rewards',
    description: 'Integrate secure global payment gateways and personalized customer loyalty rewards programs that drive repeat purchases and higher LTV.'
  },
  {
    icon: TrendingUp,
    title: 'AI Supply Chain & Demand Forecasting',
    subtitle: 'Predictive Stock Analytics',
    description: 'Leverage machine learning algorithms to forecast seasonal product demand, optimize replenishment schedules, and minimize shrinkage.'
  },
  {
    icon: Smartphone,
    title: 'Native Retail E-commerce Mobile Apps',
    subtitle: 'iOS & Android Shopping Experiences',
    description: 'Deliver high-converting iOS and Android shopping apps featuring personalized product recommendations, AR product try-ons, and push notifications.'
  }
];

const RETAIL_COMBINATIONS = [
  {
    title: 'POS + ERP System Integration',
    description: 'Connect point-of-sale terminals directly to enterprise ERPs like SAP, NetSuite, or Odoo for seamless financial ledger and stock auditing.',
    badge: 'Enterprise Integration'
  },
  {
    title: 'Headless E-commerce + Next.js Frontend',
    description: 'Combine Shopify Plus or Commerce Layer backends with sub-second Next.js server-rendered storefronts for top Core Web Vitals speed.',
    badge: 'Headless Commerce'
  },
  {
    title: 'AI Personalization + Recommendation Engine',
    description: 'Deploy machine learning recommendation models that analyze customer browsing history to display personalized cross-sells in real time.',
    badge: 'AI Customer Experience'
  },
  {
    title: 'RFID & Barcode IoT Tracking',
    description: 'Equip retail warehouses with RFID scanner pipelines for automated pallet check-ins, rapid stock counts, and loss prevention.',
    badge: 'IoT & Warehouse Automation'
  },
  {
    title: 'Omnichannel Loyalty + Apple/Google Wallet',
    description: 'Issue digital loyalty cards and mobile coupons directly to customer Apple Wallet and Google Pay for frictionless in-store redemption.',
    badge: 'Mobile Loyalty'
  },
  {
    title: 'Microservices & Event-Driven Inventory',
    description: 'Build resilient event-driven Node.js microservices with Apache Kafka to broadcast stock changes across millions of concurrent users.',
    badge: 'High-Throughput Architecture'
  }
];

const RETAIL_FAQS = [
  {
    question: 'How do custom retail software solutions connect online and physical store operations?',
    answer: 'Our omnichannel retail platforms link e-commerce web stores, mobile apps, and in-store POS systems to a central database hub, ensuring unified inventory counts, customer order histories, and seamless click-and-collect fulfillment.'
  },
  {
    question: 'Can custom POS software operate during internet outages?',
    answer: 'Yes! Our cloud POS solutions feature offline transaction caching. Cashiers can continue scanning products and processing payments locally during connectivity drops; all data automatically syncs once the connection is restored.'
  },
  {
    question: 'How does AI help in retail inventory forecasting?',
    answer: 'AI demand forecasting models analyze historical sales trends, seasonal patterns, promotion campaigns, and external market signals to predict exact stock requirements, eliminating both overstocking costs and stockout losses.'
  },
  {
    question: 'What security standards do you enforce for retail payment processing?',
    answer: 'We adhere to PCI-DSS Level 1 compliance standards, deploying end-to-end tokenization, SSL encryption, and secure tokenized API gateways with Stripe, Adyen, and Square to protect customer payment data.'
  }
];

export default function RetailContent() {
  const [openFaq, setOpenFaq] = useState(0);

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
            {/* Left Column Text */}
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/10 border border-white/20 backdrop-blur-md mb-6">
                <ShoppingBag className="w-4 h-4 text-cyan-400" />
                <span className="text-[11.5px] font-bold tracking-[0.22em] text-slate-200 uppercase">
                  RETAIL &amp; ECOMMERCE SOLUTIONS
                </span>
              </div>

              <h1 className="text-4xl sm:text-6xl lg:text-[60px] font-extrabold tracking-tight text-white leading-[1.1]">
                <span>Retail </span>
                <span className="bg-gradient-to-r from-blue-400 via-indigo-300 to-rose-400 bg-clip-text text-transparent">
                  Solutions
                </span>
              </h1>

              <p className="mt-6 text-lg sm:text-xl text-slate-300 leading-relaxed font-normal">
                Modern retail does not happen in one place. Emperor Smart Solutions builds custom retail software that connects your physical stores, warehouses, and customer touchpoints into one operational environment so your teams can serve customers consistently across every channel.
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-4 sm:gap-6">
                <AnimatedButton href="/contact" size="md" showArrow={true}>
                  Get A Quote for Retail Project
                </AnimatedButton>
                <div className="flex items-center gap-2 text-sm text-slate-300 font-medium">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>Omnichannel POS &amp; Inventory Integration</span>
                </div>
              </div>
            </div>

            {/* Right Column: 3D Retail Software Ecosystem Illustration */}
            <div className="lg:col-span-6 flex justify-center lg:justify-end items-center relative">
              <div className="absolute w-80 h-80 sm:w-[450px] sm:h-[450px] rounded-full bg-gradient-to-tr from-blue-500/20 via-indigo-500/10 to-rose-500/10 blur-3xl pointer-events-none select-none" />
              <div className="relative z-10 w-full max-w-lg rounded-3xl overflow-hidden border border-white/20 shadow-[0_25px_60px_rgba(0,0,0,0.5)] transform hover:scale-[1.02] transition-transform duration-500 bg-[#0d121d]">
                <Image 
                  src="/images/retail_hero_illustration.jpg" 
                  alt="Retail Software Ecosystem Illustration"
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

      {/* Services Grid Section */}
      <section className="py-16 sm:py-24 px-4 sm:px-6 lg:px-10 bg-[#f8fafc] border-t border-slate-200/80">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl mb-14">
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-950">
              <span>AI-Powered Retail Software </span>
              <span className="bg-gradient-to-r from-slate-950 via-slate-700 to-slate-400 bg-clip-text text-transparent">
                Built for Omnichannel &amp; In-Store Operations
              </span>
            </h2>
            <p className="mt-4 text-base sm:text-lg text-slate-600 font-normal">
              Empower your retail business with enterprise POS systems, real-time inventory telemetry, customer loyalty platforms, and predictive supply chain analytics.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {RETAIL_SERVICES.map((service, idx) => {
              const IconComp = service.icon || ShoppingBag;
              return (
                <div 
                  key={idx}
                  className="group p-8 rounded-3xl bg-white border border-slate-200/90 shadow-[0_4px_20px_rgba(0,0,0,0.03)] hover:shadow-[0_16px_36px_-10px_rgba(0,0,0,0.08)] hover:border-slate-300 transition-all duration-300"
                >
                  <div className="w-12 h-12 rounded-2xl bg-slate-900 text-white flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                    <IconComp className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-950 mb-1 tracking-tight">
                    {service.title}
                  </h3>
                  <span className="inline-block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">
                    {service.subtitle}
                  </span>
                  <p className="text-sm text-slate-600 leading-relaxed font-normal">
                    {service.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Tech Combinations (Dark Section) */}
      <section className="py-20 sm:py-28 px-4 sm:px-6 lg:px-10 bg-[#090d14] text-white border-t border-white/10">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl mb-16">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-slate-200 text-xs font-bold uppercase tracking-wider mb-4">
              <Sparkles className="w-3.5 h-3.5" />
              <span>RETAIL SOFTWARE ARCHITECTURE</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-tight">
              Powerful Software Capabilities for Retail Success
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {RETAIL_COMBINATIONS.map((combo, idx) => (
              <div 
                key={idx}
                className="p-8 rounded-[26px] bg-[#0d121d] border border-white/15 hover:border-white/30 transition-all duration-300 group"
              >
                <span className="inline-block text-[11px] font-bold uppercase tracking-wider text-slate-400 bg-white/5 border border-white/10 px-2.5 py-1 rounded-md mb-4">
                  {combo.badge}
                </span>
                <h3 className="text-xl font-bold text-white mb-3 tracking-tight">
                  {combo.title}
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed font-normal">
                  {combo.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs Section */}
      <section className="py-20 sm:py-28 px-4 sm:px-6 lg:px-10 bg-[#f8fafc] border-t border-slate-200">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-5xl font-extrabold text-slate-950 tracking-tight">
              Retail Software Development FAQs
            </h2>
          </div>

          <div className="space-y-4">
            {RETAIL_FAQS.map((faq, idx) => {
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
