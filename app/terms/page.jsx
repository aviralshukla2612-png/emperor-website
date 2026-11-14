import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Scale, FileCode2, ShieldAlert, Award, CheckCircle2 } from 'lucide-react';

export const metadata = {
  title: 'Terms & Conditions | Emperor Smart Solutions',
  description: 'Read the terms and conditions governing software development services, IP rights, and project engagements with Emperor Smart Solutions.',
};

export default function TermsPage() {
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
            <Scale className="w-3.5 h-3.5 text-blue-400" />
            <span>LEGAL & SERVICE AGREEMENTS</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-white leading-tight">
            Terms & Conditions
          </h1>
          <p className="mt-4 text-sm sm:text-base text-slate-300 max-w-2xl mx-auto font-normal">
            Last Updated: September 30, 2026. These terms govern the access and use of software engineering services provided by Emperor Smart Solutions Pvt Ltd.
          </p>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-10 max-w-4xl mx-auto">
        <div className="bg-white rounded-3xl border border-slate-200/90 shadow-xl shadow-slate-100/80 p-8 sm:p-12 space-y-10">
          
          <div>
            <h2 className="text-2xl font-extrabold text-slate-950 mb-4 flex items-center gap-3">
              <FileCode2 className="w-6 h-6 text-slate-800 shrink-0" />
              <span>1. Intellectual Property (IP) Ownership</span>
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Upon full settlement of invoices, all custom source code, software architectures, UI designs, and deliverables created by Emperor Smart Solutions Pvt Ltd for a client project become the exclusive intellectual property of the client, as stipulated in individual Statements of Work (SOW).
            </p>
          </div>

          <div className="pt-8 border-t border-slate-200/80">
            <h2 className="text-2xl font-extrabold text-slate-950 mb-4 flex items-center gap-3">
              <Award className="w-6 h-6 text-slate-800 shrink-0" />
              <span>2. Software Delivery & SLAs</span>
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-4">
              All engineering engagements follow agreed project milestones and sprint schedules. Service Level Agreements (SLAs) cover:
            </p>
            <ul className="space-y-3 text-sm sm:text-base text-slate-700 font-medium">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <span>Transparent bi-weekly code commits and automated continuous integration testing.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <span>Comprehensive quality assurance and user acceptance testing prior to production release.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <span>Post-launch warranty periods for bug fixes and stability optimization.</span>
              </li>
            </ul>
          </div>

          <div className="pt-8 border-t border-slate-200/80">
            <h2 className="text-2xl font-extrabold text-slate-950 mb-4 flex items-center gap-3">
              <ShieldAlert className="w-6 h-6 text-slate-800 shrink-0" />
              <span>3. Limitation of Liability</span>
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              In no event shall Emperor Smart Solutions Pvt Ltd be liable for indirect, incidental, special, or consequential damages resulting from third-party API changes, cloud provider downtime, or unauthorized client infrastructure modifications outside our managed control.
            </p>
          </div>

          <div className="pt-8 border-t border-slate-200/80">
            <h2 className="text-2xl font-extrabold text-slate-950 mb-4">
              4. Governing Law
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              These terms are governed by the laws of India. Any legal disputes arising under these terms shall be subject to the exclusive jurisdiction of the courts in Ahmedabad, Gujarat, India.
            </p>
          </div>

        </div>
      </section>

      <Footer />
    </main>
  );
}
