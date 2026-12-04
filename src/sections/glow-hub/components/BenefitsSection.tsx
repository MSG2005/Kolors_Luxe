import { Check, Sparkles, Clock, Layers } from "lucide-react";

const benefits = [
  {
    title: "Flawless Skin",
    description:
      "Target specific concerns like acne scars, pigmentation, and wrinkles to achieve clear, youthful skin.",
    points: [
      "Acne scar treatment",
      "Pigmentation correction",
      "Wrinkle reduction",
    ],
  },
  {
    title: "Minimal Downtime",
    description:
      "Non-invasive procedures ensure minimal recovery time, allowing you to get back to your life quickly.",
    points: [
      "Same-day procedures",
      "Quick recovery",
      "No hospitalization needed",
    ],
  },
  {
    title: "Tailored Approach",
    description:
      "Every treatment plan is customized for your skin, ensuring effective results.",
    points: [
      "Personalized assessment",
      "Custom treatment plans",
      "Ongoing care support",
    ],
  },
];

const icons=[Sparkles,Clock,Layers];
export default function BenefitsSection(){return <section className="gh-section"><div className="gh-container"><div className="gh-heading"><h2>Benefits of Choosing Kolors</h2><p>Discover why thousands of patients trust us with their skin health.</p></div><div className="gh-three gh-benefits">{benefits.map((b,i)=>{const Icon=icons[i];return <article key={b.title}><Icon size={29} strokeWidth={1.5} aria-hidden="true"/><h3>{b.title}</h3><p>{b.description}</p><ul>{b.points.map(p=><li key={p}><Check size={16} aria-hidden="true"/>{p}</li>)}</ul></article>})}</div></div></section>}
