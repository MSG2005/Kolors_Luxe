import media from "@/config/media.json";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import "@/styles/pages/home.css";

const stats = [
  { value: "20+", label: "Years of Experience" },
  { value: "6", label: "Premium Clinics" },
  { value: "70%", label: "Cost Savings" },
];

export const HeroSection = () => (
  <section className="luxe-home-hero" aria-labelledby="luxe-home-hero-title">
    <picture className="luxe-home-hero__background">
      <source media="(max-width: 767px)" srcSet={media.home.heroMobile} />
      <img
        src={media.home.hero}
        alt="Luxury Kolors clinic interior"
        width={1600}
        height={900}
        fetchPriority="high"
        decoding="async"
      />
    </picture>
    <div className="luxe-home-hero__overlay" aria-hidden="true" />

    <div className="luxe-home-hero__content">
      <p className="luxe-home-hero__eyebrow">
        KOLORS LUXE · INTERNATIONAL PATIENT CARE
      </p>
      <h1 id="luxe-home-hero-title">
        <span>Hair. Skin. Weight Care.</span>
        <span>Planned Around You.</span>
      </h1>
      <p className="luxe-home-hero__description">
        Explore hair transplantation, skin treatments and doctor-supervised
        weight management in India.
      </p>
      <Link to="/book" className="luxe-home-hero__cta">
        <span>Connect With Our Care Team</span>
        <ArrowRight size={22} strokeWidth={1.8} aria-hidden="true" />
      </Link>
      <dl className="luxe-home-hero__stats" aria-label="Kolors Luxe highlights">
        {stats.map(stat => (
          <div className="luxe-home-hero__stat" key={stat.label}>
            <dt>{stat.label}</dt>
            <dd>{stat.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  </section>
);
