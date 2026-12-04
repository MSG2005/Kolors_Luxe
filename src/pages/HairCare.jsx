import Navbar from "@/components/layout/Header";
import HeroSection from "@/sections/hair-care/components/HeroSection";
import WhyChooseSection from "@/sections/hair-care/components/WhyChooseSection";
import VideoSection from "@/sections/hair-care/components/VideoSection";
import BenefitsSection from "@/sections/hair-care/components/BenefitsSection";
import BeforeAfterSection from "@/sections/hair-care/components/BeforeAfterSection";

import Footer from "@/components/layout/Footer";

const Index = () => {
  return (
    <main className="min-h-screen">
      <Navbar />
      <HeroSection />
      <WhyChooseSection />
      <VideoSection />
      <BenefitsSection />
      <BeforeAfterSection />

      <Footer />
    </main>
  );
};

export default Index;
