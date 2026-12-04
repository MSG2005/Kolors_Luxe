import { Award, Users, Sparkles, BadgeDollarSign } from "lucide-react";

const features = [
  {
    icon: Award,
    title: "Medical Expertise",
    description:
      "Treatments performed by certified dermatologists and skin specialists with years of experience.",
  },
  {
    icon: Users,
    title: "Customized Skin Plans",
    description:
      "From acne treatment to anti-aging care, we offer treatments tailored to your skin type and needs.",
  },
  {
    icon: Sparkles,
    title: "Advanced Technology",
    description:
      "We use the latest in laser therapy, chemical peels, and PRP for skin rejuvenation.",
  },
  {
    icon: BadgeDollarSign,
    title: "Affordable Excellence",
    description:
      "Enjoy premium skin treatments at a fraction of the cost compared to other countries.",
  },
];

const WhyChooseSection = () => {
  return (
    <section className="relative py-24 lg:py-32 sec_padding ">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-secondary/30" />

      <div className="container relative mx-auto px-4">
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <span className="mb-4 inline-block rounded-full bg-primary/10 px-4 py-2 text-sm font-medium text-primary">
            Why Choose Us
          </span>
          <h2 className="mobile-heading font-display text-3xl font-bold text-foreground sm:text-4xl lg:text-5xl">
            Why Choose Kolors for Skin Treatments?
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Experience world-class skincare with personalized attention and
            proven results.
          </p>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className="group relative rounded-2xl bg-card p-8 shadow-card transition-all duration-300 hover:-translate-y-2 hover:shadow-elevated"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br from-primary/20 to-gold/20 transition-transform duration-300 group-hover:scale-110">
                <feature.icon className="h-7 w-7 text-primary" />
              </div>
              <h3 className="mb-3 font-display text-xl font-semibold text-foreground">
                {feature.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseSection;
