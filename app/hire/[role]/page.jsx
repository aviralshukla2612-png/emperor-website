import HireDeveloperContent from '../../../components/services/HireDeveloperContent';
import { HIRE_ROLES_DATA } from '@/data/hireRolesData';

export async function generateStaticParams() {
  const baseRoles = Object.keys(HIRE_ROLES_DATA);
  const aliases = [
    'vibe-coding',
    'lovable',
    'cursor-ai',
    'claude-code',
    'gemini-ai',
    'full-stack',
    'full-stack-developers',
    'mean-stack',
    'mean-stack-developers',
    'aws-certified-developers',
    'developers'
  ];

  const uniqueRoles = Array.from(new Set([...baseRoles, ...aliases]));
  return uniqueRoles.map((role) => ({ role }));
}

export async function generateMetadata({ params }) {
  const resolvedParams = await params;
  const roleSlug = resolvedParams?.role || 'developers';
  const formattedName = roleSlug
    .split('-')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');

  return {
    title: `Hire Dedicated ${formattedName} | Emperor Smart Solutions`,
    description: `Hire top 1% pre-vetted senior ${formattedName} on dedicated full-time or hourly engagement. Zero recruitment hassle, 48-hour onboarding, and 100% IP protection.`,
  };
}

export default async function HireRolePage({ params }) {
  const resolvedParams = await params;
  const roleSlug = resolvedParams?.role || 'developers';
  
  return <HireDeveloperContent roleSlug={roleSlug} />;
}
