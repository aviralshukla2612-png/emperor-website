'use client';

import { useState } from 'react';
import { 
  Cloud, 
  Server, 
  Cpu, 
  Sparkles, 
  CheckCircle2, 
  Plus, 
  Minus, 
  ShieldCheck, 
  Layers, 
  Activity, 
  Workflow, 
  Lock 
} from 'lucide-react';
import Navbar from '../Navbar';
import Footer from '../Footer';
import ContactSection from '../ContactSection';
import AnimatedButton from '../ui/AnimatedButton';

const PILLARS = [
  {
    icon: Cloud,
    title: 'Multi-Cloud Architecture & IaC',
    subtitle: 'AWS, Azure & GCP Engineering',
    description: 'Design resilient multi-cloud infrastructure managed entirely via Infrastructure-as-Code (Terraform, CloudFormation) for automated, reproducible environment provisioning.'
  },
  {
    icon: Server,
    title: 'Kubernetes Container Orchestration',
    subtitle: 'EKS, AKS & GKE Management',
    description: 'Deploy production-ready Kubernetes clusters with automated zero-downtime rolling upgrades, node auto-scaling, horizontal pod scaling, and Helm chart lifecycle management.'
  },
  {
    icon: Workflow,
    title: 'CI/CD Pipeline & DevSecOps Automation',
    subtitle: 'Zero-Downtime Releases',
    description: 'Accelerate code deployment with automated GitHub Actions and GitLab CI pipelines, incorporating static security checks, container image scanning, and canary deployments.'
  },
  {
    icon: Activity,
    title: 'Site Reliability Engineering (SRE) & Observability',
    subtitle: '24/7 Monitoring & Incident Telemetry',
    description: 'Establish real-time observability with Prometheus, Grafana, Datadog, and OpenTelemetry to track P99 latency, error budgets, and system health metrics.'
  }
];

const CAPABILITIES = [
  {
    number: '01',
    title: 'Terraform Infrastructure Automation',
    description: 'Declarative IaC configurations for automated provisioning across AWS, Azure, and Google Cloud with state locking and security audits.',
    icon: Layers
  },
  {
    number: '02',
    title: 'Kubernetes Auto-Scaling',
    description: 'Elastic cluster setups configured with KEDA and HPA to automatically scale pods during peak traffic spikes.',
    icon: Cpu
  },
  {
    number: '03',
    title: 'High-Availability Database Clusters',
    description: 'Clustered PostgreSQL, MySQL, and Redis setups with multi-AZ failover, automated point-in-time backups, and read replicas.',
    icon: Server
  },
  {
    number: '04',
    title: 'Zero-Trust Cloud Governance',
    description: 'Strict IAM role policies, micro-segmented VPC networks, encrypted volume storage, and cloud WAF protection.',
    icon: ShieldCheck
  }
];

const FAQS = [
  {
    question: 'How do you guarantee 99.99% uptime for cloud infrastructure?',
    answer: 'We design multi-region fault-tolerant architectures featuring active-active load balancing, automated database failover, health check probes, and blue/green deployment strategy.'
  },
  {
    question: 'Can you optimize our cloud provider bill and reduce monthly spend?',
    answer: 'Yes. Our FinOps cloud audits identify underutilized compute instances, optimize spot/reserved instance allocations, and enforce automated auto-scaling rules to cut cloud spend by 30% to 50%.'
  },
  {
    question: 'What CI/CD tools do you use for automated deployments?',
    answer: 'We implement GitHub Actions, GitLab CI/CD, ArgoCD (for GitOps Kubernetes rollouts), Jenkins, and Terraform Cloud.'
  },
  {
    question: 'How do you handle disaster recovery and data backups?',
    answer: 'We configure automated cross-region snapshot backups, point-in-time database recovery, and documented RTO/RPO SLA failover runbooks.'
  }
];

export default function CloudDevOpsContent() {
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <div className="min-h-screen bg-[#ffffff] text-slate-900 selection:bg-slate-900 selection:text-white">
      <Navbar />

      <section className="relative pt-32 pb-20 sm:pt-40 sm:pb-28 px-4 sm:px-6 lg:px-10 bg-[#090d14] text-white overflow-hidden">
        <div className="absolute inset-0 pointer-events-none select-none" aria-hidden="true">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[400px] bg-gradient-to-b from-white/10 via-slate-400/5 to-transparent blur-3xl" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto">
          <div className="max-w-4xl">
            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/10 border border-white/20 backdrop-blur-md mb-6">
              <Sparkles className="w-3.5 h-3.5 text-slate-200 animate-pulse" />
              <span className="text-[11.5px] font-bold tracking-[0.22em] text-slate-200 uppercase">
                CLOUD &amp; DEVOPS INFRASTRUCTURE
              </span>
            </div>

            <h1 className="text-4xl sm:text-6xl lg:text-[62px] font-extrabold tracking-tight text-white leading-[1.1]">
              <span>Resilient Cloud &amp; </span>
              <span className="bg-gradient-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-transparent">
                Kubernetes DevOps Engineering
              </span>
            </h1>

            <p className="mt-6 text-lg sm:text-xl text-slate-300 leading-relaxed max-w-3xl font-normal">
              Architect scalable, fault-tolerant infrastructure across AWS, Azure, and GCP. Accelerate release velocity with zero-downtime CI/CD pipelines and 99.99% uptime guarantees.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4 sm:gap-6">
              <AnimatedButton href="/contact" size="md" showArrow={true}>
                Request a Cloud Audit
              </AnimatedButton>
              <div className="flex items-center gap-2 text-sm text-slate-300 font-medium">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>Terraform IaC &amp; Kubernetes Native</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pillars */}
      <section className="py-16 sm:py-24 px-4 sm:px-6 lg:px-10 bg-[#f8fafc] border-t border-slate-200/80">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl mb-14">
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-950">
              <span>Cloud Infrastructure Built for </span>
              <span className="bg-gradient-to-r from-slate-950 via-slate-700 to-slate-400 bg-clip-text text-transparent">
                Maximum Uptime &amp; Speed
              </span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {PILLARS.map((pillar, idx) => {
              const IconComp = pillar.icon;
              return (
                <div 
                  key={idx}
                  className="group p-8 rounded-3xl bg-white border border-slate-200/90 shadow-[0_4px_20px_rgba(0,0,0,0.03)] hover:shadow-[0_16px_36px_-10px_rgba(0,0,0,0.08)] hover:border-slate-300 transition-all duration-300"
                >
                  <div className="w-12 h-12 rounded-2xl bg-slate-900 text-white flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                    <IconComp className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-950 mb-1 tracking-tight">
                    {pillar.title}
                  </h3>
                  <span className="inline-block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">
                    {pillar.subtitle}
                  </span>
                  <p className="text-sm text-slate-600 leading-relaxed font-normal">
                    {pillar.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Capabilities Dark Grid */}
      <section className="py-20 sm:py-28 px-4 sm:px-6 lg:px-10 bg-[#090d14] text-white border-t border-white/10">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl mb-16">
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-tight">
              Cloud Infrastructure Capabilities
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {CAPABILITIES.map((item) => {
              const IconComponent = item.icon;
              return (
                <div 
                  key={item.number}
                  className="p-8 rounded-[26px] bg-[#0d121d] border border-white/15 hover:border-white/30 transition-all duration-300 group"
                >
                  <div className="flex items-center justify-between mb-6">
                    <span className="font-mono text-3xl font-extrabold text-slate-500 group-hover:text-white transition-colors">
                      {item.number}
                    </span>
                    <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white">
                      <IconComponent className="w-5 h-5" />
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3 tracking-tight">
                    {item.title}
                  </h3>
                  <p className="text-sm text-slate-300 leading-relaxed font-normal">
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
              Cloud &amp; DevOps FAQs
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
