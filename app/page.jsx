import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import ServicesSection from '../components/services/ServicesSection';
import AIToolsSection from '../components/AIToolsSection';
import TechExpertiseSection from '../components/TechExpertiseSection';
import IndustriesSection from '../components/IndustriesSection';
import ClientsSection from '../components/ClientsSection';
import TestimonialsSection from '../components/TestimonialsSection';
import InsightsSection from '../components/InsightsSection';
import ContactSection from '../components/ContactSection';
import Footer from '../components/Footer';

export default function Home() {
  return (
    <main className="min-h-screen bg-[#fcfdfe] selection:bg-slate-900 selection:text-white">
      <Navbar />
      <Hero />
      <ServicesSection />
      <AIToolsSection />
      <TechExpertiseSection />
      <IndustriesSection />
      <ClientsSection />
      <TestimonialsSection />
      <InsightsSection />
      <ContactSection />
      <Footer />
    </main>
  );
}
