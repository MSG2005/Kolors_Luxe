import { Award, Users, ShieldCheck } from "lucide-react";
import "@/styles/pages/home.css";

const credentials = [
  {
    icon: Award,
    title: "Board-Certified Specialists",
    subtitle: "50+ Board-Certified Doctors | Global Clinical Standards",
    description: "Experienced specialists in hair restoration, dermatology, nutrition and medical weight management provide supervised care.",
    points: [
      "FUE hair transplantation & regrowth therapies",
      "Acne, anti-ageing, laser & scar treatments",
      "Doctor-supervised medical weight loss",
    ],
  },
  {
    icon: Users,
    title: "Multidisciplinary Medical Care",
    subtitle: "200+ Medical & Wellness Professionals | Integrated Care Model",
    description: "Medical and wellness teams work together to coordinate assessment, treatment planning and recovery around your visit to India.",
    points: [
      "Diagnosis & personalised treatment planning",
      "Coordinated procedures & recovery support",
      "Structured timelines & continuity of care",
    ],
  },
  {
    icon: ShieldCheck,
    title: "Licensed Clinical Facilities",
    subtitle: "Regulated & Accredited Facilities | Safety-Focused Clinical Care",
    description: "Licensed facilities follow clinical protocols, ethical practices and confidential patient care, with coordination for international patients.",
    points: [
      "Sterilisation & clinical safety protocols",
      "Transparent documentation & ethical care",
      "Patient privacy & international coordination",
    ],
  },
];

export const WhyKolorsIsDifferentSection = () => (
  <section id="why-kolors" className="luxe-why" aria-labelledby="luxe-why-title">
    <div className="luxe-why__container">
      <header className="luxe-why__header">
        <div className="luxe-why__heading">
          <p className="luxe-why__eyebrow">WHY KOLORS LUXE</p>
          <h2 id="luxe-why-title">Expertise. Coordination.<br />Personalised Care.</h2>
        </div>
        <p className="luxe-why__intro">Hair, skin and weight care, planned around you.</p>
      </header>

      <div className="luxe-why__grid">
        {credentials.map(({ icon: Icon, title, subtitle, description, points }) => (
          <article className="luxe-why__card" key={title}>
            <span className="luxe-why__icon"><Icon size={30} strokeWidth={1.6} aria-hidden="true" /></span>
            <h3>{title}</h3>
            <p className="luxe-why__credential">{subtitle}</p>
            <p className="luxe-why__description">{description}</p>
            <ul className="luxe-why__points">
              {points.map(point => (
                <li key={point}><span className="luxe-why__bullet" aria-hidden="true" /><span>{point}</span></li>
              ))}
            </ul>
          </article>
        ))}
      </div>

      {/* <ul className="luxe-why__services" aria-label="Our treatment areas">
        <li>Hair Restoration</li>
        <li>Aesthetic Dermatology</li>
        <li>Medical Weight Management</li>
      </ul> */}
    </div>
  </section>
);
