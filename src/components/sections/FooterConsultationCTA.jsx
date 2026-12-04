import { Link, useLocation } from "react-router-dom";
import { ArrowRight, Check, Phone } from "lucide-react";
import { site } from "@/config/site";
import "./footer-consultation.css";

const benefits = [
  "No obligation consultation",
  "Expert advice",
  "Personalised treatment plans",
];

export default function FooterConsultationCTA() {
  const { pathname } = useLocation();
  const base = pathname.replace(/\/$/, "");

  return (
    <section
      className="footer-consultation"
      aria-labelledby="footer-consultation-title"
    >
      <div className="footer-consultation-inner">
        <div className="footer-consultation-copy">
          <h2 id="footer-consultation-title">
            Book Your Treatment Before You Travel
          </h2>

          <p>
            Explore hair transplantation, advanced skin treatments and medical
            weight loss at Kolors Luxe in India. Our international patient care
            team helps coordinate your consultation and treatment schedule.
          </p>

          <ul>
            {benefits.map((text) => (
              <li key={text}>
                <Check aria-hidden="true" />
                <span>{text}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer-consultation-actions">
          <Link
            className="footer-consultation-book"
            to={`${base}/book`}
          >
            <span>Book International Consultation</span>
            <ArrowRight aria-hidden="true" />
          </Link>

          <a
            className="footer-consultation-call"
            href={site.phoneHref}
          >
            <Phone aria-hidden="true" />
            <span>Call {site.phone}</span>
          </a>

          <p className="footer-consultation-hours">
            Monday–Sunday, 6:30 AM–8:30 PM IST
          </p>
        </div>
      </div>
    </section>
  );
}