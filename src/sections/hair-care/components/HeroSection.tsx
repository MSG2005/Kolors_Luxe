import media from "@/config/media.json";
import { Button } from "@/sections/hair-care/components/Button";
const heroImage = media["hair-care"].hero;
import { Link } from "react-router-dom";
const HeroSection = () => {
  return (
    <section className="overlay-hero relative flex items-center overflow-hidden hero_section">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          width="1600"
          height="900"
          fetchPriority="high"
          decoding="async"
          src={heroImage}
          alt="Kolors Hair Treatment Clinic"
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/95 via-primary/80 to-primary/60" />
      </div>

      {/* Content */}
      <div className="container relative z-10 px-6 lg:px-8">
        <div className="max-w-3xl">
          {/* Badge */}
          <div
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-foreground/10 border border-primary-foreground/20 text-primary-foreground mb-8 animate-fade-up"
            style={{ animationDelay: "0.1s" }}
          >
            <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
            <span className="text-sm font-medium">
              Trusted by 50,000+ Clients
            </span>
          </div>

          {/* Headline */}
          <h1
            className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-primary-foreground leading-tight mb-6 animate-fade-up"
            style={{ animationDelay: "0.2s" }}
          >
            Restore Your Hair with <span className="text-accent">Kolors</span>{" "}
            Advanced Hair Treatments
          </h1>

          {/* Subheading */}
          <p
            className="text-lg md:text-xl text-primary-foreground/85 mb-10 leading-relaxed max-w-2xl animate-fade-up"
            style={{ animationDelay: "0.3s" }}
          >
            Say goodbye to hair loss and hello to thicker, healthier hair with
            our proven hair restoration solutions.
          </p>

          {/* CTA Buttons */}
          <div
            className="flex flex-col sm:flex-row gap-4 animate-fade-up"
            style={{ animationDelay: "0.4s" }}
          >
            <Link to="/kolors-hair-care/book">
              <Button
                variant="hero"
                size="xl"
                className="book_consultation_btn"
              >
                Book Your Free Consultation
              </Button>
            </Link>
            {/*<Button variant="heroOutline" size="xl">
              View Our Treatments
            </Button>*/}
          </div>

          {/* Stats */}
          <div
            className="grid grid-cols-3 gap-4 md:gap-8 mt-14 md:mt-16 pt-8 border-t border-primary-foreground/20 animate-fade-up"
            style={{ animationDelay: "0.5s" }}
          >
            <div>
              <p className="text-3xl md:text-4xl font-heading font-bold text-accent">
                15+
              </p>
              <p className="text-xs md:text-sm text-primary-foreground/70 mt-1">
                Years Experience
              </p>
            </div>
            <div>
              <p className="text-3xl md:text-4xl font-heading font-bold text-accent">
                50K+
              </p>
              <p className="text-xs md:text-sm text-primary-foreground/70 mt-1">
                Happy Clients
              </p>
            </div>
            <div>
              <p className="text-3xl md:text-4xl font-heading font-bold text-accent">
                98%
              </p>
              <p className="text-xs md:text-sm text-primary-foreground/70 mt-1">
                Success Rate
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-24 md:h-32 bg-gradient-to-t from-background/40 to-transparent z-[1]" />
    </section>
  );
};

export default HeroSection;
