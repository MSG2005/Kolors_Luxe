import media from "@/config/media.json";
import { Button } from "@/sections/glow-hub/components/Button";
const heroImage = media["glow-hub"].hero;
import { Link } from "react-router-dom";

const HeroSection = () => {
  return (
    <section
      id="hero-banner"
      className="service-hero relative overflow-hidden gradient-hero"
    >
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 h-96 w-96 rounded-full bg-primary/10 blur-3xl" />
        <div className="absolute -bottom-40 -left-40 h-96 w-96 rounded-full bg-gold/10 blur-3xl" />
      </div>

      <div className="container relative mx-auto px-4">
        <div className="service-hero-grid flex flex-col items-center justify-center gap-12 lg:flex-row lg:gap-16">
          {/* Content */}
          <div className="flex-1 space-y-8 text-center lg:text-left">
            <div className="space-y-4">
              <span className="inline-block animate-fade-up rounded-full bg-primary/10 px-4 py-2 text-sm font-medium text-primary">
                Premium Skin Care Treatments
              </span>
              <h1 className="mobile-heading-h1 animate-fade-up font-display text-4xl font-bold leading-tight tracking-tight text-foreground sm:text-5xl lg:text-6xl [animation-delay:100ms]">
                Get Your Skin Holiday-Ready{" "}
                <span className="text-gradient">Advanced Skin Solutions</span>{" "}
                While You're in India
              </h1>
              <p className="animate-fade-up text-lg leading-relaxed text-muted-foreground sm:text-xl [animation-delay:200ms]">
                Get glowing, youthful skin with our scientifically-backed
                treatments designed to tackle every skin concern.
              </p>
            </div>

            <div className="animate-fade-up flex flex-col items-center gap-4 sm:flex-row lg:items-start [animation-delay:300ms]">
              <Link to="/kolors-glow-hub/book">
                <Button variant="hero" size="xl">
                  Schedule Your Free Consultation
                </Button>
              </Link>
              {/*<Button variant="heroOutline" size="xl">
                View Treatments
              </Button>*/}
            </div>

            {/* Trust indicators */}
            <div className="animate-fade-up flex flex-wrap items-center justify-center gap-8 pt-8 lg:justify-start [animation-delay:400ms]">
              <div className="text-center">
                <p className="font-display text-3xl font-bold text-foreground">
                  15K+
                </p>
                <p className="text-sm text-muted-foreground">Happy Patients</p>
              </div>
              <div className="h-12 w-px bg-border" />
              <div className="text-center">
                <p className="font-display text-3xl font-bold text-foreground">
                  98%
                </p>
                <p className="text-sm text-muted-foreground">Success Rate</p>
              </div>
              <div className="h-12 w-px bg-border" />
              <div className="text-center">
                <p className="font-display text-3xl font-bold text-foreground">
                  10+
                </p>
                <p className="text-sm text-muted-foreground">
                  Years Experience
                </p>
              </div>
            </div>
          </div>

          {/* Hero Image */}
          <div className="animate-fade-in relative flex-1 [animation-delay:200ms]">
            <div className="relative">
              <div className="absolute -inset-4 rounded-3xl bg-gradient-to-br from-primary/20 to-gold/20 blur-2xl" />
              <img
                width="1024"
                height="1024"
                fetchPriority="high"
                decoding="async"
                src={heroImage}
                alt="Professional skin treatment at Kolors clinic"
                className="relative rounded-3xl shadow-elevated object-cover w-full max-w-xl mx-auto"
              />
              {/* Floating badge */}
              <div className="absolute -bottom-4 -left-4 rounded-2xl bg-card p-4 shadow-card sm:-bottom-6 sm:-left-6 sm:p-6">
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                    <svg
                      className="h-6 w-6 text-primary"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">
                      Board Certified
                    </p>
                    <p className="text-sm text-muted-foreground">
                      Dermatologists
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
