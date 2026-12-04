import React from "react";
import { Link } from "react-router-dom";
import { Phone, Mail, MapPin, ArrowRight } from "lucide-react";
import { site } from "@/config/site";
/** Explicit dark surface + light text: independent of page-specific gradient utilities. */
export default function ConsultationCTA({
  eyebrow,
  title,
  paragraphs,
  bookPath,
  bookLabel,
  secondaryLabel,
  contactMode = "none",
  footnote,
  tone = "dark",
}) {
  return (
    <section
      className={`consultation-cta ${tone === "light" ? "consultation-cta-light" : ""}`}
      aria-labelledby="consultation-heading"
    >
      <div className="consultation-inner">
        {eyebrow && <p className="consultation-eyebrow">{eyebrow}</p>}
        <h2 id="consultation-heading">{title}</h2>
        <div className="consultation-copy">
          {paragraphs.map((text, index) => (
            <p key={index}>{text}</p>
          ))}
        </div>
        <div className="consultation-actions">
          <Link
            className="consultation-button consultation-button-primary"
            to={bookPath}
          >
            {bookLabel}
            <ArrowRight size={18} aria-hidden="true" />
          </Link>
          {secondaryLabel && (
            <a
              className="consultation-button consultation-button-secondary"
              href={site.phoneHref}
            >
              <Phone size={18} aria-hidden="true" />
              {secondaryLabel}
            </a>
          )}
        </div>
        {footnote && <p className="consultation-note">{footnote}</p>}
        {contactMode === "grid" && (
          <div className="consultation-contact-grid">
            <div>
              <Phone size={21} aria-hidden="true" />
              <span>Call Us</span>
              <a href={site.phoneHref}>{site.phone}</a>
            </div>
            <div>
              <Mail size={21} aria-hidden="true" />
              <span>Email Us</span>
              <a href={`mailto:${site.email}`}>{site.email}</a>
            </div>
            <div>
              <MapPin size={21} aria-hidden="true" />
              <span>Visit Us</span>
              <strong>50+ Clinics Pan India</strong>
            </div>
          </div>
        )}
        {contactMode === "hours" && (
          <div className="consultation-contact-row">
            <a href={site.phoneHref}>
              <Phone size={18} aria-hidden="true" />
              {site.phone}
            </a>
            <span>Monday to Sunday, 6:30 AM – 8:30 PM IST</span>
          </div>
        )}
        {contactMode === "compact" && (
          <div className="consultation-contact-row">
            <a href={site.phoneHref}>
              <Phone size={18} aria-hidden="true" />
              {site.phone}
            </a>
            <span>
              <MapPin size={18} aria-hidden="true" />
              Multiple Locations Nationwide
            </span>
          </div>
        )}
      </div>
    </section>
  );
}
