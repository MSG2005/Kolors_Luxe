import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import {
  DollarSign,
  Shield,
  Award,
  Heart,
  Globe,
  Plane,
  ArrowRight,
} from "lucide-react";

const reasons = [
  {
    icon: DollarSign,
    title: "70% Lower Costs",
    description:
      "Premium aesthetic treatments in India cost 60-80% less than the US, UK, or UAE — without compromising on quality or technology.",
  },
  {
    icon: Shield,
    title: "No Insurance Required",
    description:
      "Most cosmetic procedures aren't covered by US health insurance. In India, pay out-of-pocket at a fraction of the cost.",
  },
  {
    icon: Award,
    title: "Global-Standard Care",
    description:
      "India's top clinics use the same FDA-approved equipment as Western facilities, with internationally trained specialists.",
  },
  {
    icon: Heart,
    title: "Medical Tourism Hub",
    description:
      "India treats over 2 million medical tourists annually, with world-renowned expertise in cosmetic and aesthetic procedures.",
  },
  {
    icon: Globe,
    title: "Combine with Family Visit",
    description:
      "Transform your regular India trip into a wellness journey. Complete treatments while visiting family and friends.",
  },
  {
    icon: Plane,
    title: "Even with Travel Costs",
    description:
      "A round-trip ticket + treatment in India often costs less than the same procedure in the US alone.",
  },
];

const certifications = [
  "NABH Accredited Facilities",
  "ISO 9001:2015 Certified",
  "JCI Accreditation Standards",
  "FDA-Approved Equipment",
];

const WhyIndiaPage = () => {
  return (
    <main className="min-h-screen">
      <Header />

      {/* Hero Section */}
      <section className="relative pt-32 pb-24 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <span className="inline-block text-secondary font-semibold tracking-wider uppercase text-sm mb-4">
              Medical Tourism
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold mb-6">
              Why Choose India for
              <br />
              <span className="text-secondary">Aesthetic Treatments?</span>
            </h1>
            <p className="text-lg text-primary-foreground/80 mb-8">
              Join over 2 million people who travel to India annually for
              world-class healthcare at affordable prices.
            </p>
          </div>
        </div>
      </section>

      {/* Reasons Section */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {reasons.map((reason) => (
              <div
                key={reason.title}
                className="bg-card rounded-2xl p-8 shadow-card hover:shadow-elegant transition-all duration-300"
              >
                <div className="h-14 w-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6">
                  <reason.icon className="h-7 w-7 text-primary" />
                </div>
                <h3 className="text-xl font-serif font-bold text-foreground mb-3">
                  {reason.title}
                </h3>
                <p className="text-muted-foreground">{reason.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Comparison Section */}
      <section className="py-24 bg-muted/50">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-6">
              Real Cost Comparison
            </h2>
            <p className="text-lg text-muted-foreground">
              See how much you can save on popular treatments
            </p>
          </div>

          <div className="max-w-4xl mx-auto bg-card rounded-2xl shadow-card overflow-hidden">
            <div className="grid grid-cols-3 gap-4 p-6 bg-primary text-primary-foreground font-semibold">
              <div>Treatment</div>
              <div>USA Cost</div>
              <div>India Cost</div>
            </div>
            <div className="divide-y divide-border">
              <div className="grid grid-cols-3 gap-4 p-6">
                <div className="font-medium">Hair Transplant (2000 grafts)</div>
                <div className="text-muted-foreground">$15,000 - $20,000</div>
                <div className="text-secondary font-semibold">
                  $3,000 - $4,000
                </div>
              </div>
              <div className="grid grid-cols-3 gap-4 p-6">
                <div className="font-medium">Full Face Laser Resurfacing</div>
                <div className="text-muted-foreground">$3,000 - $5,000</div>
                <div className="text-secondary font-semibold">
                  $500 - $1,000
                </div>
              </div>
              <div className="grid grid-cols-3 gap-4 p-6">
                <div className="font-medium">CoolSculpting (per area)</div>
                <div className="text-muted-foreground">$2,000 - $4,000</div>
                <div className="text-secondary font-semibold">$400 - $800</div>
              </div>
              <div className="grid grid-cols-3 gap-4 p-6">
                <div className="font-medium">Botox (full face)</div>
                <div className="text-muted-foreground">$800 - $1,200</div>
                <div className="text-secondary font-semibold">$150 - $250</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Certifications Section */}
      <section className="py-24 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-3xl md:text-4xl font-serif font-bold mb-6">
              Safety & Quality Standards
            </h2>
            <p className="text-lg text-primary-foreground/80">
              All Kolors clinics meet international healthcare standards
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-6">
            {certifications.map((cert) => (
              <div
                key={cert}
                className="bg-primary-foreground/10 rounded-full px-6 py-3 flex items-center gap-2"
              >
                <Shield className="h-5 w-5 text-secondary" />
                <span className="font-medium">{cert}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-muted/50">
        <div className="container mx-auto px-4 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-6">
            Ready to Experience the Kolors Difference?
          </h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Join thousands of NRIs who've transformed their lives with
            affordable, premium treatments.
          </p>
          <Button variant="gold" size="xl" asChild>
            <Link to="/book">
              Book Your Consultation
              <ArrowRight className="h-5 w-5" />
            </Link>
          </Button>
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default WhyIndiaPage;
