import {
  ClipboardList,
  MousePointer,
  Package,
  Send,
  PhoneCall,
} from "lucide-react";

const steps = [
  {
    number: 1,
    icon: ClipboardList,
    title: "Review the Comparison Tables",
    description:
      "Explore detailed breakdowns of each treatment category and package type.",
  },
  {
    number: 2,
    icon: MousePointer,
    title: "Select Treatment Category",
    description:
      "Choose from Slimming, Skin, or Hair treatments based on your goals.",
  },
  {
    number: 3,
    icon: Package,
    title: "Choose Package Type",
    description:
      "Decide between Treatment Only or Treatment + Travel based on your needs.",
  },
  {
    number: 4,
    icon: Send,
    title: "Submit Your Details",
    description:
      "Fill out a short form to receive a personalized quote tailored to you.",
  },
  {
    number: 5,
    icon: PhoneCall,
    title: "Care Coordinator Connects",
    description:
      "Our team reaches out to discuss next steps and finalize your plan.",
  },
];

const HowToProceed = () => {
  return (
    <section id="how-it-works" className="py-20 bg-card">
      <div className="container px-4">
        <div className="text-center mb-16">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
            How to Proceed
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Your journey to transformation in five simple steps
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="relative">
            {/* Connecting line */}
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-border hidden md:block" />

            <div className="space-y-8">
              {steps.map((step, idx) => (
                <div
                  key={step.number}
                  className="relative flex items-start gap-6 group"
                  style={{ animationDelay: `${idx * 100}ms` }}
                >
                  {/* Number circle */}
                  <div className="relative z-10 flex-shrink-0">
                    <div className="flex items-center justify-center w-16 h-16 rounded-2xl bg-primary text-primary-foreground font-display text-xl font-bold shadow-card group-hover:shadow-elevated transition-shadow">
                      {step.number}
                    </div>
                  </div>

                  {/* Content */}
                  <div className="flex-1 bg-background rounded-xl p-6 border border-border shadow-soft group-hover:shadow-card transition-all group-hover:-translate-y-1">
                    <div className="flex items-start gap-4">
                      <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                        <step.icon className="w-6 h-6 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-display text-lg font-semibold text-foreground mb-1">
                          {step.title}
                        </h3>
                        <p className="text-muted-foreground">
                          {step.description}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowToProceed;
