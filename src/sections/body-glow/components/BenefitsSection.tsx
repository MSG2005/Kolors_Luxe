import { CheckCircle2, Heart, Shield } from "lucide-react";

const benefits = [
  {
    icon: CheckCircle2,
    title: "Long-Lasting Results",
    description:
      "Achieve sustainable weight loss with medically proven methods and personalized care.",
    color: "bg-beaver-light",
    iconColor: "text-secondary",
  },
  {
    icon: Heart,
    title: "Comprehensive Support",
    description:
      "From consultation to post-treatment care, we ensure you're supported throughout your weight loss journey.",
    color: "bg-mud-brown-light",
    iconColor: "text-primary",
  },
  {
    icon: Shield,
    title: "Safe, Comfortable Environment",
    description:
      "Our state-of-the-art facilities provide a safe, sterile, and comfortable treatment experience.",
    color: "bg-beaver-light",
    iconColor: "text-secondary",
  },
];

const BenefitsSection = () => {
  return (
    <section className="py-24 bg-background sec_padding">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <div className="space-y-8 animate-fade-up">
            <div>
              <span className="inline-block px-4 py-2 bg-beaver-light text-secondary rounded-full text-sm font-medium mb-4">
                Benefits
              </span>
              <h2 className="mobile-heading text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
                Benefits of Choosing Kolors
              </h2>
              <p className="text-lg">
                We're committed to helping you achieve your weight loss goals
                with the highest standards of care.
              </p>
            </div>

            <div className="space-y-6">
              {benefits.map((benefit, index) => (
                <div
                  key={benefit.title}
                  className="flex gap-4 animate-fade-up"
                  style={{ animationDelay: `${index * 100 + 200}ms` }}
                >
                  <div
                    className={`w-12 h-12 ${benefit.color} rounded-xl flex items-center justify-center flex-shrink-0`}
                  >
                    <benefit.icon className={`w-6 h-6 ${benefit.iconColor}`} />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-foreground mb-1">
                      {benefit.title}
                    </h3>
                    <p className="text-muted-foreground">
                      {benefit.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Decorative visual */}
          <div className="relative animate-fade-up animation-delay-300">
            <div className="relative bg-gradient-primary rounded-3xl p-8 md:p-12">
              <div className="absolute inset-0 bg-card/10 rounded-3xl backdrop-blur-sm" />
              <div className="relative space-y-6 text-primary-foreground">
                <div className="text-center">
                  <p className="mobile-heading text-6xl md:text-7xl font-bold mb-2">
                    98%
                  </p>
                  <p className="text-xl opacity-90">Client Satisfaction Rate</p>
                </div>
                <div className="w-full h-px bg-primary-foreground/20" />
                <div className="grid grid-cols-2 gap-6 text-center">
                  <div>
                    <p className="mobile-heading text-3xl md:text-4xl font-bold">
                      50+
                    </p>
                    <p className="text-sm opacity-90">Treatment Options</p>
                  </div>
                  <div>
                    <p className="mobile-heading text-3xl md:text-4xl font-bold">
                      24/7
                    </p>
                    <p className="text-sm opacity-90">Support Available</p>
                  </div>
                </div>
              </div>
            </div>
            {/* Decorative blobs */}
            <div className="absolute -top-6 -right-6 w-24 h-24 bg-beaver-light rounded-full blur-2xl opacity-60" />
            <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-mud-brown-light rounded-full blur-2xl opacity-60" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default BenefitsSection;
