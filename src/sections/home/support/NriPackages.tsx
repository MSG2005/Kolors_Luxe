import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import {
  Check,
  Video,
  Calendar,
  FileText,
  Phone,
  ArrowRight,
} from "lucide-react";

const packages = [
  {
    name: "Express Package",
    duration: "1 Days",
    ideal: "Hair Transplant Consultation & Procedure",
    features: [
      "All Standard Care benefits",
      "Multiple treatment areas",
      "Premium clinic access",
      "Luxury amenities",
      "6-month digital follow-up plan",
      "Family member discounts",
    ],
    popular: false,
  },
  {
    name: "Quick Visit",
    duration: "7 Days",
    ideal: "Single treatments, consultations",
    features: [
      "Priority appointment scheduling",
      "Pre-arrival virtual consultation",
      "Single procedure treatments",
      "Digital reports & records",
      "WhatsApp support",
    ],
    popular: false,
  },
  {
    name: "Standard Care",
    duration: "14 Days",
    ideal: "Hair transplant, skin packages",
    features: [
      "All Quick Visit benefits",
      "Multi-session treatments",
      "Dedicated NRI coordinator",
      "Complimentary follow-up session",
      "Airport pickup (select cities)",
      "Post-treatment care kit",
    ],
    popular: true,
  },
  {
    name: "Comprehensive",
    duration: "30 Days",
    ideal: "Complete transformation packages",
    features: [
      "All Standard Care benefits",
      "Multiple treatment areas",
      "Premium clinic access",
      "Luxury amenities",
      "6-month digital follow-up plan",
      "Family member discounts",
    ],
    popular: false,
  },
];

const benefits = [
  {
    icon: Video,
    title: "Virtual Pre-Consultation",
    description:
      "Connect with our specialists via video call before your India trip. Get personalized recommendations and treatment plans.",
  },
  {
    icon: Calendar,
    title: "Advance Slot Booking",
    description:
      "Secure your appointment dates 30-60 days in advance. No waiting upon arrival.",
  },
  {
    icon: FileText,
    title: "Digital Health Records",
    description:
      "Receive all reports, prescriptions, and follow-up instructions digitally for easy access anywhere.",
  },
  {
    icon: Phone,
    title: "24/7 NRI Support",
    description:
      "Dedicated support line for international patients with timezone-friendly availability.",
  },
];

const NriPackagesPage = () => {
  return (
    <main className="min-h-screen">
      <Header />

      {/* Hero Section */}
      <section className="relative pt-32 pb-24 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <span className="inline-block text-secondary font-semibold tracking-wider uppercase text-sm mb-4">
              Exclusive for NRIs
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold mb-6">
              NRI Treatment Packages
            </h1>
            <p className="text-lg text-primary-foreground/80 mb-8">
              Tailored treatment plans designed around your India visit.
              Priority service, seamless experience, world-class results.
            </p>
          </div>
        </div>
      </section>

      {/* Packages Section */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {packages.map((pkg) => (
              <div
                key={pkg.name}
                className={`relative bg-card rounded-2xl p-8 shadow-card hover:shadow-elegant transition-all duration-300 ${
                  pkg.popular ? "ring-2 ring-secondary" : ""
                }`}
              >
                {pkg.popular && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-secondary text-secondary-foreground text-xs font-semibold px-4 py-1 rounded-full">
                    Most Popular
                  </span>
                )}

                <div className="text-center mb-8">
                  <h3 className="text-2xl font-serif font-bold text-foreground mb-2">
                    {pkg.name}
                  </h3>
                  <div className="text-4xl font-serif font-bold text-primary mb-2">
                    {pkg.duration}
                  </div>
                  <p className="text-sm text-muted-foreground mt-2">
                    {pkg.ideal}
                  </p>
                </div>

                <ul className="space-y-3 mb-8">
                  {pkg.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-3 text-sm"
                    >
                      <Check className="h-5 w-5 text-secondary flex-shrink-0 mt-0.5" />
                      <span className="text-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>

                <Button
                  variant={pkg.popular ? "gold" : "outline"}
                  className="w-full"
                  size="lg"
                  asChild
                >
                  <Link to="/book">Book This Package</Link>
                </Button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-24 bg-muted/50">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="inline-block text-secondary font-semibold tracking-wider uppercase text-sm mb-4">
              NRI Benefits
            </span>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-6">
              What's Included for NRIs
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit) => (
              <div
                key={benefit.title}
                className="bg-card rounded-2xl p-6 shadow-card"
              >
                <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                  <benefit.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-lg font-serif font-bold text-foreground mb-2">
                  {benefit.title}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {benefit.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-serif font-bold mb-6">
            Need a Custom Package?
          </h2>
          <p className="text-lg text-primary-foreground/80 mb-8 max-w-2xl mx-auto">
            Our NRI coordinators can create a personalized treatment plan based
            on your specific needs and schedule.
          </p>
          <Button variant="hero" size="xl" asChild>
            <Link to="/book">
              Talk to NRI Coordinator
              <ArrowRight className="h-5 w-5" />
            </Link>
          </Button>
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default NriPackagesPage;
