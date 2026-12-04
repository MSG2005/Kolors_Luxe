import { useState } from "react";
import Header from "@/components/layout/Header";
import { LocationsSection } from "@/sections/home/components/LocationsSection";
import Footer from "@/components/layout/Footer";

const ThankYou = () => {
  return (
    <main className="min-h-screen">
      <Header />

      <section className="relative thank-you-section bg-secondary text-primary-foreground">
        <div className="container mx-auto px-4 lg:px-8">
          {/* Section Header */}
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold mb-6">
              Thank You for Contacting Us
            </h2>
            <p className="text-lg">
              Your message has been recieved and we will be contacting you
              shortly to follow-up.
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default ThankYou;
