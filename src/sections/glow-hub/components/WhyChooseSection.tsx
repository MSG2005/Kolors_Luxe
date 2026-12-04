import { Award, Users, Sparkles, BadgeDollarSign } from "lucide-react";

const features = [
  {
    icon: Award,
    title: "Medical Expertise",
    description:
      "Treatments performed by certified dermatologists and skin specialists with years of experience.",
  },
  {
    icon: Users,
    title: "Customized Skin Plans",
    description:
      "From acne treatment to anti-aging care, we offer treatments tailored to your skin type and needs.",
  },
  {
    icon: Sparkles,
    title: "Advanced Technology",
    description:
      "We use the latest in laser therapy, chemical peels, and PRP for skin rejuvenation.",
  },
  {
    icon: BadgeDollarSign,
    title: "Affordable Excellence",
    description:
      "Enjoy premium skin treatments at a fraction of the cost compared to other countries.",
  },
];

export default function WhyChooseSection(){return <section className="gh-section gh-tint"><div className="gh-container"><div className="gh-heading"><h2>Why Choose Kolors<br/>for Skin Treatments?</h2><p>Experience world-class skincare with personalized attention and proven results.</p></div><div className="gh-four">{features.map(f=><article className="gh-card" key={f.title}><span className="gh-icon"><f.icon size={25} strokeWidth={1.5} aria-hidden="true"/></span><h3>{f.title}</h3><p>{f.description}</p></article>)}</div></div></section>}
