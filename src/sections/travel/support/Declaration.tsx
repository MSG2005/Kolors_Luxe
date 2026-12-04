import { useState } from "react";
import Footer from "@/components/layout/Footer";
import { Button } from "@/sections/travel/components/Button";
import { useToast } from "@/hooks/use-toast";
import { z } from "zod";
import Header from "@/components/layout/Header";

// Zod schema (kept as is)
const bookingFormSchema = z.object({
  firstName: z.string().optional(),
});

type BookingFormData = z.infer<typeof bookingFormSchema>;
type FormErrors = Partial<Record<keyof BookingFormData, string>>;

const BookPage = () => {
  const { toast } = useToast();

  // ✅ Consent state
  const [consentAccepted, setConsentAccepted] = useState(false);

  // (kept minimal since you're not using form fields now)
  const [errors, setErrors] = useState<FormErrors>({});

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!consentAccepted) {
      toast({
        title: "Please accept consent",
        description: "You must agree to the declaration before continuing.",
        variant: "destructive",
      });
      return;
    }

    toast({
      title: "Submitted Successfully",
      description: "Your declaration has been recorded.",
    });
  };

  return (
    <main className="min-h-screen">
      <Header />

      {/* Hero */}
      <section className="relative pt-32 pb-16 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 lg:px-8 text-center">
          <h1 className="banner-heading text-4xl md:text-5xl font-serif font-bold">
            DECLARATION
          </h1>
        </div>
      </section>

      {/* Content */}
      <section id="disclaimer" className="section-padding">
        <div className="container ">
          <div className="">
            {/* Title */}
            <h2 className="heading-2">PATIENT CONSENT & DECLARATION</h2>

            {/* Points */}
            <div className="text-md space-y-2">
              <p>1. I voluntarily agree to join the program.</p>
              <p>2. I understand results are not guaranteed.</p>
              <p>3. I confirm all medical details provided are accurate.</p>
              <p>
                4. I accept that treatment plans may change after evaluation.
              </p>
              <p>
                5. I agree to follow all instructions given by doctors and
                staff.
              </p>
              <p>
                6. I understand that failure to follow instructions may affect
                results.
              </p>
              <p>
                7. I accept that KOLORS LUXE is not liable for treatment
                outcomes or complications.
              </p>
              <p>8. I agree that payments made are subject to refund policy.</p>
              <p>
                9. I accept responsibility for travel, stay and related
                arrangements.
              </p>
              <p>
                10. I understand risks and outcomes associated with treatments.
              </p>
              <p>11. I agree to share medical reports for evaluation.</p>
              <p>
                12. I confirm that no guarantee of results of the treatment has
                been promised to me.
              </p>
              <p>
                13. I confirm that at the time of procedure any negligent
                behavior or hide any medical ailments I will be sole responsible
                for the outcome
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default BookPage;
