import React, { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Phone } from "lucide-react";
import Logo from "@/components/brand/Logo";
import { site } from "@/config/site";
/** Shared homepage-style header. All menu/contact edits belong in config/site.js. */
export default function Header() {
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const path = location.pathname.replace(/\/$/, "") || "/";
  const bodyGlowHero = path === "/kolors-body-glow";
  useEffect(() => {
    if (bodyGlowHero) document.documentElement.dataset.bodyGlowHeader = "true";
    else delete document.documentElement.dataset.bodyGlowHeader;
    return () => { delete document.documentElement.dataset.bodyGlowHeader; };
  }, [bodyGlowHero]);
  const overlayHero = path === "/" || path === "/kolors-hair-care";
  useEffect(() => {
    const handle = () => setScrolled(scrollY > 24);
    handle();
    addEventListener("scroll", handle, { passive: true });
    return () => removeEventListener("scroll", handle);
  }, []);
  useEffect(() => {
    setOpen(false);
  }, [location.pathname, location.hash]);
  useEffect(() => {
    const close = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    addEventListener("keydown", close);
    return () => removeEventListener("keydown", close);
  }, []);
  const light = !overlayHero || scrolled || open;
  return (
    <header className={`site-header ${light ? "is-solid" : "is-overlay"} ${bodyGlowHero ? "body-glow-header" : ""} ${bodyGlowHero && !scrolled && !open ? "body-glow-header--clear" : ""}`}>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <div className="site-header-inner">
        <Link
          to="/"
          className="brand-link"
          aria-label="Kolors Luxe homepage"
          style={path === "/" ? { background: "#FBFAF9", borderRadius: "6px", padding: "6px 10px" } : undefined}
        >
          <Logo footer={path === "/" ? false : !light} />
        </Link>
        <nav className="desktop-navigation" aria-label="Main navigation">
          {site.navigation.map((item) => (
            <Link
              key={item.label}
              to={item.href}
              className="nav-link"
              aria-current={
                path === (item.href.replace(/\/$/, "") || "/")
                  ? "page"
                  : undefined
              }
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <a
          className="header-phone"
          aria-label={`Call ${site.phone}`}
          href={site.phoneHref}
        >
          <Phone size={16} aria-hidden="true" />
          <span>{site.phone}</span>
        </a>
        <button
          className="menu-toggle"
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-navigation"
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
      {open && (
        <nav
          id="mobile-navigation"
          className="mobile-navigation"
          aria-label="Mobile navigation"
        >
          {site.navigation.map((item) => (
            <Link
              key={item.label}
              to={item.href}
              onClick={() => setOpen(false)}
              aria-current={
                path === (item.href.replace(/\/$/, "") || "/")
                  ? "page"
                  : undefined
              }
            >
              {item.label}
            </Link>
          ))}
          <a href={site.phoneHref}>
            <Phone size={16} aria-hidden="true" />
            {site.phone}
          </a>
        </nav>
      )}
    </header>
  );
}
