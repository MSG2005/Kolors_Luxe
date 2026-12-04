import { useState } from "react";
import { Check, Play } from "lucide-react";
import media from "@/config/media.json";
import "../../../styles/pages/glow-hub.css";

const VIDEO_ID = "c8ceEoQi1lU";
const points = [
  "Personalized skin analysis and treatment planning",
  "Expert care for dullness, uneven tone, and texture",
  "Support for healthier, smoother, and radiant-looking skin",
];

export default function VideoSection() {
  const [playing, setPlaying] = useState(false);

  return (
    <section className="gh-section">
      <div className="gh-container gh-video-grid">
        <div className="gh-video-column">
          <div className="gh-video-frame">
            {playing ? (
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${VIDEO_ID}?autoplay=1&rel=0&playsinline=1`}
                title="Kolors skin care patient story"
                width="315"
                height="560"
                style={{ display: "block", width: "100%", height: "100%", border: 0 }}
                referrerPolicy="strict-origin-when-cross-origin"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
            ) : (
              <>
                <img
                  src={media["glow-hub"].poster}
                  alt="Kolors skin care patient story thumbnail"
                  width="540"
                  height="960"
                  loading="lazy"
                  decoding="async"
                  style={{ display: "block", width: "100%", height: "100%", objectFit: "cover" }}
                />
                <button
                  className="gh-video-cover"
                  type="button"
                  onClick={() => setPlaying(true)}
                  aria-label="Play skin care patient story"
                >
                  <span className="gh-play">
                    <Play size={25} fill="currentColor" aria-hidden="true" />
                  </span>
                  <span className="gh-watch">
                    <Play size={12} fill="currentColor" aria-hidden="true" /> Watch Story
                  </span>
                </button>
              </>
            )}
          </div>
        </div>
        <div className="gh-video-copy">
          <h2>Reveal Healthier,<br />Brighter Skin<br />With Expert Care</h2>
          <p>
            Discover personalized skin treatments designed to improve texture,
            clarity, hydration, and overall skin health with expert guidance
            and consistent care.
          </p>
          <ul>
            {points.map((point) => (
              <li key={point}>
                <Check size={17} aria-hidden="true" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
