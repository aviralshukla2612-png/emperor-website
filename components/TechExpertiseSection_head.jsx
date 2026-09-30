'use client';

import { useState } from 'react';
import { ArrowRight } from 'lucide-react';

// ==========================================
// COLORFUL VECTOR BRAND LOGOS FOR ALL TECH
// ==========================================

// Cloud & Infra Logos
const AzureLogo = () => (
  <svg className="w-10 h-10" viewBox="0 0 32 32" fill="none">
    <path d="M17.4 3.5L7.6 22H15.2L21.4 28.5H27L17.4 3.5Z" fill="#0078D4" />
    <path d="M17.4 3.5L3.5 23.5H10.5L17.4 3.5Z" fill="#50E6FF" opacity="0.85" />
  </svg>
);

const AwsLogo = () => (
  <svg className="w-12 h-10" viewBox="0 0 64 40" fill="none">
    <path d="M18.8 21.6c0-1.8 1.2-3.1 3.2-3.1 1.9 0 3.2 1.3 3.2 3.1v6.2c0 1.8-1.3 3.1-3.2 3.1-2 0-3.2-1.3-3.2-3.1v-6.2zm-4.2-8.5h4.2v2.8c1.2-2 3.2-3.2 5.8-3.2 4.2 0 6.6 3 6.6 7.4v7.7c0 4.4-2.4 7.4-6.6 7.4-2.6 0-4.6-1.2-5.8-3.2v2.8h-4.2V13.1zm21.4 0h4.2l3.4 12 3.6-12h4.2l3.6 12 3.4-12h4.2l-5.6 19.1h-4.2l-3.6-11.6-3.6 11.6h-4.2l-5.4-19.1z" fill="#232F3E" />
    <path d="M10 32.5c11 5.5 27 5.5 38 0" stroke="#FF9900" strokeWidth="3" strokeLinecap="round" />
    <path d="M49 32.5l-4-3v6l4-3z" fill="#FF9900" />
  </svg>
);

const SqsLogo = () => (
  <svg className="w-10 h-10" viewBox="0 0 32 32" fill="none">
    <polygon points="16,3 28,9.5 28,22.5 16,29 4,22.5 4,9.5" fill="#D9A74A" />
    <polygon points="16,6 25,11 25,21 16,26 7,21 7,11" fill="#F5C05B" />
    <rect x="11" y="13.5" width="10" height="5" rx="1" fill="#8C651E" />
  </svg>
);

const DynamoDbLogo = () => (
  <svg className="w-10 h-10" viewBox="0 0 32 32" fill="none">
    <rect x="6" y="4" width="20" height="24" rx="4" fill="#3B48CC" />
    <path d="M18 8l-7 8h6l-3 8 9-9.5h-5.5l3-6.5z" fill="#59D4FF" />
  </svg>
);

const S3Logo = () => (
  <svg className="w-10 h-10" viewBox="0 0 32 32" fill="none">
    <path d="M6 8c0-2.2 4.5-4 10-4s10 1.8 10 4v16c0 2.2-4.5 4-10 4S6 26.2 6 24V8z" fill="#E05243" />
    <ellipse cx="16" cy="8" rx="10" ry="4" fill="#F8796C" />
    <path d="M6 16c0 2.2 4.5 4 10 4s10-1.8 10-4" stroke="#ffffff" strokeWidth="1.8" />
  </svg>
);

const SnsLogo = () => (
  <svg className="w-10 h-10" viewBox="0 0 32 32" fill="none">
    <polygon points="16,3 28,9.5 28,22.5 16,29 4,22.5 4,9.5" fill="#C78A3A" />
    <circle cx="16" cy="16" r="5" fill="#FDE047" />
    <path d="M16 8v3M16 21v3M8 16h3M21 16h3" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

const DocumentDbLogo = () => (
  <svg className="w-10 h-10" viewBox="0 0 32 32" fill="none">
    <rect x="6" y="4" width="20" height="24" rx="5" fill="#2563EB" />
    <text x="9" y="21" fill="#ffffff" fontSize="13" fontWeight="bold" fontFamily="monospace">{'{ }'}</text>
