import React, { useEffect, useState, useRef } from "react";
import { site } from "@/config/site";
/** VP9 alpha for supported browsers; genuine HEVC alpha can be configured for Safari. */
export default function Logo({ footer = false, defer = false }) {
  const [animated, setAnimated] = useState(false);
  const root = useRef(null);
  useEffect(() => {
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const safari =
      /Safari/.test(navigator.userAgent) &&
      !/Chrome|Chromium|Android/.test(navigator.userAgent);
    const enabled = !reduced && (!safari || Boolean(site.logo.safariHevcAlpha));
    if (!defer) {
      const timer = setTimeout(() => setAnimated(enabled), 1200);
      return () => clearTimeout(timer);
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setAnimated(enabled);
          observer.disconnect();
        }
      },
      { rootMargin: "200px" },
    );
    if (root.current) observer.observe(root.current);
    return () => observer.disconnect();
  }, [defer]);
  const poster = footer ? site.logo.footerPoster : site.logo.poster;
  return (
    <span ref={root} className="brand-logo" aria-label="Kolors Luxe">
      {animated ? (
        <video
          key={footer ? "light-logo" : "colour-logo"}
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
          poster={poster}
          width="400"
          height="256"
          aria-hidden="true"
          onError={() => setAnimated(false)}
        >
          {site.logo.safariHevcAlpha && (
            <source
              src={site.logo.safariHevcAlpha}
              type={'video/quicktime; codecs="hvc1"'}
            />
          )}
          <source
            src={footer ? site.logo.footerWebm : site.logo.webm}
            type={'video/webm; codecs="vp9"'}
          />
        </video>
      ) : (
        <img
          loading={defer ? "lazy" : "eager"}
          src={poster}
          alt=""
          width="400"
          height="256"
          decoding="async"
        />
      )}
    </span>
  );
}
