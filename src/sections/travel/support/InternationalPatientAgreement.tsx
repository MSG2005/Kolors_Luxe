import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";

const Section = ({ title, children }) => (
  <div className="mb-8">
    <h2 className="text-lg md:text-xl font-semibold text-gray-800 mb-3 border-b pb-2">
      {title}
    </h2>
    <div className="text-sm md:text-base text-gray-700 leading-relaxed">
      {children}
    </div>
  </div>
);

const PatientAgreement = () => {
  return (
    <main className="min-h-screen bg-gray-50">
      <Header />

      {/* Hero */}
      <section className="pt-32 pb-16 bg-primary text-primary-foreground text-center">
        <h1 className="text-4xl md:text-5xl font-serif font-bold">Agreement</h1>
      </section>

      {/* Content */}
      <section id="disclaimer" className="py-12 px-4">
        <div className="container shadow-md rounded-xl p-6 md:p-10">
          {/* Title */}
          <h2 className="text-2xl md:text-3xl font-bold mb-4 text-center">
            INTERNATIONAL PATIENT CARE & COORDINATION AGREEMENT
          </h2>

          <p className="text-sm mb-4">
            <strong>Date:</strong> __________________
          </p>

          <p className="text-sm mb-2">This Agreement is entered between:</p>

          <p className="text-sm mb-2">
            <strong>Kolors Luxe / [Legal Entity Name]</strong>
            <br />
            (hereinafter referred to as “Kolors Luxe”)
          </p>

          <p className="text-sm mb-2">AND</p>

          <p className="text-sm mb-6">
            <strong>[Patient Name]</strong>
            <br />
            (hereinafter referred to as “Patient”)
          </p>

          {/* 1 */}
          <Section title="1. PURPOSE">
            <ul className="list-disc ml-5 space-y-1">
              <li>To define the scope of services provided by Kolors Luxe.</li>
              <li>
                To establish clear expectations between Patient and Kolors Luxe.
              </li>
              <li>
                To ensure transparency in consultation, coordination and
                treatment journey.
              </li>
            </ul>
          </Section>

          {/* 2 */}
          <Section title="2. ROLE OF KOLORS LUXE">
            <p>Acts only as:</p>
            <ul className="list-disc ml-5 space-y-1">
              <li>Treating doctor</li>
              <li>Hospital</li>
              <li>Medical authority</li>
            </ul>

            <p className="mt-3">Does NOT act as:</p>
            <ul className="list-disc ml-5 space-y-1">
              <li>Coordinator</li>
              <li>Facilitator</li>
              <li>Support provider</li>
            </ul>

            <p className="mt-3">Final medical decisions are taken by:</p>
            <ul className="list-disc ml-5 space-y-1">
              <li>Treating doctor / clinic</li>
            </ul>
          </Section>

          {/* 3 */}
          <Section title="3. SERVICES PROVIDED">
            <p>Kolors Luxe may assist with:</p>
            <ul className="list-disc ml-5 space-y-1">
              <li>Consultation scheduling</li>
              <li>Appointment coordination</li>
              <li>Preliminary review of reports/photos</li>
              <li>Treatment planning communication</li>
              <li>Travel and stay guidance (if applicable)</li>
              <li>Follow-ups coordination</li>
            </ul>

            <p className="mt-3">All services are:</p>
            <ul className="list-disc ml-5 space-y-1">
              <li>Subject to availability</li>
              <li>Subject to medical suitability</li>
              <li>Subject to doctor approval</li>
            </ul>
          </Section>

          {/* 4 */}
          <Section title="4. NO GUARANTEE CLAUSE">
            <p>No guarantee of:</p>
            <ul className="list-disc ml-5 space-y-1">
              <li>Results</li>
              <li>Outcome</li>
              <li>Recovery time</li>
              <li>Number of sessions</li>
            </ul>

            <p className="mt-3">Any estimate provided is:</p>
            <ul className="list-disc ml-5 space-y-1">
              <li>Indicative only</li>
              <li>Subject to change after evaluation</li>
            </ul>

            <p className="mt-3">Patient confirms:</p>
            <ul className="list-disc ml-5 space-y-1">
              <li>No promises have been relied upon</li>
            </ul>
          </Section>

          {/* 5 */}
          <Section title="5. PATIENT INFORMATION & DECLARATION">
            <p>Patient agrees:</p>
            <ul className="list-disc ml-5 space-y-1">
              <li>All medical details shared by the patient are:</li>
              <ul className="list-disc ml-5">
                <li>True</li>
                <li>Complete</li>
                <li>Accurate</li>
              </ul>
              <li>Includes:</li>
              <ul className="list-disc ml-5">
                <li>Medical history</li>
                <li>Medications</li>
                <li>Allergies</li>
                <li>Previous treatments</li>
                <li>Reports / scans / images</li>
              </ul>
              <li>Patient must inform any change in condition</li>
            </ul>
          </Section>

          {/* 6 */}
          <Section title="6. MEDICAL RESPONSIBILITY">
            <p>Treatment risks are:</p>
            <ul className="list-disc ml-5">
              <li>Explained by doctor</li>
              <li>Accepted by patient</li>
            </ul>

            <p className="mt-3">Kolors Luxe is NOT responsible for:</p>
            <ul className="list-disc ml-5">
              <li>Complications</li>
              <li>Incorrect outcomes due to incomplete info</li>
              <li>Medical dissatisfaction</li>
              <li>Results outcome</li>
            </ul>
          </Section>

          {/* 7 */}
          <Section title="7. TRAVEL & THIRD-PARTY DISCLAIMER">
            <p>Patient is fully responsible for:</p>
            <ul className="list-disc ml-5">
              <li>Passport</li>
              <li>Visa</li>
              <li>Flights</li>
              <li>Accommodation</li>
              <li>Insurance</li>
            </ul>

            <p className="mt-3">Kolors Luxe is NOT liable for:</p>
            <ul className="list-disc ml-5">
              <li>Flight delays</li>
              <li>Visa rejections</li>
              <li>Hotel/service issues</li>
              <li>Third-party failures</li>
            </ul>
          </Section>

          {/* 8 */}
          <Section title="8. BOOKING & SCHEDULING">
            <p>Booking confirmed only after:</p>
            <ul className="list-disc ml-5">
              <li>Payment received</li>
              <li>Internal confirmation</li>
            </ul>

            <p className="mt-3">Kolors Luxe reserves right to:</p>
            <ul className="list-disc ml-5">
              <li>Reschedule</li>
              <li>Modify</li>
              <li>Cancel bookings</li>
            </ul>
          </Section>

          {/* 9 */}
          <Section title="9. PRICING & PAYMENT">
            <p>All pricing is:</p>
            <ul className="list-disc ml-5">
              <li>Indicative</li>
              <li>Subject to change</li>
            </ul>

            <p className="mt-3">Final cost depends on:</p>
            <ul className="list-disc ml-5">
              <li>Medical condition</li>
              <li>Treatment plan</li>
              <li>Additional services</li>
            </ul>

            <p className="mt-3">Patient agrees:</p>
            <ul className="list-disc ml-5">
              <li>To pay all applicable charges</li>
              <li>Additional costs may include:</li>
              <ul className="list-disc ml-5">
                <li>All Taxes applicable in accordance with country/state.</li>
                <li>Bank fees</li>
                <li>Forex charges</li>
              </ul>
            </ul>
          </Section>

          {/* 10 */}
          <Section title="10. REFUND POLICY (STRICT)">
            <p>No refund in case of:</p>
            <ul className="list-disc ml-5">
              <li>Change of mind</li>
              <li>
                Did not turned up for booking sessions or for the date and time
                allotted
              </li>
              <li>Travel/visa issues</li>
              <li>Partial usage</li>
              <li>Dissatisfaction without guarantee</li>
            </ul>

            <p className="mt-3">Refund (if any):</p>
            <ul className="list-disc ml-5">
              <li>Only for unused portion</li>
              <li>After deductions:</li>
              <ul className="list-disc ml-5">
                <li>Consultation</li>
                <li>Planning</li>
                <li>Third-party costs</li>
                <li>Taxes</li>
              </ul>
            </ul>

            <p className="mt-3">Final decision:</p>
            <ul className="list-disc ml-5">
              <li>At sole discretion of Kolors Luxe</li>
            </ul>
          </Section>

          {/* 11–18 (short kept same) */}
          <Section title="11. REMOTE CONSULTATION">
            <ul className="list-disc ml-5">
              <li>Has limitations</li>
              <li>Not a final diagnosis</li>
              <li>May change after physical evaluation</li>
            </ul>
          </Section>

          <Section title="12. DATA & CONSENT">
            <p>Patient agrees:</p>
            <ul className="list-disc ml-5">
              <li>To share medical data for evaluation</li>
            </ul>

            <p className="mt-3">Kolors Luxe may:</p>
            <ul className="list-disc ml-5">
              <li>Store</li>
              <li>Process</li>
              <li>Share with doctors</li>
            </ul>

            <p className="mt-3">Purpose:</p>
            <ul className="list-disc ml-5">
              <li>Consultation</li>
              <li>Treatment planning</li>
              <li>Coordination</li>
            </ul>
          </Section>

          <Section title="13. RESULTS DISCLAIMER">
            <p>Outcomes vary based on:</p>
            <ul className="list-disc ml-5">
              <li>Body response</li>
              <li>Medical condition</li>
              <li>Lifestyle</li>
              <li>Self maintenance</li>
            </ul>

            <p className="mt-3">No comparison with:</p>
            <ul className="list-disc ml-5">
              <li>Testimonials</li>
              <li>Case studies</li>
            </ul>
          </Section>

          <Section title="14. PATIENT OBLIGATIONS">
            <ul className="list-disc ml-5">
              <li>Follow medical advice</li>
              <li>Attend follow-ups</li>
              <li>Shall Not hide any medical conditions</li>
            </ul>

            <p className="mt-3">Failure may:</p>
            <ul className="list-disc ml-5">
              <li>Affect results</li>
              <li>Cancel eligibility for refund</li>
            </ul>
          </Section>

          <Section title="15. LIMITATION OF LIABILITY">
            <ul className="list-disc ml-5">
              <li>Medical outcomes</li>
              <li>Complications</li>
              <li>Delays</li>
              <li>Financial loss</li>
              <li>Emotional distress</li>
              <li>Third-party issues</li>
            </ul>
          </Section>

          <Section title="16. FORCE MAJEURE">
            <ul className="list-disc ml-5">
              <li>Natural disasters</li>
              <li>Government restrictions</li>
              <li>Pandemics</li>
              <li>External disruptions</li>
            </ul>
            <p className="mt-2">No refund obligation applies</p>
          </Section>

          <Section title="17. TERMINATION">
            <p>Kolors Luxe may terminate services if:</p>
            <ul className="list-disc ml-5">
              <li>False information provided</li>
              <li>Misconduct</li>
              <li>Violation of terms</li>
            </ul>
            <p className="mt-2">No refund applicable</p>
          </Section>

          <Section title="18. GOVERNING LAW">
            <ul className="list-disc ml-5">
              <li>Governed by Indian law</li>
              <li>Jurisdiction: Hyderabad only</li>
            </ul>
          </Section>

          {/* 19 */}
          <Section title="19. DECLARATION & ACCEPTANCE">
            <p>I, the Patient, confirm that:</p>
            <ul className="list-disc ml-5">
              <li>I have read and understood this Agreement</li>
              <li>I accept no guarantee of results</li>
              <li>I accept all risks involved</li>
              <li>I agree to all payment and refund terms</li>
              <li>I will not hold Kolors Luxe liable</li>
            </ul>
          </Section>

          {/* Details */}
          <div className="mt-10 border-t pt-6 text-sm">
            <h3 className="font-semibold mb-3">PATIENT DETAILS</h3>
            <p>Name: ____________________________</p>
            <p>Country: ____________________________</p>
            <p>Phone / WhatsApp: __________________</p>
            <p>Email: ____________________________</p>
            <p>Service: __________________________</p>

            <p className="mt-6">Signature: _______________________</p>
            <p>Date: ____________________________</p>

            <h3 className="font-semibold mt-6 mb-2">FOR KOLORS LUXE</h3>
            <p>Representative Name: __________________</p>
            <p>Designation: _________________________</p>

            <p className="mt-6">Signature: _______________________</p>
            <p>Date: ____________________________</p>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default PatientAgreement;
