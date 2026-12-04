import React from "react";
import { Link, useLocation } from "react-router-dom";
import { Facebook, Instagram, Linkedin, Youtube } from "lucide-react";
import { site } from "@/config/site";
import FooterConsultationCTA from "@/components/sections/FooterConsultationCTA";
const social = [
  [
    "Facebook",
    "https://www.facebook.com/profile.php?id=61585737717890",
    Facebook,
  ],
  ["Instagram", "https://www.instagram.com/kolorsluxe/", Instagram],
  ["LinkedIn", "https://www.linkedin.com/company/kolorsluxe/", Linkedin],
  ["YouTube", "https://www.youtube.com/@KolorsLuxe", Youtube],
];
/** Shared Hair Care footer structure, reused unchanged across all pages. */
export default function Footer() {
  const { pathname } = useLocation();
  const mainPages = ["/", "/kolors-body-glow", "/kolors-glow-hub", "/kolors-hair-care", "/kolors-travel-information"];
  const showCTA = mainPages.includes(pathname.replace(/\/$/, "") || "/");
  return (
    <footer className={`site-footer${showCTA ? " site-footer-with-cta" : ""}`}>
      {showCTA && <FooterConsultationCTA />}
      <div className="site-footer-inner">
        <div className="footer-grid">
          <div className="footer-brand">
            <Link to="/" aria-label="Kolors Luxe homepage"
              style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", width: "180px", maxWidth: "100%", padding: "8px", backgroundColor: "#ffffff", borderRadius: "8px", overflow: "hidden" }}>
              <video
                src="/media/brand/logo-transparent.webm"
                autoPlay muted loop playsInline preload="metadata"
                aria-hidden="true" tabIndex={-1}
                style={{ display: "block", width: "100%", height: "auto", maxHeight: "110px", objectFit: "contain", backgroundColor: "#ffffff" }}
              />
            </Link>
            <p>
              India’s leading hair care center, helping thousands achieve their
              ideal healthy hair through advanced, medically supervised
              treatments.
            </p>
            <div className="footer-social">
              {social.map(([name, url, Icon]) => (
                <a
                  key={name}
                  href={url}
                  aria-label={name}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Icon size={19} aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
          <div>
            <h2>Quick Links</h2>
            <ul>
              {site.navigation
                .filter((x) => x.label !== "FAQs")
                .map((item) => (
                  <li key={item.label}>
                    <Link to={item.href}>
                      {item.label === "Kolors Body Glow"
                        ? "Weight Loss"
                        : item.label === "Kolors Glow Hub"
                          ? "Skin"
                          : item.label === "Kolors Hair Care"
                            ? "Hair"
                            : item.label}
                    </Link>
                  </li>
                ))}
            </ul>
          </div>
          <div>
            <h2>Contact Us</h2>
            <ul>
              <li>
                <a href={site.phoneHref}>{site.phone}</a>
              </li>
              <li>
                <a href={`mailto:${site.email}`}>{site.email}</a>
              </li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <p>
            © {new Date().getFullYear()} <strong>Kolors Healthcare</strong> —
            All Rights Reserved{" "}
            <span>
  {" | Catalyzed by "}
  <a
    href="https://digitalcatalyst.in/"
    target="_blank"
    rel="noopener noreferrer"
    style={{
      display: "inline-flex",
      alignItems: "center",
      gap: "6px",
      verticalAlign: "middle",
    }}
  >
    Digital Catalyst
    <img
      src="/media/brand/dc-logo.png"
      alt=""
      width="24"
      height="24"
      style={{
        width: "24px",
        height: "24px",
        objectFit: "contain",
        display: "block",
      }}
    />
  </a>
</span>
          </p>
          <nav aria-label="Legal navigation">
            <a href="/sitemap.xml">Sitemap</a>
            <Link to="/disclaimer">Disclaimer</Link>
            <Link to="/refund-policy">Refund Policy</Link>
            <Link to="/terms-and-conditions">Terms and Conditions</Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
