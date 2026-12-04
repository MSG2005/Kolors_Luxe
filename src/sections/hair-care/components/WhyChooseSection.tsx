import { Award, Microscope, Wallet, User } from "lucide-react";

const features = [
  {
    icon: Award,
    title: "Hair Restoration Experts",
    description:
      "Our specialists are highly skilled in performing hair transplants and regrowth therapies with proven results.",
  },
  {
    icon: Microscope,
    title: "State-of-the-Art Treatments",
    description:
      "Offering FUE hair transplants, PRP therapy, mesotherapy, and more cutting-edge solutions.",
  },
  {
    icon: Wallet,
    title: "Affordable Solutions",
    description:
      "Get high-quality, affordable hair treatments that are comparable to international standards.",
  },
  {
    icon: User,
    title: "Personalized Treatment Plans",
    description:
      "Custom-designed to address your unique hair loss concerns and desired outcomes.",
  },
];

export default function WhyChooseSection(){return <section className="hp-section hp-tint"><div className="hp-container"><div className="hp-heading"><span className="hp-eyebrow">Why Choose Us</span><h2>Why Choose Kolors<br/>for Hair Treatments?</h2><p>We combine expertise, technology, and personalized care to deliver exceptional hair restoration results.</p></div><div className="hp-four">{features.map(f=><article className="hp-card" key={f.title}><span className="hp-icon"><f.icon size={26} strokeWidth={1.5} aria-hidden="true"/></span><h3>{f.title}</h3><p>{f.description}</p></article>)}</div></div></section>}
