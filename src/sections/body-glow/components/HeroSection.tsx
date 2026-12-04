import media from "@/config/media.json";
import { Button } from "@/sections/body-glow/components/Button";
const heroImage = media["body-glow"].hero;
import { Link } from "react-router-dom";

const HeroSection = () => {
  return (
    <section
      id="hero-banner"
      className="service-hero relative bg-gradient-hero overflow-hidden"
    >
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-mud-brown-light rounded-full blur-3xl opacity-60" />
        <div className="absolute -bottom-20 -left-20 w-72 h-72 bg-beaver-light rounded-full blur-3xl opacity-40" />
      </div>

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <div className="service-hero-grid flex flex-col lg:flex-row items-center gap-12">
          {/* Content */}
          <div className="flex-1 text-center lg:text-left space-y-6 animate-fade-up">
            <span className="inline-block px-4 py-2 bg-mud-brown-light text-primary rounded-full text-sm font-medium">
              Premium Weight Loss Treatments
            </span>

            <h1 className="mobile-heading-h1 text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight">
              Lose Weight While You're in India -{" "}
              <span className="text-gradient">
                Non-Surgical, Safe & Fast Results
              </span>
            </h1>

            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto lg:mx-0">
              Achieve your ideal weight through advanced, medically supervised
              treatments - without breaking the bank!
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start pt-4">
              {/* If 'book' is an ID on your main page, use /#book */}
              <Link to="/kolors-body-glow/book">
                <Button variant="hero" size="xl">
                  Book Your Free Consultation
                </Button>
              </Link>

              {/*} <Button variant="heroOutline" size="xl">
    Learn More
  </Button>*/}
            </div>

            {/* Trust indicators */}
            <div className="flex items-center justify-center lg:justify-start gap-8 pt-8">
              <div className="text-center">
                <p className="text-3xl font-bold text-foreground">10K+</p>
                <p className="text-sm text-muted-foreground">Happy Clients</p>
              </div>
              <div className="w-px h-12 bg-border" />
              <div className="text-center">
                <p className="text-3xl font-bold text-foreground">15+</p>
                <p className="text-sm text-muted-foreground">
                  Years Experience
                </p>
              </div>
              <div className="w-px h-12 bg-border" />
              <div className="text-center">
                <p className="text-3xl font-bold text-foreground">98%</p>
                <p className="text-sm text-muted-foreground">Success Rate</p>
              </div>
            </div>
          </div>

          {/* Hero Image */}
          <div className="flex-1 relative animate-fade-up animation-delay-200">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-primary rounded-3xl transform rotate-3 scale-105 opacity-20" />
              <img
                width="1024"
                height="1024"
                fetchPriority="high"
                decoding="async"
                src={heroImage}
                alt="Successful weight loss transformation - confident woman in modern clinic"
                className="relative rounded-3xl shadow-lg object-cover w-full max-w-lg mx-auto"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
