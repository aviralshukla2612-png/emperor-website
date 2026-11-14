'use client';

import AnimatedCounter from './ui/AnimatedCounter';

// VERIFIED EMPEROR STATS DIRECTLY FROM CORPORATE DOSSIER WITH USER LOGO ASSETS
const STATS = [
  {
    id: 'projects',
    label: 'Projects Delivered',
    numericValue: 100,
    suffix: '+',
    value: '100+',
    icon: '/logo/pd.png',
    glowColor: 'rgba(37, 99, 235, 0.4)'
  },
  {
    id: 'clients',
    label: 'Happy Clients',
    numericValue: 100,
    suffix: '+',
    value: '100+',
    icon: '/logo/hc.png',
    glowColor: 'rgba(6, 182, 212, 0.4)'
  },
  {
    id: 'technologies',
    label: 'Core Technologies',
    numericValue: 20,
    suffix: '+',
    value: '20+',
    icon: '/logo/ct.png',
    glowColor: 'rgba(168, 85, 247, 0.4)'
  },
  {
    id: 'industries',
    label: 'Industry Sectors',
    numericValue: 10,
    suffix: '+',
    value: '10+',
    icon: '/logo/is.png',
    glowColor: 'rgba(249, 115, 22, 0.4)'
  }
];

export default function StatsSection() {
  return (
    <section 
      id="stats" 
      className="relative z-10 bg-gradient-to-r from-[#D8DCE2] via-[#C8CDD4] to-[#BCC2CB] py-12 sm:py-16 border-y-2 border-[#7E8896] text-[#090A0D] overflow-hidden shadow-[inset_0_2px_4px_rgba(255,255,255,0.7),0_20px_50px_rgba(0,0,0,0.4),0_-20px_50px_rgba(0,0,0,0.4)]"
    >
      {/* Top High-Contrast Glowing Separator Border */}
      <div 
        className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-white to-transparent shadow-[0_0_15px_rgba(255,255,255,0.9)] z-20 pointer-events-none" 
        aria-hidden="true" 
      />
      <div 
        className="absolute top-0 inset-x-0 h-10 bg-gradient-to-b from-black/20 to-transparent z-10 pointer-events-none" 
        aria-hidden="true" 
      />

      {/* Bottom High-Contrast Glowing Separator Border */}
      <div 
        className="absolute bottom-0 inset-x-0 h-10 bg-gradient-to-t from-black/20 to-transparent z-10 pointer-events-none" 
        aria-hidden="true" 
      />
      <div 
        className="absolute bottom-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-white to-transparent shadow-[0_0_15px_rgba(255,255,255,0.9)] z-20 pointer-events-none" 
        aria-hidden="true" 
      />

      {/* Specular Ambient Glow for High-End Metallic Sheen */}
      <div 
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,0.55)_0%,transparent_70%)] pointer-events-none" 
        aria-hidden="true" 
      />
      {/* Metallic Faceted Polygonal Texture from /logo/bg.png */}
      <div 
        className="absolute inset-0 bg-cover bg-center opacity-25 mix-blend-overlay pointer-events-none" 
        style={{ backgroundImage: "url('/logo/bg.png')" }}
        aria-hidden="true" 
      />
      <div 
        className="absolute inset-0 bg-gradient-to-b from-[#B8BFC8]/25 via-transparent to-[#A8B0BC]/35 pointer-events-none" 
        aria-hidden="true" 
      />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        {/* Frosted Glassmorphism Panel on Silver Background */}
        <div className="rounded-2xl sm:rounded-3xl p-5 sm:p-7 backdrop-blur-xl bg-white/50 border border-white/80 shadow-[0_15px_35px_rgba(0,0,0,0.06),0_1px_3px_rgba(0,0,0,0.05)]">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 divide-y sm:divide-y-0 sm:divide-x divide-black/10">
            {STATS.map((stat, idx) => (
              <div 
                key={stat.id} 
                className={`flex items-center gap-3.5 sm:gap-4 text-left ${
                  idx > 0 ? 'sm:pl-6 pt-3 sm:pt-0' : ''
                }`}
              >
                {/* User's Exact Custom Brand Icon */}
                <div 
                  className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl flex items-center justify-center shrink-0 transition-transform duration-300 hover:scale-110 select-none"
                  style={{ filter: `drop-shadow(0 6px 14px ${stat.glowColor})` }}
                >
                  <img 
                    src={stat.icon} 
                    alt={stat.label} 
                    className="w-full h-full object-contain rounded-xl"
                    loading="lazy"
                  />
                </div>

                {/* Stat Numbers & Label */}
                <div>
                  <div className="text-xs sm:text-[12.5px] font-semibold text-[#475569] tracking-tight">
                    {stat.label}
                  </div>
                  <div className="text-2xl sm:text-3xl font-extrabold text-[#090A0D] tracking-tight mt-0.5">
                    <AnimatedCounter 
                      end={stat.numericValue} 
                      suffix={stat.suffix} 
                      value={stat.value} 
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
