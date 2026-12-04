import "@/styles/pages/glow-hub.css";
import Navbar from "@/components/layout/Header";
import HeroSection from "@/sections/glow-hub/components/HeroSection";
import WhyChooseSection from "@/sections/glow-hub/components/WhyChooseSection";
import BenefitsSection from "@/sections/glow-hub/components/BenefitsSection";
import TestimonialsSection from "@/sections/glow-hub/components/TestimonialsSection";
import VideoSection from "@/sections/glow-hub/components/VideoSection";
import Footer from "@/components/layout/Footer";

const Index = () => {
  return (
    <div className="gh-page">
      <Navbar />
      <HeroSection />
      <WhyChooseSection />

      <VideoSection />

      <BenefitsSection />
      <TestimonialsSection />

      <Footer />
    </div>
  );
};

export default Index;
