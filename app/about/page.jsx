import AboutContent from '../../components/about/AboutContent';

export const metadata = {
  title: 'About Us | Emperor Smart Solutions - Global Software Engineering & Digital Consultancy',
  description: 'Emperor Smart Solutions helps businesses turn ideas into practical digital solutions through software engineering, web and application development, eCommerce, and emerging technologies.',
  alternates: {
    canonical: 'https://emperorsmartsolutions.com/about/',
  },
  openGraph: {
    title: 'About Us | Emperor Smart Solutions',
    description: 'Engineering ideas into intelligent digital experiences. Discover our vision, engineering philosophy, capabilities, and delivery methodology.',
    url: 'https://emperorsmartsolutions.com/about/',
    siteName: 'Emperor Smart Solutions',
    type: 'website',
  }
};

export default function AboutPage() {
  return <AboutContent />;
}
