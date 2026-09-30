'use client';

export const PhpLogo = ({ className = "w-4 h-4 shrink-0" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none">
    <ellipse cx="12" cy="12" rx="10" ry="6" fill="#777BB4" />
    <text x="5.5" y="14.5" fill="#ffffff" fontSize="7" fontWeight="bold" fontFamily="sans-serif">PHP</text>
  </svg>
);

export const LaravelLogo = ({ className = "w-4 h-4 shrink-0" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none">
    <path d="M12 2L3 7v10l9 5 9-5V7l-9-5z" stroke="#FF2D20" strokeWidth="2" fill="none" />
    <line x1="12" y1="2" x2="12" y2="12" stroke="#FF2D20" strokeWidth="2" />
    <line x1="12" y1="12" x2="21" y2="7" stroke="#FF2D20" strokeWidth="2" />
    <line x1="12" y1="12" x2="3" y2="7" stroke="#FF2D20" strokeWidth="2" />
  </svg>
);

export const CodeIgniterLogo = ({ className = "w-4 h-4 shrink-0" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none">
    <path d="M12 2C7 6 4 10 4 15c0 4.4 3.6 8 8 8s8-3.6 8-8c0-5-3-9-8-13z" fill="#EE4323" />
    <path d="M12 6c-3 3-5 5.5-5 8.5 0 2.8 2.2 5 5 5s5-2.2 5-5c0-3-2-5.5-5-8.5z" fill="#F7931E" />
  </svg>
);

export const NodeJsLogo = ({ className = "w-4 h-4 shrink-0" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none">
    <polygon points="12,2 21,7 21,17 12,22 3,17 3,7" fill="#339933" />
    <text x="5" y="15" fill="#ffffff" fontSize="6.5" fontWeight="bold" fontFamily="sans-serif">node</text>
  </svg>
);

export const ReactLogo = ({ className = "w-4 h-4 shrink-0" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none">
    <ellipse cx="12" cy="12" rx="9" ry="3.5" stroke="#00D8FF" strokeWidth="1.5" />
    <ellipse cx="12" cy="12" rx="9" ry="3.5" stroke="#00D8FF" strokeWidth="1.5" transform="rotate(60 12 12)" />
    <ellipse cx="12" cy="12" rx="9" ry="3.5" stroke="#00D8FF" strokeWidth="1.5" transform="rotate(120 12 12)" />
    <circle cx="12" cy="12" r="1.8" fill="#00D8FF" />
  </svg>
);

export const VueLogo = ({ className = "w-4 h-4 shrink-0" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none">
    <polygon points="12,22 2,4 6,4 12,14 18,4 22,4" fill="#41B883" />
    <polygon points="12,15 6,4 9,4 12,9 15,4 18,4" fill="#34495E" />
  </svg>
);

export const NextJsLogo = ({ className = "w-4 h-4 shrink-0" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none">
    <circle cx="12" cy="12" r="9.5" fill="#000000" />
    <path d="M9 7.5v9M15 7.5l-6 9M15 7.5v9" stroke="#ffffff" strokeWidth="1.8" strokeLinecap="round" />
  </svg>
);

export const PythonLogo = ({ className = "w-4 h-4 shrink-0" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none">
    <path d="M11.9 2C8.2 2 8.4 3.6 8.4 3.6v2.6h3.6v.9H4.8s-2.8 0-2.8 3.8 2.5 3.6 2.5 3.6h1.5v-1.8s-.1-2.1 2.1-2.1h3.6s2 0 2-2V4s.3-2-2.3-2z" fill="#387EB8" />
    <path d="M12.1 22c3.7 0 3.5-1.6 3.5-1.6v-2.6h-3.6v-.9h7.2s2.8 0 2.8-3.8-2.5-3.6-2.5-3.6h-1.5v1.8s.1 2.1-2.1 2.1H12s-2 0-2 2V20s-.3 2 2.1 2z" fill="#FFE052" />
  </svg>
);

export const DjangoLogo = ({ className = "w-4 h-4 shrink-0" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none">
    <rect width="24" height="24" rx="4" fill="#0C4B33" />
    <text x="4" y="16.5" fill="#ffffff" fontSize="9" fontWeight="bold" fontFamily="serif">dj</text>
  </svg>
);

export const AspNetLogo = ({ className = "w-4 h-4 shrink-0" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none">
    <rect width="24" height="24" rx="4" fill="#512BD4" />
    <text x="3" y="15.5" fill="#ffffff" fontSize="8" fontWeight="bold" fontFamily="sans-serif">.NET</text>
  </svg>
);

export const AngularLogo = ({ className = "w-4 h-4 shrink-0" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none">
    <polygon points="12,2 21,5 19.5,17 12,22 4.5,17 3,5" fill="#DD0031" />
    <polygon points="12,4 19,6.5 18,16 12,20 6,16 5,6.5" fill="#C3002F" />
    <path d="M12 6.5L8 16h2.2l.8-2h6l.8 2H20L12 6.5zm-1 5.5l1-2.5 1 2.5h-2z" fill="#ffffff" />
  </svg>
);

export const AndroidLogo = ({ className = "w-4 h-4 shrink-0" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none">
    <path d="M6 10a6 6 0 0 1 12 0H6z" fill="#3DDC84" />
    <circle cx="9" cy="7.5" r="0.8" fill="#ffffff" />
    <circle cx="15" cy="7.5" r="0.8" fill="#ffffff" />
    <rect x="6" y="11" width="12" height="7" rx="1.5" fill="#3DDC84" />
  </svg>
);

export const AppleLogo = ({ className = "w-4 h-4 shrink-0" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none">
    <path d="M18.7 13.5c0-2.8 2.3-4.1 2.4-4.2-1.3-1.9-3.3-2.1-4-2.2-1.7-.2-3.4 1-4.3 1-.9 0-2.2-.9-3.6-.9-1.9 0-3.6 1.1-4.5 2.8-2 3.3-.5 8.3 1.4 11 1 1.4 2.1 2.9 3.6 2.9 1.5 0 2-.9 3.8-.9 1.7 0 2.2.9 3.8.9 1.6 0 2.6-1.4 3.5-2.8 1.1-1.6 1.6-3.2 1.6-3.3-.1-.1-3.7-1.4-3.7-4.3z" fill="#ffffff" />
  </svg>
);

export const FlutterLogo = ({ className = "w-4 h-4 shrink-0" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none">
    <path d="M14 2L4 12l3 3 13-13h-6z" fill="#02569B" />
    <path d="M14 12l-6 6 3 3 9-9h-6z" fill="#0175C2" />
    <path d="M11 15l3 3-3 3-3-3 3-3z" fill="#13B9FD" />
  </svg>
);
