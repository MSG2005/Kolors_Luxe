import { Button } from "@/sections/travel/components/Button";
import { ArrowDown } from "lucide-react";

const HeroSection = () => {
  return (
    <section className="travel-hero relative flex items-center justify-center overflow-hidden bg-hero-gradient">
      {/* Decorative elements */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-20 left-10 w-72 h-72 rounded-full bg-primary/10 blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 rounded-full bg-accent/10 blur-3xl" />
      </div>

      <div className="travel-hero-content container relative z-10 text-center px-4">
        <div className="max-w-4xl mx-auto space-y-8 animate-fade-in">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            <span className="text-sm font-medium text-primary">
              Premium Medical Tourism
            </span>
          </div>

          {/* Main headline */}
          <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight">
            One destination.{" "}
            <span className="text-primary">Multiple solutions.</span>
            <br />
            Choose the care that fits your goals.
          </h1>

          {/* Subtext */}
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            At KolorsLuxe, we understand that every individual's journey is
            different. Whether you're looking to transform your body, rejuvenate
            your skin, or restore your hair, we offer specialized treatment
            programs designed for international and NRI patients with
            transparent pricing, expert care, and flexible support options.
          </p>

          {/* Supporting line */}
          <p className="text-base text-muted-foreground/80 italic">
            Compare our core treatment categories side by side and choose what's
            right for you with confidence.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <a href="#compare">
              <Button variant="hero" size="lg" className="group">
                <ArrowDown className="w-5 h-5 group-hover:translate-y-1 transition-transform" />
                Compare Packages
              </Button>
            </a>
          </div>
        </div>
      </div>

      {/* Bottom wave decoration */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg
          viewBox="0 0 1440 120"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full"
        >
          <path
            d="M0 120L48 110C96 100 192 80 288 75C384 70 480 80 576 85C672 90 768 90 864 85C960 80 1056 70 1152 70C1248 70 1344 80 1392 85L1440 90V120H1392C1344 120 1248 120 1152 120C1056 120 960 120 864 120C768 120 672 120 576 120C480 120 384 120 288 120C192 120 96 120 48 120H0Z"
            fill="hsl(var(--card))"
          />
        </svg>
      </div>
    </section>
  );
};

export default HeroSection;
