import { useEffect, useState } from "react";
import Hero from "../components/Hero";
import About from "../components/About";
import WhyWellnex from "../components/WhyWellnex";
import FlagshipApps from "../components/FlagshipApps";
import Testimonials from "../components/Testimonials";
import CTA from "../components/CTA";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import CursorEffect from "../components/ui/cursor-effect";
import ParallaxText from "../components/ui/parallax-text";
import { ArrowUp } from "lucide-react";

const Index = () => {
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = (scrollTop / scrollHeight) * 100;
      
      setScrollProgress(progress);
      setShowScrollTop(scrollTop > 500);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <main className="min-h-screen bg-background text-foreground relative">
      <CursorEffect />
      
      {/* Progress bar */}
      <div className="fixed top-0 left-0 w-full h-0.5 bg-primary/20 z-50">
        <div 
          className="h-full bg-primary transition-all duration-150"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      <Navbar />
      <Hero />
      
      <div className="relative overflow-hidden py-20 bg-primary/5">
        <ParallaxText baseVelocity={-2} className="text-4xl font-bold text-primary/10">
          WELLNESS • TECHNOLOGY • INNOVATION • LIFESTYLE •&nbsp;
        </ParallaxText>
      </div>

      <section id="about" className="relative">
        <div className="absolute inset-0 bg-grid-primary/5 mask-gradient-to-r"></div>
        <About />
      </section>

      <section id="why-wellnex">
        <WhyWellnex />
      </section>

      <div className="relative overflow-hidden py-20 bg-secondary/5">
        <ParallaxText baseVelocity={2} className="text-4xl font-bold text-secondary/10">
          TRANSFORM • EMPOWER • EVOLVE • THRIVE •&nbsp;
        </ParallaxText>
      </div>

      <section id="apps" className="relative">
        <div className="absolute inset-0 bg-grid-secondary/5 mask-gradient-to-l"></div>
        <FlagshipApps />
      </section>

      <section id="testimonials">
        <Testimonials />
      </section>

      <CTA />
      <Footer />

      {/* Scroll to top button */}
      <button
        onClick={scrollToTop}
        className={`fixed bottom-8 right-8 p-4 rounded-full bg-primary/90 text-white shadow-lg backdrop-blur-sm transition-all duration-300 hover:bg-primary hover:scale-110 z-50 ${
          showScrollTop ? 'translate-y-0 opacity-100' : 'translate-y-16 opacity-0'
        }`}
      >
        <ArrowUp className="w-6 h-6" />
      </button>
    </main>
  );
};

export default Index;
