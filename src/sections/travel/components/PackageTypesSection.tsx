import { Stethoscope, Plane, Check } from "lucide-react";
const packageTypes = [
  {
    id: "treatment-only",
    icon: Stethoscope,
    title: "Treatment Only",
    subtitle: "Ideal for patients who have their own travel arrangements.",
    includes: [
      "Medical consultation & treatment planning",
      "Doctor-recommended procedures",
      "Clinic coordination",
      "Post-treatment care guidance",
      "Virtual follow-up consultations",
    ],
    bestFor:
      "Patients visiting India independently or already staying locally.",
    featured: false,
  },
  {
    id: "treatment-travel",
    icon: Plane,
    title: "Treatment + Travel",
    subtitle:
      "Designed for international and NRI patients seeking complete assistance.",
    includes: [
      "All medical treatments & consultations",
      "Accommodation arrangement",
      "Airport transfers",
      "Local assistance & coordination",
      "Recovery support & follow-up care",
    ],
    bestFor:
      "Patients who want a seamless, end-to-end medical tourism experience.",
    featured: true,
  },
];

export default function PackageTypesSection(){return <section className="tp-section tp-tint"><div className="tp-container"><div className="tp-heading"><h2>Choose Your Package Type</h2><p>Select the level of support that matches your needs.</p></div><div className="tp-two">{packageTypes.map(p=><article className={`tp-package ${p.featured?"tp-package-featured":""}`} key={p.id}><div className="tp-package-head"><p.icon size={28} aria-hidden="true"/><div><h3>{p.title}</h3><p>{p.subtitle}</p></div></div><ul>{p.includes.map(i=><li key={i}><Check size={17} aria-hidden="true"/><span>{i}</span></li>)}</ul><p className="tp-package-note">{p.bestFor}</p></article>)}</div><p className="tp-caption">Custom quote based on your requirements.</p></div></section>}
