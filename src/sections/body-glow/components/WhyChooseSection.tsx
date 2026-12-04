import { Stethoscope, Sparkles, Wallet, Target } from "lucide-react";
import "../../../styles/pages/body-glow.css";

const features = [
  {
    icon: Stethoscope,
    title: "Expert Medical Supervision",
    description:
      "Treatments administered by highly trained professionals specializing in weight loss.",
  },
  {
    icon: Sparkles,
    title: "Advanced Technology",
    description:
      "Offering the latest in non-invasive fat reduction, liposuction, and customized weight loss plans.",
  },
  {
    icon: Wallet,
    title: "Affordable Treatments",
    description:
      "Save compared to treatments abroad, making it cost-effective while still world-class.",
  },
  {
    icon: Target,
    title: "Personalized Treatment Plans",
    description:
      "Tailored to your unique body and goals, ensuring the most effective results.",
  },
];

const WhyChooseSection = () => {
  return (
    <section className="luxe-why" aria-labelledby="luxe-why-title">
      <div className="luxe-why__container">
        <div className="luxe-why__heading">
          <span className="luxe-why__badge">Why Us</span>
          <h2 id="luxe-why-title">Why Choose Kolors for Weight Loss?</h2>
          <p>Experience the difference with our comprehensive approach to weight loss treatment</p>
        </div>
        <div className="luxe-why__grid">
          {features.map((feature) => (
            <div key={feature.title} className="luxe-why__card">
              <div className="luxe-why__icon">
                <feature.icon size={28} strokeWidth={1.6} aria-hidden="true" />
              </div>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseSection;
