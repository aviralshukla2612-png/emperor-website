import Navbar from '../../components/Navbar';
import ContactSection from '../../components/ContactSection';
import Footer from '../../components/Footer';

export const metadata = {
  title: 'Contact Us | Emperor Smart Solutions',
  description: 'Get in touch with Emperor Smart Solutions for custom software engineering, AI solutions, web & mobile applications, and dedicated development teams.',
};

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-[#fcfdfe] selection:bg-slate-900 selection:text-white">
      <Navbar />
      
      {/* Top Banner Header */}
      <section className="pt-32 pb-10 sm:pt-40 sm:pb-12 px-4 sm:px-6 lg:px-10 bg-[#090d16] text-white text-center relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none select-none" aria-hidden="true">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[350px] bg-gradient-to-b from-white/10 via-slate-400/5 to-transparent blur-3xl" />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/20 text-white text-xs font-bold tracking-wider uppercase mb-4 backdrop-blur-md">
            <span>GET IN TOUCH</span>
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-tight">
            <span>Let&apos;s Build Something </span>
            <span className="bg-gradient-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-transparent">
              Extraordinary
            </span>
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-300 max-w-2xl mx-auto font-normal">
            Whether you have a specific project in mind, need technical architecture advice, or want a custom scope estimate inside 48 hours.
          </p>
        </div>
      </section>

      {/* Main Master Contact Section */}
      <ContactSection />

      <Footer />
    </main>
  );
}
