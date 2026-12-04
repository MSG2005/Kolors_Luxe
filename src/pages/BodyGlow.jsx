// src/kolors-body-glow/Index.tsx
import Navbar from "@/components/layout/Header";
import HeroSection from "@/sections/body-glow/components/HeroSection";
import WhyChooseSection from "@/sections/body-glow/components/WhyChooseSection";
import BenefitsSection from "@/sections/body-glow/components/BenefitsSection";
import TransformationsSection from "@/sections/body-glow/components/TransformationsSection";
import Footer from "@/components/layout/Footer";
import VideoSection from "@/sections/body-glow/components/VideoSection";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      {/* Navbar */}
      <Navbar />

      {/* Hero Section */}
      <HeroSection />

      {/* Why Choose Us Section */}
      <section id="why-us">
        <WhyChooseSection />
      </section>

      {/* Benefits Section */}
      <section id="benefits">
        <BenefitsSection />
      </section>

      {/* Transformations / Results Section */}
      <section>
        <VideoSection />
      </section>

      {/* Call to Action / Contact Section */}
      <section id="contact">

      </section>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default Index;
