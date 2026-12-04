import { Button } from "@/sections/hair-care/components/Button";
const beforeAfter1 = "/media/hair-care/before-after-1.webp";
const beforeAfter2 = "/media/hair-care/before-after-2.webp";
const beforeAfter3 = "/media/hair-care/before-after-3.webp";
import { Link } from "react-router-dom";

const results = [
  {
    image: beforeAfter1,
    treatment: "FUE Hair Transplant",
    duration: "12 months progress",
  },
  {
    image: beforeAfter2,
    treatment: "PRP Therapy",
    duration: "8 months progress",
  },
  {
    image: beforeAfter3,
    treatment: "Mesotherapy",
    duration: "6 months progress",
  },
];

const BeforeAfterSection = () => {
  return (
    <section className="py-24 bg-background sec_padding ">
      <div className="container px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-accent font-semibold text-sm uppercase tracking-wider">
            Real Results
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-foreground mt-4 mb-6">
            Before & After Results
          </h2>
          <p className="text-muted-foreground text-lg">
            See the incredible transformations our clients have experienced with
            Kolors' hair restoration treatments.
          </p>
        </div>

        {/* Results Grid */}
        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {results.map((result, index) => (
            <div
              key={result.treatment}
              className="group relative rounded-2xl overflow-hidden shadow-soft hover:shadow-elevated transition-all duration-500"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Image */}
              <div className="aspect-square overflow-hidden">
                <img
                  loading="lazy"
                  decoding="async"
                  src={result.image}
                  alt={`${result.treatment} before and after results`}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>

              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/90 via-foreground/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                <div className="text-primary-foreground">
                  <p className="font-heading font-bold text-xl mb-1">
                    {result.treatment}
                  </p>
                  <p className="text-primary-foreground/80 text-sm">
                    {result.duration}
                  </p>
                </div>
              </div>

              {/* Label */}
              <div className="absolute top-4 left-4 flex gap-2">
                <span className="px-3 py-1 bg-card/90 backdrop-blur-sm rounded-full text-xs font-semibold text-foreground">
                  Before
                </span>
                <span className="px-3 py-1 bg-primary/90 backdrop-blur-sm rounded-full text-xs font-semibold text-primary-foreground">
                  After
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center">
          <Link to="/kolors-hair-care/book">
            <Button variant="gold" size="xl">
              Get Your Hair Back Today
            </Button>
          </Link>
          <p className="mt-4 text-sm text-muted-foreground">
            Free consultation • No obligation • 100% confidential
          </p>
        </div>
      </div>
    </section>
  );
};

export default BeforeAfterSection;
