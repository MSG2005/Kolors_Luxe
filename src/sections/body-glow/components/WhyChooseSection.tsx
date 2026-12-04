import { Stethoscope, Sparkles, Wallet, Target } from "lucide-react";

const features = [
  {
    icon: Stethoscope,
    title: "Expert Medical Supervision",
    description:
      "Treatments administered by highly trained professionals specializing in weight loss.",
  },
  {
    icon: Sparkles,
    title: "Advanced Technology",
    description:
      "Offering the latest in non-invasive fat reduction, liposuction, and customized weight loss plans.",
  },
  {
    icon: Wallet,
    title: "Affordable Treatments",
    description:
      "Save compared to treatments abroad, making it cost-effective while still world-class.",
  },
  {
    icon: Target,
    title: "Personalized Treatment Plans",
    description:
      "Tailored to your unique body and goals, ensuring the most effective results.",
  },
];

const WhyChooseSection = () => {
  return (
    <section className="py-24 bg-secondary sec_padding">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center mb-16 animate-fade-up">
          <span className="inline-block px-4 py-2 bg-mud-brown-light text-primary rounded-full text-sm font-medium mb-4">
            Why Us
          </span>
          <h2 className="mobile-heading text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Why Choose Kolors for Weight Loss?
          </h2>
          <p className="text-lg max-w-2xl mx-auto">
            Experience the difference with our comprehensive approach to weight
            loss treatment
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className={`group bg-card rounded-2xl p-8 shadow-md hover:shadow-lg transition-all duration-300 hover:-translate-y-1 animate-fade-up`}
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="w-14 h-14 bg-mud-brown-light rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <feature.icon className="w-7 h-7 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-3">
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
