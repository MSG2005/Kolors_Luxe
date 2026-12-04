import { Award, Microscope, Wallet, User } from "lucide-react";

const features = [
  {
    icon: Award,
    title: "Hair Restoration Experts",
    description:
      "Our specialists are highly skilled in performing hair transplants and regrowth therapies with proven results.",
  },
  {
    icon: Microscope,
    title: "State-of-the-Art Treatments",
    description:
      "Offering FUE hair transplants, PRP therapy, mesotherapy, and more cutting-edge solutions.",
  },
  {
    icon: Wallet,
    title: "Affordable Solutions",
    description:
      "Get high-quality, affordable hair treatments that are comparable to international standards.",
  },
  {
    icon: User,
    title: "Personalized Treatment Plans",
    description:
      "Custom-designed to address your unique hair loss concerns and desired outcomes.",
  },
];

const WhyChooseSection = () => {
  return (
    <section className="py-24 bg-background sec_padding ">
      <div className="container px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-accent font-semibold text-sm uppercase tracking-wider">
            Why Choose Us
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-foreground mt-4 mb-6">
            Why Choose Kolors for Hair Treatments?
          </h2>
          <p className="text-muted-foreground text-lg">
            We combine expertise, technology, and personalized care to deliver
            exceptional hair restoration results.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className="group relative bg-card rounded-2xl p-8 shadow-soft hover:shadow-elevated transition-all duration-500 hover:-translate-y-2 border border-border/50"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Icon */}
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary to-primary/80 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <feature.icon className="w-7 h-7 text-primary-foreground" />
              </div>

              {/* Content */}
              <h3 className="text-xl font-heading font-semibold text-foreground mb-3">
                {feature.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {feature.description}
              </p>

              {/* Decorative accent */}
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-primary to-accent rounded-b-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseSection;
