import ConsultationCTA from "@/components/sections/ConsultationCTA";
export default function CTASection() {
  return (
    <ConsultationCTA
      title="Get Glowing Skin Now"
      paragraphs={[
        "Take the first step towards radiant, healthy skin. Schedule your free consultation with our expert dermatologists today.",
      ]}
      bookPath="/kolors-glow-hub/book"
      bookLabel="Schedule Free Consultation"
      secondaryLabel="Call Us: +91 9701501188"
      footnote="✓ No obligation consultation • ✓ Expert advice • ✓ Personalized treatment plans"
    />
  );
}
