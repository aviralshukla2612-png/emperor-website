'use client';

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export default function AnimatedButton({
  children = "Let's Talk",
  href = '/contact',
  variant = 'primary', // 'primary' (gradient fill), 'outline' (gradient border), 'dark'
  showArrow = true,
  size = 'md',
  className = '',
  onClick,
  ...props
}) {
  const sizeClasses = {
    sm: 'h-[44px] px-6 text-[13.5px]',
    md: 'h-[52px] px-7 sm:px-8 text-[14.5px] sm:text-[15px]',
    lg: 'h-[58px] px-9 sm:px-10 text-[16px]',
  }[size] || 'h-[52px] px-8 text-[15px]';

  const variantClass = variant === 'outline'
    ? 'btn-unified-outline'
    : 'btn-unified-gradient';

  const textColorClass = variant === 'outline' ? 'text-white' : 'text-[#090A0D] font-bold';

  const content = (
    <span className={`relative z-10 flex items-center justify-center gap-1.5 font-bold tracking-tight select-none whitespace-nowrap ${textColorClass}`}>
      <span>{children}</span>
      {showArrow && (
        <span className="arrow-trail-wrapper flex items-center">
          <span className="arrow-trail-line" />
          <ArrowRight className="w-4 h-4 shrink-0 transition-transform duration-200" strokeWidth={2.5} />
        </span>
      )}
    </span>
  );

  const innerButton = (
    <div
      className={`group relative inline-flex items-center justify-center rounded-full cursor-pointer select-none transition-all duration-300 transform active:scale-[0.98] ${variantClass} ${sizeClasses} ${className}`}
      onClick={onClick}
      role="button"
      tabIndex={0}
      {...props}
    >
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
