import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
const hairImage = "/media/home/service-hair.webp";
const skinImage = "/media/home/service-skin.webp";
const weightImage = "/media/home/service-weight.webp";

const services = [
  {
    title: "Hair Treatments",
    subtitle: "Transplant • Regrowth • PRP",
    description:
      "Advanced hair restoration solutions including FUE transplants, PRP therapy, and medical regrowth programs.",
    image: hairImage,
    href: "/hair",
    features: [
      "FUE Hair Transplant",
      "PRP Therapy",
      "Medical Regrowth",
      "Scalp Micropigmentation",
    ],
  },
  {
    title: "Skin Treatments",
    subtitle: "Glow • Anti-Ageing • Acne",
    description:
      "Comprehensive skin rejuvenation with laser treatments, chemical peels, and advanced anti-ageing procedures.",
    image: skinImage,
    href: "/skin",
    features: [
      "Laser Skin Resurfacing",
      "Anti-Ageing Treatments",
      "Acne Solutions",
      "Pigmentation Correction",
    ],
  },
  {
    title: "Weight Loss",
    subtitle: "Non-Surgical • Body Shaping",
    description:
      "Non-invasive body contouring and medically supervised weight management programs.",
    image: weightImage,
    href: "/weight-loss",
    features: [
      "CoolSculpting",
      "Inch Loss Programs",
      "Body Contouring",
      "Medical Weight Management",
    ],
  },
];

export const ServicesSection = () => {
  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block text-secondary font-semibold tracking-wider uppercase text-sm mb-4">
            Our Expertise
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-foreground mb-6">
            Core Treatment Services
          </h2>
          <p className="text-lg text-muted-foreground">
            World-class treatments tailored for your India visit. Each designed
            for maximum results in minimal time.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={service.title}
              className="group relative bg-card rounded-2xl overflow-hidden shadow-card hover:shadow-elegant transition-all duration-500"
            >
              {/* Image */}
              <div className="relative h-64 overflow-hidden">
                <img
                  loading="lazy"
                  decoding="async"
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent" />
              </div>

              {/* Content */}
              <div className="p-8">
                <span className="text-secondary font-medium text-sm">
                  {service.subtitle}
                </span>
                <h3 className="text-2xl font-serif font-bold text-foreground mt-2 mb-3">
                  {service.title}
                </h3>
                <p className="text-muted-foreground mb-6">
                  {service.description}
                </p>

                {/* Features */}
                <ul className="space-y-2 mb-6">
                  {service.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-center gap-2 text-sm text-foreground"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-secondary" />
                      {feature}
                    </li>
                  ))}
                </ul>

                <Button variant="teal" className="w-full group/btn" asChild>
                  <Link to={service.href}>
                    Learn More
                    <ArrowRight className="h-4 w-4 group-hover/btn:translate-x-1 transition-transform" />
                  </Link>
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
