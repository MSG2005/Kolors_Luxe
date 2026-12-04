import { homeFaqs as faqData } from "@/data/homeFaqs";
import Header from "@/components/layout/Header";
import { HeroSection } from "@/sections/home/components/HeroSection";
import { WhyKolorsIsDifferentSection } from "@/sections/home/components/WhyKolorsIsDifferentSection";
import { HowItWorksSection } from "@/sections/home/components/HowItWorksSection";
import { TravelFriendlySection } from "@/sections/home/components/TravelFriendlySection";
import { TestimonialsSection } from "@/sections/home/components/TestimonialsSection";
import { LocationsSection } from "@/sections/home/components/LocationsSection";
import Footer from "@/components/layout/Footer";
import VideoCarousel from "@/sections/home/components/VideoCarousel";
import Tabs from "@/sections/home/components/Tabs"; // Import Tabs component
import FAQSection from "@/sections/home/components/FAQSection"; // Import FAQSection component
import React, { useState } from "react";

const Index = () => {
  const categories = Object.keys(faqData);
  const [selectedCategory, setSelectedCategory] = useState("General");

  return (
    <main className="min-h-screen">
      <Header />
      <HeroSection />
      <WhyKolorsIsDifferentSection />
      <HowItWorksSection />
      <TravelFriendlySection />
      <TestimonialsSection />
      <LocationsSection />
      <VideoCarousel />

      {/* FAQ Section */}
      <section className="faq-section-container py-20 bg-gray-100" id="faqs">
        <div className="container mx-auto text-center">
          <h2 className="mobile-heading text-3xl font-bold mb-10">
            Frequently Asked Questions
          </h2>

          {/* Tabs Component for category navigation */}
          <Tabs
            categories={categories}
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
            faqData={faqData} // Pass faqData to Tabs
          />
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default Index;
