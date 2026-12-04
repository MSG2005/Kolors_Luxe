import { ArrowRight } from "lucide-react";
import "@/styles/pages/home.css";

const treatmentAreas = [
  {
    title: "Weight Loss",
    description:
      "Doctor supervised programmes for weight management and body contouring.",
    treatments: [
      "Medical weight management",
      "Body composition assessment",
      "Non-surgical body contouring",
    ],
    href: "/kolors-body-glow/",
    image: "/media/home/service-weight.webp",
    alt: "Weight management treatment room",
  },
  {
    title: "Skin",
    description:
      "Personalised dermatology and aesthetic treatments for your skin concerns.",
    treatments: [
      "Acne and scar treatments",
      "Skin rejuvenation",
      "Anti-ageing treatments",
    ],
    href: "/kolors-glow-hub/",
    image: "/media/home/service-skin.webp",
    alt: "Professional aesthetic skin treatment",
  },
  {
    title: "Hair",
    description:
      "Hair restoration options planned around your needs and suitability.",
    treatments: [
      "FUE hair transplantation",
      "PRP therapy",
      "Hair regrowth treatments",
    ],
    href: "/kolors-hair-care/",
    image: "/media/home/service-hair.webp",
    alt: "Hair restoration consultation at Kolors Luxe",
  },
];

export const HowItWorksSection = () => {
  return (
    <section
      id="treatment-programs"
      className="luxe-treatments"
      aria-labelledby="luxe-treatments-title"
    >
      <div className="luxe-treatments__container">
        <header className="luxe-treatments__header">
          <p className="luxe-treatments__eyebrow">
            PERSONALISED TREATMENT PROGRAMMES
          </p>

          <h2
            id="luxe-treatments-title"
            className="luxe-treatments__title"
          >
            Your Treatment Focus, Our Expertise
          </h2>

          <p className="luxe-treatments__intro">
            Explore doctor led weight loss, skin and hair programmes tailored
            to your travel plans.
          </p>
        </header>

        <div className="luxe-treatments__grid">
          {treatmentAreas.map((area) => (
            <article
              key={area.title}
              className="luxe-treatments__card"
            >
              <div className="luxe-treatments__image-wrap">
                <img
                  src={area.image}
                  alt={area.alt}
                  loading="lazy"
                  decoding="async"
                  width={600}
                  height={240}
                  className="luxe-treatments__image"
                />
              </div>

              <div className="luxe-treatments__content">
                <h3 className="luxe-treatments__card-title">
                  {area.title}
                </h3>

                <p className="luxe-treatments__description">
                  {area.description}
                </p>

                <ul className="luxe-treatments__list">
                  {area.treatments.map((treatment) => (
                    <li key={treatment}>{treatment}</li>
                  ))}
                </ul>

                <a
                  href={area.href}
                  className="luxe-treatments__link"
                  aria-label={`Explore ${area.title.toLowerCase()} programmes`}
                >
                  Learn more
                  <ArrowRight
                    size={18}
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};