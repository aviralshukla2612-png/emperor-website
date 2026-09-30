'use client';

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export default function AnimatedButton({
  children = "Let's Talk",
  href = '/contact',
  variant = 'primary',
  showArrow = true,
  size = 'md',
  className = '',
  onClick,
  ...props
}) {
  const sizeClasses = {
    sm: 'h-[46px] sm:h-[50px] px-6 sm:px-7 text-[14px]',
    md: 'h-[54px] sm:h-[58px] px-7 sm:px-8 text-[15px] sm:text-[16px]',
    lg: 'h-[58px] sm:h-[62px] px-8 sm:px-10 text-[16px]',
  }[size] || 'h-[56px] px-8 text-[15px]';

  const content = (
    <span className="relative z-10 flex items-center justify-center gap-2.5 font-medium tracking-tight text-white select-none whitespace-nowrap">
      <span>{children}</span>
      {showArrow && (
        <ArrowRight 
          className="w-4 h-4 transition-transform duration-300 ease-out group-hover:translate-x-[6px] shrink-0" 
          strokeWidth={2.2} 
        />
      )}
    </span>
  );

  const innerButton = (
    <div
      className={`group relative inline-flex items-center justify-center rounded-full overflow-hidden cursor-pointer select-none transition-all duration-300 transform active:scale-[0.98] hover:-translate-y-[2px] hover:scale-[1.02] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#090d16] emperor-master-cta ${sizeClasses} ${className}`}
      onClick={onClick}
      role="button"
      tabIndex={0}
      {...props}
    >
      {/* 1. BASE DARK OBSIDIAN LAYER */}
      <span className="absolute inset-0 bg-gradient-to-b from-[#131926] via-[#0b101a] to-[#05070b] rounded-full z-0" />

      {/* 2. RICH METALLIC SILVER-CHROME HOVER GRADIENT */}
      <span className="absolute inset-0 rounded-full emperor-master-gradient z-[1]" />

      {/* 3. PROMINENT CHROME LIQUID LIGHT SWEEP */}
      <span className="absolute inset-0 rounded-full emperor-master-light-sweep z-[2] pointer-events-none" />

      {/* 4. MULTI-PARTICLE FLOW FIELD (18 Flowing Silver & White Cosmic Particles) */}
      <span className="absolute inset-0 rounded-full emperor-master-particles z-[3] pointer-events-none overflow-hidden" aria-hidden="true">
        <span className="particle particle-1" />
        <span className="particle particle-2" />
        <span className="particle particle-3" />
        <span className="particle particle-4" />
        <span className="particle particle-5" />
        <span className="particle particle-6" />
        <span className="particle particle-7" />
        <span className="particle particle-8" />
        <span className="particle particle-9" />
        <span className="particle particle-10" />
        <span className="particle particle-11" />
        <span className="particle particle-12" />
        <span className="particle particle-13" />
        <span className="particle particle-14" />
        <span className="particle particle-15" />
        <span className="particle particle-16" />
        <span className="particle particle-17" />
        <span className="particle particle-18" />
      </span>

      {/* 5. HIGH-CONTRAST ILLUMINATED SILVER BORDER */}
      <span className="absolute inset-0 rounded-full emperor-master-border z-[4] pointer-events-none" />

      {/* 6. BUTTON CONTENT (STABLE WHITE TYPOGRAPHY) */}
      {content}
    </div>
  );

  if (href) {
    return (
      <Link href={href} className="inline-block no-underline">
        {innerButton}
      </Link>
    );
  }

  return innerButton;
}
