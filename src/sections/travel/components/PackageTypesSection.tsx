import { Button } from "@/sections/travel/components/Button";
import { Stethoscope, Plane, Check } from "lucide-react";

const packageTypes = [
  {
    id: "treatment-only",
    icon: Stethoscope,
    title: "Treatment Only",
    subtitle: "Ideal for patients who have their own travel arrangements.",
    includes: [
      "Medical consultation & treatment planning",
      "Doctor-recommended procedures",
      "Clinic coordination",
      "Post-treatment care guidance",
      "Virtual follow-up consultations",
    ],
    bestFor:
      "Patients visiting India independently or already staying locally.",
    featured: false,
  },
  {
    id: "treatment-travel",
    icon: Plane,
    title: "Treatment + Travel",
    subtitle:
      "Designed for international and NRI patients seeking complete assistance.",
    includes: [
      "All medical treatments & consultations",
      "Accommodation arrangement",
      "Airport transfers",
      "Local assistance & coordination",
      "Recovery support & follow-up care",
    ],
    bestFor:
      "Patients who want a seamless, end-to-end medical tourism experience.",
    featured: true,
  },
];

const PackageTypesSection = () => {
  return (
    <section className="py-20 bg-card">
      <div className="container px-4">
        <div className="text-center mb-16">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
            Choose Your Package Type
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Select the level of support that matches your needs
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {packageTypes.map((pkg) => (
            <div
              key={pkg.id}
              className={`relative rounded-2xl p-8 transition-all duration-300 hover:-translate-y-1 ${
                pkg.featured
                  ? "bg-primary text-primary-foreground shadow-elevated"
                  : "bg-background border border-border shadow-card hover:shadow-elevated"
              }`}
            >
              {pkg.featured && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <span className="px-4 py-1 rounded-full bg-gold text-foreground text-xs font-semibold">
                    Most Popular
                  </span>
                </div>
              )}

              <div className="space-y-6">
                {/* Header */}
                <div className="flex items-start gap-4">
                  <div
                    className={`flex items-center justify-center w-14 h-14 rounded-2xl ${
                      pkg.featured
                        ? "bg-primary-foreground/20"
                        : "bg-primary/10"
                    }`}
                  >
                    <pkg.icon
                      className={`w-7 h-7 ${
                        pkg.featured
                          ? "text-primary-foreground"
                          : "text-primary"
                      }`}
                    />
                  </div>
                  <div>
                    <h3 className="font-display text-2xl font-bold">
                      {pkg.title}
                    </h3>
                    <p
                      className={`text-sm mt-1 ${
                        pkg.featured
                          ? "text-primary-foreground/80"
                          : "text-muted-foreground"
                      }`}
                    >
                      {pkg.subtitle}
                    </p>
                  </div>
                </div>

                {/* Includes */}
                <div className="space-y-3">
                  <p
                    className={`text-sm font-semibold uppercase tracking-wide ${
                      pkg.featured
                        ? "text-primary-foreground/70"
                        : "text-muted-foreground"
                    }`}
                  >
                    Includes:
                  </p>
                  <ul className="space-y-3">
                    {pkg.includes.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <Check
                          className={`w-5 h-5 mt-0.5 shrink-0 ${
                            pkg.featured ? "text-gold" : "text-primary"
                          }`}
                        />
                        <span
                          className={
                            pkg.featured
                              ? "text-primary-foreground/90"
                              : "text-foreground"
                          }
                        >
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Best for */}
                <div
                  className={`p-4 rounded-xl ${
                    pkg.featured ? "bg-primary-foreground/10" : "bg-secondary"
                  }`}
                >
                  <p
                    className={`text-sm ${
                      pkg.featured
                        ? "text-primary-foreground/70"
                        : "text-muted-foreground"
                    }`}
                  >
                    <span className="font-semibold">Best suited for:</span>
                  </p>
                  <p
                    className={`text-sm mt-1 ${
                      pkg.featured
                        ? "text-primary-foreground/90"
                        : "text-foreground"
                    }`}
                  >
                    {pkg.bestFor}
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

export default PackageTypesSection;
