'use client';

// 1. RAG As A Service: Purple Cloud with Gear (Exact match to screenshot)
export const RagIcon = ({ className = 'w-6 h-6' }) => (
  <svg className={`${className} shrink-0 text-purple-600`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z" />
    <circle cx="12" cy="14" r="2" />
    <path d="M12 11v1m0 4v1m-3-3h1m4 0h1" />
  </svg>
);

// 2. Applied AI Services: Green Cloud with AI Chip (Exact match to screenshot)
export const AppliedAiIcon = ({ className = 'w-6 h-6' }) => (
  <svg className={`${className} shrink-0 text-emerald-600`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z" />
    <rect x="9.5" y="11.5" width="5" height="5" rx="1" />
    <path d="M12 9.5v2m0 5v2m-2.5-4.5h-2m7 0h-2" />
  </svg>
);

// 3. BI Solutions: Blue Lightbulb with checkmark & network nodes (Exact match to screenshot)
export const BiSolutionsIcon = ({ className = 'w-6 h-6' }) => (
  <svg className={`${className} shrink-0 text-blue-600`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="5" />
    <path d="m10.5 12 1 1 2-2" />
    <path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
    <circle cx="12" cy="2" r="1" fill="currentColor" />
    <circle cx="2" cy="12" r="1" fill="currentColor" />
    <circle cx="22" cy="12" r="1" fill="currentColor" />
    <circle cx="12" cy="22" r="1" fill="currentColor" />
  </svg>
);

// 4. Software Development: Layers / Stacked Engine
export const SoftwareIcon = ({ className = 'w-6 h-6' }) => (
  <svg className={`${className} shrink-0 text-slate-800`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="12 2 2 7 12 12 22 7 12 2" />
    <polyline points="2 17 12 22 22 17" />
    <polyline points="2 12 12 17 22 12" />
  </svg>
);

// 5. SEO & Digital Growth: Search & Trending Line
export const SeoIcon = ({ className = 'w-6 h-6' }) => (
  <svg className={`${className} shrink-0 text-orange-600`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="11" cy="11" r="8" />
    <line x1="21" y1="21" x2="16.65" y2="16.65" />
    <path d="m8 13 2.5-2.5 2 2 3.5-3.5" />
    <polyline points="13 9 16 9 16 12" />
  </svg>
);

// 6. Trading Solutions: Candlestick & Analytics
export const TradingIcon = ({ className = 'w-6 h-6' }) => (
  <svg className={`${className} shrink-0 text-teal-600`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <line x1="18" y1="20" x2="18" y2="10" />
    <line x1="12" y1="20" x2="12" y2="4" />
    <line x1="6" y1="20" x2="6" y2="14" />
    <rect x="4.5" y="14" width="3" height="4" rx="0.5" fill="currentColor" fillOpacity="0.2" />
    <rect x="10.5" y="6" width="3" height="10" rx="0.5" fill="currentColor" fillOpacity="0.2" />
    <rect x="16.5" y="10" width="3" height="7" rx="0.5" fill="currentColor" fillOpacity="0.2" />
  </svg>
);

export default function ServiceIcon({ type, className = 'w-6 h-6' }) {
  switch (type) {
    case 'rag':
      return <RagIcon className={className} />;
    case 'applied-ai':
      return <AppliedAiIcon className={className} />;
    case 'bi':
      return <BiSolutionsIcon className={className} />;
    case 'software':
      return <SoftwareIcon className={className} />;
    case 'seo':
      return <SeoIcon className={className} />;
    case 'trading':
      return <TradingIcon className={className} />;
    default:
      return <RagIcon className={className} />;
  }
}
