import ConsultationCTA from "@/components/sections/ConsultationCTA";
export default function CTASection() {
  return (
    <ConsultationCTA
      tone="light"
      eyebrow="Get Started Today"
      title="Ready to Transform Your Life?"
      paragraphs={[
        "Book your free consultation today and take the first step towards a healthier, more confident you. Our experts are ready to create your personalized weight loss plan.",
      ]}
      bookPath="/kolors-body-glow/book"
      bookLabel="Book Free Consultation"
      secondaryLabel="Call Us Now"
      contactMode="compact"
    />
  );
}
