'use client';

import React from 'react';
import Link from 'next/link';
import Navbar from '../Navbar';
import Footer from '../Footer';
import ContactSection from '../ContactSection';
import { ArrowRight, ChevronRight, Clock, Calendar, ArrowUpRight } from 'lucide-react';

const BLOG_ITEMS = [
  {
    title: 'How to Choose the Best Website Development Company for Your Business in 2026',
    slug: 'how-to-choose-the-best-website-development-company-for-your-business-in-2026',
    image: '/images/how-to-choose-best-website-development-company.jpeg',
    category: 'Web Development',
    date: 'Oct 23, 2026',
    readTime: '8 min read',
    excerpt: 'A complete, practical guide on what a web development partner really does, which services you actually need, realistic budgets, and key questions to ask before hiring in 2026.',
    showButton: true,
    buttonText: 'Read More'
  },
  {
    title: 'How to Choose an eCommerce Website Development Company for Your Online Store',
    slug: 'how-to-choose-ecommerce-website-development-company',
    image: '/images/how-to-choose-ecommerce-website-development-company.jpeg',
    category: 'Ecommerce Development',
    date: 'Oct 28, 2026',
    readTime: '9 min read',
    excerpt: 'A complete, practical guide on how to choose an eCommerce website development company, compare platforms like Shopify and WooCommerce, evaluate security and technical SEO, and ask the right questions before hiring.',
    showButton: true,
    buttonText: 'Read More'
  },
  {
    title: 'Laravel 11 vs ASP.NET Core 8: Enterprise Performance Benchmarks',
    image: '/images/coming_soon_blog.jpg',
    category: 'Architecture & Frameworks',
    date: 'Coming Soon',
    readTime: '6 min read',
    excerpt: 'In-depth concurrency stress tests, memory allocation metrics, and latency comparisons between PHP Laravel 11 Octane and Microsoft .NET 8 Kestrel web servers.',
    showButton: true,
    buttonText: 'Read More',
    isComingSoon: true
  },
  {
    title: 'Designing Zero-Downtime Microservices with Event-Driven Kafka',
    image: '/images/coming_soon_blog.jpg',
    category: 'Cloud & Microservices',
    date: 'Coming Soon',
    readTime: '7 min read',
    excerpt: 'Enterprise strategies for schema registry versioning, partition balancing, dead-letter pipelines, and blue-green consumer migrations without packet drop.',
    showButton: true,
    buttonText: 'Read More',
    isComingSoon: true
  }
];

export default function BlogIndexContent() {
  const [posts, setPosts] = React.useState(BLOG_ITEMS);

  React.useEffect(() => {
    const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api/v1';
    fetch(`${apiUrl}/public/blog`)
      .then((res) => {
        if (!res.ok) throw new Error('Failed to load blog posts');
        return res.json();
      })
      .then((data) => {
        if (data?.items && data.items.length > 0) {
          const mapped = data.items.map((item) => ({
            title: item.title,
            slug: item.slug,
            image: item.coverImage || '/images/how-to-choose-best-website-development-company.jpeg',
            category: item.category?.name || 'Technology',
            date: item.publishedAt ? new Date(item.publishedAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) : 'Recent',
            readTime: item.readTime || '6 min read',
            excerpt: item.excerpt,
            showButton: true,
            buttonText: 'Read More',
          }));
          setPosts(mapped);
        }
      })
      .catch(() => {});
  }, []);

  return (
    <div className="min-h-screen bg-[#06070A] text-white selection:bg-white/20 selection:text-white">
      <Navbar />

      <main className="relative z-10 pt-[72px]">
        
        {/* =========================================================================
            HERO BANNER: DARK BG & SILVER TEXT
            ========================================================================= */}
        <section className="relative pt-24 pb-20 sm:pt-32 sm:pb-28 px-4 sm:px-6 lg:px-12 border-b border-white/10 overflow-hidden bg-[#06070A]">
          
          {/* Subtle Ambient Waves & Glow */}
          <div className="absolute inset-0 pointer-events-none select-none overflow-hidden">
            <img
              src="/images/us3.png"
              alt=""
              className="w-full h-full object-cover object-center opacity-10 mix-blend-luminosity scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-[#06070A]/70 via-[#06070A]/50 to-[#06070A]" />
            <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[500px] h-[350px] bg-white/[0.03] blur-[120px] rounded-full pointer-events-none" />
          </div>

          <div className="relative z-10 max-w-7xl mx-auto">
            
            {/* Breadcrumb Navigation */}
            <div className="flex items-center gap-2 text-xs sm:text-sm text-[#8E97A6] font-medium tracking-wide mb-6">
              <Link href="/" className="hover:text-white transition-colors">Home</Link>
              <ChevronRight className="w-3.5 h-3.5" />
              <span className="text-[#C8CDD4] font-semibold">Blogs</span>
            </div>

            {/* Title: Silver Gradient */}
            <h1 className="text-4xl sm:text-6xl lg:text-[64px] font-extrabold tracking-tight leading-none mb-4">
              <span className="bg-gradient-to-r from-white via-[#C8CDD4] to-[#8E97A6] bg-clip-text text-transparent">
                Blogs
              </span>
            </h1>

            {/* Subtitle Paragraph in Silver */}
            <p className="text-base sm:text-lg lg:text-[18.5px] text-[#C8CDD4] max-w-3xl leading-relaxed font-normal">
              We believe knowledge exchange fuels shared growth. Explore our insights, news, analysis, and emerging technologies to help your business solve key challenges.
            </p>

          </div>
        </section>


        {/* =========================================================================
            BLOG POSTS GRID: OBSIDIAN CARDS WITH SILVER TEXT
            ========================================================================= */}
        <section className="py-20 sm:py-28 px-4 sm:px-6 lg:px-12 bg-[#090A0E] border-b border-white/10">
          <div className="max-w-7xl mx-auto">
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {posts.map((item, idx) => {
                const itemHref = item.slug ? `/blog/${item.slug}` : '/blog';
                return (
                  <div
                    key={idx}
                    className="group p-6 sm:p-7 rounded-3xl bg-[#0E1118] border border-white/10 hover:border-white/25 shadow-xl transition-all duration-300 hover:-translate-y-1.5 flex flex-col justify-between"
                  >
                    <div>
                      {/* Thumbnail Container */}
                      <div className="w-full aspect-[16/9] rounded-2xl overflow-hidden mb-5 border border-white/10 bg-black/40 shadow-sm group-hover:shadow-md transition-all relative">
                        <img
                          src={item.image}
                          alt={item.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      </div>

                      {/* Meta Information in Silver */}
                      <div className="flex items-center justify-between gap-2 text-xs text-[#8E97A6] mb-3 font-medium">
                        <span className="px-2.5 py-0.5 rounded-full bg-white/[0.06] border border-white/15 text-[#C8CDD4] text-[11px] font-semibold tracking-wide">
                          {item.category}
                        </span>
                        <div className="flex items-center gap-2">
                          <span>{item.date}</span>
                          <span>•</span>
                          <span>{item.readTime}</span>
                        </div>
                      </div>

                      {/* Title */}
                      <h3 className="text-xl font-bold text-white mb-3 tracking-tight group-hover:text-[#C8CDD4] transition-colors leading-snug">
                        {item.title}
                      </h3>

                      {/* Excerpt in Silver */}
                      <p className="text-sm text-[#A6B0BE] leading-relaxed font-normal mb-6">
                        {item.excerpt}
                      </p>
                    </div>

                    {/* Bottom Read More CTA */}
                    <div className="pt-4 border-t border-white/[0.08] flex items-center justify-between">
                      <Link
                        href={itemHref}
                        className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#000000] text-white text-xs font-bold border border-white/20 hover:bg-white hover:text-black transition-all shadow-sm"
                      >
                        <span>{item.buttonText || 'Read More'}</span>
                        <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>

          </div>
        </section>

        {/* Consultation Section */}
        <ContactSection />

      </main>

      <Footer />
    </div>
  );
}
