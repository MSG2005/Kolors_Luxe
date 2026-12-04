import { useState } from "react";
import Navbar from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Button } from "@/sections/body-glow/components/Button";
import { useToast } from "@/hooks/use-toast";

const Section = ({ title, children }) => (
  <div className="mb-8">
    <h2 className="text-lg md:text-xl font-bold text-gray-800 mb-3 border-b pb-2 uppercase">
      {title}
    </h2>
    <div className="text-sm md:text-base text-gray-700 leading-relaxed">
      {children}
    </div>
  </div>
);

const Disclaimer = () => {
  return (
    <main className="min-h-screen bg-gray-50">
      <Navbar />

      {/* HERO TITLE */}
      <section className="pt-32 pb-16 bg-primary text-primary-foreground text-center">
        <h1 className="banner-heading text-4xl md:text-5xl font-serif font-bold uppercase">
          DISCLAIMER
        </h1>
      </section>

      {/* CONTENT */}
      <section id="disclaimer" className="section-padding">
        <div className="container rounded-xl p-6 md:p-10">
          {/* Intro */}
          <ul className="list-disc ml-5 space-y-2 md:text-base mb-6">
            <li>
              The information provided on the Kolors Luxe website, enquiry
              forms, consultations and digital communication is for general
              informational purposes only.
            </li>
            <li>
              Content related to skin, hair, wellness, weight loss services is
              intended to help patients understand treatment options and make
              informed decisions.
            </li>
            <li>This information does not replace:</li>
          </ul>

          <ul className="list-disc ml-10 space-y-1 mb-8">
            <li>Medical consultation</li>
            <li>Clinical evaluation</li>
            <li>Diagnostic testing</li>
            <li>Personalized treatment planning</li>
            <li>Professional medical advice</li>
          </ul>

          {/* 1 */}
          <Section title="1. GENERAL INFORMATION ONLY">
            <ul className="list-disc ml-5 space-y-1">
              <li>
                All website content (text, visuals, FAQs, blogs, treatment
                descriptions) is for awareness and understanding only.
              </li>
              <li>It should not be considered a substitute for:</li>
            </ul>
            <ul className="list-disc ml-10 mt-2 space-y-1">
              <li>Doctor consultation</li>
              <li>Clinical diagnosis</li>
              <li>Medical treatment</li>
            </ul>
          </Section>

          {/* 2 */}
          <Section title="2. INDIVIDUAL ASSESSMENT MATTERS">
            <p>Treatment suitability depends on:</p>
            <ul className="list-disc ml-5 mt-2 space-y-1">
              <li>Medical history</li>
              <li>Current condition</li>
              <li>Clinical findings</li>
              <li>Lifestyle</li>
              <li>Treatment goals</li>
            </ul>

            <p className="mt-3">
              Information shared online is preliminary unless confirmed through:
            </p>
            <ul className="list-disc ml-5 mt-2 space-y-1">
              <li>In-person consultation</li>
              <li>Doctor evaluation</li>
            </ul>

            <p className="mt-3">
              Final treatment decisions are based on individual medical
              assessment.
            </p>
          </Section>

          {/* 3 */}
          <Section title="3. TREATMENT OUTCOMES MAY VARY">
            <p>Results differ for each individual based on:</p>
            <ul className="list-disc ml-5 mt-2 space-y-1">
              <li>Body response</li>
              <li>Healing pattern</li>
              <li>Lifestyle</li>
              <li>Aftercare adherence</li>
            </ul>

            <p className="mt-3">Any mentioned outcomes or timelines are:</p>
            <ul className="list-disc ml-5 mt-2 space-y-1">
              <li>Indicative only</li>
              <li>Not guaranteed</li>
            </ul>
          </Section>

          {/* 4 */}
          <Section title="4. IMAGES & TESTIMONIALS">
            <ul className="list-disc ml-5 space-y-1">
              <li>Photos, reviews, and case studies are:</li>
            </ul>
            <ul className="list-disc ml-10 mt-2 space-y-1">
              <li>Illustrative examples</li>
              <li>Based on individual experiences</li>
            </ul>
            <p className="mt-3">
              They do not guarantee similar results for others.
            </p>
          </Section>

          {/* 5 */}
          <Section title="5. ONLINE / REMOTE GUIDANCE">
            <p>Online consultations are based on:</p>
            <ul className="list-disc ml-5 mt-2 space-y-1">
              <li>Shared images/videos</li>
              <li>Reports</li>
              <li>Patient-provided information</li>
            </ul>

            <p className="mt-3">Final recommendations may change after:</p>
            <ul className="list-disc ml-5 mt-2 space-y-1">
              <li>Physical examination</li>
              <li>Diagnostic review</li>
              <li>In-person consultation</li>
            </ul>
          </Section>

          {/* 6 */}
          <Section title="6. INTERNATIONAL PATIENT COMMUNICATION">
            <p>Support may include:</p>
            <ul className="list-disc ml-5 mt-2 space-y-1">
              <li>Consultation planning</li>
              <li>Treatment coordination</li>
              <li>Scheduling guidance</li>
            </ul>

            <p className="mt-3">Does not include or guarantee:</p>
            <ul className="list-disc ml-5 mt-2 space-y-1">
              <li>Visa approval</li>
              <li>Immigration advice</li>
              <li>Travel clearance</li>
              <li>Fixed treatment timelines</li>
            </ul>

            <p className="mt-3">Patients should plan with flexibility.</p>
          </Section>

          {/* 7 */}
          <Section title="7. NO EMERGENCY SERVICES">
            <ul className="list-disc ml-5 space-y-1">
              <li>Kolors Luxe platforms are not for emergency use.</li>
              <li>In case of emergency:</li>
            </ul>
            <ul className="list-disc ml-10 mt-2 space-y-1">
              <li>Contact nearest hospital or emergency service immediately</li>
            </ul>
          </Section>

          {/* 8 */}
          <Section title="8. THIRD-PARTY LINKS">
            <ul className="list-disc ml-5 space-y-1">
              <li>
                Website may include external links (maps, payments, social
                media).
              </li>
              <li>Kolors Luxe is not responsible for:</li>
            </ul>
            <ul className="list-disc ml-10 mt-2 space-y-1">
              <li>Third-party content</li>
              <li>Privacy policies</li>
              <li>Service standards</li>
            </ul>
          </Section>

          {/* 9 */}
          <Section title="9. NO SUBSTITUTE FOR MEDICAL ADVICE">
            <p>Do not rely solely on:</p>
            <ul className="list-disc ml-5 mt-2 space-y-1">
              <li>Website content</li>
              <li>Social media</li>
              <li>Testimonials</li>
              <li>Marketing material</li>
            </ul>

            <p className="mt-3">Always consult a doctor to determine:</p>
            <ul className="list-disc ml-5 mt-2 space-y-1">
              <li>Treatment suitability</li>
              <li>Risks and benefits</li>
              <li>Expected outcomes</li>
              <li>Aftercare requirements</li>
            </ul>
          </Section>

          {/* 10 */}
          <Section title="10. CHANGES TO CONTENT">
            <p>Kolors Luxe may update or modify:</p>
            <ul className="list-disc ml-5 mt-2 space-y-1">
              <li>Website content</li>
              <li>Services</li>
              <li>Treatment information</li>
            </ul>

            <p className="mt-3">Content may not always be:</p>
            <ul className="list-disc ml-5 mt-2 space-y-1">
              <li>Fully current</li>
              <li>Exhaustive</li>
              <li>Applicable to all cases</li>
            </ul>
          </Section>

          {/* 11 */}
          <Section title="11. CONTACT FOR CLARIFICATION">
            <p>Patients are encouraged to contact Kolors Luxe for:</p>
            <ul className="list-disc ml-5 mt-2 space-y-1">
              <li>Clarifications</li>
              <li>Treatment guidance</li>
              <li>Consultation details</li>
            </ul>

            <p className="mt-3">Contact details:</p>
            <ul className="list-disc ml-5 mt-2 space-y-1">
              <li>Email: [Insert Email]</li>
              <li>Phone / WhatsApp: [Insert Number]</li>
              <li>Address: [Insert Address]</li>
            </ul>
          </Section>
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default Disclaimer;
