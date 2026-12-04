import { Package } from "lucide-react";

const PackagesOverview = () => {
  return (
    <section id="packages" className="py-20 bg-card">
      <div className="container px-4">
        <div className="max-w-3xl mx-auto text-center space-y-6">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-primary/10 mb-4">
            <Package className="w-8 h-8 text-primary" />
          </div>

          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground">
            Flexible Care Packages for International & NRI Patients
          </h2>

          <p className="text-lg text-muted-foreground leading-relaxed">
            KolorsLuxe offers structured care packages to make your treatment
            journey simple, transparent, and stress-free. Our packages provide
            clarity on inclusions while allowing flexibility based on medical
            needs.
          </p>
        </div>
      </div>
    </section>
  );
};

export default PackagesOverview;
