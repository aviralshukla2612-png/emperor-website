import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import StatsSection from '../components/StatsSection';
import ServicesSection from '../components/services/ServicesSection';

import AIToolsSection from '../components/AIToolsSection';
import TechExpertiseSection from '../components/TechExpertiseSection';
import IndustriesSection from '../components/IndustriesSection';
import ClientsSection from '../components/ClientsSection';
// import TestimonialsSection from '../components/TestimonialsSection';
import InsightsSection from '../components/InsightsSection';
import ContactSection from '../components/ContactSection';
import Footer from '../components/Footer';

export default function Home() {
  return (
    <main className="min-h-screen bg-[#090A0D] text-[#FFFFFF] selection:bg-[#C8CDD4] selection:text-[#090A0D]">
      <Navbar />
      <Hero />
      <StatsSection />
      <ServicesSection />
      <AIToolsSection />
      <TechExpertiseSection />
      <IndustriesSection />
      <ClientsSection />
      {/* <TestimonialsSection /> */}
      <InsightsSection />
      <ContactSection />
      <Footer />
    </main>
  );
}
