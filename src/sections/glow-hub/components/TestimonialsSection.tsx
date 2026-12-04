import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Priya Sharma",
    role: "Acne Treatment Patient",
    content:
      "After years of struggling with acne scars, Kolors transformed my skin completely. The team was incredibly supportive throughout my journey. I finally feel confident without makeup!",
    rating: 5,
    image: "PS",
  },
  {
    name: "Anita Reddy",
    role: "Anti-Aging Treatment",
    content:
      "The results exceeded my expectations. My skin looks 10 years younger! The doctors explained every step and made me feel comfortable. Highly recommend their laser treatments.",
    rating: 5,
    image: "AR",
  },
  {
    name: "Meera Krishnan",
    role: "Pigmentation Treatment",
    content:
      "I had stubborn pigmentation for years. After just 4 sessions at Kolors, I saw a remarkable difference. The staff is professional and the clinic is world-class.",
    rating: 5,
    image: "MK",
  },
];

export default function TestimonialsSection(){return <section className="gh-section gh-tint"><div className="gh-container"><div className="gh-heading"><h2>Real Results from Real Patients</h2><p>Hear from our patients who have transformed their skin with Kolors.</p></div><div className="gh-three">{testimonials.map(t=><figure className="gh-card gh-quote" key={t.name}><div className="gh-rating"><Quote size={25} aria-hidden="true"/><span aria-label={`${t.rating} out of 5 stars`}>{Array.from({length:t.rating},(_,i)=><Star key={i} size={14} aria-hidden="true"/>)}</span></div><blockquote>{t.content}</blockquote><figcaption><span className="gh-avatar">{t.image}</span><span><strong>{t.name}</strong><small>{t.role}</small></span></figcaption></figure>)}</div></div></section>}
