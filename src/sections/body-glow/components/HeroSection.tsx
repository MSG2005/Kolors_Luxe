import { ArrowRight, Plane, Stethoscope, UserRound } from "lucide-react";
import { Link } from "react-router-dom";
import "../../../styles/pages/body-glow.css";

// Background: public/media/body-glow/hero-clinic.webp
// Styles: src/styles/pages/body-glow.css
const benefits = [
  { Icon: UserRound, label: "Personalised care" },
  { Icon: Plane, label: "Travel-aware planning" },
  { Icon: Stethoscope, label: "Clinical consultation" },
];

export default function HeroSection() {
  return (
    <section id="hero-banner" className="luxe-body-hero" aria-labelledby="luxe-body-title">
      <img className="luxe-body-hero__background" src="/media/body-glow/hero-clinic.webp" alt="" aria-hidden="true" width="1536" height="1024" fetchPriority="high" decoding="async" />
      <div className="luxe-body-hero__inner">
        <div className="luxe-body-hero__copy">
          <p className="luxe-body-hero__eyebrow">Body Glow</p>
          <h1 id="luxe-body-title" className="luxe-body-hero__title">
            Your Body Goals.
            <span>Your India Visit.</span>
          </h1>
          <p className="luxe-body-hero__description">Personalised body contouring and weight-management care, planned around your time in India.</p>
          <div className="luxe-body-hero__actions">
            <Link className="luxe-body-hero__primary" to="/kolors-body-glow/book">Book a Consultation <ArrowRight aria-hidden="true" size={20} /></Link>
            <a className="luxe-body-hero__secondary" href="/nri-packages">Explore Treatments <ArrowRight aria-hidden="true" size={20} /></a>
          </div>
          <p className="luxe-body-hero__note">Treatment suitability is assessed during consultation.</p>
          <ul className="luxe-body-hero__benefits" aria-label="Your consultation experience">
            {benefits.map(({ Icon, label }) => <li key={label}><Icon size={25} strokeWidth={1.4} aria-hidden="true" /><span>{label}</span></li>)}
          </ul>
        </div>
      </div>
    </section>
  );
}
