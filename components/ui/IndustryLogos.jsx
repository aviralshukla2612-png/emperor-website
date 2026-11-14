import React from 'react';

// Real Estate Icon (Coral Red)
export const RealEstateIcon = ({ className = "w-10 h-10" }) => (
  <svg className={className} viewBox="0 0 48 48" fill="none">
    <path d="M8 40V18L24 6L40 18V40H28V26H20V40H8Z" stroke="#F43F5E" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
    <rect x="14" y="20" width="4" height="4" rx="1" fill="#F43F5E"/>
    <rect x="30" y="20" width="4" height="4" rx="1" fill="#F43F5E"/>
  </svg>
);

// FinTech Icon (Magenta/Pink Hand + Coin)
export const FintechIcon = ({ className = "w-10 h-10" }) => (
  <svg className={className} viewBox="0 0 48 48" fill="none">
    <circle cx="28" cy="14" r="7" stroke="#EC4899" strokeWidth="2.5"/>
    <path d="M28 11V17M25 14H31" stroke="#EC4899" strokeWidth="2" strokeLinecap="round"/>
    <path d="M6 34C12 30 18 28 26 30L40 24C42 23 44 25 43 27L35 41H14L6 34Z" stroke="#EC4899" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

// Healthcare Icon (Purple Heart in Hands)
export const HealthcareIcon = ({ className = "w-10 h-10" }) => (
  <svg className={className} viewBox="0 0 48 48" fill="none">
    <path d="M24 18C21 14 15 14 13 18C11 22 15 27 24 33C33 27 37 22 35 18C33 14 27 14 24 18Z" fill="#A855F7" opacity="0.15" stroke="#A855F7" strokeWidth="2.5"/>
    <path d="M24 17V23M21 20H27" stroke="#A855F7" strokeWidth="2.5" strokeLinecap="round"/>
    <path d="M8 32C10 26 16 26 20 28M40 32C38 26 32 26 28 28" stroke="#8B5CF6" strokeWidth="2.5" strokeLinecap="round"/>
  </svg>
);

// Logistics Icon (Blue Delivery Truck)
export const LogisticsIcon = ({ className = "w-10 h-10" }) => (
  <svg className={className} viewBox="0 0 48 48" fill="none">
    <rect x="6" y="14" width="22" height="18" rx="2" stroke="#2563EB" strokeWidth="2.5"/>
    <path d="M28 20H36L42 26V32H28V20Z" stroke="#2563EB" strokeWidth="2.5" strokeLinejoin="round"/>
    <circle cx="14" cy="35" r="4" stroke="#2563EB" strokeWidth="2.5"/>
    <circle cx="34" cy="35" r="4" stroke="#2563EB" strokeWidth="2.5"/>
  </svg>
);

// Retail Icon (Storefront Purple)
export const RetailIcon = ({ className = "w-10 h-10" }) => (
  <svg className={className} viewBox="0 0 48 48" fill="none">
    <path d="M8 18H40V40H8V18Z" stroke="#7C3AED" strokeWidth="2.5"/>
    <path d="M6 18L10 8H38L42 18" stroke="#7C3AED" strokeWidth="2.5"/>
    <path d="M18 24V32M30 24V32" stroke="#7C3AED" strokeWidth="2.5" strokeLinecap="round"/>
  </svg>
);

// Non-profit Icon (Warm Amber Heart)
export const NonProfitIcon = ({ className = "w-10 h-10" }) => (
  <svg className={className} viewBox="0 0 48 48" fill="none">
    <path d="M24 14C21 10 15 10 13 14C11 18 15 23 24 29C33 23 37 18 35 14C33 10 27 10 24 14Z" stroke="#F59E0B" strokeWidth="2.5"/>
    <path d="M10 38C16 34 20 34 24 36C28 34 32 34 38 38" stroke="#F59E0B" strokeWidth="2.5" strokeLinecap="round"/>
  </svg>
);

// Procurement Icon (Rose Storefront Document)
export const ProcurementIcon = ({ className = "w-10 h-10" }) => (
  <svg className={className} viewBox="0 0 48 48" fill="none">
    <rect x="10" y="8" width="28" height="34" rx="3" stroke="#E11D48" strokeWidth="2.5"/>
    <path d="M16 16H32M16 22H26" stroke="#E11D48" strokeWidth="2.5" strokeLinecap="round"/>
    <circle cx="30" cy="30" r="5" stroke="#E11D48" strokeWidth="2"/>
    <path d="M28 30L30 32L34 28" stroke="#E11D48" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

// Education Icon (Gold Graduation Cap)
export const EducationIcon = ({ className = "w-10 h-10" }) => (
  <svg className={className} viewBox="0 0 48 48" fill="none">
    <polygon points="24,8 42,17 24,26 6,17" stroke="#D97706" strokeWidth="2.5" strokeLinejoin="round"/>
    <path d="M12 21V33C12 33 18 38 24 38C30 38 36 33 36 33V21" stroke="#D97706" strokeWidth="2.5" strokeLinecap="round"/>
    <path d="M42 17V31" stroke="#D97706" strokeWidth="2.5" strokeLinecap="round"/>
  </svg>
);

// GIS & Location Icon (Purple Layered Map Pin)
export const GisIcon = ({ className = "w-10 h-10" }) => (
  <svg className={className} viewBox="0 0 48 48" fill="none">
    <polygon points="24,10 40,18 24,26 8,18" stroke="#6366F1" strokeWidth="2.5" strokeLinejoin="round"/>
    <polygon points="24,20 40,28 24,36 8,28" stroke="#6366F1" strokeWidth="2.5" strokeLinejoin="round"/>
    <circle cx="24" cy="18" r="3" fill="#6366F1"/>
  </svg>
);

// Human Resource Icon (Cyan Gear + User)
export const HrIcon = ({ className = "w-10 h-10" }) => (
  <svg className={className} viewBox="0 0 48 48" fill="none">
    <circle cx="24" cy="24" r="14" stroke="#0284C7" strokeWidth="2.5"/>
    <circle cx="24" cy="20" r="4" stroke="#0284C7" strokeWidth="2"/>
    <path d="M17 31C17 27 20 26 24 26C28 26 31 27 31 31" stroke="#0284C7" strokeWidth="2" strokeLinecap="round"/>
    <path d="M24 6V10M24 38V42M6 24H10M38 24H42" stroke="#0284C7" strokeWidth="2.5" strokeLinecap="round"/>
  </svg>
);
