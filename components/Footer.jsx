'use client';

import Link from 'next/link';
import Image from 'next/image';

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-white border-t border-slate-900 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          
          <div className="md:col-span-2 space-y-4">
            <Link href="/" className="flex items-center gap-3">
              <div className="w-10 h-10 relative overflow-hidden rounded-xl bg-slate-900 border border-slate-800 p-1">
                <Image
                  src="/logo/logo.png"
                  alt="Emperor Smart Solution"
                  fill
                  className="object-contain"
                />
              </div>
              <span className="text-lg font-black tracking-tight text-white">
                EMPEROR SMART SOLUTION
              </span>
            </Link>
            <p className="text-slate-400 text-sm max-w-md leading-relaxed font-normal">
              Empowering global enterprises with custom software engineering, AI RAG systems, ultra-low latency algo trading platforms, and cloud infrastructure.
            </p>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2.5 text-sm text-slate-300 font-medium">
              <li><Link href="/" className="hover:text-white transition-colors">Home</Link></li>
              <li><Link href="/about" className="hover:text-white transition-colors">About Us</Link></li>
              <li><Link href="/services" className="hover:text-white transition-colors">Services</Link></li>
              <li><Link href="/contact" className="hover:text-white transition-colors">Contact</Link></li>
              <li><Link href="/blog" className="hover:text-white transition-colors">Blog & Insights</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-4">
              Contact Us
            </h4>
            <p className="text-sm text-slate-300 leading-relaxed mb-3">
              Ahmedabad, Gujarat, India
            </p>
            <a
              href="mailto:contact@emperorsmartsolutions.com"
              className="text-sm text-slate-300 hover:text-white transition-colors font-medium break-all"
            >
              contact@emperorsmartsolutions.com
            </a>
          </div>

        </div>

        <div className="border-t border-slate-900 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} Emperor Smart Solution. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="/privacy" className="hover:text-slate-300 transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-slate-300 transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
