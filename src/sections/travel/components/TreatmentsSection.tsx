import { Scale, Sparkles, Crown } from "lucide-react";

const treatments = [
  {
    id: "slimming",
    icon: Scale,
    title: "Slimming / Weight Loss",
    description: "Medically supervised fat reduction & body transformation",
    gradient: "from-primary/20 to-accent/10",
  },
  {
    id: "skin",
    icon: Sparkles,
    title: "Skin Treatments",
    description: "Dermatology & aesthetic solutions for healthy, radiant skin",
    gradient: "from-accent/20 to-primary/10",
  },
  {
    id: "hair",
    icon: Crown,
    title: "Hair Treatments",
    description: "Advanced hair restoration & regrowth procedures",
    gradient: "from-brown-light/20 to-primary/10",
  },
];

const TreatmentsSection = () => {
  return (
    <section id="treatments" className="py-20 bg-background">
      <div className="container px-4">
        <div className="text-center mb-16">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
            Treatments Covered
          </h2>
          <p className="text-lg text-muted-foreground">
            All treatments are available under both package types
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {treatments.map((treatment, idx) => (
            <div
              key={treatment.id}
              className="group relative rounded-2xl bg-card border border-border p-8 shadow-soft hover:shadow-card transition-all duration-300 hover:-translate-y-2 overflow-hidden"
              style={{ animationDelay: `${idx * 100}ms` }}
            >
              {/* Background gradient */}
              <div
                className={`absolute inset-0 bg-gradient-to-br ${treatment.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}
              />

              <div className="relative z-10 space-y-6 text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-primary/10 group-hover:bg-primary/20 transition-colors mx-auto">
                  <treatment.icon className="w-8 h-8 text-primary" />
                </div>

                <div>
                  <h3 className="font-display text-xl font-bold text-foreground mb-2">
                    {treatment.title}
                  </h3>
                  <p className="text-muted-foreground">
                    {treatment.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TreatmentsSection;
