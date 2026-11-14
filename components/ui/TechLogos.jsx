import React from 'react';

// Azure
export const AzureLogo = ({ className = "w-10 h-10" }) => (
  <svg className={className} viewBox="0 0 32 32" fill="none">
    <path d="M17.4 3.5L7.6 22H15.2L21.4 28.5H27L17.4 3.5Z" fill="#0078D4" />
    <path d="M17.4 3.5L3.5 23.5H10.5L17.4 3.5Z" fill="#50E6FF" opacity="0.85" />
  </svg>
);

// AWS
export const AwsLogo = ({ className = "w-12 h-10" }) => (
  <svg className={className} viewBox="0 0 64 40" fill="none">
    <path d="M18.8 21.6c0-1.8 1.2-3.1 3.2-3.1 1.9 0 3.2 1.3 3.2 3.1v6.2c0 1.8-1.3 3.1-3.2 3.1-2 0-3.2-1.3-3.2-3.1v-6.2zm-4.2-8.5h4.2v2.8c1.2-2 3.2-3.2 5.8-3.2 4.2 0 6.6 3 6.6 7.4v7.7c0 4.4-2.4 7.4-6.6 7.4-2.6 0-4.6-1.2-5.8-3.2v2.8h-4.2V13.1zm21.4 0h4.2l3.4 12 3.6-12h4.2l3.6 12 3.4-12h4.2l-5.6 19.1h-4.2l-3.6-11.6-3.6 11.6h-4.2l-5.4-19.1z" fill="#232F3E" />
    <path d="M10 32.5c11 5.5 27 5.5 38 0" stroke="#FF9900" strokeWidth="3" strokeLinecap="round" />
    <path d="M49 32.5l-4-3v6l4-3z" fill="#FF9900" />
  </svg>
);

// SQS
export const SqsLogo = ({ className = "w-10 h-10" }) => (
  <svg className={className} viewBox="0 0 32 32" fill="none">
    <polygon points="16,3 28,9.5 28,22.5 16,29 4,22.5 4,9.5" fill="#D9A74A" />
    <polygon points="16,6 25,11 25,21 16,26 7,21 7,11" fill="#F5C05B" />
    <rect x="11" y="13.5" width="10" height="5" rx="1" fill="#8C651E" />
  </svg>
);

// DynamoDB
export const DynamoDbLogo = ({ className = "w-10 h-10" }) => (
  <svg className={className} viewBox="0 0 32 32" fill="none">
    <rect x="6" y="4" width="20" height="24" rx="4" fill="#3B48CC" />
    <path d="M18 8l-7 8h6l-3 8 9-9.5h-5.5l3-6.5z" fill="#59D4FF" />
  </svg>
);

// S3
export const S3Logo = ({ className = "w-10 h-10" }) => (
  <svg className={className} viewBox="0 0 32 32" fill="none">
    <path d="M6 8c0-2.2 4.5-4 10-4s10 1.8 10 4v16c0 2.2-4.5 4-10 4S6 26.2 6 24V8z" fill="#E05243" />
    <ellipse cx="16" cy="8" rx="10" ry="4" fill="#F8796C" />
    <path d="M6 16c0 2.2 4.5 4 10 4s10-1.8 10-4" stroke="#ffffff" strokeWidth="1.8" />
  </svg>
);

// SNS
export const SnsLogo = ({ className = "w-10 h-10" }) => (
  <svg className={className} viewBox="0 0 32 32" fill="none">
    <polygon points="16,3 28,9.5 28,22.5 16,29 4,22.5 4,9.5" fill="#C78A3A" />
    <circle cx="16" cy="16" r="5" fill="#FDE047" />
    <path d="M16 8v3M16 21v3M8 16h3M21 16h3" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

// DocumentDB
export const DocumentDbLogo = ({ className = "w-10 h-10" }) => (
  <svg className={className} viewBox="0 0 32 32" fill="none">
    <rect x="6" y="4" width="20" height="24" rx="5" fill="#2563EB" />
    <text x="8" y="21" fill="#ffffff" fontSize="13" fontWeight="bold" fontFamily="monospace">{'{ }'}</text>
  </svg>
);

// CloudFront
export const CloudFrontLogo = ({ className = "w-10 h-10" }) => (
  <svg className={className} viewBox="0 0 32 32" fill="none">
    <path d="M16 4L4 10v12l12 6 12-6V10L16 4z" fill="#4F46E5" />
    <path d="M16 8l8 4v8l-8 4-8-4v-8l8-4z" fill="#818CF8" />
  </svg>
);

// Google Cloud Run
export const GcpLogo = ({ className = "w-10 h-10" }) => (
  <svg className={className} viewBox="0 0 32 32" fill="none">
    <path d="M16 4l10 5.8v11.6L16 27.2l-10-5.8V9.8L16 4z" fill="#4285F4" />
    <polygon points="16,9 22,12.5 22,19.5 16,23 10,19.5 10,12.5" fill="#ffffff" />
    <polygon points="16,11 20,13.3 20,18.7 16,21 12,18.7 12,13.3" fill="#EA4335" />
  </svg>
);

// Express.js
export const ExpressLogo = ({ className = "w-10 h-10" }) => (
  <svg className={className} viewBox="0 0 100 60" fill="none">
    <text x="50" y="42" textAnchor="middle" fill="#000000" fontSize="42" fontWeight="300" fontFamily="sans-serif">ex</text>
  </svg>
);

// NestJS
export const NestjsLogo = ({ className = "w-10 h-10" }) => (
  <svg className={className} viewBox="0 0 100 100" fill="none">
    <path d="M50 10C25 10 15 30 18 55C22 75 35 88 50 88C65 88 78 75 82 55C85 30 75 10 50 10Z" fill="#E0234E"/>
    <path d="M50 25C40 25 32 38 35 55C37 65 43 72 50 72C57 72 63 65 65 55C68 38 60 25 50 25Z" fill="#FFFFFF"/>
  </svg>
);

// GraphQL
export const GraphQlLogo = ({ className = "w-10 h-10" }) => (
  <svg className={className} viewBox="0 0 100 100" fill="none">
    <polygon points="50,10 85,30 85,70 50,90 15,70 15,30" stroke="#E10098" strokeWidth="6" fill="none"/>
    <circle cx="50" cy="10" r="7" fill="#E10098"/>
    <circle cx="85" cy="30" r="7" fill="#E10098"/>
    <circle cx="85" cy="70" r="7" fill="#E10098"/>
    <circle cx="50" cy="90" r="7" fill="#E10098"/>
    <circle cx="15" cy="70" r="7" fill="#E10098"/>
    <circle cx="15" cy="30" r="7" fill="#E10098"/>
  </svg>
);

// Go (Golang)
export const GoLogo = ({ className = "w-10 h-10" }) => (
  <svg className={className} viewBox="0 0 100 100" fill="none">
    <rect width="100" height="100" rx="16" fill="#00ADD8"/>
    <text x="50" y="62" textAnchor="middle" fill="#FFFFFF" fontSize="36" fontWeight="bold" fontFamily="sans-serif">GO</text>
  </svg>
);

// React Logo
export const ReactLogo = ({ className = "w-10 h-10" }) => (
  <svg className={className} viewBox="-11.5 -10.23174 23 20.46348" fill="none">
    <circle cx="0" cy="0" r="2.05" fill="#61dafb"/>
    <g stroke="#61dafb" strokeWidth="1" fill="none">
      <ellipse rx="11" ry="4.2"/>
      <ellipse rx="11" ry="4.2" transform="rotate(60)"/>
      <ellipse rx="11" ry="4.2" transform="rotate(120)"/>
    </g>
  </svg>
);

// Next.js Logo
export const NextjsLogo = ({ className = "w-10 h-10" }) => (
  <svg className={className} viewBox="0 0 180 180" fill="none">
    <mask id="mask0_1" style={{ maskType: 'alpha' }} maskUnits="userSpaceOnUse" x="0" y="0" width="180" height="180">
      <circle cx="90" cy="90" r="90" fill="black"/>
    </mask>
    <g mask="url(#mask0_1)">
      <circle cx="90" cy="90" r="90" fill="black"/>
      <path d="M149.508 157.52L69.142 54H54V125.97H66.8136V69.7564L139.999 164.839C143.333 162.614 146.509 160.16 149.508 157.52Z" fill="white"/>
      <rect x="115" y="54" width="13" height="72" fill="white"/>
    </g>
  </svg>
);
export const NextJsLogo = NextjsLogo;

// TypeScript Logo
export const TypescriptLogo = ({ className = "w-10 h-10" }) => (
  <svg className={className} viewBox="0 0 100 100" fill="none">
    <rect width="100" height="100" rx="16" fill="#3178C6"/>
    <path d="M60 70c0 4.5 3 6 7 6 5 0 8-3 8-7 0-10-18-6-18-18 0-6 5-11 14-11 7 0 12 3 14 7l-5 4c-2-3-5-5-9-5-4 0-7 2-7 5 0 9 18 5 18 18 0 7-5 12-15 12-8 0-14-4-16-9l5-4zM32 45h20v6h-7v30h-6V51h-7v-6z" fill="white"/>
  </svg>
);

// Node.js Logo
export const NodejsLogo = ({ className = "w-10 h-10" }) => (
  <svg className={className} viewBox="0 0 32 32" fill="none">
    <path d="M16 2L2 10v12l14 8 14-8V10L16 2z" fill="#5FA04E"/>
    <path d="M16 5.5L5 11.8v8.4l11 6.3 11-6.3v-8.4L16 5.5z" fill="#336633"/>
  </svg>
);
export const NodeJsLogo = NodejsLogo;

// Python Logo
export const PythonLogo = ({ className = "w-10 h-10" }) => (
  <svg className={className} viewBox="0 0 110 110" fill="none">
    <path d="M54.5 7C28.4 7 29.8 18.3 29.8 18.3l.1 11.7h25.4v3.6H20.1S7 32 7 58.2c0 26.1 11.4 25.1 11.4 25.1h6.8v-9.6s-.4-11.4 11.4-11.4h25.1s10.9.2 10.9-10.7V25.3S74.4 7 54.5 7zm-14 8.2a4 4 0 110 8 4 4 0 010-8z" fill="#3776AB"/>
    <path d="M55.5 103c26.1 0 24.7-11.3 24.7-11.3l-.1-11.7H54.7v-3.6h35.2s13.1 1.5 13.1-24.7c0-26.1-11.4-25.1-11.4-25.1h-6.8v9.6s.4 11.4-11.4 11.4H48.3s-10.9-.2-10.9 10.7v26.3S35.6 103 55.5 103zm14-8.2a4 4 0 110-8 4 4 0 010 8z" fill="#FFD43B"/>
  </svg>
);

// PostgreSQL Logo
export const PostgresLogo = ({ className = "w-10 h-10" }) => (
  <svg className={className} viewBox="0 0 64 64" fill="none">
    <path d="M32 4C16.5 4 4 16.5 4 32s12.5 28 28 28 28-12.5 28-28S47.5 4 32 4z" fill="#336791"/>
    <path d="M42 22c-2.5-3-7-4.5-12-4.5-9 0-14 6-14 14.5s5 15 14 15c5 0 9.5-1.5 12-4.5" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round"/>
  </svg>
);

// MongoDB Logo
export const MongoDbLogo = ({ className = "w-10 h-10" }) => (
  <svg className={className} viewBox="0 0 32 32" fill="none">
    <path d="M16 2s-6 8.5-6 15c0 4.5 3 8 6 9 3-1 6-4.5 6-9 0-6.5-6-15-6-15z" fill="#13AA52"/>
    <path d="M16 2v24c.2 0 .4 0 .5-.1 2.8-1 5.5-4.3 5.5-8.9 0-6.5-6-15-6-15z" fill="#116149"/>
  </svg>
);

// Redis Logo
export const RedisLogo = ({ className = "w-10 h-10" }) => (
  <svg className={className} viewBox="0 0 32 32" fill="none">
    <polygon points="16,3 29,10 29,22 16,29 3,22 3,10" fill="#DC382D"/>
    <polygon points="16,6 26,11.5 26,20.5 16,26 6,20.5 6,11.5" fill="#A41E11"/>
  </svg>
);

// OpenAI Logo
export const OpenAiLogo = ({ className = "w-10 h-10" }) => (
  <svg className={className} viewBox="0 0 100 100" fill="none">
    <path d="M28.5 38.8a18.3 18.3 0 011.3-12.4 18.5 18.5 0 0116.4-10.2 18.6 18.6 0 0113.6 5.8 18.3 18.3 0 0112.4-1.3 18.5 18.5 0 0115.1 12 18.6 18.6 0 01-5.7 13.6 18.3 18.3 0 011.3 12.4 18.5 18.5 0 01-16.4 10.2 18.6 18.6 0 01-13.6-5.8 18.3 18.3 0 01-12.4 1.3 18.5 18.5 0 01-15.1-12 18.6 18.6 0 015.7-13.6z" fill="#10A37F"/>
  </svg>
);

// Hugging Face Logo
export const HuggingFaceLogo = ({ className = "w-10 h-10" }) => (
  <svg className={className} viewBox="0 0 100 100" fill="none">
    <circle cx="50" cy="50" r="44" fill="#FFD21E"/>
    <circle cx="36" cy="42" r="5" fill="#222222"/>
    <circle cx="64" cy="42" r="5" fill="#222222"/>
    <path d="M34 60 C38 72, 62 72, 66 60" stroke="#222222" strokeWidth="4" strokeLinecap="round" fill="none"/>
  </svg>
);

// LangChain Logo
export const LangChainLogo = ({ className = "w-10 h-10" }) => (
  <svg className={className} viewBox="0 0 100 40" fill="none">
    <rect x="5" y="5" width="90" height="30" rx="15" fill="#1C3C3C"/>
    <path d="M30 20 H45 M55 20 H70" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round"/>
    <circle cx="20" cy="20" r="5" fill="#FFFFFF"/>
    <circle cx="80" cy="20" r="5" fill="#FFFFFF"/>
  </svg>
);

// Qdrant Logo
export const QdrantLogo = ({ className = "w-10 h-10" }) => (
  <svg className={className} viewBox="0 0 100 100" fill="none">
    <path d="M20 20H80V80H20V20Z" fill="#DC2626"/>
    <path d="M35 35H65V65H35V35Z" fill="#FFFFFF"/>
  </svg>
);

// Kubernetes Logo
export const KubernetesLogo = ({ className = "w-10 h-10" }) => (
  <svg className={className} viewBox="0 0 100 100" fill="none">
    <polygon points="50,5 90,25 90,75 50,95 10,75 10,25" fill="#326CE5"/>
    <circle cx="50" cy="50" r="14" stroke="#FFFFFF" strokeWidth="4" fill="none"/>
    <path d="M50 15V36M50 64V85M19 32L37 43M63 57L81 68M19 68L37 57M63 43L81 32" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round"/>
  </svg>
);

// Flutter Logo
export const FlutterLogo = ({ className = "w-10 h-10" }) => (
  <svg className={className} viewBox="0 0 32 32" fill="none">
    <path d="M19 4L7 16l4 4 16-16H19z" fill="#47C5FB"/>
    <path d="M19 16L12 23l4 4 11-11H19z" fill="#02569B"/>
    <path d="M12 23l3-3 4 4-3 3-4-4z" fill="#0175C2"/>
  </svg>
);

// Docker Logo
export const DockerLogo = ({ className = "w-10 h-10" }) => (
  <svg className={className} viewBox="0 0 32 32" fill="none">
    <path d="M2 18c0 6 5 10 14 10s14-4 14-10c-1 0-3 1-5 1-3 0-4-2-7-2-3 0-4 2-7 2-3 0-5-1-6-1-2 0-3 0-3 0z" fill="#2496ED"/>
    <rect x="7" y="11" width="4" height="4" rx="1" fill="#2496ED"/>
    <rect x="12" y="11" width="4" height="4" rx="1" fill="#2496ED"/>
    <rect x="17" y="11" width="4" height="4" rx="1" fill="#2496ED"/>
    <rect x="12" y="6" width="4" height="4" rx="1" fill="#2496ED"/>
  </svg>
);

// PHP Official Logo
export const PhpLogo = ({ className = "w-10 h-10" }) => (
  <svg className={className} viewBox="0 0 256 138" fill="none">
    <ellipse cx="128" cy="69" rx="124" ry="65" fill="url(#phpGrad)"/>
    <ellipse cx="128" cy="69" rx="124" ry="65" stroke="#3A416F" strokeWidth="4"/>
    {/* Shadow behind letters */}
    <g fill="#242848" opacity="0.45" transform="translate(4, 5)">
      <path d="M74.8 49.3h-10l-5.5 28.2h8.9c5.9 0 10.3-1.1 13.2-3.3 2.9-2.2 4.8-5.9 5.8-11.1 1-5-.1-8.5-2.2-10.6-2.1-2.1-5.7-3.2-10.2-3.2zm-3.8 19.3h-3.6l3-15.1h3.7c2.4 0 4.1.5 5.2 1.6 1.1 1.1 1.4 3 1 5.7-.5 2.7-1.5 4.6-2.9 5.8-1.4 1.3-3.6 2-6.4 2z"/>
      <path d="M127.5 49.3h-9.9l-2.6 13.3h-9.3l2.6-13.3h-10l-5.5 28.2h10l2.3-11.7h9.3l-2.3 11.7h10l5.4-28.2z"/>
      <path d="M189.2 49.3h-10l-5.5 28.2h8.9c5.9 0 10.3-1.1 13.2-3.3 2.9-2.2 4.8-5.9 5.8-11.1 1-5-.1-8.5-2.2-10.6-2.1-2.1-5.7-3.2-10.2-3.2zm-3.8 19.3h-3.6l3-15.1h3.7c2.4 0 4.1.5 5.2 1.6 1.1 1.1 1.4 3 1 5.7-.5 2.7-1.5 4.6-2.9 5.8-1.4 1.3-3.6 2-6.4 2z"/>
    </g>
    {/* White Main Letters */}
    <g fill="#FFFFFF">
      <path d="M74.8 49.3h-10l-5.5 28.2h8.9c5.9 0 10.3-1.1 13.2-3.3 2.9-2.2 4.8-5.9 5.8-11.1 1-5-.1-8.5-2.2-10.6-2.1-2.1-5.7-3.2-10.2-3.2zm-3.8 19.3h-3.6l3-15.1h3.7c2.4 0 4.1.5 5.2 1.6 1.1 1.1 1.4 3 1 5.7-.5 2.7-1.5 4.6-2.9 5.8-1.4 1.3-3.6 2-6.4 2z"/>
      <path d="M127.5 49.3h-9.9l-2.6 13.3h-9.3l2.6-13.3h-10l-5.5 28.2h10l2.3-11.7h9.3l-2.3 11.7h10l5.4-28.2z"/>
      <path d="M189.2 49.3h-10l-5.5 28.2h8.9c5.9 0 10.3-1.1 13.2-3.3 2.9-2.2 4.8-5.9 5.8-11.1 1-5-.1-8.5-2.2-10.6-2.1-2.1-5.7-3.2-10.2-3.2zm-3.8 19.3h-3.6l3-15.1h3.7c2.4 0 4.1.5 5.2 1.6 1.1 1.1 1.4 3 1 5.7-.5 2.7-1.5 4.6-2.9 5.8-1.4 1.3-3.6 2-6.4 2z"/>
    </g>
    <defs>
      <linearGradient id="phpGrad" x1="128" y1="4" x2="128" y2="134" gradientUnits="userSpaceOnUse">
        <stop stopColor="#8892BF"/>
        <stop offset="0.5" stopColor="#6C7EB7"/>
        <stop offset="1" stopColor="#4F5B93"/>
      </linearGradient>
    </defs>
  </svg>
);

// Laravel Official Logo
export const LaravelLogo = ({ className = "w-10 h-10" }) => (
  <svg className={className} viewBox="0 0 256 260" fill="none">
    <path d="M252.18 57.77a3.87 3.87 0 0 1 .15 1.06v54.78a4.02 4.02 0 0 1-2.01 3.47l-46 26.49v52.49a4.02 4.02 0 0 1-2 3.47L105.64 254.8a3.36 3.36 0 0 1-.7.29 4.3 4.3 0 0 1-2.05 0 3.72 3.72 0 0 1-.66-.27L5.67 199.53A4 4 0 0 1 3.66 196V31.64c0-.35.05-.7.15-1.04a3.92 3.92 0 0 1 .4-1c.1-.14.23-.23.35-.35l.35-.48.4-.29c.15-.13.29-.25.44-.36L53.72.53a4 4 0 0 1 4 0l47.95 27.63.43.35.4.29.35.48c.09.12.21.22.27.35.1.21.18.4.26.62.03.12.1.22.14.34.11.33.15.68.15 1.04v102.68l40-23.02V58.8a4 4 0 0 1 .14-1.04c.03-.11.1-.21.14-.34.1-.22.19-.4.26-.63.07-.13.19-.21.27-.35l.35-.46c.13-.13.27-.21.39-.3l.44-.34L191.13.53a4 4 0 0 1 4 0l48 27.64c.17.11.29.22.45.33.13.11.27.19.38.3l.36.47c.09.13.2.22.25.35.12.21.19.43.26.64.06.11.13.22.16.34l.19 1.17zM244.3 111.3V65.73l-16.79 9.66-23.21 13.36v45.56zm-48 82.45v-45.61l-22.84 13.03-65.17 37.21v46.01zM11.63 38.55v155.19l88.01 50.65v-46.01l-46-26-.02-.03h-.03c-.15-.11-.27-.22-.43-.33l-.37-.29-.01-.02c-.14-.13-.22-.27-.33-.43-.11-.12-.22-.23-.3-.38-.08-.15-.14-.33-.21-.5-.06-.17-.15-.29-.19-.46a5.2 5.2 0 0 1-.09-.61c-.02-.15-.06-.29-.06-.44V61.59l-23.19-13.37zm44.01-29.93L15.64 31.64l40 23.02 39.98-23.02zm20.81 143.67l23.21-13.36V38.55l-16.81 9.68-23.21 13.35v100.37zm123.2-116.49l-40 23.01 40 23.02 39.99-23.02zm-4 52.96l-16.81-9.67-16.81-9.65v45.56l23.21 13.36 16.81 9.66zm-92.02 102.7l58.66-33.49 29.32-16.72-39.97-23.01-46 26.48-41.93 24.15z" fill="#FF2D20"/>
  </svg>
);

// Symfony Official Logo
export const SymfonyLogo = ({ className = "w-10 h-10" }) => (
  <svg className={className} viewBox="0 0 120 120" fill="none">
    <circle cx="60" cy="60" r="56" fill="#1A171B" stroke="#333333" strokeWidth="3"/>
    <path d="M42 66c0-7 6-12 14-12 5 0 9 2 12 5l-4 5c-2-2-5-4-8-4-4 0-7 3-7 6 0 9 17 6 17 18 0 8-7 13-16 13-6 0-11-2-14-6l4-5c3 3 6 5 10 5 5 0 8-3 8-7 0-10-16-7-16-18z" fill="#FFFFFF"/>
    <path d="M72 40h7v13h10v6H79v33h-7V59H65v-6h7V40z" fill="#FFFFFF"/>
  </svg>
);

// CodeIgniter Official Logo
export const CodeIgniterLogo = ({ className = "w-10 h-10" }) => (
  <svg className={className} viewBox="0 0 100 100" fill="none">
    <path d="M47.7 0c3.7 5.9-1.2 13.8-5 18.2-3.7 4.2-8.3 7.8-12.4 11.7-4.4 4.1-8.7 8.5-12.4 13.4-7.3 9.7-11.8 22-8.5 34.2 3.3 12.1 13.8 19.9 25.7 22.6-6-2.6-11.6-9.2-11.6-15.9-.1-7.4 4.6-13.6 10.4-17.7-.7 2.6-1.1 5 .6 7.4a7 7 0 0 0 7.1 2.7c6.2-1.4 6.5-8.2 2.8-12.1-3.6-3.9-7.1-8.4-5.8-14.1.7-2.9 2.4-5.5 4.7-7.4-1.7 4.5 3.1 8.9 6.3 11.1 5.6 3.8 11.6 6.7 16.7 11.2 5.4 4.7 9.3 11.1 8.5 18.5-.9 8-7.2 13.6-14.4 16.4 15.1-3.3 30.7-15 31-31.8.4-12.6-7.9-23.8-21.5-30.8.8 2 .3 2.9-.2 3.9-2.3 3.9-8.7 4.8-11.8.8-5-6.5.1-13.4.8-20.2.9-8.6-4.5-16.9-11.1-21.8z" fill="#EE4323"/>
    <path d="M45.5 35c2.1 3.5 6.7 5.8 10.4 8.7 4.2 3.3 6.9 8.2 6.5 13.7-.6 5.8-5.3 10-10.7 12 11.1-2.4 22.6-11 22.8-23.4.3-9.3-5.8-17.5-15.8-22.6.6 1.5.2 2.1-.2 2.9-1.7 2.9-6.4 3.5-8.7.6-3.7-4.8.1-9.9.6-14.9.7-6.3-3.3-12.4-8.2-16-1.8 6.4-1.9 13.7 3.3 19z" fill="#FFA08B" opacity="0.85"/>
  </svg>
);

// Vue.js Official Logo
export const VueLogo = ({ className = "w-10 h-10" }) => (
  <svg className={className} viewBox="0 0 256 221" fill="none">
    <path d="M204.8 0H256L128 220.8L0 0h97.92L128 51.2L158.08 0h46.72z" fill="#41B883"/>
    <path d="M0 0l128 220.8L256 0h-51.2L128 132.48L51.2 0H0z" fill="#34495E"/>
  </svg>
);

// Django Official Logo
export const DjangoLogo = ({ className = "w-10 h-10" }) => (
  <svg className={className} viewBox="0 0 100 100" fill="none">
    <rect width="100" height="100" rx="20" fill="#092E20"/>
    <path d="M48 20h16v72c-8 1.5-14 2-20.4 2-19.2 0-29.2-8.7-29.2-25.3 0-16 10.6-26.4 27-26.4 2.5 0 4.5.2 6.6.8V20zm0 36.6c-2-.8-3.6-1-5.3-1-8 0-12.5 4.9-12.5 13.5 0 8.4 4.4 13 12.4 13 1.7 0 3.2-.2 5.4-.5V56.6zM88.8 44.2v36.4c0 12.5-.9 18.6-3.7 23.7-2.5 5-5.9 8.2-12.8 11.6l-14.6-6.9c6.9-3.3 10.3-6.1 12.4-10.5 2.2-4.5 3-9.7 3-23.3V44.2h15.7zM73.1 20h15.7v16.1H73.1V20z" fill="#44B78B" transform="scale(0.85) translate(8, 8)"/>
  </svg>
);

// ASP.NET (.NET) Official Logo
export const AspNetLogo = ({ className = "w-10 h-10" }) => (
  <svg className={className} viewBox="0 0 100 100" fill="none">
    <rect width="100" height="100" rx="22" fill="#512BD4"/>
    <path d="M82.8 54.4h-8.5v26.1h-4.9V54.4h-8.5v-4.3H82.8v4.3zm-23.6 26.1H42.6V50.1h16v4.3H47.5v8.6h10.2v4.3H47.5v8.9h11.7v4.3zm-23.1 0H27.9L13.8 58.2c-.6-.9-.9-1.8-.9-1.8h-.1c.1.7.2 2 .2 4.2v19.9H8.2V50.1h5.7l13.7 21.8c.6.9.9 1.5 1.1 1.9h.1c-.1-.8-.2-2.2-.2-4.1V50.1h4.7v30.4zm-30-2.4a3 2.9 0 0 1-3 2.9 3 2.9 0 0 1-3-2.9 3 2.9 0 0 1 3-2.8 3 2.9 0 0 1 3 2.8z" fill="#FFFFFF" transform="scale(0.85) translate(8, 12)"/>
  </svg>
);

// Angular Official Logo
export const AngularLogo = ({ className = "w-10 h-10" }) => (
  <svg className={className} viewBox="0 0 250 250" fill="none">
    <polygon points="125,30 225,65 209,195 125,240 41,195 25,65" fill="#DD0031"/>
    <polygon points="125,30 125,240 209,195 225,65" fill="#C3002F"/>
    <path d="M125,52 L62,190 L88,190 L101,158 L149,158 L162,190 L188,190 L125,52 Z M112,132 L125,100 L138,132 L112,132 Z" fill="#FFFFFF"/>
  </svg>
);

// Android Official Logo
export const AndroidLogo = ({ className = "w-10 h-10" }) => (
  <svg className={className} viewBox="0 0 100 100" fill="none">
    {/* Body / Head */}
    <path d="M78 52 C78 30 65.5 22 50 22 C34.5 22 22 30 22 52 Z" fill="#3DDC84"/>
    {/* Left Antenna */}
    <line x1="33" y1="23" x2="25" y2="10" stroke="#3DDC84" strokeWidth="4.5" strokeLinecap="round"/>
    {/* Right Antenna */}
    <line x1="67" y1="23" x2="75" y2="10" stroke="#3DDC84" strokeWidth="4.5" strokeLinecap="round"/>
    {/* Eyes */}
    <circle cx="36" cy="40" r="3.8" fill="#FFFFFF"/>
    <circle cx="64" cy="40" r="3.8" fill="#FFFFFF"/>
  </svg>
);

// Apple / iOS Logo
export const AppleLogo = ({ className = "w-10 h-10", fill = "white" }) => (
  <svg className={className} viewBox="0 0 170 170" fill={fill}>
    <path d="M150.37 130.25c-2.45 5.66-5.35 10.87-8.71 15.66-4.58 6.53-8.33 11.05-11.22 13.56-4.48 4.12-9.28 6.23-14.42 6.35-3.69 0-8.14-1.05-13.32-3.18-5.19-2.12-9.97-3.17-14.34-3.17-4.58 0-9.49 1.05-14.75 3.17-5.26 2.13-9.5 3.24-12.74 3.35-4.34.13-9.16-1.9-14.49-6.09-3.26-2.64-7.14-7.23-11.66-13.78-7.74-11.12-13.59-23.7-17.56-37.74-3.97-14.04-5.96-27.42-5.96-40.13 0-15.65 3.97-28.5 11.91-38.56 7.94-10.05 17.84-15.18 29.7-15.38 4.47 0 9.53 1.15 15.17 3.44 5.64 2.29 9.54 3.44 11.7 3.44 1.95 0 5.86-1.15 11.73-3.44 5.87-2.29 10.74-3.34 14.61-3.17 12.18.63 21.94 5.37 29.27 14.22-10.86 6.55-16.17 15.68-15.93 27.39.24 9.17 3.84 16.89 10.8 23.16 6.96 6.27 15.22 9.77 24.78 10.5-2.58 7.64-6.09 15.31-10.53 23.01z" fill={fill}/>
    <path d="M119.22 31.85c0-6.79 2.5-13.37 7.5-19.74 5-6.37 11.23-10.35 18.69-11.94.38 1.06.57 2.16.57 3.3 0 6.64-2.55 13.25-7.66 19.82-5.11 6.57-11.39 10.46-18.84 11.67-.13-.97-.26-2.01-.26-3.11z" fill={fill}/>
  </svg>
);

// ISO Watermark Badge
export const IsoWatermarkSeal = ({ className = "w-28 h-28" }) => (
  <svg className={className} viewBox="0 0 100 100" fill="none">
    <circle cx="50" cy="50" r="44" stroke="#94A3B8" strokeWidth="1.5" strokeDasharray="3 3"/>
    <circle cx="50" cy="50" r="38" stroke="#CBD5E1" strokeWidth="1"/>
    <text x="50" y="44" textAnchor="middle" fill="#64748B" fontSize="12" fontWeight="bold" fontFamily="sans-serif">ISO</text>
    <text x="50" y="58" textAnchor="middle" fill="#94A3B8" fontSize="8" fontWeight="600" fontFamily="sans-serif">27001 / 9001</text>
    <text x="50" y="68" textAnchor="middle" fill="#CBD5E1" fontSize="6" fontWeight="500" letterSpacing="1" fontFamily="sans-serif">CERTIFIED</text>
  </svg>
);
