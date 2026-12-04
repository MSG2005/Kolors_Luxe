import { Check, Sparkles, Clock, Heart } from "lucide-react";

const benefits = [
  {
    icon: Check,
    title: "Permanent Results",
    description:
      "Our treatments offer long-term, lasting results, ensuring sustainable hair regrowth that stands the test of time.",
    highlight: "Lifetime Growth",
  },
  {
    icon: Clock,
    title: "Non-Invasive Options",
    description:
      "With treatments like PRP therapy, we provide non-surgical methods with minimal downtime so you can get back to life.",
    highlight: "Quick Recovery",
  },
  {
    icon: Heart,
    title: "Boosted Confidence",
    description:
      "Regain your natural hairline and feel confident with fuller, healthier hair that transforms your appearance.",
    highlight: "Feel Amazing",
  },
];

const BenefitsSection = () => {
  return (
    <section className="gradient-subtle sec_padding-top ">
      <div className="container px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div>
            <span className="inline-flex items-center gap-2 text-accent font-semibold text-sm uppercase tracking-wider mb-4">
              <Sparkles className="w-4 h-4" />
              Treatment Benefits
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-foreground mb-6">
              Benefits of Choosing Kolors for Hair Treatments
            </h2>
            <p className="text-muted-foreground text-lg mb-10">
              Experience transformative results with our proven treatments
              designed to restore your hair and confidence.
            </p>

            {/* Benefits List */}
            <div className="space-y-6">
              {benefits.map((benefit, index) => (
                <div
                  key={benefit.title}
                  className="flex gap-5 group"
                  style={{ animationDelay: `${index * 0.15}s` }}
                >
                  <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary group-hover:scale-110 transition-all duration-300">
                    <benefit.icon className="w-6 h-6 text-primary group-hover:text-primary-foreground transition-colors" />
                  </div>
                  <div>
                    <div className="flex items-center gap-3 mb-1">
                      <h3 className="text-lg font-heading font-semibold text-foreground">
                        {benefit.title}
                      </h3>
                      <span className="px-2 py-0.5 text-xs font-medium bg-accent/20 text-accent rounded-full">
                        {benefit.highlight}
                      </span>
                    </div>
                    <p className="text-muted-foreground">
                      {benefit.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right - Visual Stats */}
          <div className="relative">
            <div className="bg-card rounded-3xl p-10 shadow-elevated border border-border/50">
              <div className="text-center mb-10">
                <h3 className="text-2xl font-heading font-bold text-foreground mb-2">
                  Our Success Metrics
                </h3>
                <p className="text-muted-foreground">
                  Proven results backed by data
                </p>
              </div>

              <div className="space-y-8">
                {/* Progress Bars */}
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="font-medium text-foreground">
                      Hair Density Improvement
                    </span>
                    <span className="font-bold text-primary">95%</span>
                  </div>
                  <div className="h-3 bg-muted rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-primary to-accent rounded-full w-[95%] transition-all duration-1000" />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between mb-2">
                    <span className="font-medium text-foreground">
                      Client Satisfaction
                    </span>
                    <span className="font-bold text-primary">98%</span>
                  </div>
                  <div className="h-3 bg-muted rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-primary to-accent rounded-full w-[98%] transition-all duration-1000" />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between mb-2">
                    <span className="font-medium text-foreground">
                      Natural Looking Results
                    </span>
                    <span className="font-bold text-primary">99%</span>
                  </div>
                  <div className="h-3 bg-muted rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-primary to-accent rounded-full w-[99%] transition-all duration-1000" />
                  </div>
                </div>
              </div>

              {/* Trust Badge */}
              <div className="mt-10 pt-8 border-t border-border flex items-center justify-center gap-3">
                <div className="flex -space-x-2">
                  {[1, 2, 3, 4].map((i) => (
                    <div
                      key={i}
                      className="w-10 h-10 rounded-full bg-gradient-to-br from-primary/30 to-accent/30 border-2 border-card flex items-center justify-center text-xs font-bold text-foreground"
                    >
                      {["JD", "MK", "AS", "RB"][i - 1]}
                    </div>
                  ))}
                </div>
                <p className="text-sm text-muted-foreground">
                  <span className="font-semibold text-foreground">50,000+</span>{" "}
                  satisfied clients
                </p>
              </div>
            </div>

            {/* Floating Badge */}
            <div className="absolute -top-4 -right-4 bg-accent text-accent-foreground px-6 py-3 rounded-full shadow-glow font-bold animate-float">
              #1 Hair Clinic
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BenefitsSection;
