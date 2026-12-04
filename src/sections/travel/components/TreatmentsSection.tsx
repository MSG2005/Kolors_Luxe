import { Scale, Sparkles, Crown } from "lucide-react";

const treatments = [
  {
    id: "slimming",
    icon: Scale,
    title: "Slimming / Weight Loss",
    description: "Medically supervised fat reduction & body transformation",
    gradient: "from-primary/20 to-accent/10",
  },
  {
    id: "skin",
    icon: Sparkles,
    title: "Skin Treatments",
    description: "Dermatology & aesthetic solutions for healthy, radiant skin",
    gradient: "from-accent/20 to-primary/10",
  },
  {
    id: "hair",
    icon: Crown,
    title: "Hair Treatments",
    description: "Advanced hair restoration & regrowth procedures",
    gradient: "from-brown-light/20 to-primary/10",
  },
];

export default function TreatmentsSection(){return <section className="tp-section"><div className="tp-container"><div className="tp-heading"><h2>Treatments Covered</h2><p>All treatments are available under both package types.</p></div><div className="tp-three">{treatments.map(t=><article className="tp-treatment" key={t.id}><t.icon size={29} strokeWidth={1.5} aria-hidden="true"/><h3>{t.title}</h3><p>{t.description}</p></article>)}</div></div></section>}
