import ConsultationCTA from "@/components/sections/ConsultationCTA";
export default function CTASection() {
  return (
    <ConsultationCTA
      title="Ready to Transform Your Hair?"
      paragraphs={[
        "Take the first step towards fuller, healthier hair. Book your free consultation with our experts today and discover the perfect treatment plan for you.",
      ]}
      bookPath="/kolors-hair-care/book"
      bookLabel="Book Your Free Consultation"
      secondaryLabel="Call Us Now"
      contactMode="grid"
    />
  );
}
