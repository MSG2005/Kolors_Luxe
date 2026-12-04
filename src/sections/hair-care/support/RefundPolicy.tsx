import { useState } from "react";
import Footer from "@/components/layout/Footer";
import { Button } from "@/sections/hair-care/components/Button";
import { useToast } from "@/hooks/use-toast";
import Navbar from "@/components/layout/Header";

const Section = ({ title, children }) => (
  <div className="mb-6">
    <h2 className="text-lg font-semibold text-gray-800 mb-2 border-b pb-1 uppercase">
      {title}
    </h2>
    <div className="text-sm text-gray-700 leading-relaxed">{children}</div>
  </div>
);

const RefundPolicy = () => {
  return (
    <main className="min-h-screen">
      <Navbar />

      {/* HERO */}
      <section className="relative pt-32 pb-16 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-serif font-bold uppercase">
            REFUND POLICY
          </h1>
        </div>
      </section>

      {/* CONTENT */}
      <section id="disclaimer" className="section-padding">
        <div className="container">
          {/* 1 */}
          <Section title="1. GENERAL">
            <ul className="list-disc ml-5">
              <li> Refunds are not automatic and depend on service usage.</li>
            </ul>
          </Section>

          {/* 2 */}
          <Section title="2. CONSULTATION">
            <ul className="list-disc ml-5">
              <li>
                The amount taken for Consultation is a commitment of date and
                time and is non -refundable.
              </li>
            </ul>
          </Section>

          {/* 3 */}
          <Section title="3. BOOKING DEPOSITS">
            <ul className="list-disc ml-5">
              <li>
                {" "}
                The amount taken for booking is a commitment amount of dates and
                time and are non refundable.
              </li>
            </ul>
          </Section>

          {/* 4 */}
          <Section title="4. PACKAGE PAYMENTS">
            <ul className="list-disc ml-5">
              <li>Used services are non-refundable.</li>
              <li>Only unused portion may be considered after deductions.</li>
            </ul>
          </Section>

          {/* 5 */}
          <Section title="5. CANCELLATION">
            <ul className="list-disc ml-5">
              <li>Must be requested in writing with justifiable reasons.</li>
              <li>Late cancellations may lead to full loss of payment.</li>
            </ul>
          </Section>

          {/* 6 */}
          <Section title="6. RESCHEDULING">
            <ul className="list-disc ml-5">
              <li>Allowed based on availability of Team.</li>
              <li>Multiple rescheduling may incur charges.</li>
            </ul>
          </Section>

          {/* 7 */}
          <Section title="7. MEDICAL NON-CLEARANCE">
            <ul className="list-disc ml-5">
              <li>Consultation charges remain non-refundable.</li>
              <li>Remaining amount may be adjusted or partially refunded.</li>
            </ul>
          </Section>

          {/* 8 */}
          <Section title="8. TRAVEL COSTS">
            <ul className="list-disc ml-5">
              <li>
                No refund of amounts paid towards obtaining visa, flight tickets
                or hotel expenses etc.,
              </li>
            </ul>
          </Section>

          {/* 9 */}
          <Section title="9. THIRD-PARTY COSTS">
            <ul className="list-disc ml-5">
              <li>Third-party charges are non-refundable.</li>
            </ul>
          </Section>

          {/* 10 */}
          <Section title="10. NO REFUND CASES">
            <ul className="list-disc ml-5">
              <li>Change of mind</li>
              <li>
                Did not turned up for booking sessions or for the date and time
                allotted.
              </li>
              <li>Incomplete disclosure.</li>
              <li>Dissatisfaction without guarantee.</li>
            </ul>
          </Section>

          {/* 11 */}
          <Section title="11. REFUND PROCESS">
            <ul className="list-disc ml-5">
              <li> Refunds will be processed only after thorough review.</li>
              <li>Timeline depends on banks and payment providers.</li>
            </ul>
          </Section>
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default RefundPolicy;
