import { CalendarDays, Sprout, HandHeart, MessagesSquare, ClipboardCheck, CalendarCheck } from "lucide-react";
import "../../../styles/pages/hair-care.css";

const benefits = [
  { icon: CalendarDays, title: "Personalised Treatment Planning", description: "A detailed consultation to understand your concerns, assess your hair condition, and create a treatment plan that suits your goals." },
  { icon: Sprout, title: "Treatment Options", description: "A range of advanced options including FUE hair transplant and PRP therapy to address hair loss and support natural regrowth." },
  { icon: HandHeart, title: "Ongoing Support", description: "Dedicated follow-up care to monitor your progress, address any questions, and support a smooth recovery experience." },
];
const steps = [
  { icon: MessagesSquare, title: "Consultation", description: "Understand your concerns" },
  { icon: ClipboardCheck, title: "Treatment plan", description: "Discuss suitable options" },
  { icon: CalendarCheck, title: "Follow-up", description: "Review your progress" },
];
export default function BenefitsSection() {
  return (
    <section className="hc-benefits" aria-labelledby="hc-benefits-title">
      <div className="hc-benefits__container">
        <div className="hc-benefits__heading">
          <span className="hc-benefits__eyebrow">Benefits</span>
          <h2 id="hc-benefits-title">Benefits of Choosing<br />Kolors for Hair Treatments</h2>
          <p>Experience transformative results with our proven treatments designed to restore your hair and confidence.</p>
        </div>
        <div className="hc-benefits__cards">
          {benefits.map(({ icon: Icon, title, description }) => (
            <article className="hc-benefits__card" key={title}>
              <span className="hc-benefits__icon"><Icon size={28} strokeWidth={1.5} aria-hidden="true" /></span>
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
        <ol className="hc-benefits__steps" aria-label="Your care process">
          {steps.map(({ icon: Icon, title, description }) => (
            <li key={title}>
              <Icon size={28} strokeWidth={1.5} aria-hidden="true" />
              <div><h3>{title}</h3><p>{description}</p></div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
