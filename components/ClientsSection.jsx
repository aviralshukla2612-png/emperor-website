'use client';

import { Layers, Box, Triangle, CircleDashed, Cloud, Cpu, Globe } from 'lucide-react';

const CLIENTS = [
  { name: 'ACME Corp', icon: Layers },
  { name: 'STRIPE', icon: Box },
  { name: 'VERCEL', icon: Triangle },
  { name: 'ORACLE', icon: CircleDashed },
  { name: 'CLOUDFLARE', icon: Cloud },
  { name: 'INTEL', icon: Cpu },
  { name: 'ATLASSIAN', icon: Globe },
];

export default function ClientsSection() {
  return (
    <section className="py-8 border-y border-white/5 bg-white/[0.02] overflow-hidden">
      <div className="relative overflow-hidden flex">
        <div className="animate-marquee flex items-center gap-16 whitespace-nowrap px-8">
          {[...CLIENTS, ...CLIENTS, ...CLIENTS].map((client, idx) => {
            const IconComponent = client.icon;
            return (
              <div
                key={idx}
                className="text-lg font-display font-semibold tracking-tighter text-slate-400 opacity-60 hover:opacity-100 hover:text-[#fbbf24] transition-all duration-300 flex items-center gap-3 cursor-pointer"
              >
                <IconComponent className="w-5 h-5 text-[#7c3aed]" />
                <span>{client.name}</span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
