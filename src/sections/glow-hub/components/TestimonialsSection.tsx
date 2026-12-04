import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Priya Sharma",
    role: "Acne Treatment Patient",
    content:
      "After years of struggling with acne scars, Kolors transformed my skin completely. The team was incredibly supportive throughout my journey. I finally feel confident without makeup!",
    rating: 5,
    image: "PS",
  },
  {
    name: "Anita Reddy",
    role: "Anti-Aging Treatment",
    content:
      "The results exceeded my expectations. My skin looks 10 years younger! The doctors explained every step and made me feel comfortable. Highly recommend their laser treatments.",
    rating: 5,
    image: "AR",
  },
  {
    name: "Meera Krishnan",
    role: "Pigmentation Treatment",
    content:
      "I had stubborn pigmentation for years. After just 4 sessions at Kolors, I saw a remarkable difference. The staff is professional and the clinic is world-class.",
    rating: 5,
    image: "MK",
  },
];

const TestimonialsSection = () => {
  return (
    <section className="relative py-24 lg:py-32 overflow-hidden sec_padding ">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-secondary/30" />
      <div className="absolute -right-40 top-20 h-80 w-80 rounded-full bg-primary/5 blur-3xl" />
      <div className="absolute -left-40 bottom-20 h-80 w-80 rounded-full bg-gold/5 blur-3xl" />

      <div className="container relative mx-auto px-4">
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <span className="mb-4 inline-block rounded-full bg-primary/10 px-4 py-2 text-sm font-medium text-primary">
            Success Stories
          </span>
          <h2 className="mobile-heading font-display text-3xl font-bold text-foreground sm:text-4xl lg:text-5xl">
            Real Results from Real Patients
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Hear from our patients who have transformed their skin with Kolors.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.name}
              className="group relative rounded-3xl bg-card p-8 shadow-card transition-all duration-300 hover:-translate-y-2 hover:shadow-elevated"
            >
              {/* Quote decoration */}
              <div className="absolute -right-2 -top-2 font-display text-8xl text-primary/10">
                "
              </div>

              <div className="relative">
                {/* Rating */}
                <div className="mb-4 flex gap-1">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-gold text-gold" />
                  ))}
                </div>

                {/* Content */}
                <p className="mb-6 text-muted-foreground leading-relaxed">
                  "{testimonial.content}"
                </p>

                {/* Author */}
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-primary to-gold font-semibold text-primary-foreground">
                    {testimonial.image}
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">
                      {testimonial.name}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {testimonial.role}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
