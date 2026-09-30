import IndustryPageContent from '../../../components/services/IndustryPageContent';

export const metadata = {
  title: 'FinTech & Banking Software Development | Emperor Smart Solutions',
  description: 'Enterprise FinTech software engineering, PCI-DSS compliant payment gateways, core banking integrations, and AI fraud detection systems.',
};

const FINTECH_SERVICES = [
  {
    icon: 'Landmark',
    title: 'Core Banking & Neobank Engineering',
    subtitle: 'High-Availability Ledger Systems',
    description: 'Construct real-time transaction ledgers, digital wallet backends, and multi-currency banking platforms.'
  },
  {
    icon: 'ShieldCheck',
    title: 'PCI-DSS Compliant Payment Gateways',
    subtitle: 'Secure Tokenized Processing',
    description: 'Integrate custom payment gateways, ISO 8583 message protocols, and tokenized credit card processing.'
  },
  {
    icon: 'Zap',
    title: 'AI Fraud Detection & Risk Scoring',
    subtitle: 'Real-Time Telemetry & AML',
    description: 'Deploy machine learning risk scoring engines that evaluate transactions in milliseconds to block fraudulent activities.'
  },
  {
    icon: 'Database',
    title: 'Open Banking & Plaid API Integrations',
    subtitle: 'Financial Data Aggregation',
    description: 'Connect to Open Banking standards, Yodlee, and Plaid APIs for instant account verification and credit assessment.'
  },
  {
    icon: 'Cpu',
    title: 'Algorithmic Trading & Robo-Advisors',
    subtitle: 'Automated Portfolio Management',
    description: 'Develop low-latency quantitative trading engines, automated rebalancing algorithms, and stock market data feeds.'
  },
  {
    icon: 'Server',
    title: '24/7 Managed FinTech Telemetry',
    subtitle: 'Zero-Downtime Infrastructure',
    description: 'Continuous SOC-2 monitoring, automated compliance audit logs, and guaranteed emergency SLAs.'
  }
];

const FINTECH_FAQS = [
  {
    question: 'How do you ensure PCI-DSS and SOC-2 compliance for FinTech software?',
    answer: 'We enforce end-to-end payload encryption (AES-256), HSM hardware security modules, tokenized storage, zero-trust network access control, and automated compliance auditing.'
  },
  {
    question: 'Can you integrate legacy core banking software with modern REST APIs?',
    answer: 'Yes, we build secure API wrapper layers around AS400, FIS, or Fiserv legacy cores, enabling modern mobile app and web portal experiences.'
  }
];

export default function FinTechPage() {
  return (
    <IndustryPageContent 
      industryKey="fintech"
      industryTitle="FinTech & Banking"
      eyebrowBadge="ENTERPRISE FINTECH SOLUTIONS"
      heroSpan1="Next-Gen Financial & "
      heroSpan2="FinTech Platforms"
      heroDescription="Architect secure, PCI-DSS compliant financial software, payment gateways, algorithmic trading backends, and AI-driven fraud detection systems built for banking velocity."
      services={FINTECH_SERVICES}
      faqs={FINTECH_FAQS}
    />
  );
}
