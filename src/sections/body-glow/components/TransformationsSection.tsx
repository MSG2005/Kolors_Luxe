import { Button } from "@/sections/body-glow/components/Button";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const transformations = [
  {
    beforeWeight: "95 kg",
    afterWeight: "68 kg",
    duration: "6 months",
    name: "Sarah M.",
    treatment: "Complete Weight Loss Program",
  },
  {
    beforeWeight: "110 kg",
    afterWeight: "78 kg",
    duration: "8 months",
    name: "Michael R.",
    treatment: "Non-Invasive Fat Reduction",
  },
  {
    beforeWeight: "82 kg",
    afterWeight: "62 kg",
    duration: "5 months",
    name: "Priya S.",
    treatment: "Personalized Diet & Treatment",
  },
];

const TransformationsSection = () => {
  return (
    <section className="py-24 bg-secondary sec_padding">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center mb-16 animate-fade-up">
          <span className="inline-block px-4 py-2 bg-mud-brown-light text-primary rounded-full text-sm font-medium mb-4">
            Success Stories
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Before & After Transformations
          </h2>
          <p className="text-lg max-w-2xl mx-auto">
            Real results from real clients who trusted Kolors with their weight
            loss journey
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {transformations.map((transformation, index) => (
            <div
              key={transformation.name}
              className="bg-card rounded-2xl overflow-hidden shadow-md hover:shadow-lg transition-all duration-300 animate-fade-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Transformation visual */}
              <div className="relative h-48 bg-gradient-primary">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="flex items-center gap-4 text-primary-foreground">
                    <div className="text-center">
                      <p className="text-3xl font-bold">
                        {transformation.beforeWeight}
                      </p>
                      <p className="text-sm opacity-80">Before</p>
                    </div>
                    <ArrowRight className="w-8 h-8" />
                    <div className="text-center">
                      <p className="text-3xl font-bold">
                        {transformation.afterWeight}
                      </p>
                      <p className="text-sm opacity-80">After</p>
                    </div>
                  </div>
                </div>
                <div className="absolute bottom-4 left-4 bg-primary-foreground/20 backdrop-blur-sm rounded-full px-3 py-1 text-sm text-primary-foreground">
                  {transformation.duration}
                </div>
              </div>

              {/* Info */}
              <div className="p-6">
                <h3 className="text-xl font-semibold text-foreground mb-1">
                  {transformation.name}
                </h3>
                <p className="text-muted-foreground text-sm">
                  {transformation.treatment}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center animate-fade-up animation-delay-400">
          <Link to="/kolors-body-glow/book">
            <Button
              className="weightloss-journey btn_width"
              variant="hero"
              size="xl"
            >
              Start Your Weight Loss Journey Today
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default TransformationsSection;
