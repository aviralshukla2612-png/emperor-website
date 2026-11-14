import TechnologyPageContent from '../../../components/services/TechnologyPageContent';

export const metadata = {
  title: 'Modern, High-Speed PHP Web Architecture | Emperor Smart Solutions',
  description: 'Engineer high-performance PHP 8.3+ web applications, custom API portals, and enterprise platform backends with modern object-oriented architecture.',
};

export default function PhpPage() {
  return (
    <TechnologyPageContent 
      techName="PHP"
      badgeText="PHP ENTERPRISE SERVICES"
      LogoComponent="PhpLogo"
      bgImage="/images/php_hero.jpg"
      heroTitleSpan1="Modern, High-Speed "
      heroTitleSpan2="PHP Web Architecture"
      heroDescription="Engineer high-performance PHP 8.3+ web applications, custom API portals, and enterprise platform backends."
    />
  );
}
