
import { ArrowRight } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="tp-hero">
      <img
        src="/media/travel/hero-reception.webp"
        className="tp-hero-image"
        alt=""
        aria-hidden="true"
        width="1536"
        height="1024"
        fetchPriority="high"
      />

      <div className="tp-container tp-hero-copy">
        <span className="tp-eyebrow">
          International Patient Care
        </span>

        <h1>
          One destination.
          <br />
          Multiple solutions.
          <br />
          Choose the care that fits your goals.
        </h1>

        <p>
         At KolorsLuxe, we offer personalized care for body, skin, and hair transformations, with expert treatments, transparent pricing, and flexible support for international and NRI patients.
        </p>

        <a className="tp-button" href="#compare-packages">
          Compare Packages
          <ArrowRight size={18} aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
