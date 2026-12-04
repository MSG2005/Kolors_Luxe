import { CheckCircle2, Heart, Shield } from "lucide-react";
import "../../../styles/pages/body-glow.css";

const benefits = [
  {
    icon: CheckCircle2,
    title: "Long-Lasting Results",
    description:
      "Achieve sustainable weight loss with medically proven methods and personalized care.",
    color: "bg-beaver-light",
    iconColor: "text-secondary",
  },
  {
    icon: Heart,
    title: "Comprehensive Support",
    description:
      "From consultation to post-treatment care, we ensure you're supported throughout your weight loss journey.",
    color: "bg-mud-brown-light",
    iconColor: "text-primary",
  },
  {
    icon: Shield,
    title: "Safe, Comfortable Environment",
    description:
      "Our state-of-the-art facilities provide a safe, sterile, and comfortable treatment experience.",
    color: "bg-beaver-light",
    iconColor: "text-secondary",
  },
];

const metrics = [
  { value: "98%", label: "Client Satisfaction Rate" },
  { value: "50+", label: "Treatment Options" },
  { value: "24/7", label: "Support Available" },
];

const BenefitsSection = () => {
  return (
    <section className="luxe-benefits" aria-labelledby="luxe-benefits-title">
      <div className="luxe-benefits__container">
        <div className="luxe-benefits__heading">
          <span className="luxe-benefits__eyebrow">Benefits</span>
          <h2 id="luxe-benefits-title">Benefits of Choosing Kolors</h2>
          <p>We're committed to helping you achieve your weight loss goals with the highest standards of care.</p>
        </div>
        <div className="luxe-benefits__grid">
          {benefits.map((benefit) => (
            <div className="luxe-benefits__item" key={benefit.title}>
              <div className="luxe-benefits__icon"><benefit.icon size={25} strokeWidth={1.6} aria-hidden="true" /></div>
              <h3>{benefit.title}</h3>
              <p>{benefit.description}</p>
            </div>
          ))}
        </div>
        <dl className="luxe-benefits__metrics" aria-label="Kolors service metrics">
          {metrics.map((metric) => (
            <div className="luxe-benefits__metric" key={metric.label}>
              <dt>{metric.label}</dt>
              <dd>{metric.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
};

export default BenefitsSection;
