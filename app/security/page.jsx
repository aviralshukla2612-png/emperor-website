import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { ShieldCheck, Lock, Server, Cpu, CheckCircle2 } from 'lucide-react';

export const metadata = {
  title: 'Enterprise Security Policy | Emperor Smart Solutions',
  description: 'Explore the cybersecurity frameworks, ISO compliance, zero-trust architecture, and data encryption standards at Emperor Smart Solutions.',
};

export default function SecurityPage() {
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
            <span>ENTERPRISE CYBERSECURITY</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-white leading-tight">
            Security Policy & Standards
          </h1>
          <p className="mt-4 text-sm sm:text-base text-slate-300 max-w-2xl mx-auto font-normal">
            Last Updated: September 30, 2026. Security is built into every line of code we write, from zero-trust architecture to ISO-certified infrastructure protection.
          </p>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-10 max-w-4xl mx-auto">
        <div className="bg-white rounded-3xl border border-slate-200/90 shadow-xl shadow-slate-100/80 p-8 sm:p-12 space-y-10">
          
          <div>
            <h2 className="text-2xl font-extrabold text-slate-950 mb-4 flex items-center gap-3">
              <Lock className="w-6 h-6 text-emerald-600 shrink-0" />
              <span>1. Zero-Trust Code & Infrastructure Architecture</span>
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              We mandate strict least-privilege access across all developer environments. Production secrets, API keys, and database credentials are managed via encrypted secret vaults (AWS Secrets Manager / HashiCorp Vault) with automated key rotation.
            </p>
          </div>

          <div className="pt-8 border-t border-slate-200/80">
            <h2 className="text-2xl font-extrabold text-slate-950 mb-4 flex items-center gap-3">
              <Server className="w-6 h-6 text-slate-800 shrink-0" />
              <span>2. Encryption & Data Isolation</span>
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-4">
              All client data pipelines, AI vector databases, and application data stores employ enterprise-grade cryptographic standards:
            </p>
            <ul className="space-y-3 text-sm sm:text-base text-slate-700 font-medium">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <span><strong>Data at Rest:</strong> AES-256 bit hardware-level disk encryption across all database instances.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <span><strong>Data in Transit:</strong> Mandatory TLS 1.3 encryption for all external web API traffic and microservice mesh calls.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <span><strong>Tenant Isolation:</strong> Multi-tenant isolation logic to prevent cross-account data exposure in cloud environments.</span>
              </li>
            </ul>
          </div>

          <div className="pt-8 border-t border-slate-200/80">
            <h2 className="text-2xl font-extrabold text-slate-950 mb-4 flex items-center gap-3">
              <Cpu className="w-6 h-6 text-slate-800 shrink-0" />
              <span>3. Continuous Vulnerability Scanning & Audits</span>
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Our DevSecOps pipelines run automated static code analysis (SAST), dynamic application security testing (DAST), and dependency vulnerability scans on every pull request prior to production deployment.
            </p>
          </div>

          <div className="pt-8 border-t border-slate-200/80">
            <h2 className="text-2xl font-extrabold text-slate-950 mb-4">
              4. Reporting Security Vulnerabilities
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              We welcome security researchers and clients to report potential security issues directly to our Security Operations Center (SOC) at <a href="mailto:emperorsmartsolutions@gmail.com" className="font-bold text-slate-950 hover:underline">emperorsmartsolutions@gmail.com</a>. We acknowledge all reports within 12 hours.
            </p>
          </div>

        </div>
      </section>

      <Footer />
    </main>
  );
}
