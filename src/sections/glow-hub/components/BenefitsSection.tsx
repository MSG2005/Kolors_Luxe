import { Check } from "lucide-react";

const benefits = [
  {
    title: "Flawless Skin",
    description:
      "Target specific concerns like acne scars, pigmentation, and wrinkles to achieve clear, youthful skin.",
    points: [
      "Acne scar treatment",
      "Pigmentation correction",
      "Wrinkle reduction",
    ],
  },
  {
    title: "Minimal Downtime",
    description:
      "Non-invasive procedures ensure minimal recovery time, allowing you to get back to your life quickly.",
    points: [
      "Same-day procedures",
      "Quick recovery",
      "No hospitalization needed",
    ],
  },
  {
    title: "Tailored Approach",
    description:
      "Every treatment plan is customized for your skin, ensuring effective results.",
    points: [
      "Personalized assessment",
      "Custom treatment plans",
      "Ongoing care support",
    ],
  },
];

const BenefitsSection = () => {
  return (
    <section className="py-24 lg:py-32 sec_padding ">
      <div className="container mx-auto px-4">
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <span className="mb-4 inline-block rounded-full bg-primary/10 px-4 py-2 text-sm font-medium text-primary">
            Benefits
          </span>
          <h2 className="mobile-heading font-display text-3xl font-bold text-foreground sm:text-4xl lg:text-5xl">
            Benefits of Choosing Kolors
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Discover why thousands of patients trust us with their skin health.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          {benefits.map((benefit, index) => (
            <div
              key={benefit.title}
              className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-card to-secondary/50 p-8 shadow-card"
            >
              {/* Decorative element */}
              <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-primary/5" />

              <div className="relative">
                <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground font-display text-xl font-bold">
                  {index + 1}
                </div>
                <h3 className="mb-3 font-display text-2xl font-semibold text-foreground">
                  {benefit.title}
                </h3>
                <p className="mb-6 text-muted-foreground leading-relaxed">
                  {benefit.description}
                </p>
                <ul className="space-y-3">
                  {benefit.points.map((point) => (
                    <li key={point} className="flex items-center gap-3">
                      <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/10">
                        <Check className="h-4 w-4 text-primary" />
                      </span>
                      <span className="text-foreground">{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BenefitsSection;
