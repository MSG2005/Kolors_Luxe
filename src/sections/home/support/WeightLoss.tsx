import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { ArrowRight, Star, Clock, DollarSign } from "lucide-react";
const weightImage = "/media/home/service-weight.webp";

const treatments = [
  {
    name: "CoolSculpting",
    description:
      "FDA-approved fat freezing technology for targeted fat reduction.",
    duration: "1-2 hours",
    recovery: "No downtime",
  },
  {
    name: "Inch Loss Programs",
    description: "Customized non-invasive programs for measurable results.",
    duration: "Multiple sessions",
    recovery: "None",
  },
  {
    name: "Body Contouring",
    description: "Advanced technology for sculpting and shaping your body.",
    duration: "1-3 hours",
    recovery: "Minimal",
  },
  {
    name: "Medical Weight Management",
    description:
      "Doctor-supervised weight loss with nutrition and lifestyle guidance.",
    duration: "Ongoing",
    recovery: "None",
  },
];

const pricingComparison = [
  {
    treatment: "CoolSculpting (per area)",
    usa: "$2,000 - $4,000",
    india: "$400 - $800",
    savings: "Up to 80%",
  },
  {
    treatment: "Body Contouring Package",
    usa: "$5,000 - $10,000",
    india: "$1,000 - $2,000",
    savings: "Up to 80%",
  },
  {
    treatment: "Weight Management Program",
    usa: "$1,500/month",
    india: "$300/month",
    savings: "Up to 80%",
  },
];

const WeightLossPage = () => {
  return (
    <main className="min-h-screen">
      <Header />

      {/* Hero Section */}
      <section className="relative pt-32 pb-24 bg-primary text-primary-foreground overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img
            width="800"
            height="640"
            src={weightImage}
            alt=""
            className="w-full h-full object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/95 to-primary/80" />

        <div className="container mx-auto px-4 lg:px-8 relative">
          <div className="max-w-3xl">
            <span className="inline-block text-secondary font-semibold tracking-wider uppercase text-sm mb-4">
              Weight Loss
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold mb-6">
              Transform Your Body,
              <br />
              <span className="text-secondary">Transform Your Life</span>
            </h1>
            <p className="text-lg text-primary-foreground/80 mb-8 max-w-2xl">
              Non-surgical weight loss and body contouring solutions. Achieve
              visible results during your India visit with our advanced
              technology.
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
              Why NRIs Choose Weight Loss Treatment in India
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-card rounded-2xl p-8 shadow-card text-center">
              <DollarSign className="h-12 w-12 text-secondary mx-auto mb-4" />
              <h3 className="text-xl font-serif font-bold mb-2">
                80% Cost Savings
              </h3>
              <p className="text-muted-foreground">
                Premium body contouring at Indian prices
              </p>
            </div>
            <div className="bg-card rounded-2xl p-8 shadow-card text-center">
              <Star className="h-12 w-12 text-secondary mx-auto mb-4" />
              <h3 className="text-xl font-serif font-bold mb-2">
                Non-Invasive Technology
              </h3>
              <p className="text-muted-foreground">
                FDA-approved equipment, zero surgery
              </p>
            </div>
            <div className="bg-card rounded-2xl p-8 shadow-card text-center">
              <Clock className="h-12 w-12 text-secondary mx-auto mb-4" />
              <h3 className="text-xl font-serif font-bold mb-2">
                Visible Results Fast
              </h3>
              <p className="text-muted-foreground">
                See transformation within your visit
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
              Weight Loss & Body Shaping Options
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
            Ready to Start Your Transformation?
          </h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Book a free virtual consultation with our weight loss specialists.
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

export default WeightLossPage;
