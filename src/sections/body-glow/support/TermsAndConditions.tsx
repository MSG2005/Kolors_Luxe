import { useState } from "react";
import Navbar from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Button } from "@/sections/body-glow/components/Button";
import { useToast } from "@/hooks/use-toast";

const Section = ({ title, children }) => (
  <div className="mb-6">
    <h2 className="text-lg md:text-xl font-bold text-gray-800 mb-3 border-b pb-2 uppercase">
      {title}
    </h2>
    <div className="text-sm text-gray-700 leading-relaxed">{children}</div>
  </div>
);

const TermsConditions = () => {
  return (
    <main className="min-h-screen">
      <Navbar />

      {/* HERO */}
      <section className="relative pt-32 pb-16 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 lg:px-8 text-center">
          <h1 className="banner-heading text-4xl md:text-5xl font-serif font-bold uppercase">
            TERMS AND CONDITIONS
          </h1>
        </div>
      </section>

      {/* CONTENT */}
      <section id="disclaimer" className="section-padding">
        <div className="container">
          {/* 1 */}
          <Section title="1. ABOUT KOLORS LUXE">
            <ul className="list-disc ml-5">
              <li>
                KOLORS Luxe provides support for hair, skin, weight loss and
                related treatments in India.
              </li>
              <li>
                Services include consultation coordination, treatment planning,
                travel assistance and follow-up support.
              </li>
            </ul>
          </Section>

          {/* 2 */}
          <Section title="2. ELIGIBILITY">
            <ul className="list-disc ml-5">
              <li>The Client must be 18 years or above.</li>
              <li>The Client must provide accurate and authorised details.</li>
            </ul>
          </Section>

          {/* 3 */}
          <Section title="3. NATURE OF SERVICES">
            <ul className="list-disc ml-5">
              <li>
                Services include consultation scheduling, doctor coordination
                and treatment support.
              </li>
              <li>
                All services are subject to medical suitability and
                availability.
              </li>
            </ul>
          </Section>

          {/* 4 */}
          <Section title="4. NO MEDICAL GUARANTEE">
            <ul className="list-disc ml-5">
              <li>KOLORS does not guarantee treatment results.</li>
              <li>Final treatment plan depends on doctor assessment.</li>
            </ul>
          </Section>

          {/* 5 */}
          <Section title="5. CLIENT INFORMATION">
            <ul className="list-disc ml-5">
              <li>
                The Client must provide complete and accurate medical details.
              </li>
              <li>
                KOLORS is not responsible for issues caused due to incorrect
                information.
              </li>
            </ul>
          </Section>

          {/* 6 */}
          <Section title="6. CONSULTATIONS AND BOOKINGS">
            <ul className="list-disc ml-5">
              <li>Booking is confirmed only after payment and approval.</li>
              <li>
                KOLORS may reschedule or cancel bookings due to operational or
                medical reasons.
              </li>
            </ul>
          </Section>

          {/* 7 */}
          <Section title="7. PRICING">
            <ul className="list-disc ml-5">
              <li>Prices shared are indicative and may change.</li>
              <li>
                Final cost depends on treatment requirements and additional
                services.
              </li>
            </ul>
          </Section>

          {/* 8 */}
          <Section title="8. PAYMENTS">
            <ul className="list-disc ml-5">
              <li>Payments must be made through authorised channels only.</li>
              <li>Taxes, bank charges and conversion fees may apply.</li>
            </ul>
          </Section>

          {/* 9 */}
          <Section title="9. TRAVEL AND THIRD-PARTY SERVICES">
            <ul className="list-disc ml-5">
              <li>Travel and stay assistance is only facilitation support.</li>
              <li>
                KOLORS is not responsible for third-party failures (flights,
                hotels, visa, etc.).
              </li>
            </ul>
          </Section>

          {/* 10 */}
          <Section title="10. REMOTE CONSULTATIONS">
            <ul className="list-disc ml-5">
              <li>Remote consultations have limitations.</li>
              <li>Final advice may change after physical examination.</li>
            </ul>
          </Section>

          {/* 11 */}
          <Section title="11. MEDICAL RECORDS">
            <ul className="list-disc ml-5">
              <li>Client agrees to share medical reports for evaluation.</li>
              <li>
                KOLORS may share records with doctors for treatment purposes.
              </li>
            </ul>
          </Section>

          {/* 12 */}
          <Section title="12. RESULTS DISCLAIMER">
            <ul className="list-disc ml-5">
              <li>Results vary based on individual body conditions.</li>
              <li>No results shown or promised are guaranteed.</li>
            </ul>
          </Section>

          {/* 13 */}
          <Section title="13. CLIENT RESPONSIBILITIES">
            <ul className="list-disc ml-5">
              <li>Follow all medical and post-treatment instructions.</li>
              <li>Attend follow-ups as advised.</li>
              <li>Do not hide medical conditions.</li>
            </ul>
          </Section>

          {/* 14 */}
          <Section title="14. PROHIBITED USE">
            <ul className="list-disc ml-5">
              <li>Providing false information is not allowed.</li>
              <li>Misuse of services or content is strictly prohibited.</li>
            </ul>
          </Section>

          {/* 15 */}
          <Section title="15. INTELLECTUAL PROPERTY">
            <ul className="list-disc ml-5">
              <li>All content belongs to KOLORS.</li>
              <li>Copying or misuse is not permitted.</li>
            </ul>
          </Section>

          {/* 16 */}
          <Section title="16. LIMITATION OF LIABILITY">
            <ul className="list-disc ml-5">
              <li>KOLORS is not responsible for medical outcome variations.</li>
              <li>Not liable for delays, losses, or third-party issues.</li>
            </ul>
          </Section>

          {/* 17 */}
          <Section title="17. PRIVACY">
            <ul className="list-disc ml-5">
              <li>Client data will be handled as per Privacy Policy.</li>
            </ul>
          </Section>

          {/* 18 */}
          <Section title="18. REFUNDS AND CANCELLATIONS">
            <ul className="list-disc ml-5">
              <li>Refunds are subject to policy and service usage.</li>
              <li>
                Consultation and booking charges are generally non-refundable.
              </li>
            </ul>
          </Section>

          {/* 19 */}
          <Section title="19. CHANGES TO TERMS">
            <ul className="list-disc ml-5">
              <li>KOLORS may update terms at any time.</li>
            </ul>
          </Section>

          {/* 20 */}
          <Section title="20. JURISDICTION">
            <ul className="list-disc ml-5">
              <li>All disputes are subject to Indian law and jurisdiction.</li>
            </ul>
          </Section>

          {/* 21 */}
          <Section title="21. FORCE MAJEURE">
            <ul className="list-disc ml-5">
              <li>
                KOLORS shall not be liable for failure or delay in performance
                due to events beyond its control including but not limited to
                natural disasters, pandemics, government restrictions, strikes,
                or technical failures.
              </li>
            </ul>
          </Section>

          {/* 22 */}
          <Section title="22. INDEMNITY">
            <ul className="list-disc ml-5">
              <li>
                The Client agrees to indemnify and hold harmless KOLORS, its
                employees, agents, and partners from any claims, damages,
                liabilities arising out of:
              </li>
            </ul>

            <ul className="list-disc ml-10">
              <li>
                Incorrect or incomplete information provided by the Client
              </li>
              <li>Non-compliance with medical advice</li>
              <li>Misuse of services</li>
            </ul>
          </Section>

          {/* 23 */}
          <Section title="23. RIGHT TO REFUSE SERVICE">
            <ul className="list-disc ml-5">
              <li>
                KOLORS reserves the right to refuse or discontinue services in
                case of:
              </li>
            </ul>

            <ul className="list-disc ml-10">
              <li>Non-compliance by the Client</li>
              <li>Misconduct or abusive behaviour</li>
              <li>Medical unsuitability</li>
            </ul>
          </Section>
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default TermsConditions;
