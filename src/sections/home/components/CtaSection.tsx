import ConsultationCTA from "@/components/sections/ConsultationCTA";
export const CtaSection = () => (
  <ConsultationCTA
    eyebrow="Start Your Transformation"
    title="Book Your Treatment Before You Travel"
    paragraphs={[
      "Secure your international priority appointment at Kolors Luxe India’s trusted destination for hair transplantation, advanced skin treatments and medical weight loss programs.",
      "Our global patient care team will coordinate your consultation, scheduling and treatment plan to ensure a seamless experience during your visit to India.",
    ]}
    bookPath="/book"
    bookLabel="Book International Consultation"
    contactMode="hours"
  />
);
