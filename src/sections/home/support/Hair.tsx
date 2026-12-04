import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Check, ArrowRight, Star, Clock, DollarSign } from "lucide-react";
const hairImage = "/media/home/service-hair.webp";

const treatments = [
  {
    name: "FUE Hair Transplant",
    description:
      "Advanced follicular unit extraction for natural-looking results.",
    duration: "4-8 hours",
    recovery: "7-10 days",
  },
  {
    name: "PRP Therapy",
    description: "Platelet-rich plasma treatment to stimulate hair growth.",
    duration: "1-2 hours",
    recovery: "No downtime",
  },
  {
    name: "Medical Hair Regrowth",
    description: "Comprehensive medical treatment plan for hair restoration.",
    duration: "Ongoing",
    recovery: "None",
  },
  {
    name: "Scalp Micropigmentation",
    description: "Non-surgical hair density enhancement technique.",
    duration: "2-4 hours",
    recovery: "1-2 days",
  },
];

const pricingComparison = [
  {
    treatment: "FUE Hair Transplant",
    usa: "$15,000 - $25,000",
    india: "$2,500 - $5,000",
    savings: "Up to 80%",
  },
  {
    treatment: "PRP Therapy (per session)",
    usa: "$700 - $1,500",
    india: "$100 - $200",
    savings: "Up to 85%",
  },
  {
    treatment: "Medical Regrowth Program",
    usa: "$500/month",
    india: "$80/month",
    savings: "Up to 84%",
  },
];

const HairPage = () => {
  return (
    <main className="min-h-screen">
      <Header />

      {/* Hero Section */}
      <section className="relative pt-32 pb-24 bg-primary text-primary-foreground overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img
            width="800"
            height="640"
            src={hairImage}
            alt=""
            className="w-full h-full object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/95 to-primary/80" />

        <div className="container mx-auto px-4 lg:px-8 relative">
          <div className="max-w-3xl">
            <span className="inline-block text-secondary font-semibold tracking-wider uppercase text-sm mb-4">
              Hair Treatments
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold mb-6">
              Restore Your Hair,
              <br />
              <span className="text-secondary">Restore Your Confidence</span>
            </h1>
            <p className="text-lg text-primary-foreground/80 mb-8 max-w-2xl">
              World-class hair transplant and regrowth treatments at a fraction
              of Western prices. Perfect for NRIs seeking premium results during
              their India visit.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button variant="hero" size="xl" asChild>
                <Link to="/book">Book Consultation</Link>
              </Button>
              <Button variant="heroOutline" size="xl" asChild>
                <a href="#treatments">View Treatments</a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Why NRIs Prefer Section */}
      <section className="py-24 bg-muted/50">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-6">
              Why NRIs Choose Hair Treatment in India
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-card rounded-2xl p-8 shadow-card text-center">
              <DollarSign className="h-12 w-12 text-secondary mx-auto mb-4" />
              <h3 className="text-xl font-serif font-bold mb-2">
                80% Cost Savings
              </h3>
              <p className="text-muted-foreground">
                Premium treatments at a fraction of US/UK prices
              </p>
            </div>
            <div className="bg-card rounded-2xl p-8 shadow-card text-center">
              <Star className="h-12 w-12 text-secondary mx-auto mb-4" />
              <h3 className="text-xl font-serif font-bold mb-2">
                World-Class Surgeons
              </h3>
              <p className="text-muted-foreground">
                Internationally trained specialists with 20+ years experience
              </p>
            </div>
            <div className="bg-card rounded-2xl p-8 shadow-card text-center">
              <Clock className="h-12 w-12 text-secondary mx-auto mb-4" />
              <h3 className="text-xl font-serif font-bold mb-2">
                Travel-Friendly
              </h3>
              <p className="text-muted-foreground">
                Complete treatment during your 7-14 day India visit
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Treatments Section */}
      <section id="treatments" className="py-24 bg-background">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="inline-block text-secondary font-semibold tracking-wider uppercase text-sm mb-4">
              Our Expertise
            </span>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-6">
              Hair Treatment Options
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {treatments.map((treatment) => (
              <div
                key={treatment.name}
                className="bg-card rounded-2xl p-8 shadow-card hover:shadow-elegant transition-all duration-300"
              >
                <h3 className="text-2xl font-serif font-bold text-foreground mb-3">
                  {treatment.name}
                </h3>
                <p className="text-muted-foreground mb-6">
                  {treatment.description}
                </p>
                <div className="flex gap-6 text-sm">
                  <div>
                    <span className="text-muted-foreground">Duration:</span>
                    <span className="ml-2 font-medium text-foreground">
                      {treatment.duration}
                    </span>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Recovery:</span>
                    <span className="ml-2 font-medium text-foreground">
                      {treatment.recovery}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Comparison */}
      <section className="py-24 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="inline-block text-secondary font-semibold tracking-wider uppercase text-sm mb-4">
              Value Proposition
            </span>
            <h2 className="text-3xl md:text-4xl font-serif font-bold mb-6">
              India vs USA Price Comparison
            </h2>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="bg-primary-foreground/10 rounded-2xl overflow-hidden">
              <div className="grid grid-cols-4 gap-4 p-6 border-b border-primary-foreground/20 font-semibold">
                <div>Treatment</div>
                <div>USA Price</div>
                <div>India Price</div>
                <div>Your Savings</div>
              </div>
              {pricingComparison.map((item) => (
                <div
                  key={item.treatment}
                  className="grid grid-cols-4 gap-4 p-6 border-b border-primary-foreground/10 last:border-0"
                >
                  <div className="font-medium">{item.treatment}</div>
                  <div className="text-primary-foreground/70">{item.usa}</div>
                  <div className="text-secondary font-semibold">
                    {item.india}
                  </div>
                  <div className="text-secondary">{item.savings}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-muted/50">
        <div className="container mx-auto px-4 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-6">
            Ready to Start Your Hair Restoration Journey?
          </h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Book a free virtual consultation with our specialists before your
            India trip.
          </p>
          <Button variant="gold" size="xl" asChild>
            <Link to="/book">
              Book Free Consultation
              <ArrowRight className="h-5 w-5" />
            </Link>
          </Button>
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default HairPage;
