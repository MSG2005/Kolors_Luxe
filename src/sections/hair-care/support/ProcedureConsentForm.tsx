import { useState } from "react";
import Navbar from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Button } from "@/sections/hair-care/components/Button";
import { useToast } from "@/hooks/use-toast";
import { z } from "zod";

const Section = ({ title, children }) => (
  <div className="mb-6">
    <h2 className="text-lg font-semibold text-gray-800 mb-2 border-b pb-1 uppercase">
      {title}
    </h2>
    <div className="text-sm text-gray-700 leading-relaxed">{children}</div>
  </div>
);

const ConsentForm = () => {
  return (
    <main className="min-h-screen">
      <Navbar />

      {/* HERO */}
      <section className="relative pt-32 pb-16 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-serif font-bold uppercase">
            PROCEDURE CONSENT FORM
          </h1>
        </div>
      </section>

      {/* CONTENT */}
      <section id="disclaimer" className="section-padding">
        <div className="container">
          {/* BASIC DETAILS */}
          <div className="text-sm text-gray-700 leading-relaxed mb-6 space-y-1">
            <p>Patient Name: ______________________________</p>
            <p>Patient ID / UHID: ______________________________</p>
            <p>Age / Gender: ______________________________</p>
            <p>Phone Number: ______________________________</p>
            <p>Email ID: ______________________________</p>
            <p>Address: ______________________________</p>
            <p>
              Passport / ID Number (if applicable):
              ______________________________
            </p>
            <p>Doctor Name: ______________________________</p>
            <p>Clinic / Centre Name: ______________________________</p>
            <p>Date: ______________________________</p>
            <p>
              Procedure / Treatment Name:
              ____________________________________________
            </p>
            <p>
              Proposed Treatment Area / Site:
              ____________________________________________
            </p>
          </div>

          {/* 1 */}
          <Section title="1. PATIENT DECLARATION">
            <p>
              I, the undersigned patient, confirm that I have been informed
              about the above-mentioned procedure/treatment in a language I
              understand.
            </p>

            <p className="mt-2">
              I confirm that I have shared, to the best of my knowledge,
              complete and correct information regarding:
            </p>

            <ul className="list-disc ml-5">
              <li>My medical history</li>
              <li>Current illness or condition</li>
              <li>Past surgeries or treatments</li>
              <li>Allergies, if any</li>
              <li>Medicines I am currently taking</li>
              <li>Pregnancy status, if applicable</li>
              <li>Any other health condition relevant to this procedure</li>
            </ul>

            <p className="mt-2">
              I understand that incorrect or incomplete information may affect
              my treatment, safety, recovery or results.
            </p>
          </Section>

          {/* 2 */}
          <Section title="2. NATURE OF PROCEDURE">
            <p>
              I understand that the proposed procedure/treatment has been
              explained to me, including:
            </p>

            <ul className="list-disc ml-5">
              <li>The purpose of the procedure</li>
              <li>How the procedure will be performed</li>
              <li>The expected recovery process</li>
              <li>The likely benefits and limitations</li>
              <li>
                The need for follow-up, maintenance or additional sessions where
                applicable
              </li>
            </ul>
          </Section>

          {/* 3 */}
          <Section title="3. NO GUARANTEE OF RESULTS">
            <p>I understand and accept that:</p>

            <ul className="list-disc ml-5">
              <li>No specific or guaranteed result has been promised to me</li>
              <li>Outcomes may vary from patient to patient</li>
              <li>
                Aesthetic, cosmetic, hair, skin, weight-loss or wellness results
                depend on multiple factors including patient health condition,
                age, genetics, healing response, lifestyle, compliance and
                follow-up care
              </li>
              <li>
                I may require additional sessions, maintenance, medications or
                corrective procedures depending on my response
              </li>
            </ul>
          </Section>

          {/* 4 */}
          <Section title="4. RISKS AND POSSIBLE COMPLICATIONS">
            <p>
              I understand that every procedure/treatment carries certain known
              and unknown risks. These may include, depending on the treatment:
            </p>

            <ul className="list-disc ml-5">
              <li>Pain or discomfort</li>
              <li>Redness, swelling, bruising or tenderness</li>
              <li>Bleeding or infection</li>
              <li>Allergic reaction</li>
              <li>Delayed healing</li>
              <li>Pigmentation changes or scarring</li>
              <li>Asymmetry or uneven response</li>
              <li>Temporary or prolonged irritation</li>
              <li>Unsatisfactory or limited results</li>
              <li>Need for repeat treatment, revision or maintenance</li>
            </ul>

            <p className="mt-2">
              I understand that the doctor/clinic cannot predict every possible
              complication in advance.
            </p>
          </Section>

          {/* 5 */}
          <Section title="5. ALTERNATIVES EXPLAINED">
            <p>
              I confirm that I have been informed that alternatives may include:
            </p>

            <ul className="list-disc ml-5">
              <li>Delaying the procedure</li>
              <li>Choosing another treatment or technique</li>
              <li>
                Taking medical or non-surgical management where applicable
              </li>
              <li>Not proceeding with treatment at this time</li>
            </ul>

            <p className="mt-2">
              I understand that I have had the opportunity to ask questions
              regarding these alternatives.
            </p>
          </Section>

          {/* 6 */}
          <Section title="6. ANAESTHESIA / NUMBING / MEDICATION CONSENT">
            <p>
              I understand that local anaesthesia, numbing cream, sedation,
              medication, injections or supportive medication may be used if
              required for this procedure.
            </p>

            <p className="mt-2">
              I understand that such medication may also involve side effects or
              risks, which have been explained to me where relevant.
            </p>
          </Section>

          {/* 7 */}
          <Section title="7. PHOTOGRAPHY / CLINICAL RECORDS">
            <p>
              I understand that pre-treatment, intra-treatment and
              post-treatment photographs or videos may be taken for clinical
              documentation, treatment planning, progress monitoring and medical
              records.
            </p>

            <p className="mt-2">
              I understand that these images will not be used for marketing,
              advertising, social media or promotional purposes without my
              separate written consent.
            </p>
          </Section>

          {/* 8 */}
          <Section title="8. FOLLOW-UP AND PATIENT RESPONSIBILITIES">
            <p>I agree to:</p>

            <ul className="list-disc ml-5">
              <li>Follow all pre-procedure and post-procedure instructions</li>
              <li>Take prescribed medicines as advised</li>
              <li>Attend follow-up visits as recommended</li>
              <li>
                Immediately inform the clinic of any unusual symptoms or
                complications
              </li>
              <li>Avoid self-medication unless disclosed to the doctor</li>
              <li>
                Maintain realistic expectations regarding recovery and results
              </li>
            </ul>

            <p className="mt-2">
              I understand that failure to follow medical advice may affect the
              outcome and safety of my treatment.
            </p>
          </Section>

          {/* 9 */}
          <Section title="9. TRAVEL, HOTEL AND THIRD-PARTY RESPONSIBILITY">
            <p>
              I understand that Kolors Luxe’s responsibility is limited to the
              procedure, consultation and treatment provided under the
              supervision of its authorised medical team.
            </p>

            <p className="mt-2">
              I understand and agree that Kolors Luxe shall not be responsible
              for any injury, illness, accident, delay, loss, medical emergency,
              complication, disability or death occurring during:
            </p>

            <ul className="list-disc ml-5">
              <li>Flights or airport transit</li>
              <li>Hotel stay or accommodation</li>
              <li>Independent travel by road or other transport</li>
              <li>Use of third-party services</li>
              <li>
                Any period when I am not under the direct care or supervision of
                the Kolors Luxe medical team
              </li>
            </ul>

            <p className="mt-2">
              In case of an emergency outside the clinic or treatment facility,
              I understand that I must seek immediate medical help from the
              nearest qualified healthcare provider.
            </p>
          </Section>

          {/* Continue same pattern for rest... */}
        </div>
      </section>
      <Footer />
    </main>
  );
};

export default ConsentForm;
