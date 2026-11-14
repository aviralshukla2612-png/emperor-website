import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { ShieldCheck, Lock, Eye, FileText, CheckCircle2 } from 'lucide-react';

export const metadata = {
  title: 'Privacy Policy | Emperor Smart Solutions',
  description: 'Learn how Emperor Smart Solutions protects your data, handles corporate privacy, and ensures compliance with international data protection standards.',
};

export default function PrivacyPolicyPage() {
  return (
    <main className="min-h-screen bg-[#fcfdfe] text-slate-900 selection:bg-slate-900 selection:text-white">
      <Navbar />

      {/* Header Banner */}
      <section className="pt-32 pb-16 sm:pt-40 sm:pb-20 px-4 sm:px-6 lg:px-10 bg-[#090d16] text-white text-center relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none select-none" aria-hidden="true">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[350px] bg-gradient-to-b from-white/10 via-slate-400/5 to-transparent blur-3xl" />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/20 text-white text-xs font-bold tracking-wider uppercase mb-4 backdrop-blur-md">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
            <span>DATA PROTECTION & PRIVACY</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-white leading-tight">
            Privacy Policy
          </h1>
          <p className="mt-4 text-sm sm:text-base text-slate-300 max-w-2xl mx-auto font-normal">
            Last Updated: September 30, 2026. Emperor Smart Solutions Pvt Ltd is committed to protecting the privacy and security of our clients, partners, and site visitors.
          </p>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-10 max-w-4xl mx-auto">
        <div className="bg-white rounded-3xl border border-slate-200/90 shadow-xl shadow-slate-100/80 p-8 sm:p-12 space-y-10">
          
          <div>
            <h2 className="text-2xl font-extrabold text-slate-950 mb-4 flex items-center gap-3">
              <Eye className="w-6 h-6 text-slate-800 shrink-0" />
              <span>1. Information We Collect</span>
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              We collect information to provide superior software engineering, AI solution consulting, and corporate delivery services. This includes personal identification information (Name, Work Email, Phone Number, Country) voluntarily provided via contact forms, project request forms, or career applications.
            </p>
          </div>

          <div className="pt-8 border-t border-slate-200/80">
            <h2 className="text-2xl font-extrabold text-slate-950 mb-4 flex items-center gap-3">
              <Lock className="w-6 h-6 text-slate-800 shrink-0" />
              <span>2. How We Use Your Information</span>
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-4">
              Your data is exclusively processed for legitimate business operations, including:
            </p>
            <ul className="space-y-3 text-sm sm:text-base text-slate-700 font-medium">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <span>Evaluating technical project proposals and generating accurate scope estimates.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <span>Executing Non-Disclosure Agreements (NDAs) and Master Service Agreements (MSAs).</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <span>Providing technical customer support and ongoing infrastructure SLA monitoring.</span>
              </li>
            </ul>
          </div>

          <div className="pt-8 border-t border-slate-200/80">
            <h2 className="text-2xl font-extrabold text-slate-950 mb-4 flex items-center gap-3">
              <FileText className="w-6 h-6 text-slate-800 shrink-0" />
              <span>3. Data Security & Confidentiality</span>
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Emperor Smart Solutions adheres to strict enterprise security standards. All client repositories, project documentation, and proprietary code bases are protected with 256-bit AES encryption at rest and TLS 1.3 in transit. We do not sell, rent, or lease client data to third parties under any circumstances.
            </p>
          </div>

          <div className="pt-8 border-t border-slate-200/80">
            <h2 className="text-2xl font-extrabold text-slate-950 mb-4">
              4. Your Rights & Contact Information
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              You have the right to request access to, correction of, or deletion of your personal data stored with us. For inquiries regarding our privacy compliance, please email us at <a href="mailto:emperorsmartsolutions@gmail.com" className="font-bold text-slate-950 hover:underline">emperorsmartsolutions@gmail.com</a>.
            </p>
          </div>

        </div>
      </section>

      <Footer />
    </main>
  );
}
