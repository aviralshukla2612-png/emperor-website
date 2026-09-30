import HireDeveloperContent from '../../../components/services/HireDeveloperContent';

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
