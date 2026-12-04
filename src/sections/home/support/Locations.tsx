import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { MapPin, Phone, Clock, Navigation } from "lucide-react";

const locations = [
  {
    city: "Hyderabad",
    address: "Road No. 36, Jubilee Hills, Hyderabad - 500033",
    phone: "+91 40 1234 5678",
    timing: "9 AM - 8 PM",
    mapUrl:
      "https://maps.google.com/?q=Kolors+Healthcare+Hyderabad+Jubilee+Hills",
    featured: true,
  },
  {
    city: "Bangalore",
    address: "100 Feet Road, Indiranagar, Bangalore - 560038",
    phone: "+91 80 1234 5678",
    timing: "9 AM - 8 PM",
    mapUrl:
      "https://maps.google.com/?q=Kolors+Healthcare+Bangalore+Indiranagar",
    featured: false,
  },
  {
    city: "Chennai",
    address: "2nd Avenue, Anna Nagar, Chennai - 600040",
    phone: "+91 44 1234 5678",
    timing: "9 AM - 8 PM",
    mapUrl: "https://maps.google.com/?q=Kolors+Healthcare+Chennai+Anna+Nagar",
    featured: false,
  },
  {
    city: "Coimbatore",
    address: "Oppanakara Street, RS Puram, Coimbatore - 641002",
    phone: "+91 422 123 4567",
    timing: "9 AM - 7 PM",
    mapUrl: "https://maps.google.com/?q=Kolors+Healthcare+Coimbatore",
    featured: false,
  },
  {
    city: "Vijayawada",
    address: "MG Road, Benz Circle, Vijayawada - 520010",
    phone: "+91 866 123 4567",
    timing: "9 AM - 7 PM",
    mapUrl: "https://maps.google.com/?q=Kolors+Healthcare+Vijayawada",
    featured: false,
  },
  {
    city: "Vizag",
    address: "Beach Road, MVP Colony, Visakhapatnam - 530017",
    phone: "+91 891 123 4567",
    timing: "9 AM - 7 PM",
    mapUrl: "https://maps.google.com/?q=Kolors+Healthcare+Vizag",
    featured: false,
  },
];

const LocationsPage = () => {
  return (
    <main className="min-h-screen">
      <Header />

      {/* Hero Section */}
      <section className="relative pt-32 pb-16 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <span className="inline-block text-secondary font-semibold tracking-wider uppercase text-sm mb-4">
              Find Us
            </span>
            <h1 className="text-4xl md:text-5xl font-serif font-bold mb-6">
              Our Premium Clinic Locations
            </h1>
            <p className="text-lg text-primary-foreground/80">
              6 world-class facilities across South India. Each clinic is
              designed for luxury, comfort, and exceptional patient care.
            </p>
          </div>
        </div>
      </section>

      {/* Locations Grid */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {locations.map((location) => (
              <div
                key={location.city}
                className={`bg-card rounded-2xl overflow-hidden shadow-card hover:shadow-elegant transition-all duration-300 ${
                  location.featured ? "ring-2 ring-secondary" : ""
                }`}
              >
                {/* Map Placeholder */}
                <div className="h-48 bg-muted relative">
                  <iframe
                    loading="lazy"
                    src={`https://maps.google.com/maps?q=${encodeURIComponent(location.address)}&output=embed`}
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title={`Map of ${location.city}`}
                  />
                  {location.featured && (
                    <span className="absolute top-4 left-4 bg-secondary text-secondary-foreground text-xs font-semibold px-3 py-1 rounded-full">
                      Flagship Clinic
                    </span>
                  )}
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="text-2xl font-serif font-bold text-foreground mb-4 flex items-center gap-2">
                    <MapPin className="h-5 w-5 text-secondary" />
                    {location.city}
                  </h3>

                  <div className="space-y-3 mb-6">
                    <p className="text-muted-foreground text-sm">
                      {location.address}
                    </p>
                    <p className="text-sm flex items-center gap-2">
                      <Phone className="h-4 w-4 text-primary" />
                      <a
                        href={`tel:${location.phone}`}
                        className="text-foreground hover:text-primary transition-colors"
                      >
                        {location.phone}
                      </a>
                    </p>
                    <p className="text-sm flex items-center gap-2">
                      <Clock className="h-4 w-4 text-primary" />
                      <span className="text-muted-foreground">
                        {location.timing}
                      </span>
                    </p>
                  </div>

                  <div className="flex gap-3">
                    <Button variant="outline" className="flex-1" asChild>
                      <a
                        href={location.mapUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <Navigation className="h-4 w-4 mr-2" />
                        Directions
                      </a>
                    </Button>
                    <Button variant="teal" className="flex-1" asChild>
                      <Link to="/book">Book Here</Link>
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-muted/50">
        <div className="container mx-auto px-4 lg:px-8 text-center">
          <h2 className="text-3xl font-serif font-bold text-foreground mb-4">
            Not Sure Which Location?
          </h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Our NRI coordinators can help you choose the best clinic based on
            your treatment needs and travel plans.
          </p>
          <Button variant="gold" size="lg" asChild>
            <Link to="/book">Talk to NRI Coordinator</Link>
          </Button>
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default LocationsPage;
